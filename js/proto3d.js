var xh=0,Dl=1,yh=2;var ci=1,_h=2,bs=3,Ti=0,hn=1,dn=2,$i=0,ws=1,Nl=2,Ul=3,Fl=4,vh=5;var Yi=100,Mh=101,Sh=102,bh=103,wh=104,Th=200,Ah=201,Eh=202,Ch=203,Ol=204,Bl=205,Rh=206,Ph=207,Ih=208,Lh=209,Dh=210,Nh=211,Uh=212,Fh=213,Oh=214,ua=0,fa=1,pa=2,us=3,ma=4,ga=5,xa=6,ya=7,kl=0,Bh=1,kh=2,Yn=0,zl=1,Hl=2,Gl=3,Vl=4,Wl=5,Xl=6,$l=7;var Yl=300,qi=301,Ts=302,Ka=303,Qa=304,_a=1e3,kn=1001,va=1002,Vt=1003,zh=1004;var Mr=1005;var ln=1006,ja=1007;var hi=1008;var fn=1009,ql=1010,Jl=1011,As=1012,eo=1013,In=1014,Ln=1015,Dn=1016,to=1017,no=1018,Ji=1020,Zl=35902,Kl=35899,Ql=1021,jl=1022,Nn=1023,si=1026,di=1027,ec=1028,io=1029,Ai=1030,so=1031;var ro=1033,Sr=33776,br=33777,wr=33778,Tr=33779,ao=35840,oo=35841,lo=35842,co=35843,ho=36196,uo=37492,fo=37496,po=37488,mo=37489,Ar=37490,go=37491,xo=37808,yo=37809,_o=37810,vo=37811,Mo=37812,So=37813,bo=37814,wo=37815,To=37816,Ao=37817,Eo=37818,Co=37819,Ro=37820,Po=37821,Io=36492,Lo=36494,Do=36495,No=36283,Uo=36284,Er=36285,Fo=36286;var $s=2300,Ma=2301,ha=2302,bl=2303,wl=2400,Tl=2401,Al=2402;var Hh=3200;var Oo=0,Gh=1,ui="",qt="srgb",Ys="srgb-linear",qs="linear",gt="srgb";var da=7680;var Vh=519,Wh=512,Xh=513,$h=514,tc=515,Yh=516,qh=517,nc=518,ic=519,Jh=35044;var sc="300 es",Sn=2e3,fs=2001;function Lu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Du(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zh(){let i=Js("canvas");return i.style.display="block",i}var Gc={},ps=null;function rc(...i){let e="THREE."+i.shift();ps?ps("log",e,...i):console.log(e,...i)}function Kh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=Kh(i);let e="THREE."+i.shift();if(ps)ps("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function qe(...i){i=Kh(i);let e="THREE."+i.shift();if(ps)ps("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vs(...i){let e=i.join(" ");e in Gc||(Gc[e]=!0,Ye(...i))}function Qh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var jh={[ua]:ua,[pa]:xa,[ma]:ma,[us]:ga,[fa]:fa,[xa]:pa,[ya]:ya,[ga]:us},Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qo=Math.PI/180,Sa=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function Nu(i,e){return(i%e+e)%e}function jo(i,e,t){return(1-t)*i+t*e}function ed(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ac(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(i,e){if(e.constructor===Float32Array)return i;let t=ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Fu(i,e){if(e.constructor===Float32Array)return i;let t=ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var uc=class uc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uc.prototype.isVector2=!0;var Ae=uc,Gn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*y;m<0&&(u=-u,f=-f,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);p=Math.sin(p*_)/w,o=Math.sin(o*_)/w,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+y*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fc=class fc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return el.copy(this).projectOnVector(e),this.sub(el)}reflect(e){return this.sub(el.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fc.prototype.isVector3=!0;var D=fc,el=new D,Vc=new Gn,pc=class pc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],_=s[1],w=s[4],M=s[7],A=s[2],T=s[5],x=s[8];return r[0]=a*y+o*_+l*A,r[3]=a*m+o*w+l*T,r[6]=a*p+o*M+l*x,r[1]=c*y+h*_+d*A,r[4]=c*m+h*w+d*T,r[7]=c*p+h*M+d*x,r[2]=u*y+f*_+g*A,r[5]=u*m+f*w+g*T,r[8]=u*p+f*M+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tl.makeScale(e,t)),this}rotate(e){return Vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tl.makeRotation(-e)),this}translate(e,t){return Vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pc.prototype.isMatrix3=!0;var Qe=pc,tl=new Qe,Wc=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ou(){let i={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?qs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ys]:{primaries:e,whitePoint:n,transfer:qs,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),i}var lt=Ou();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qi,ba=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qi===void 0&&(Qi=Js("canvas")),Qi.width=e.width,Qi.height=e.height;let s=Qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ii(t[n]/255)*255):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bu=0,ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nl(s[a].image)):r.push(nl(s[a]))}else r=nl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var ku=0,il=new D,cn=class i extends Hn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=kn,s=kn,r=ln,a=hi,o=Nn,l=fn,c=i.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Es(),this.name="",this.source=new ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(il).x}get height(){return this.source.getSize(il).y}get depth(){return this.source.getSize(il).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _a:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _a:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Yl;cn.DEFAULT_ANISOTROPY=1;var mc=class mc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(f+1)/2,A=(p+1)/2,T=(h+u)/4,x=(d+y)/4,b=(g+m)/4;return w>M&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=x/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=b/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-y)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mc.prototype.isVector4=!0;var Et=mc,wa=class extends Hn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ms(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends wa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zs=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Za=class Za{constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,y,m)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Za().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ji.setFromMatrixColumn(e,0).length(),r=1/ji.setFromMatrixColumn(e,1).length(),a=1/ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u+y*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u-y*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zu,e,Hu)}lookAt(e,t,n){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),mi.crossVectors(n,pn),mi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),mi.crossVectors(n,pn)),mi.normalize(),Gr.crossVectors(pn,mi),s[0]=mi.x,s[4]=Gr.x,s[8]=pn.x,s[1]=mi.y,s[5]=Gr.y,s[9]=pn.y,s[2]=mi.z,s[6]=Gr.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],_=n[3],w=n[7],M=n[11],A=n[15],T=s[0],x=s[4],b=s[8],I=s[12],C=s[1],L=s[5],F=s[9],G=s[13],R=s[2],O=s[6],V=s[10],z=s[14],se=s[3],B=s[7],ie=s[11],re=s[15];return r[0]=a*T+o*C+l*R+c*se,r[4]=a*x+o*L+l*O+c*B,r[8]=a*b+o*F+l*V+c*ie,r[12]=a*I+o*G+l*z+c*re,r[1]=h*T+d*C+u*R+f*se,r[5]=h*x+d*L+u*O+f*B,r[9]=h*b+d*F+u*V+f*ie,r[13]=h*I+d*G+u*z+f*re,r[2]=g*T+y*C+m*R+p*se,r[6]=g*x+y*L+m*O+p*B,r[10]=g*b+y*F+m*V+p*ie,r[14]=g*I+y*G+m*z+p*re,r[3]=_*T+w*C+M*R+A*se,r[7]=_*x+w*L+M*O+A*B,r[11]=_*b+w*F+M*V+A*ie,r[15]=_*I+w*G+M*z+A*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15],_=l*f-c*u,w=o*f-c*d,M=o*u-l*d,A=a*f-c*h,T=a*u-l*h,x=a*d-o*h;return t*(y*_-m*w+p*M)-n*(g*_-m*A+p*T)+s*(g*w-y*A+p*x)-r*(g*M-y*T+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],_=t*o-n*a,w=t*l-s*a,M=t*c-r*a,A=n*l-s*o,T=n*c-r*o,x=s*c-r*l,b=h*y-d*g,I=h*m-u*g,C=h*p-f*g,L=d*m-u*y,F=d*p-f*y,G=u*p-f*m,R=_*G-w*F+M*L+A*C-T*I+x*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/R;return e[0]=(o*G-l*F+c*L)*O,e[1]=(s*F-n*G-r*L)*O,e[2]=(y*x-m*T+p*A)*O,e[3]=(u*T-d*x-f*A)*O,e[4]=(l*C-a*G-c*I)*O,e[5]=(t*G-s*C+r*I)*O,e[6]=(m*M-g*x-p*w)*O,e[7]=(h*x-u*M+f*w)*O,e[8]=(a*F-o*C+c*b)*O,e[9]=(n*C-t*F-r*b)*O,e[10]=(g*T-y*M+p*_)*O,e[11]=(d*M-h*T-f*_)*O,e[12]=(o*I-a*L-l*b)*O,e[13]=(t*L-n*I+s*b)*O,e[14]=(y*w-g*A-m*_)*O,e[15]=(h*A-d*w+u*_)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,y=a*h,m=a*d,p=o*d,_=l*c,w=l*h,M=l*d,A=n.x,T=n.y,x=n.z;return s[0]=(1-(y+p))*A,s[1]=(f+M)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(u+p))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+w)*x,s[9]=(m-_)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ji.set(s[0],s[1],s[2]).length(),o=ji.set(s[4],s[5],s[6]).length(),l=ji.set(s[8],s[9],s[10]).length();r<0&&(a=-a),En.copy(this);let c=1/a,h=1/o,d=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=d,En.elements[9]*=d,En.elements[10]*=d,t.setFromRotationMatrix(En),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Sn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Sn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===fs)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Sn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Sn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===fs)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Za.prototype.isMatrix4=!0;var Tt=Za,ji=new D,En=new Tt,zu=new D(0,0,0),Hu=new D(1,1,1),mi=new D,Gr=new D,pn=new D,$c=new Tt,Yc=new Gn,ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $c.makeRotationFromQuaternion(e),this.setFromRotationMatrix($c,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gu=0,qc=new D,es=new Gn,Qn=new Tt,Vr=new D,Bs=new D,Vu=new D,Wu=new Gn,Jc=new D(1,0,0),Zc=new D(0,1,0),Kc=new D(0,0,1),Qc={type:"added"},Xu={type:"removed"},ts={type:"childadded",child:null},sl={type:"childremoved",child:null},tn=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new ri,n=new Gn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new Qe}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.multiply(es),this}rotateOnWorldAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.premultiply(es),this}rotateX(e){return this.rotateOnAxis(Jc,e)}rotateY(e){return this.rotateOnAxis(Zc,e)}rotateZ(e){return this.rotateOnAxis(Kc,e)}translateOnAxis(e,t){return qc.copy(e).applyQuaternion(this.quaternion),this.position.add(qc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jc,e)}translateY(e){return this.translateOnAxis(Zc,e)}translateZ(e){return this.translateOnAxis(Kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vr.copy(e):Vr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Bs,Vr,this.up):Qn.lookAt(Vr,Bs,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(Qn),this.quaternion.premultiply(es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qc),ts.child=e,this.dispatchEvent(ts),ts.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xu),sl.child=e,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qc),ts.child=e,this.dispatchEvent(ts),ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,Vu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Wu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};tn.DEFAULT_UP=new D(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$u={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($u)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function rl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=Nu(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=rl(a,r,e+1/3),this.g=rl(a,r,e),this.b=rl(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let n=td[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return lt.workingToColorSpace(jt.copy(this),e),Math.round(rt(jt.r*255,0,255))*65536+Math.round(rt(jt.g*255,0,255))*256+Math.round(rt(jt.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=qt){lt.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Wr);let n=jo(gi.h,Wr.h,t),s=jo(gi.s,Wr.s,t),r=jo(gi.l,Wr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new it;it.NAMES=td;var Qs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new it(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bi=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cn=new D,jn=new D,al=new D,ei=new D,ns=new D,is=new D,jc=new D,ol=new D,ll=new D,cl=new D,hl=new Et,dl=new Et,ul=new Et,vi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Cn.subVectors(e,t),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Cn.subVectors(s,t),jn.subVectors(n,t),al.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot(jn),l=Cn.dot(al),c=jn.dot(jn),h=jn.dot(al),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ei.x),l.addScaledVector(a,ei.y),l.addScaledVector(o,ei.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return hl.setScalar(0),dl.setScalar(0),ul.setScalar(0),hl.fromBufferAttribute(e,t),dl.fromBufferAttribute(e,n),ul.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hl,r.x),a.addScaledVector(dl,r.y),a.addScaledVector(ul,r.z),a}static isFrontFacing(e,t,n,s){return Cn.subVectors(n,t),jn.subVectors(e,t),Cn.cross(jn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Cn.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ns.subVectors(s,n),is.subVectors(r,n),ol.subVectors(e,n);let l=ns.dot(ol),c=is.dot(ol);if(l<=0&&c<=0)return t.copy(n);ll.subVectors(e,s);let h=ns.dot(ll),d=is.dot(ll);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ns,a);cl.subVectors(e,r);let f=ns.dot(cl),g=is.dot(cl);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(is,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return jc.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(jc,o);let p=1/(m+y+u);return a=y*p,o=u*p,t.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xr.copy(n.boundingBox)),Xr.applyMatrix4(e.matrixWorld),this.union(Xr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ks),$r.subVectors(this.max,ks),ss.subVectors(e.a,ks),rs.subVectors(e.b,ks),as.subVectors(e.c,ks),xi.subVectors(rs,ss),yi.subVectors(as,rs),Di.subVectors(ss,as);let t=[0,-xi.z,xi.y,0,-yi.z,yi.y,0,-Di.z,Di.y,xi.z,0,-xi.x,yi.z,0,-yi.x,Di.z,0,-Di.x,-xi.y,xi.x,0,-yi.y,yi.x,0,-Di.y,Di.x,0];return!fl(t,ss,rs,as,$r)||(t=[1,0,0,0,1,0,0,0,1],!fl(t,ss,rs,as,$r))?!1:(Yr.crossVectors(xi,yi),t=[Yr.x,Yr.y,Yr.z],fl(t,ss,rs,as,$r))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ti=[new D,new D,new D,new D,new D,new D,new D,new D],Rn=new D,Xr=new Vn,ss=new D,rs=new D,as=new D,xi=new D,yi=new D,Di=new D,ks=new D,$r=new D,Yr=new D,Ni=new D;function fl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ni.fromArray(i,r);let o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=e.dot(Ni),c=t.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Nt=new D,qr=new Ae,Yu=0,zn=class extends Hn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jh,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?ac(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXY(t,qr.x,qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.array)}};var js=class extends zn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var er=class extends zn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends zn{constructor(e,t,n){super(new Float32Array(e),t,n)}},qu=new Vn,zs=new D,pl=new D,xs=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);let t=zs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(pl)),this.expandByPoint(zs.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ju=0,Mn=new Tt,ml=new tn,os=new D,mn=new Vn,Hs=new Vn,Gt=new D,nn=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lu(e)?er:js)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return ml.lookAt(e),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(mn.min,Hs.min),mn.expandByPoint(Gt),Gt.addVectors(mn.max,Hs.max),mn.expandByPoint(Gt)):(mn.expandByPoint(Hs.min),mn.expandByPoint(Hs.max))}mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gt.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(e,c),Gt.add(os)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new zn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new D,l[I]=new D;let h=new D,d=new D,u=new D,f=new Ae,g=new Ae,y=new Ae,m=new D,p=new D;function _(I,C,L){c[I]=c[C]=c[L]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,C),y.fromBufferAttribute(r,L),d.sub(h),u.sub(h),g.sub(f),y.sub(f);let F=1/(g.x*y.y-y.x*g.y);isFinite(F)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(F),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(F),o[I].add(m),o[C].add(m),o[L].add(m),l[I].add(p),l[C].add(p),l[L].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,C=w.length;I<C;++I){let L=w[I],F=L.start,G=L.count;for(let R=F,O=F+G;R<O;R+=3)_(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let M=new D,A=new D,T=new D,x=new D;function b(I){T.fromBufferAttribute(s,I),x.copy(T);let C=o[I];M.copy(C),M.sub(T.multiplyScalar(T.dot(C))).normalize(),A.crossVectors(x,C);let F=A.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,F)}for(let I=0,C=n.count;I<C;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new zn(u,h,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gl=new D,Zu=new D,Ku=new Qe,Pn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gl.subVectors(n,t).cross(Zu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(gl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ku.getNormalMatrix(e),s=this.coplanarPoint(gl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qu=0,ai=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=ws,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=Bl,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ni=new D,xl=new D,Jr=new D,Zr=new D,Aa=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xl.copy(e).add(t).multiplyScalar(.5),Jr.copy(t).sub(e).normalize(),Zr.copy(this.origin).sub(xl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Jr),o=Zr.dot(this.direction),l=-Zr.dot(Jr),c=Zr.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(xl).addScaledVector(Jr,u),f}intersectSphere(e,t){if(e.radius<0)return null;ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,y=t.y-a.y,m=t.z-a.z,p=n.x-a.x,_=n.y-a.y,w=n.z-a.z,M=Math.abs(l),A=Math.abs(c),T=Math.abs(h),x,b,I,C,L,F,G,R,O,V,z,se;if(M>=A&&M>=T?(I=l,F=d,O=g,se=p,l>=0?(x=c,b=h,C=u,L=f,G=y,R=m,V=_,z=w):(x=h,b=c,C=f,L=u,G=m,R=y,V=w,z=_)):A>=T?(I=c,F=u,O=y,se=_,c>=0?(x=h,b=l,C=f,L=d,G=m,R=g,V=w,z=p):(x=l,b=h,C=d,L=f,G=g,R=m,V=p,z=w)):(I=h,F=f,O=m,se=w,h>=0?(x=l,b=c,C=d,L=u,G=g,R=y,V=p,z=_):(x=c,b=l,C=u,L=d,G=y,R=g,V=_,z=p)),I===0)return null;let B=x/I,ie=b/I,re=1/I,ne=C-B*F,Te=L-ie*F,Y=G-B*O,oe=R-ie*O,me=V-B*se,Ne=z-ie*se,he=me*oe-Ne*Y,Pe=ne*Ne-Te*me,je=Y*Te-oe*ne;if(s){if(he<0||Pe<0||je<0)return null}else if((he<0||Pe<0||je<0)&&(he>0||Pe>0||je>0))return null;let Ce=he+Pe+je;if(Ce===0)return null;let We=re*(he*F+Pe*O+je*se);return(Ce>0?We<0:We>0)?null:this.at(We/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ea=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},eh=new Tt,Ui=new Aa,Kr=new xs,th=new D,Qr=new D,jr=new D,ea=new D,yl=new D,ta=new D,nh=new D,na=new D,Xe=class extends tn{constructor(e=new nn,t=new Ea){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(yl.fromBufferAttribute(d,e),a?ta.addScaledVector(yl,h):ta.addScaledVector(yl.sub(t),h))}t.add(ta)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),Ui.copy(e.ray).recast(e.near),!(Kr.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Kr,th)===null||Ui.origin.distanceToSquared(th)>(e.far-e.near)**2))&&(eh.copy(r).invert(),Ui.copy(e.ray).applyMatrix4(eh),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ui)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,A=w;M<A;M+=3){let T=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=ia(this,p,e,n,c,h,d,T,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);s=ia(this,a,e,n,c,h,d,_,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,A=w;M<A;M+=3){let T=M,x=M+1,b=M+2;s=ia(this,p,e,n,c,h,d,T,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=m,w=m+1,M=m+2;s=ia(this,a,e,n,c,h,d,_,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ju(i,e,t,n,s,r,a,o){let l;if(e.side===hn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ti,o),l===null)return null;na.copy(o),na.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(na);return c<t.near||c>t.far?null:{distance:c,point:na.clone(),object:i}}function ia(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Qr),i.getVertexPosition(l,jr),i.getVertexPosition(c,ea);let h=ju(i,e,t,n,Qr,jr,ea,nh);if(h){let d=new D;vi.getBarycoord(nh,Qr,jr,ea,d),s&&(h.uv=vi.getInterpolatedAttribute(s,o,l,c,d,new Ae)),r&&(h.uv1=vi.getInterpolatedAttribute(r,o,l,c,d,new Ae)),a&&(h.normal=vi.getInterpolatedAttribute(a,o,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};vi.getNormal(Qr,jr,ea,u.normal),h.face=u,h.barycoord=d}return h}var Ca=class extends cn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Vt,h=Vt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fi=new xs,ef=new Ae(.5,.5),sa=new D,Mi=class{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,a=new Pn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],_=r[12],w=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,p-g,A-_).normalize(),s[1].setComponents(c+a,f+h,p+g,A+_).normalize(),s[2].setComponents(c+o,f+d,p+y,A+w).normalize(),s[3].setComponents(c-o,f-d,p-y,A-w).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,f-u,p-m,A-M).normalize();else if(s[4].setComponents(c-l,f-u,p-m,A-M).normalize(),t===Sn)s[5].setComponents(c+l,f+u,p+m,A+M).normalize();else if(t===fs)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){Fi.center.set(0,0,0);let t=ef.distanceTo(e.center);return Fi.radius=.7071067811865476+t,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sa.x=s.normal.x>0?e.max.x:e.min.x,sa.y=s.normal.y>0?e.max.y:e.min.y,sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ih=new Tt,Ra=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ih.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Mi),n[s].setFromProjectionMatrix(ih,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Mi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var tr=class extends cn{constructor(e=[],t=qi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ki=class extends cn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class extends cn{constructor(e,t,n=In,s,r,a,o=Vt,l=Vt,c,h=si,d=1){if(h!==si&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nr=class extends oi{constructor(e,t=In,n=qi,s,r,a=Vt,o=Vt,l,c=si){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ir=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bn=class i extends nn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function g(y,m,p,_,w,M,A,T,x,b,I){let C=M/x,L=A/b,F=M/2,G=A/2,R=T/2,O=x+1,V=b+1,z=0,se=0,B=new D;for(let ie=0;ie<V;ie++){let re=ie*L-G;for(let ne=0;ne<O;ne++){let Te=ne*C-F;B[y]=Te*_,B[m]=re*w,B[p]=R,c.push(B.x,B.y,B.z),B[y]=0,B[m]=0,B[p]=T>0?1:-1,h.push(B.x,B.y,B.z),d.push(ne/x),d.push(1-ie/b),z+=1}}for(let ie=0;ie<b;ie++)for(let re=0;re<x;re++){let ne=u+re+O*ie,Te=u+re+O*(ie+1),Y=u+(re+1)+O*(ie+1),oe=u+(re+1)+O*ie;l.push(ne,Te,oe),l.push(Te,Y,oe),se+=6}o.addGroup(f,se,I),f+=se,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},zi=class i extends nn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,g=n*2+r,y=s+1,m=new D,p=new D;for(let _=0;_<=g;_++){let w=0,M=0,A=0,T=0;if(_<=n){let I=_/n,C=I*Math.PI/2;M=-h-e*Math.cos(C),A=e*Math.sin(C),T=-e*Math.cos(C),w=I*d}else if(_<=n+r){let I=(_-n)/r;M=-h+I*t,A=e,T=0,w=d+I*u}else{let I=(_-n-r)/n,C=I*Math.PI/2;M=h+e*Math.sin(C),A=e*Math.cos(C),T=e*Math.sin(C),w=d+u+I*d}let x=Math.max(0,Math.min(1,w/f)),b=0;_===0?b=.5/s:_===g&&(b=-.5/s);for(let I=0;I<=s;I++){let C=I/s,L=C*Math.PI*2,F=Math.sin(L),G=Math.cos(L);p.x=-A*G,p.y=M,p.z=A*F,o.push(p.x,p.y,p.z),m.set(-A*G,T,A*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+b,x)}if(_>0){let I=(_-1)*y;for(let C=0;C<s;C++){let L=I+C,F=I+C+1,G=_*y+C,R=_*y+C+1;a.push(L,F,G),a.push(F,R,G)}}}this.setIndex(a),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Hi=class i extends nn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,h=new Ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jt=class i extends nn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,y=[],m=n/2,p=0;_(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(f,2));function _(){let M=new D,A=new D,T=0,x=(t-e)/n;for(let b=0;b<=r;b++){let I=[],C=b/r,L=C*(t-e)+e;for(let F=0;F<=s;F++){let G=F/s,R=G*l+o,O=Math.sin(R),V=Math.cos(R);A.x=L*O,A.y=-C*n+m,A.z=L*V,d.push(A.x,A.y,A.z),M.set(O,x,V).normalize(),u.push(M.x,M.y,M.z),f.push(G,1-C),I.push(g++)}y.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let C=y[I][b],L=y[I+1][b],F=y[I+1][b+1],G=y[I][b+1];(e>0||I!==0)&&(h.push(C,L,G),T+=3),(t>0||I!==r-1)&&(h.push(L,F,G),T+=3)}c.addGroup(p,T,0),p+=T}function w(M){let A=g,T=new Ae,x=new D,b=0,I=M===!0?e:t,C=M===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),g++;let L=g;for(let F=0;F<=s;F++){let R=F/s*l+o,O=Math.cos(R),V=Math.sin(R);x.x=I*V,x.y=m*C,x.z=I*O,d.push(x.x,x.y,x.z),u.push(0,C,0),T.x=O*.5+.5,T.y=V*.5*C+.5,f.push(T.x,T.y),g++}for(let F=0;F<s;F++){let G=A+F,R=L+F;M===!0?h.push(R,R+1,G):h.push(R+1,R,G),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sr=class i extends Jt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ae:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new Tt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(rt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(rt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ys=class extends xn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pa=class extends ys{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function oc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var sh=new D,rh=new D,_l=new oc,vl=new oc,Ml=new oc,_s=class extends xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(rh.subVectors(s[0],s[1]).add(s[0]),c=rh);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(sh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),_l.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,m),vl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,m),Ml.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(_l.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),vl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ml.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(_l.calc(l),vl.calc(l),Ml.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ah(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function tf(i,e){let t=1-i;return t*t*e}function nf(i,e){return 2*(1-i)*i*e}function sf(i,e){return i*i*e}function Ws(i,e,t,n){return tf(i,e)+nf(i,t)+sf(i,n)}function rf(i,e){let t=1-i;return t*t*t*e}function af(i,e){let t=1-i;return 3*t*t*i*e}function of(i,e){return 3*(1-i)*i*i*e}function lf(i,e){return i*i*i*e}function Xs(i,e,t,n,s){return rf(i,e)+af(i,t)+of(i,n)+lf(i,s)}var rr=class extends xn{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xs(e,s.x,r.x,a.x,o.x),Xs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends xn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xs(e,s.x,r.x,a.x,o.x),Xs(e,s.y,r.y,a.y,o.y),Xs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ar=class extends xn{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends xn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},or=class extends xn{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ws(e,s.x,r.x,a.x),Ws(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lr=class extends xn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ws(e,s.x,r.x,a.x),Ws(e,s.y,r.y,a.y),Ws(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cr=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(ah(o,l.x,c.x,h.x,d.x),ah(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},Da=Object.freeze({__proto__:null,ArcCurve:Pa,CatmullRomCurve3:_s,CubicBezierCurve:rr,CubicBezierCurve3:Ia,EllipseCurve:ys,LineCurve:ar,LineCurve3:La,QuadraticBezierCurve:or,QuadraticBezierCurve3:lr,SplineCurve:cr}),Na=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Da[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Da[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},hr=class extends Na{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ar(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new or(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new rr(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new cr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ys(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vs=class extends hr{constructor(e){super(e),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new hr().fromJSON(s))}return this}};function cf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=nd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=pf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return dr(r,a,t,o,l,c,0),a}function nd(i,e,t,n,s){let r;if(s===Tf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=oh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=oh(a/n|0,i[a],i[a+1],r);return r&&Ms(r,r.next)&&(fr(r),r=r.next),r}function Gi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ms(t,t.next)||Pt(t.prev,t,t.next)===0)){if(fr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function dr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&_f(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?df(i,n,s,r):hf(i)){e.push(l.i,i.i,c.i),fr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=uf(Gi(i),e),dr(i,e,t,n,s,r,2)):a===2&&ff(i,e,t,n,s,r):dr(Gi(i),e,t,n,s,r,1);break}}}function hf(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Gs(s,o,r,l,a,c,g.x,g.y)&&Pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function df(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Pt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),y=Math.max(o,l,c),m=Math.max(h,d,u),p=El(f,g,e,t,n),_=El(y,m,e,t,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=p&&M&&M.z<=_;){if(w.x>=f&&w.x<=y&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&Gs(o,h,l,d,c,u,w.x,w.y)&&Pt(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=f&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Gs(o,h,l,d,c,u,M.x,M.y)&&Pt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=y&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&Gs(o,h,l,d,c,u,w.x,w.y)&&Pt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Gs(o,h,l,d,c,u,M.x,M.y)&&Pt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function uf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ms(n,s)&&sd(n,t,t.next,s)&&ur(n,s)&&ur(s,n)&&(e.push(n.i,t.i,s.i),fr(t),fr(t.next),t=i=s),t=t.next}while(t!==i);return Gi(t)}function ff(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sf(a,o)){let l=rd(a,o);a=Gi(a,a.next),l=Gi(l,l.next),dr(a,e,t,n,s,r,0),dr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function pf(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=nd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Mf(c))}s.sort(mf);for(let r=0;r<s.length;r++)t=gf(s[r],t);return t}function mf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function gf(i,e){let t=xf(i,e);if(!t)return e;let n=rd(t,i);return Gi(n,n.next),Gi(t,t.next)}function xf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ms(i,t))return t;do{if(Ms(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&id(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);ur(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&yf(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function yf(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function _f(i,e,t,n){let s=i;do s.z===0&&(s.z=El(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vf(s)}function vf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function El(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Mf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function id(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Gs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&id(i,e,t,n,s,r,a,o)}function Sf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!bf(i,e)&&(ur(i,e)&&ur(e,i)&&wf(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||Ms(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ms(i,e){return i.x===e.x&&i.y===e.y}function sd(i,e,t,n){let s=aa(Pt(i,e,t)),r=aa(Pt(i,e,n)),a=aa(Pt(t,n,i)),o=aa(Pt(t,n,e));return!!(s!==r&&a!==o||s===0&&ra(i,t,e)||r===0&&ra(i,n,e)||a===0&&ra(t,i,n)||o===0&&ra(t,e,n))}function ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function aa(i){return i>0?1:i<0?-1:0}function bf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&sd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ur(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function wf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function rd(i,e){let t=Cl(i.i,i.x,i.y),n=Cl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function oh(i,e,t,n){let s=Cl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Rl=class{static triangulate(e,t,n=2){return cf(e,t,n)}},Oi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];lh(e),ch(n,e);let a=e.length;t.forEach(lh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,ch(n,t[l]);let o=Rl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function lh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ch(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var pr=class i extends nn{constructor(e=new vs([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Af,w,M=!1,A,T,x,b;if(p){w=p.getSpacedPoints(h),M=!0,u=!1;let K=p.isCatmullRomCurve3?p.closed:!1;A=p.computeFrenetFrames(h,K),T=new D,x=new D,b=new D}u||(m=0,f=0,g=0,y=0);let I=o.extractPoints(c),C=I.shape,L=I.holes;if(!Oi.isClockWise(C)){C=C.reverse();for(let K=0,de=L.length;K<de;K++){let J=L[K];Oi.isClockWise(J)&&(L[K]=J.reverse())}}function G(K){let J=10000000000000001e-36,Me=K[0];for(let le=1;le<=K.length;le++){let Oe=le%K.length,Se=K[Oe],Ue=Se.x-Me.x,Je=Se.y-Me.y,Ze=Ue*Ue+Je*Je,N=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(Me.x),Math.abs(Me.y)),ht=J*N*N;if(Ze<=ht){K.splice(Oe,1),le--;continue}Me=Se}}G(C),L.forEach(G);let R=L.length,O=C;for(let K=0;K<R;K++){let de=L[K];C=C.concat(de)}function V(K,de,J){return de||qe("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(de,J)}let z=C.length;function se(K,de,J){let Me,le,Oe,Se=K.x-de.x,Ue=K.y-de.y,Je=J.x-K.x,Ze=J.y-K.y,N=Se*Se+Ue*Ue,ht=Se*Ze-Ue*Je;if(Math.abs(ht)>Number.EPSILON){let Ke=Math.sqrt(N),tt=Math.sqrt(Je*Je+Ze*Ze),ye=de.x-Ue/Ke,vt=de.y+Se/Ke,Le=J.x-Ze/tt,$e=J.y+Je/tt,E=((Le-ye)*Ze-($e-vt)*Je)/(Se*Ze-Ue*Je);Me=ye+Se*E-K.x,le=vt+Ue*E-K.y;let v=Me*Me+le*le;if(v<=2)return new Ae(Me,le);Oe=Math.sqrt(v/2)}else{let Ke=!1;Se>Number.EPSILON?Je>Number.EPSILON&&(Ke=!0):Se<-Number.EPSILON?Je<-Number.EPSILON&&(Ke=!0):Math.sign(Ue)===Math.sign(Ze)&&(Ke=!0),Ke?(Me=-Ue,le=Se,Oe=Math.sqrt(N)):(Me=Se,le=Ue,Oe=Math.sqrt(N/2))}return new Ae(Me/Oe,le/Oe)}let B=[];for(let K=0,de=O.length,J=de-1,Me=K+1;K<de;K++,J++,Me++)J===de&&(J=0),Me===de&&(Me=0),B[K]=se(O[K],O[J],O[Me]);let ie=[],re,ne=B.concat();for(let K=0,de=R;K<de;K++){let J=L[K];re=[];for(let Me=0,le=J.length,Oe=le-1,Se=Me+1;Me<le;Me++,Oe++,Se++)Oe===le&&(Oe=0),Se===le&&(Se=0),re[Me]=se(J[Me],J[Oe],J[Se]);ie.push(re),ne=ne.concat(re)}let Te;if(m===0)Te=Oi.triangulateShape(O,L);else{let K=[],de=[];for(let J=0;J<m;J++){let Me=J/m,le=f*Math.cos(Me*Math.PI/2),Oe=g*Math.sin(Me*Math.PI/2)+y;for(let Se=0,Ue=O.length;Se<Ue;Se++){let Je=V(O[Se],B[Se],Oe);Pe(Je.x,Je.y,-le),Me===0&&K.push(Je)}for(let Se=0,Ue=R;Se<Ue;Se++){let Je=L[Se];re=ie[Se];let Ze=[];for(let N=0,ht=Je.length;N<ht;N++){let Ke=V(Je[N],re[N],Oe);Pe(Ke.x,Ke.y,-le),Me===0&&Ze.push(Ke)}Me===0&&de.push(Ze)}}Te=Oi.triangulateShape(K,de)}let Y=Te.length,oe=g+y;for(let K=0;K<z;K++){let de=u?V(C[K],ne[K],oe):C[K];M?(x.copy(A.normals[0]).multiplyScalar(de.x),T.copy(A.binormals[0]).multiplyScalar(de.y),b.copy(w[0]).add(x).add(T),Pe(b.x,b.y,b.z)):Pe(de.x,de.y,0)}for(let K=1;K<=h;K++)for(let de=0;de<z;de++){let J=u?V(C[de],ne[de],oe):C[de];M?(x.copy(A.normals[K]).multiplyScalar(J.x),T.copy(A.binormals[K]).multiplyScalar(J.y),b.copy(w[K]).add(x).add(T),Pe(b.x,b.y,b.z)):Pe(J.x,J.y,d/h*K)}for(let K=m-1;K>=0;K--){let de=K/m,J=f*Math.cos(de*Math.PI/2),Me=g*Math.sin(de*Math.PI/2)+y;for(let le=0,Oe=O.length;le<Oe;le++){let Se=V(O[le],B[le],Me);Pe(Se.x,Se.y,d+J)}for(let le=0,Oe=L.length;le<Oe;le++){let Se=L[le];re=ie[le];for(let Ue=0,Je=Se.length;Ue<Je;Ue++){let Ze=V(Se[Ue],re[Ue],Me);M?Pe(Ze.x,Ze.y+w[h-1].y,w[h-1].x+J):Pe(Ze.x,Ze.y,d+J)}}}me(),Ne();function me(){let K=s.length/3;if(u){let de=0,J=z*de;for(let Me=0;Me<Y;Me++){let le=Te[Me];je(le[2]+J,le[1]+J,le[0]+J)}de=h+m*2,J=z*de;for(let Me=0;Me<Y;Me++){let le=Te[Me];je(le[0]+J,le[1]+J,le[2]+J)}}else{for(let de=0;de<Y;de++){let J=Te[de];je(J[2],J[1],J[0])}for(let de=0;de<Y;de++){let J=Te[de];je(J[0]+z*h,J[1]+z*h,J[2]+z*h)}}n.addGroup(K,s.length/3-K,0)}function Ne(){let K=s.length/3,de=0;he(O,de),de+=O.length;for(let J=0,Me=L.length;J<Me;J++){let le=L[J];he(le,de),de+=le.length}n.addGroup(K,s.length/3-K,1)}function he(K,de){let J=K.length;for(;--J>=0;){let Me=J,le=J-1;le<0&&(le=K.length-1);for(let Oe=0,Se=h+m*2;Oe<Se;Oe++){let Ue=z*Oe,Je=z*(Oe+1),Ze=de+Me+Ue,N=de+le+Ue,ht=de+le+Je,Ke=de+Me+Je;Ce(Ze,N,ht,Ke)}}}function Pe(K,de,J){l.push(K),l.push(de),l.push(J)}function je(K,de,J){We(K),We(de),We(J);let Me=s.length/3,le=_.generateTopUV(n,s,Me-3,Me-2,Me-1);ze(le[0]),ze(le[1]),ze(le[2])}function Ce(K,de,J,Me){We(K),We(de),We(Me),We(de),We(J),We(Me);let le=s.length/3,Oe=_.generateSideWallUV(n,s,le-6,le-3,le-2,le-1);ze(Oe[0]),ze(Oe[1]),ze(Oe[3]),ze(Oe[1]),ze(Oe[2]),ze(Oe[3])}function We(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function ze(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ef(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Da[s.type]().fromJSON(s)),new i(n,e.options)}},Af={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ae(r,a),new Ae(o,l),new Ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ae(a,1-l),new Ae(c,1-d),new Ae(u,1-g),new Ae(y,1-p)]:[new Ae(o,1-l),new Ae(h,1-d),new Ae(f,1-g),new Ae(m,1-p)]}};function Ef(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var li=class i extends nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let _=p*u-a;for(let w=0;w<c;w++){let M=w*d-r;g.push(M,-_,0),y.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let w=_+c*p,M=_+c*(p+1),A=_+1+c*(p+1),T=_+1+c*p;f.push(w,M,T),f.push(M,A,T)}this.setIndex(f),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(y,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Vi=class i extends nn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new D,u=new D,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let _=[],w=p/n,M=a+w*o,A=e*Math.cos(M),T=Math.sqrt(e*e-A*A),x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let I=b/t,C=s+I*r;d.x=-T*Math.cos(C),d.y=A,d.z=T*Math.sin(C),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(I+x,1-w),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let w=h[p][_+1],M=h[p][_],A=h[p+1][_],T=h[p+1][_+1];(p!==0||a>0)&&f.push(w,M,T),(p!==n-1||l<Math.PI)&&f.push(M,A,T)}this.setIndex(f),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(y,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wn=class i extends nn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new D,f=new D,g=new D;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let p=0;p<=s;p++){let _=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,w=(s+1)*(y-1)+m,M=(s+1)*y+m;l.push(p,_,M),l.push(_,w,M)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},mr=class i extends nn{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],d=new D,u=new D,f=new D,g=new D,y=new D,m=new D,p=new D;for(let w=0;w<=n;++w){let M=w/n*r*Math.PI*2;_(M,r,a,e,f),_(M+.01,r,a,e,g),m.subVectors(g,f),p.addVectors(g,f),y.crossVectors(m,p),p.crossVectors(y,m),y.normalize(),p.normalize();for(let A=0;A<=s;++A){let T=A/s*Math.PI*2,x=-t*Math.cos(T),b=t*Math.sin(T);d.x=f.x+(x*p.x+b*y.x),d.y=f.y+(x*p.y+b*y.y),d.z=f.z+(x*p.z+b*y.z),l.push(d.x,d.y,d.z),u.subVectors(d,f).normalize(),c.push(u.x,u.y,u.z),h.push(w/n),h.push(A/s)}}for(let w=1;w<=n;w++)for(let M=1;M<=s;M++){let A=(s+1)*(w-1)+(M-1),T=(s+1)*w+(M-1),x=(s+1)*w+M,b=(s+1)*(w-1)+M;o.push(A,T,b),o.push(T,x,b)}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2));function _(w,M,A,T,x){let b=Math.cos(w),I=Math.sin(w),C=A/M*w,L=Math.cos(C);x.x=T*(2+L)*.5*b,x.y=T*(2+L)*I*.5,x.z=T*Math.sin(C)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},gr=class i extends nn{constructor(e=new lr(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new Ae,h=new D,d=[],u=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(f,2));function y(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),_(),p()}function m(w){h=e.getPointAt(w/t,h);let M=a.normals[w],A=a.binormals[w];for(let T=0;T<=s;T++){let x=T/s*Math.PI*2,b=Math.sin(x),I=-Math.cos(x);l.x=I*M.x+b*A.x,l.y=I*M.y+b*A.y,l.z=I*M.z+b*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=t;w++)for(let M=1;M<=s;M++){let A=(s+1)*(w-1)+(M-1),T=(s+1)*w+(M-1),x=(s+1)*w+M,b=(s+1)*(w-1)+M;g.push(A,T,b),g.push(T,x,b)}}function _(){for(let w=0;w<=t;w++)for(let M=0;M<=s;M++)c.x=w/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Da[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var xr=class extends ai{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new it(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Zi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(hh(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(hh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=Zi(i[t]);for(let s in n)e[s]=n[s]}return e}function hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var ad={clone:Zi,merge:sn},Rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rf,this.fragmentShader=Pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=Cf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ua=class extends Xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ot=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Fa=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oa=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ls(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Si=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ba=class extends Si{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tl:r=e,o=2*t-n;break;case Al:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tl:a=e,l=2*n-t;break;case Al:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,_=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,w=(-1-f)*m+(1.5+f)*y+.5*g,M=f*m-f*y;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+_*a[c+A]+w*a[l+A]+M*a[d+A];return r}},ka=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},za=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ha=class extends Si{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),y=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let y=a[c+g],m=a[l+g],p=f*u+g*2,_=d[p],w=d[p+1],M=e*u+g*2,A=h[M],T=h[M+1],x=Lf(n,t,_,A,s);r[g]=od(x,y,w,T,m)}return r}};function od(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function If(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Lf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=od(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=If(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ls(t,this.TimeBufferType),this.values=ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ls(e.times,Array),values:ls(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),oa(e.settings)&&(n.settings={inTangents:ls(e.settings.inTangents,Array),outTangents:ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ha(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case Ma:t=this.InterpolantFactoryMethodLinear;break;case ha:t=this.InterpolantFactoryMethodSmooth;break;case bl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return ha;case this.InterpolantFactoryMethodBezier:return bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;oa(this.settings)&&(dh(this.settings.inTangents,e),dh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;oa(this.settings)&&(uh(this.settings.inTangents,e),uh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Du(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function dh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function uh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Ma;var bi=class extends yn{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=$s;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Ga.prototype.ValueTypeName="color";var Va=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="number";var Wa=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},yr=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}};yr.prototype.ValueTypeName="quaternion";yr.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends yn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=$s;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Xa.prototype.ValueTypeName="vector";var $a=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ld=new $a,Ya=class{constructor(e){this.manager=e!==void 0?e:ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=class extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Wi=class extends _r{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sl=new Tt,fh=new D,ph=new D,qa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fh.setFromMatrixPosition(e.matrixWorld),t.position.copy(fh),ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ph),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===fs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},la=new D,ca=new Gn,Bn=new D,vr=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(la,ca,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(la,ca,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_i=new D,mh=new Ae,gh=new Ae,on=class extends vr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(Qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,mh,gh),t.subVectors(gh,mh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Xi=class extends vr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pl=class extends qa{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$n=class extends _r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Pl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var cs=-90,hs=1,Ss=class extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(cs,hs,e,t);s.layers=this.layers,this.add(s);let r=new on(cs,hs,e,t);r.layers=this.layers,this.add(r);let a=new on(cs,hs,e,t);a.layers=this.layers,this.add(a);let o=new on(cs,hs,e,t);o.layers=this.layers,this.add(o);let l=new on(cs,hs,e,t);l.layers=this.layers,this.add(l);let c=new on(cs,hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ja=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cc="\\[\\]\\.:\\/",Df=new RegExp("["+cc+"]","g"),hc="[^"+cc+"]",Nf="[^"+cc.replace("\\.","")+"]",Uf=/((?:WC+[\/:])*)/.source.replace("WC",hc),Ff=/(WCOD+)?/.source.replace("WCOD",Nf),Of=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),Bf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),kf=new RegExp("^"+Uf+Ff+Of+Bf+"$"),zf=["material","materials","bones","map"],Il=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Df,"")}static parseTrackName(e){let t=kf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Il;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $y=new Float32Array(1);var gc=class gc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};gc.prototype.isMatrix2=!0;var Ll=gc;function dc(i,e,t,n){let s=Hf(n);switch(t){case Ql:return i*e;case ec:return i*e/s.components*s.byteLength;case io:return i*e/s.components*s.byteLength;case Ai:return i*e*2/s.components*s.byteLength;case so:return i*e*2/s.components*s.byteLength;case jl:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case ro:return i*e*4/s.components*s.byteLength;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wr:case Tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oo:case co:return Math.max(i,16)*Math.max(e,8)/4;case ao:case lo:return Math.max(i,8)*Math.max(e,8)/2;case ho:case uo:case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fo:case Ar:case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _o:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Io:case Lo:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*16;case No:case Uo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Er:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hf(i){switch(i){case fn:case ql:return{byteLength:1,components:1};case As:case Jl:case Dn:return{byteLength:2,components:1};case to:case no:return{byteLength:2,components:4};case In:case eo:case Ln:return{byteLength:4,components:1};case Zl:case Kl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Pd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Vf(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xf=`#ifdef USE_ALPHAHASH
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
#endif`,$f=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zf=`#ifdef USE_AOMAP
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
#endif`,Kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qf=`#ifdef USE_BATCHING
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
#endif`,jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ip=`#ifdef USE_IRIDESCENCE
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
#endif`,sp=`#ifdef USE_BUMPMAP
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fp=`#define PI 3.141592653589793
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
} // validated`,pp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Up=`#ifdef USE_ENVMAP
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
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zp=`PhysicalMaterial material;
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
#endif`,Hp=`uniform sampler2D dfgLUT;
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
}`,Gp=`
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jp=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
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
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cm=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`uniform float backgroundBlurriness;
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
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
}`,Zm=`#if DEPTH_PACKING == 3200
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
}`,Km=`#define DISTANCE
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
}`,Qm=`#define DISTANCE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#define LAMBERT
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
}`,a0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,h0=`#define NORMAL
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
}`,d0=`#define PHONG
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
}`,u0=`#define PHONG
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
}`,f0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,x0=`uniform float size;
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
}`,y0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,v0=`uniform vec3 color;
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
}`,M0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Wf,alphahash_pars_fragment:Xf,alphamap_fragment:$f,alphamap_pars_fragment:Yf,alphatest_fragment:qf,alphatest_pars_fragment:Jf,aomap_fragment:Zf,aomap_pars_fragment:Kf,batching_pars_vertex:Qf,batching_vertex:jf,begin_vertex:ep,beginnormal_vertex:tp,bsdfs:np,iridescence_fragment:ip,bumpmap_pars_fragment:sp,clipping_planes_fragment:rp,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:op,clipping_planes_vertex:lp,color_fragment:cp,color_pars_fragment:hp,color_pars_vertex:dp,color_vertex:up,common:fp,defaultnormal_vertex:pp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:xp,emissivemap_pars_fragment:yp,colorspace_fragment:_p,colorspace_pars_fragment:vp,envmap_fragment:Mp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:bp,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Up,envmap_vertex:Tp,fog_vertex:Ap,fog_pars_vertex:Ep,fog_fragment:Cp,fog_pars_fragment:Rp,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Dp,lights_pars_begin:Np,lights_toon_fragment:Fp,lights_toon_pars_fragment:Op,lights_phong_fragment:Bp,lights_phong_pars_fragment:kp,lights_physical_fragment:zp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Gp,lights_fragment_maps:Vp,lights_fragment_end:Wp,lightprobes_pars_fragment:Xp,logdepthbuf_fragment:$p,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Jp,map_fragment:Zp,map_pars_fragment:Kp,map_particle_fragment:Qp,map_particle_pars_fragment:jp,metalnessmap_fragment:em,metalnessmap_pars_fragment:tm,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:sm,morphtarget_pars_vertex:rm,morphtarget_vertex:am,normal_fragment_begin:om,normal_fragment_maps:lm,normal_pars_fragment:cm,normal_pars_vertex:hm,normal_vertex:dm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:xm,packing:ym,premultiplied_alpha_fragment:_m,project_vertex:vm,dithering_fragment:Mm,dithering_pars_fragment:Sm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:Am,shadowmap_vertex:Em,shadowmask_pars_fragment:Cm,skinbase_vertex:Rm,skinning_pars_vertex:Pm,skinning_vertex:Im,skinnormal_vertex:Lm,specularmap_fragment:Dm,specularmap_pars_fragment:Nm,tonemapping_fragment:Um,tonemapping_pars_fragment:Fm,transmission_fragment:Om,transmission_pars_fragment:Bm,uv_pars_fragment:km,uv_pars_vertex:zm,uv_vertex:Hm,worldpos_vertex:Gm,background_vert:Vm,background_frag:Wm,backgroundCube_vert:Xm,backgroundCube_frag:$m,cube_vert:Ym,cube_frag:qm,depth_vert:Jm,depth_frag:Zm,distance_vert:Km,distance_frag:Qm,equirect_vert:jm,equirect_frag:e0,linedashed_vert:t0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:s0,meshlambert_vert:r0,meshlambert_frag:a0,meshmatcap_vert:o0,meshmatcap_frag:l0,meshnormal_vert:c0,meshnormal_frag:h0,meshphong_vert:d0,meshphong_frag:u0,meshphysical_vert:f0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:x0,points_frag:y0,shadow_vert:_0,shadow_frag:v0,sprite_vert:M0,sprite_frag:S0},Ee={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Jn={basic:{uniforms:sn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:sn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:sn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:sn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:sn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:sn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:sn([Ee.points,Ee.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:sn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:sn([Ee.common,Ee.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:sn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:sn([Ee.sprite,Ee.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:sn([Ee.common,Ee.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:sn([Ee.lights,Ee.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Jn.physical={uniforms:sn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Bo={r:0,b:0,g:0},b0=new Tt,Id=new Qe;Id.set(-1,0,0,0,1,0,0,0,1);function w0(i,e,t,n,s,r){let a=new it(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let M=_.backgroundBlurriness>0;w=e.get(w,M)}return w}function g(_){let w=!1,M=f(_);M===null?m(a,o):M&&M.isColor&&(m(M,1),w=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,w){let M=f(w);M&&M.isCubeTexture?(c===void 0&&(c=new Xe(new bn(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Zi(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Id),c.material.toneMapped=lt.getTransfer(M.colorSpace)!==gt,(h!==M||d!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Xe(new li(2,2),new Xn({name:"BackgroundMaterial",uniforms:Zi(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=lt.getTransfer(M.colorSpace)!==gt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,w){_.getRGB(Bo,lc(i)),t.buffers.color.setClear(Bo.r,Bo.g,Bo.b,w,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,w=1){a.set(_),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:g,addToRenderList:y,dispose:p}}function T0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,F,G,R,O){let V=!1,z=d(L,R,G,F);r!==z&&(r=z,c(r.object)),V=f(L,R,G,O),V&&g(L,R,G,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(L,F,G,R),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,F,G,R){let O=R.wireframe===!0,V=n[F.id];V===void 0&&(V={},n[F.id]=V);let z=L.isInstancedMesh===!0?L.id:0,se=V[z];se===void 0&&(se={},V[z]=se);let B=se[G.id];B===void 0&&(B={},se[G.id]=B);let ie=B[O];return ie===void 0&&(ie=u(l()),B[O]=ie),ie}function u(L){let F=[],G=[],R=[];for(let O=0;O<t;O++)F[O]=0,G[O]=0,R[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:R,object:L,attributes:{},index:null}}function f(L,F,G,R){let O=r.attributes,V=F.attributes,z=0,se=G.getAttributes();for(let B in se)if(se[B].location>=0){let re=O[B],ne=V[B];if(ne===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor)),re===void 0||re.attribute!==ne||ne&&re.data!==ne.data)return!0;z++}return r.attributesNum!==z||r.index!==R}function g(L,F,G,R){let O={},V=F.attributes,z=0,se=G.getAttributes();for(let B in se)if(se[B].location>=0){let re=V[B];re===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(re=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(re=L.instanceColor));let ne={};ne.attribute=re,re&&re.data&&(ne.data=re.data),O[B]=ne,z++}r.attributes=O,r.attributesNum=z,r.index=R}function y(){let L=r.newAttributes;for(let F=0,G=L.length;F<G;F++)L[F]=0}function m(L){p(L,0)}function p(L,F){let G=r.newAttributes,R=r.enabledAttributes,O=r.attributeDivisors;G[L]=1,R[L]===0&&(i.enableVertexAttribArray(L),R[L]=1),O[L]!==F&&(i.vertexAttribDivisor(L,F),O[L]=F)}function _(){let L=r.newAttributes,F=r.enabledAttributes;for(let G=0,R=F.length;G<R;G++)F[G]!==L[G]&&(i.disableVertexAttribArray(G),F[G]=0)}function w(L,F,G,R,O,V,z){z===!0?i.vertexAttribIPointer(L,F,G,O,V):i.vertexAttribPointer(L,F,G,R,O,V)}function M(L,F,G,R){y();let O=R.attributes,V=G.getAttributes(),z=F.defaultAttributeValues;for(let se in V){let B=V[se];if(B.location>=0){let ie=O[se];if(ie===void 0&&(se==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),se==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor)),ie!==void 0){let re=ie.normalized,ne=ie.itemSize,Te=e.get(ie);if(Te===void 0)continue;let Y=Te.buffer,oe=Te.type,me=Te.bytesPerElement,Ne=oe===i.INT||oe===i.UNSIGNED_INT||ie.gpuType===eo;if(ie.isInterleavedBufferAttribute){let he=ie.data,Pe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,je=ie.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ce=0;Ce<B.locationSize;Ce++)p(B.location+Ce,he.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ce=0;Ce<B.locationSize;Ce++)m(B.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Ce=0;Ce<B.locationSize;Ce++)w(B.location+Ce,ne/B.locationSize,oe,re,Pe*me,(je+ne/B.locationSize*Ce)*me,Ne)}else{if(ie.isInstancedBufferAttribute){for(let he=0;he<B.locationSize;he++)p(B.location+he,ie.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let he=0;he<B.locationSize;he++)m(B.location+he);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let he=0;he<B.locationSize;he++)w(B.location+he,ne/B.locationSize,oe,re,ne*me,ne/B.locationSize*he*me,Ne)}}else if(z!==void 0){let re=z[se];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(B.location,re);break;case 3:i.vertexAttrib3fv(B.location,re);break;case 4:i.vertexAttrib4fv(B.location,re);break;default:i.vertexAttrib1fv(B.location,re)}}}}_()}function A(){I();for(let L in n){let F=n[L];for(let G in F){let R=F[G];for(let O in R){let V=R[O];for(let z in V)h(V[z].object),delete V[z];delete R[O]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let G in F){let R=F[G];for(let O in R){let V=R[O];for(let z in V)h(V[z].object),delete V[z];delete R[O]}}delete n[L.id]}function x(L){for(let F in n){let G=n[F];for(let R in G){let O=G[R];if(O[L.id]===void 0)continue;let V=O[L.id];for(let z in V)h(V[z].object),delete V[z];delete O[L.id]}}}function b(L){for(let F in n){let G=n[F],R=L.isInstancedMesh===!0?L.id:0,O=G[R];if(O!==void 0){for(let V in O){let z=O[V];for(let se in z)h(z[se].object),delete z[se];delete O[V]}delete G[R],Object.keys(G).length===0&&delete n[F]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function A0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function E0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Nn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==fn&&x!==Ln&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:A,samples:T}}function C0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Pn,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,w=_*4,M=p.clippingState||null;l.value=M,M=h(g,u,w,f);for(let A=0;A!==w;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,M=f;w!==y;++w,M+=4)a.copy(d[w]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Pr=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new tr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bn(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:$i});r.uniforms.tEquirect.value=t;let a=new Xe(s,r),o=t.minFilter;return t.minFilter===hi&&(t.minFilter=ln),new Ss(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},cd=256,R0=3,P0=20,Ld=256,Dd=16,I0=3,L0=new D,D0=new it,zo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ss(1,10,null),this._boxMesh=new Xe(new bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=L0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(D0));let m=new Ss(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cd,ed(e))}_fromTexture(e,t){e.mapping===qi||e.mapping===Ts?this._setSize(e.image.length===0?cd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hd(e,!1,!1),n=Math.log2(e)-R0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qi||e.mapping===Ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=N0(),this._integrationMaterial=U0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Dd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-I0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ld*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=F0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function hd(i,e,t){return new Pr(i,{minFilter:hi,generateMipmaps:e,type:Dn,colorSpace:Ys,depthBuffer:t})}function Ir(i,e,t){return new Xn({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:hn,blending:$i,depthTest:!1,depthWrite:!1})}function N0(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ld}u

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
	`)}function U0(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dd}},`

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
	`)}function F0(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P0}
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
	`)}function dd(){return Ir("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ud(){return Ir("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function O0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ka||f===Qa)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Pr(g.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Ka||f===Qa,y=f===qi||f===Ts;if(g||y){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new zo(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return g&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new zo(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Ka?u.mapping=qi:f===Qa&&(u.mapping=Ts),u}function l(u){let f=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function B0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vs("WebGLRenderer: "+n+" extension not supported."),s}}}function k0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function d(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=y!==null?y.array.length:m.array.length/3-1,w=m.count>=65535?er:js,M=new w(Math.ceil(_/3)*6,1),A=M.array;if(y!==null){let x=y.array;p=y.version;for(let b=0,I=0;b<_;b+=3){let C=x[b+0],L=x[b+1],F=x[b+2];A[I++]=C,A[I++]=L,A[I++]=L,A[I++]=F,A[I++]=F,A[I++]=C}}else{p=m.version;for(let x=0,b=0;x<_;x+=3){let I=x+0,C=x+1,L=x+2;A[b++]=I,A[b++]=C,A[b++]=C,A[b++]=L,A[b++]=L,A[b++]=I}}M.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,M)}function u(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function z0(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=u[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function H0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function G0(i,e,t){let n=new WeakMap,s=new Et;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let M=o.attributes.position.count*w,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*A*4*d),x=new Zs(T,M,A,d);x.type=Ln,x.needsUpdate=!0;let b=w*4;for(let C=0;C<d;C++){let L=m[C],F=p[C],G=_[C],R=M*A*4*C;for(let O=0;O<L.count;O++){let V=O*b;f===!0&&(s.fromBufferAttribute(L,O),T[R+V+0]=s.x,T[R+V+1]=s.y,T[R+V+2]=s.z,T[R+V+3]=0),g===!0&&(s.fromBufferAttribute(F,O),T[R+V+4]=s.x,T[R+V+5]=s.y,T[R+V+6]=s.z,T[R+V+7]=0),y===!0&&(s.fromBufferAttribute(G,O),T[R+V+8]=s.x,T[R+V+9]=s.y,T[R+V+10]=s.z,T[R+V+11]=G.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new Ae(M,A)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function V0(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var W0={[zl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Gl]:"CINEON_TONE_MAPPING",[Vl]:"ACES_FILMIC_TONE_MAPPING",[Xl]:"AGX_TONE_MAPPING",[$l]:"NEUTRAL_TONE_MAPPING",[Wl]:"CUSTOM_TONE_MAPPING"};function X0(i,e,t,n,s,r){let a=new gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new nn;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));let d=new Ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xe(h,d),f=new Xi(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,_=null,w=[],M=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),l!==null&&l.setSize(A,T);for(let x=0;x<w.length;x++){let b=w[x];b.setSize&&b.setSize(A,T)}},this.setEffects=function(A){w=A,M=w.length>0&&w[0].isRenderPass===!0;let T=a.width,x=a.height;w.length>0&&o===null&&(o=new gn(T,x,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(T,x,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&w.some(I=>I.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new oi(T,x),r===!0&&(c.format=di,c.type=Ji)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let I=0;I<w.length;I++){let C=w[I];C.setSize&&C.setSize(T,x),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,T){if(m||A.toneMapping===Yn&&w.length===0)return!1;if(_=T,T!==null){let x=T.width,b=T.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return M===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=Yn,!0},this.hasRenderPass=function(){return M},this.end=function(A,T){A.toneMapping=p,m=!0;let x=a,b=o;for(let I=0;I<w.length;I++){let C=w[I];C.enabled!==!1&&(C.render(A,b,x,T),C.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(g!==A.outputColorSpace||y!==A.toneMapping){g=A.outputColorSpace,y=A.toneMapping,d.defines={},lt.getTransfer(g)===gt&&(d.defines.SRGB_TRANSFER="");let I=W0[y];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(_),A.render(u,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Nd=new cn,Ud=new oi(1,1),Fd=new nr(1),Od=new Zs,Bd=new Ta,kd=new tr,fd=[],pd=[],md=new Float32Array(16),gd=new Float32Array(9),xd=new Float32Array(4);function Ps(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=fd[s];if(r===void 0&&(r=new Float32Array(s),fd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ho(i,e){let t=pd[e];t===void 0&&(t=new Int32Array(e),pd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function Z0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;xd.set(n),i.uniformMatrix2fv(this.addr,!1,xd),kt(t,n)}}function K0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;gd.set(n),i.uniformMatrix3fv(this.addr,!1,gd),kt(t,n)}}function Q0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;md.set(n),i.uniformMatrix4fv(this.addr,!1,md),kt(t,n)}}function j0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Go(i){return i.version===0&&(i.compareFunction=ic,i.needsUpdate=!0),i}function og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Go(Ud):r=Nd,t.setTexture2D(e||r,s)}function lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bd,s)}function cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Go(Fd):r=kd,t.setTextureCube(e||r,s)}function hg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Od,s)}function dg(i){switch(i){case 5126:return $0;case 35664:return Y0;case 35665:return q0;case 35666:return J0;case 35674:return Z0;case 35675:return K0;case 35676:return Q0;case 5124:case 35670:return j0;case 35667:case 35671:return eg;case 35668:case 35672:return tg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}function ug(i,e){i.uniform1fv(this.addr,e)}function fg(i,e){let t=Ps(e,this.size,2);i.uniform2fv(this.addr,t)}function pg(i,e){let t=Ps(e,this.size,3);i.uniform3fv(this.addr,t)}function mg(i,e){let t=Ps(e,this.size,4);i.uniform4fv(this.addr,t)}function gg(i,e){let t=Ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xg(i,e){let t=Ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yg(i,e){let t=Ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _g(i,e){i.uniform1iv(this.addr,e)}function vg(i,e){i.uniform2iv(this.addr,e)}function Mg(i,e){i.uniform3iv(this.addr,e)}function Sg(i,e){i.uniform4iv(this.addr,e)}function bg(i,e){i.uniform1uiv(this.addr,e)}function wg(i,e){i.uniform2uiv(this.addr,e)}function Tg(i,e){i.uniform3uiv(this.addr,e)}function Ag(i,e){i.uniform4uiv(this.addr,e)}function Eg(i,e,t){let n=this.cache,s=e.length,r=Ho(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Go(Ud):a=Nd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Cg(i,e,t){let n=this.cache,s=e.length,r=Ho(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Bd,r[a])}function Rg(i,e,t){let n=this.cache,s=e.length,r=Ho(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Go(Fd):a=kd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Pg(i,e,t){let n=this.cache,s=e.length,r=Ho(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Od,r[a])}function Ig(i){switch(i){case 5126:return ug;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return xg;case 35676:return yg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return Mg;case 35669:case 35673:return Sg;case 5125:return bg;case 36294:return wg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Pg}}var _c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dg(t.type)}},vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ig(t.type)}},Mc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},xc=/(\w+)(\])?(\[|\.)?/g;function yd(i,e){i.seq.push(e),i.map[e.id]=e}function Lg(i,e,t){let n=i.name,s=n.length;for(xc.lastIndex=0;;){let r=xc.exec(n),a=xc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yd(t,c===void 0?new _c(o,i,e):new vc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Mc(o),yd(t,d)),t=d}}}var Cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Lg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function _d(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Dg=37297,Ng=0;function Ug(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var vd=new Qe;function Fg(i){lt._getMatrix(vd,lt.workingColorSpace,i);let e=`mat3( ${vd.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case qs:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Md(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ug(i.getShaderSource(e),o)}else return r}function Og(i,e){let t=Fg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bg={[zl]:"Linear",[Hl]:"Reinhard",[Gl]:"Cineon",[Vl]:"ACESFilmic",[Xl]:"AgX",[$l]:"Neutral",[Wl]:"Custom"};function kg(i,e){let t=Bg[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ko=new D;function zg(){lt.getLuminanceCoefficients(ko);let i=ko.x.toFixed(4),e=ko.y.toFixed(4),t=ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function Gg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Rr(i){return i!==""}function Sd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(i){return i.replace(Wg,Xg)}function Xg(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sc(t)}var $g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wd(i){return i.replace($g,Yg)}function Yg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Td(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var qg={[ci]:"SHADOWMAP_TYPE_PCF",[bs]:"SHADOWMAP_TYPE_VSM"};function Jg(i){return qg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zg={[Ts]:"ENVMAP_MODE_REFRACTION"};function Kg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qg={[kl]:"ENVMAP_BLENDING_MULTIPLY",[Bh]:"ENVMAP_BLENDING_MIX",[kh]:"ENVMAP_BLENDING_ADD"};function jg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qg[i.combine]||"ENVMAP_BLENDING_NONE"}function ex(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Jg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Kg(t),d=jg(t),u=Hg(t),f=Gg(r),g=s.createProgram(),y,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Rr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Rr).join(`
`),m.length>0&&(m+=`
`)):(y=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),m=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?st.tonemapping_pars_fragment:"",t.toneMapping!==Yn?kg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Og("linearToOutputTexel",t.outputColorSpace),zg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Sc(a),a=Sd(a,t),a=bd(a,t),o=Sc(o),o=Sd(o,t),o=bd(o,t),a=wd(a),o=wd(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+y+a,w=p+m+o,M=_d(s,s.VERTEX_SHADER,_),A=_d(s,s.FRAGMENT_SHADER,w);s.attachShader(g,M),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(M)||"",G=s.getShaderInfoLog(A)||"",R=L.trim(),O=F.trim(),V=G.trim(),z=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,A);else{let B=Md(s,M,"vertex"),ie=Md(s,A,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+B+`
`+ie)}else R!==""?Ye("WebGLProgram: Program Info Log:",R):(O===""||V==="")&&(se=!1);se&&(C.diagnostics={runnable:z,programLog:R,vertexShader:{log:O,prefix:y},fragmentShader:{log:V,prefix:m}})}s.deleteShader(M),s.deleteShader(A),x=new Cs(s,g),b=Vg(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Dg)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ng++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var tx=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wc(e),t.set(e,n)),n}},wc=class{constructor(e){this.id=tx++,this.code=e,this.usedTimes=0}};function nx(i){return i===Ai||i===Ar||i===Er}function ix(i,e,t,n,s,r){let a=new Ks,o=new bc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,I,C,L,F){let G=C.fog,R=L.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=e.get(x.envMap||O,V),se=u[x.type],B=n.precision;x.precision!==null&&(B=n.getMaxPrecision(x.precision),B!==x.precision&&Ye("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let ie=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,re=ie!==void 0?ie.length:0,ne=0;R.morphAttributes.position!==void 0&&(ne=1),R.morphAttributes.normal!==void 0&&(ne=2),R.morphAttributes.color!==void 0&&(ne=3);let Te,Y,oe,me;if(se){let ce=Jn[se];Te=ce.vertexShader,Y=ce.fragmentShader}else{Te=x.vertexShader,Y=x.fragmentShader;let ce=o.getVertexShaderStage(x),nt=o.getFragmentShaderStage(x);o.update(x,ce,nt),oe=ce.id,me=nt.id}let Ne=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),Pe=L.isInstancedMesh===!0,je=L.isBatchedMesh===!0,Ce=!!x.map,We=!!x.matcap,ze=!!z,K=ze&&z.isPMREMTexture===!0,de=!!x.aoMap,J=!!x.lightMap,Me=!!x.bumpMap&&x.wireframe===!1,le=!!x.normalMap,Oe=!!x.displacementMap,Se=!!x.emissiveMap,Ue=!!x.metalnessMap,Je=!!x.roughnessMap,Ze=x.anisotropy>0,N=x.clearcoat>0,ht=x.diffuseRoughness>0,Ke=x.dispersion>0,tt=x.retroreflectivity>0,ye=x.iridescence>0,vt=x.sheen>0,Le=x.transmission>0,$e=Ze&&!!x.anisotropyMap,E=N&&!!x.clearcoatMap,v=N&&!!x.clearcoatNormalMap,k=N&&!!x.clearcoatRoughnessMap,ae=ht&&!!x.diffuseRoughnessMap,j=ye&&!!x.iridescenceMap,ue=ye&&!!x.iridescenceThicknessMap,ve=vt&&!!x.sheenColorMap,Q=vt&&!!x.sheenRoughnessMap,ee=!!x.specularMap,_e=!!x.specularColorMap,P=!!x.specularIntensityMap,te=Le&&!!x.transmissionMap,Z=Le&&!!x.thicknessMap,fe=!!x.gradientMap,pe=!!x.alphaMap,xe=x.alphaTest>0,He=!!x.alphaHash,$=!!x.extensions,X=Yn;x.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(X=i.toneMapping);let ge=K?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ie={shaderID:se,shaderType:x.type,shaderName:x.name,vertexShader:Te,fragmentShader:Y,defines:x.defines,customVertexShaderID:oe,customFragmentShaderID:me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:je,batchingColor:je&&L._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&L.instanceColor!==null,instancingMorph:Pe&&L.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ce,matcap:We,envMap:ze,envMapMode:ze&&z.mapping,envMapPMREM:K,envMapMaxLod:K?ge.length-1:null,envMapSize:K?ge[0].width:null,aoMap:de,lightMap:J,bumpMap:Me,normalMap:le,displacementMap:Oe,emissiveMap:Se,normalMapObjectSpace:le&&x.normalMapType===Gh,normalMapTangentSpace:le&&x.normalMapType===Oo,packedNormalMap:le&&x.normalMapType===Oo&&nx(x.normalMap.format),metalnessMap:Ue,roughnessMap:Je,anisotropy:Ze,anisotropyMap:$e,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:ht,diffuseRoughnessMap:ae,dispersion:Ke,retroreflection:tt,iridescence:ye,iridescenceMap:j,iridescenceThicknessMap:ue,sheen:vt,sheenColorMap:ve,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:_e,specularIntensityMap:P,transmission:Le,transmissionMap:te,thicknessMap:Z,gradientMap:fe,opaque:x.transparent===!1&&x.blending===ws&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:xe,alphaHash:He,combine:x.combine,mapUv:Ce&&f(x.map.channel),aoMapUv:de&&f(x.aoMap.channel),lightMapUv:J&&f(x.lightMap.channel),bumpMapUv:Me&&f(x.bumpMap.channel),normalMapUv:le&&f(x.normalMap.channel),displacementMapUv:Oe&&f(x.displacementMap.channel),emissiveMapUv:Se&&f(x.emissiveMap.channel),metalnessMapUv:Ue&&f(x.metalnessMap.channel),roughnessMapUv:Je&&f(x.roughnessMap.channel),anisotropyMapUv:$e&&f(x.anisotropyMap.channel),clearcoatMapUv:E&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:ee&&f(x.specularMap.channel),specularColorMapUv:_e&&f(x.specularColorMap.channel),specularIntensityMapUv:P&&f(x.specularIntensityMap.channel),transmissionMapUv:te&&f(x.transmissionMap.channel),thicknessMapUv:Z&&f(x.thicknessMap.channel),alphaMapUv:pe&&f(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(le||Ze),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(Ce||pe),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&le===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ne,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(ce=>ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:X,decodeVideoTexture:Ce&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===gt,decodeVideoTextureEmissive:Se&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===dn,flipSided:x.side===hn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($&&x.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function y(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(b,x),p(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=u[x.type],I;if(b){let C=Jn[b];I=ad.clone(C.uniforms)}else I=x.uniforms;return I}function w(x,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new ex(i,b,x,s),c.push(I),h.set(b,I)),I}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:T}}function sx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function rx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ad(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ed(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,y,m,p){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},i[e]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=g,_.materialVariant=a(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=m,_.group=p),e++,_}function l(u,f,g,y,m,p,_){_.reversedDepth===!0&&(m=-m);let w=o(u,f,g,y,m,p);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(u,f,g,y,m,p){let _=o(u,f,g,y,m,p);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,f){t.length>1&&t.sort(u||rx),n.length>1&&n.sort(f||Ad),s.length>1&&s.sort(f||Ad)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function ax(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ed,i.set(n,[a])):s>=r.length?(a=new Ed,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ox(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new it};break;case"SpotLight":t={position:new D,direction:new D,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function lx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cx=0;function hx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dx(i){let e=new ox,t=lx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Tt,a=new Tt;function o(c){let h=0,d=0,u=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,_=0,w=0,M=0,A=0,T=0,x=0,b=0,I=0,C=0;c.sort(hx);for(let F=0,G=c.length;F<G;F++){let R=c[F],O=R.color,V=R.intensity,z=R.distance,se=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ai?se=R.shadow.map.texture:se=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=O.r*V,d+=O.g*V,u+=O.b*V;else if(R.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(R.sh.coefficients[B],V);C++}else if(R.isSunLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ie=R.shadow,re=t.get(R);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),n.sunShadow[g]=re,n.sunShadowMap[g]=se;let ne=ie.getViewportCount();for(let Te=0;Te<ne;Te++)n.sunShadowMatrix[y+Te]=ie.getMatrix(Te),n.sunShadowCascade[y+Te]=ie._cascadeData[Te];y+=ne,g++}n.sun[f]=B,f++}else if(R.isDirectionalLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ie=R.shadow,re=t.get(R);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,n.directionalShadow[m]=re,n.directionalShadowMap[m]=se,n.directionalShadowMatrix[m]=R.shadow.matrix,A++}n.directional[m]=B,m++}else if(R.isSpotLight){let B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(O).multiplyScalar(V),B.distance=z,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,n.spot[_]=B;let ie=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,ie.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[_]=ie.matrix,R.castShadow){let re=t.get(R);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,n.spotShadow[_]=re,n.spotShadowMap[_]=se,x++}_++}else if(R.isRectAreaLight){let B=e.get(R);B.color.copy(O).multiplyScalar(V),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),n.rectArea[w]=B,w++}else if(R.isPointLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){let ie=R.shadow,re=t.get(R);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,re.shadowCameraNear=ie.camera.near,re.shadowCameraFar=ie.camera.far,n.pointShadow[p]=re,n.pointShadowMap[p]=se,n.pointShadowMatrix[p]=R.shadow.matrix,T++}n.point[p]=B,p++}else if(R.isHemisphereLight){let B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(V),B.groundColor.copy(R.groundColor).multiplyScalar(V),n.hemi[M]=B,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==p||L.spotLength!==_||L.rectAreaLength!==w||L.hemiLength!==M||L.numSunShadows!==g||L.numDirectionalShadows!==A||L.numPointShadows!==T||L.numSpotShadows!==x||L.numSpotMaps!==b||L.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=w,n.point.length=p,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,L.sunLength=f,L.directionalLength=m,L.pointLength=p,L.spotLength=_,L.rectAreaLength=w,L.hemiLength=M,L.numSunShadows=g,L.numDirectionalShadows=A,L.numPointShadows=T,L.numSpotShadows=x,L.numSpotMaps=b,L.numLightProbes=C,n.version=cx++)}function l(c,h){let d=0,u=0,f=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let M=c[_];if(M.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(M.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Cd(i){let e=new dx(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ux(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Cd(i),e.set(s,[o])):r>=a.length?(o=new Cd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,px=`uniform sampler2D shadow_pass;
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
}`,mx=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],gx=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Rd=new Tt,Cr=new D,yc=new D;function xx(i,e,t){let n=new Mi,s=new Ae,r=new Ae,a=new Et,o=new Fa,l=new Oa,c={},h=t.maxTextureSize,d={[Ti]:hn,[hn]:Ti,[dn]:dn},u=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:fx,fragmentShader:px}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Xe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ci;let p=this.type;this.render=function(T,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===_h&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ci);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending($i),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let G=p!==this.type;G&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(O=>O.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,O=T.length;R<O;R++){let V=T[R],z=V.shadow;if(z===void 0){Ye("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let se=z.getFrameExtents();s.multiply(se),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,z.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=B,z.map===null||G===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===bs){if(V.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new gn(s.x,s.y,{format:Ai,type:Dn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new oi(s.x,s.y,Ln),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=si,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Vt,z.map.depthTexture.magFilter=Vt}else V.isPointLight?(z.map=new Pr(s.x),z.map.depthTexture=new nr(s.x,In)):(z.map=new gn(s.x,s.y),z.map.depthTexture=new oi(s.x,s.y,In)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=si,this.type===ci?(z.map.depthTexture.compareFunction=B?nc:tc,z.map.depthTexture.minFilter=ln,z.map.depthTexture.magFilter=ln):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Vt,z.map.depthTexture.magFilter=Vt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let ie=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();V.isPointLight!==!0&&z.updateMatrices(V,b);let re=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let ne=0;ne<ie;ne++){let Te=z.getCamera(ne);if(V.isPointLight){let Y=z.camera,oe=z.matrix,me=V.distance||Y.far;me!==Y.far&&(Y.far=me,Y.updateProjectionMatrix()),Cr.setFromMatrixPosition(V.matrixWorld),Y.position.copy(Cr),yc.copy(Y.position),yc.add(mx[ne]),Y.up.copy(gx[ne]),Y.lookAt(yc),Y.updateMatrixWorld(),oe.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Rd.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Rd,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(z.map),i.clear());let Y=z.getViewport(ne);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),F.viewport(a)}n=z.getFrustum(ne),M(x,b,Te,V,re,this.type)}z.isPointLightShadow!==!0&&this.type===bs&&_(z,b),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(I,C,L)};function _(T,x){let b=e.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new gn(s.x,s.y,{format:Ai,type:Dn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,b,f,y,null)}function w(T,x,b,I){let C=null,L=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)C=L;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=C.uuid,G=x.uuid,R=c[F];R===void 0&&(R={},c[F]=R);let O=R[G];O===void 0&&(O=C.clone(),R[G]=O,x.addEventListener("dispose",A)),C=O}if(C.visible=x.visible,C.wireframe=x.wireframe,I===bs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=b}return C}function M(T,x,b,I,C,L){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===bs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let R=e.update(T),O=T.material;if(Array.isArray(O)){let V=R.groups;for(let z=0,se=V.length;z<se;z++){let B=V[z],ie=O[B.materialIndex];if(ie&&ie.visible){let re=w(T,ie,I,L);T.onBeforeShadow(i,T,x,b,R,re,B),i.renderBufferDirect(b,null,R,re,T,B),T.onAfterShadow(i,T,x,b,R,re,B)}}}else if(O.visible){let V=w(T,O,I,L);T.onBeforeShadow(i,T,x,b,R,V,null),i.renderBufferDirect(b,null,R,V,T,null),T.onAfterShadow(i,T,x,b,R,V,null)}}let G=T.children;for(let R=0,O=G.length;R<O;R++)M(G[R],x,b,I,C,L)}function A(T){T.target.removeEventListener("dispose",A);for(let b in c){let I=c[b],C=T.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function yx(i,e){function t(){let P=!1,te=new Et,Z=null,fe=new Et(0,0,0,0);return{setMask:function(pe){Z!==pe&&!P&&(i.colorMask(pe,pe,pe,pe),Z=pe)},setLocked:function(pe){P=pe},setClear:function(pe,xe,He,$,X){X===!0&&(pe*=$,xe*=$,He*=$),te.set(pe,xe,He,$),fe.equals(te)===!1&&(i.clearColor(pe,xe,He,$),fe.copy(te))},reset:function(){P=!1,Z=null,fe.set(-1,0,0,0)}}}function n(){let P=!1,te=!1,Z=null,fe=null,pe=null;return{setReversed:function(xe){if(te!==xe){let He=e.get("EXT_clip_control");xe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),te=xe;let $=pe;pe=null,this.setClear($)}},getReversed:function(){return te},setTest:function(xe){xe?he(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(xe){Z!==xe&&!P&&(i.depthMask(xe),Z=xe)},setFunc:function(xe){if(te&&(xe=jh[xe]),fe!==xe){switch(xe){case ua:i.depthFunc(i.NEVER);break;case fa:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=xe}},setLocked:function(xe){P=xe},setClear:function(xe){pe!==xe&&(pe=xe,te&&(xe=1-xe),i.clearDepth(xe))},reset:function(){P=!1,Z=null,fe=null,pe=null,te=!1}}}function s(){let P=!1,te=null,Z=null,fe=null,pe=null,xe=null,He=null,$=null,X=null;return{setTest:function(ge){P||(ge?he(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(ge){te!==ge&&!P&&(i.stencilMask(ge),te=ge)},setFunc:function(ge,Ie,ce){(Z!==ge||fe!==Ie||pe!==ce)&&(i.stencilFunc(ge,Ie,ce),Z=ge,fe=Ie,pe=ce)},setOp:function(ge,Ie,ce){(xe!==ge||He!==Ie||$!==ce)&&(i.stencilOp(ge,Ie,ce),xe=ge,He=Ie,$=ce)},setLocked:function(ge){P=ge},setClear:function(ge){X!==ge&&(i.clearStencil(ge),X=ge)},reset:function(){P=!1,te=null,Z=null,fe=null,pe=null,xe=null,He=null,$=null,X=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],y=null,m=!1,p=null,_=null,w=null,M=null,A=null,T=null,x=null,b=new it(0,0,0),I=0,C=!1,L=null,F=null,G=null,R=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,se=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=se>=1):B.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=se>=2);let ie=null,re={},ne=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),Y=new Et().fromArray(ne),oe=new Et().fromArray(Te);function me(P,te,Z,fe){let pe=new Uint8Array(4),xe=i.createTexture();i.bindTexture(P,xe),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<Z;He++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(te+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return xe}let Ne={};Ne[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(us),Me(!1),le(Dl),he(i.CULL_FACE),de($i);function he(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Pe(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function je(P,te){return u[P]!==te?(i.bindFramebuffer(P,te),u[P]=te,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=te),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Ce(P,te){let Z=g,fe=!1;if(P){Z=f.get(te),Z===void 0&&(Z=[],f.set(te,Z));let pe=P.textures;if(Z.length!==pe.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,He=pe.length;xe<He;xe++)Z[xe]=i.COLOR_ATTACHMENT0+xe;Z.length=pe.length,fe=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,fe=!0);fe&&i.drawBuffers(Z)}function We(P){return y!==P?(i.useProgram(P),y=P,!0):!1}let ze={[Yi]:i.FUNC_ADD,[Mh]:i.FUNC_SUBTRACT,[Sh]:i.FUNC_REVERSE_SUBTRACT};ze[bh]=i.MIN,ze[wh]=i.MAX;let K={[Th]:i.ZERO,[Ah]:i.ONE,[Eh]:i.SRC_COLOR,[Ol]:i.SRC_ALPHA,[Dh]:i.SRC_ALPHA_SATURATE,[Ih]:i.DST_COLOR,[Rh]:i.DST_ALPHA,[Ch]:i.ONE_MINUS_SRC_COLOR,[Bl]:i.ONE_MINUS_SRC_ALPHA,[Lh]:i.ONE_MINUS_DST_COLOR,[Ph]:i.ONE_MINUS_DST_ALPHA,[Nh]:i.CONSTANT_COLOR,[Uh]:i.ONE_MINUS_CONSTANT_COLOR,[Fh]:i.CONSTANT_ALPHA,[Oh]:i.ONE_MINUS_CONSTANT_ALPHA};function de(P,te,Z,fe,pe,xe,He,$,X,ge){if(P===$i){m===!0&&(Pe(i.BLEND),m=!1);return}if(m===!1&&(he(i.BLEND),m=!0),P!==vh){if(P!==p||ge!==C){if((_!==Yi||A!==Yi)&&(i.blendEquation(i.FUNC_ADD),_=Yi,A=Yi),ge)switch(P){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nl:i.blendFunc(i.ONE,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qe("WebGLState: Invalid blending: ",P);break}else switch(P){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ul:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",P);break}w=null,M=null,T=null,x=null,b.set(0,0,0),I=0,p=P,C=ge}return}pe=pe||te,xe=xe||Z,He=He||fe,(te!==_||pe!==A)&&(i.blendEquationSeparate(ze[te],ze[pe]),_=te,A=pe),(Z!==w||fe!==M||xe!==T||He!==x)&&(i.blendFuncSeparate(K[Z],K[fe],K[xe],K[He]),w=Z,M=fe,T=xe,x=He),($.equals(b)===!1||X!==I)&&(i.blendColor($.r,$.g,$.b,X),b.copy($),I=X),p=P,C=!1}function J(P,te){P.side===dn?Pe(i.CULL_FACE):he(i.CULL_FACE);let Z=P.side===hn;te&&(Z=!Z),Me(Z),P.blending===ws&&P.transparent===!1?de($i):de(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let fe=P.stencilWrite;o.setTest(fe),fe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Se(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function le(P){P!==xh?(he(i.CULL_FACE),P!==F&&(P===Dl?i.cullFace(i.BACK):P===yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),F=P}function Oe(P){P!==G&&(z&&i.lineWidth(P),G=P)}function Se(P,te,Z){P?(he(i.POLYGON_OFFSET_FILL),(R!==te||O!==Z)&&(R=te,O=Z,a.getReversed()&&(te=-te,Z=-Z),i.polygonOffset(te,Z))):Pe(i.POLYGON_OFFSET_FILL)}function Ue(P){P?he(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function Je(P){P===void 0&&(P=i.TEXTURE0+V-1),ie!==P&&(i.activeTexture(P),ie=P)}function Ze(P,te,Z){Z===void 0&&(ie===null?Z=i.TEXTURE0+V-1:Z=ie);let fe=re[Z];fe===void 0&&(fe={type:void 0,texture:void 0},re[Z]=fe),(fe.type!==P||fe.texture!==te)&&(ie!==Z&&(i.activeTexture(Z),ie=Z),i.bindTexture(P,te||Ne[P]),fe.type=P,fe.texture=te)}function N(){let P=re[ie];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ht(){try{i.compressedTexImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function Ke(){try{i.compressedTexImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function tt(){try{i.texSubImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function ye(){try{i.texSubImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function vt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function $e(){try{i.texStorage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function E(){try{i.texStorage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function v(){try{i.texImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function k(){try{i.texImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function ae(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function j(P,te){d[P]!==te&&(i.pixelStorei(P,te),d[P]=te)}function ue(P){Y.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function ve(P){oe.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),oe.copy(P))}function Q(P,te){let Z=c.get(te);Z===void 0&&(Z=new WeakMap,c.set(te,Z));let fe=Z.get(P);fe===void 0&&(fe=i.getUniformBlockIndex(te,P.name),i.uniformBlockBinding(te,fe,fe),Z.set(P,fe))}function ee(P,te,Z){let pe=c.get(te).get(P);l[pe]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,Z),l[pe]=Z)}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ie=null,re={},u={},l={},f=new WeakMap,g=[],y=null,m=!1,p=null,_=null,w=null,M=null,A=null,T=null,x=null,b=new it(0,0,0),I=0,C=!1,L=null,F=null,G=null,R=null,O=null,Y.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Pe,bindFramebuffer:je,drawBuffers:Ce,useProgram:We,setBlending:de,setMaterial:J,setFlipSided:Me,setCullFace:le,setLineWidth:Oe,setPolygonOffset:Se,setScissorTest:Ue,activeTexture:Je,bindTexture:Ze,unbindTexture:N,compressedTexImage2D:ht,compressedTexImage3D:Ke,texImage2D:v,texImage3D:k,pixelStorei:j,getParameter:ae,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:$e,texStorage3D:E,texSubImage2D:tt,texSubImage3D:ye,compressedTexSubImage2D:vt,compressedTexSubImage3D:Le,scissor:ue,viewport:ve,reset:_e}}function _x(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,y=new FinalizationRegistry(E=>g.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,v){return m?new OffscreenCanvas(E,v):Js("canvas")}function _(E,v,k){let ae=1,j=$e(E);if((j.width>k||j.height>k)&&(ae=k/Math.max(j.width,j.height)),ae<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ue=Math.floor(ae*j.width),ve=Math.floor(ae*j.height);u===void 0&&(u=p(ue,ve));let Q=v?p(ue,ve):u;return Q.width=ue,Q.height=ve,Q.getContext("2d").drawImage(E,0,0,ue,ve),Ye("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ue+"x"+ve+")."),Q}else return"data"in E&&Ye("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function w(E){return E.generateMipmaps}function M(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,v,k,ae,j,ue=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ve;ae&&(ve=e.get("EXT_texture_norm16"),ve||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=v;if(v===i.RED&&(k===i.FLOAT&&(Q=i.R32F),k===i.HALF_FLOAT&&(Q=i.R16F),k===i.UNSIGNED_BYTE&&(Q=i.R8),k===i.UNSIGNED_SHORT&&ve&&(Q=ve.R16_EXT),k===i.SHORT&&ve&&(Q=ve.R16_SNORM_EXT)),v===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.R8UI),k===i.UNSIGNED_SHORT&&(Q=i.R16UI),k===i.UNSIGNED_INT&&(Q=i.R32UI),k===i.BYTE&&(Q=i.R8I),k===i.SHORT&&(Q=i.R16I),k===i.INT&&(Q=i.R32I)),v===i.RG&&(k===i.FLOAT&&(Q=i.RG32F),k===i.HALF_FLOAT&&(Q=i.RG16F),k===i.UNSIGNED_BYTE&&(Q=i.RG8),k===i.UNSIGNED_SHORT&&ve&&(Q=ve.RG16_EXT),k===i.SHORT&&ve&&(Q=ve.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RG8UI),k===i.UNSIGNED_SHORT&&(Q=i.RG16UI),k===i.UNSIGNED_INT&&(Q=i.RG32UI),k===i.BYTE&&(Q=i.RG8I),k===i.SHORT&&(Q=i.RG16I),k===i.INT&&(Q=i.RG32I)),v===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),k===i.UNSIGNED_INT&&(Q=i.RGB32UI),k===i.BYTE&&(Q=i.RGB8I),k===i.SHORT&&(Q=i.RGB16I),k===i.INT&&(Q=i.RGB32I)),v===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),k===i.UNSIGNED_INT&&(Q=i.RGBA32UI),k===i.BYTE&&(Q=i.RGBA8I),k===i.SHORT&&(Q=i.RGBA16I),k===i.INT&&(Q=i.RGBA32I)),v===i.RGB&&(k===i.UNSIGNED_SHORT&&ve&&(Q=ve.RGB16_EXT),k===i.SHORT&&ve&&(Q=ve.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),v===i.RGBA){let ee=ue?qs:lt.getTransfer(j);k===i.FLOAT&&(Q=i.RGBA32F),k===i.HALF_FLOAT&&(Q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Q=ee===gt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ve&&(Q=ve.RGBA16_EXT),k===i.SHORT&&ve&&(Q=ve.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(E,v){let k;return E?v===null||v===In||v===Ji?k=i.DEPTH24_STENCIL8:v===Ln?k=i.DEPTH32F_STENCIL8:v===As&&(k=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===In||v===Ji?k=i.DEPTH_COMPONENT24:v===Ln?k=i.DEPTH_COMPONENT32F:v===As&&(k=i.DEPTH_COMPONENT16),k}function b(E,v){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==Vt&&E.minFilter!==ln?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function I(E){let v=new WeakRef(E);n.get(E).__ref=v,g.add(v),y.register(E,v,v)}function C(E){let v=n.get(E).__ref;v!==void 0&&(g.delete(v),y.unregister(v))}function L(E){G(E.target)}function F(E){R(E.target)}function G(E){E.removeEventListener("dispose",L),C(E),V(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function R(E){E.removeEventListener("dispose",F),C(E),se(E)}function O(){for(let E of g){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?R(v):G(v))}g.clear(),d.clear()}function V(E){let v=n.get(E);if(v.__webglInit===void 0)return;let k=E.source,ae=f.get(k);if(ae){let j=ae[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(E),Object.keys(ae).length===0&&f.delete(k)}n.remove(E)}function z(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let k=E.source,ae=f.get(k);delete ae[v.__cacheKey],a.memory.textures--}function se(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&G(k),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let ue=0;ue<v.__webglFramebuffer[j].length;ue++)i.deleteFramebuffer(v.__webglFramebuffer[j][ue]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ae=E.textures;for(let j=0,ue=ae.length;j<ue;j++){let ve=n.get(ae[j]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(ae[j])}n.remove(E)}let B=0;function ie(){B=0}function re(){return B}function ne(E){B=E}function Te(){let E=B;return E>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,E}function Y(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function oe(E,v){let k=n.get(E);if(E.isVideoTexture&&vt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let ae=E.image;if(ae===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{J(k,E,v);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+v)}function me(E,v){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){J(k,E,v);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+v)}function Ne(E,v){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){J(k,E,v);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+v)}function he(E,v){let k=n.get(E);if(E.version>0&&k.__version!==E.version){Me(k,E,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+v)}let Pe={[_a]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},je={[Vt]:i.NEAREST,[zh]:i.NEAREST_MIPMAP_NEAREST,[Mr]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[ja]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},Ce={[Wh]:i.NEVER,[ic]:i.ALWAYS,[Xh]:i.LESS,[tc]:i.LEQUAL,[$h]:i.EQUAL,[nc]:i.GEQUAL,[Yh]:i.GREATER,[qh]:i.NOTEQUAL};function We(E,v){if(v.type===Ln&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===ln||v.magFilter===ja||v.magFilter===Mr||v.magFilter===hi||v.minFilter===ln||v.minFilter===ja||v.minFilter===Mr||v.minFilter===hi)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Pe[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Pe[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Pe[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,je[v.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,je[v.minFilter]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ce[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Vt||v.minFilter!==Mr&&v.minFilter!==hi||v.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ze(E,v){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",L),I(v));let ae=v.source,j=f.get(ae);j===void 0&&(j={},f.set(ae,j));let ue=Y(v);if(ue!==E.__cacheKey){j[ue]===void 0&&(j[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[ue].usedTimes++;let ve=j[E.__cacheKey];ve!==void 0&&(j[E.__cacheKey].usedTimes--,ve.usedTimes===0&&z(v)),E.__cacheKey=ue,E.__webglTexture=j[ue].texture}return k}function K(E,v,k){return Math.floor(Math.floor(E/k)/v)}function de(E,v,k,ae){let ue=E.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,k,ae,v.data);else{ue.sort((P,te)=>P.start-te.start);let ve=0;for(let P=1;P<ue.length;P++){let te=ue[ve],Z=ue[P],fe=te.start+te.count,pe=K(Z.start,v.width,4),xe=K(te.start,v.width,4);Z.start<=fe+1&&pe===xe&&K(Z.start+Z.count-1,v.width,4)===pe?te.count=Math.max(te.count,Z.start+Z.count-te.start):(++ve,ue[ve]=Z)}ue.length=ve+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let P=0,te=ue.length;P<te;P++){let Z=ue[P],fe=Math.floor(Z.start/4),pe=Math.ceil(Z.count/4),xe=fe%v.width,He=Math.floor(fe/v.width),$=pe,X=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,xe,He,$,X,k,ae,v.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function J(E,v,k){let ae=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ae=i.TEXTURE_3D);let j=ze(E,v),ue=v.source;t.bindTexture(ae,E.__webglTexture,i.TEXTURE0+k);let ve=n.get(ue);if(ue.version!==ve.__version||j===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let X=lt.getPrimaries(lt.workingColorSpace),ge=v.colorSpace===ui?null:lt.getPrimaries(v.colorSpace),Ie=v.colorSpace===ui||X===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ee=_(v.image,!1,s.maxTextureSize);ee=Le(v,ee);let _e=r.convert(v.format,v.colorSpace),P=r.convert(v.type),te=T(v.internalFormat,_e,P,v.normalized,v.colorSpace,v.isVideoTexture);We(ae,v);let Z,fe=v.mipmaps,pe=v.isVideoTexture!==!0,xe=ve.__version===void 0||j===!0,He=ue.dataReady,$=b(v,ee);if(v.isDepthTexture)te=x(v.format===di,v.type),xe&&(pe?t.texStorage2D(i.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,_e,P,null));else if(v.isDataTexture)if(fe.length>0){pe&&xe&&t.texStorage2D(i.TEXTURE_2D,$,te,fe[0].width,fe[0].height);for(let X=0,ge=fe.length;X<ge;X++)Z=fe[X],pe?He&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Z.width,Z.height,_e,P,Z.data):t.texImage2D(i.TEXTURE_2D,X,te,Z.width,Z.height,0,_e,P,Z.data);v.generateMipmaps=!1}else pe?(xe&&t.texStorage2D(i.TEXTURE_2D,$,te,ee.width,ee.height),He&&de(v,ee,_e,P)):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,_e,P,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){pe&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$,te,fe[0].width,fe[0].height,ee.depth);for(let X=0,ge=fe.length;X<ge;X++)if(Z=fe[X],v.format!==Nn)if(_e!==null)if(pe){if(He)if(v.layerUpdates.size>0){let Ie=dc(Z.width,Z.height,v.format,v.type);for(let ce of v.layerUpdates){let nt=Z.data.subarray(ce*Ie/Z.data.BYTES_PER_ELEMENT,(ce+1)*Ie/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,ce,Z.width,Z.height,1,_e,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Z.width,Z.height,ee.depth,_e,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,te,Z.width,Z.height,ee.depth,0,Z.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Z.width,Z.height,ee.depth,_e,P,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,te,Z.width,Z.height,ee.depth,0,_e,P,Z.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{pe&&xe&&t.texStorage2D(i.TEXTURE_2D,$,te,fe[0].width,fe[0].height);for(let X=0,ge=fe.length;X<ge;X++)Z=fe[X],v.format!==Nn?_e!==null?pe?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Z.width,Z.height,_e,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,X,te,Z.width,Z.height,0,Z.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?He&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Z.width,Z.height,_e,P,Z.data):t.texImage2D(i.TEXTURE_2D,X,te,Z.width,Z.height,0,_e,P,Z.data)}else if(v.isDataArrayTexture)if(pe){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$,te,ee.width,ee.height,ee.depth),He)if(v.layerUpdates.size>0){let X=dc(ee.width,ee.height,v.format,v.type);for(let ge of v.layerUpdates){let Ie=ee.data.subarray(ge*X/ee.data.BYTES_PER_ELEMENT,(ge+1)*X/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,ee.width,ee.height,1,_e,P,Ie)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,_e,P,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,_e,P,ee.data);else if(v.isData3DTexture)pe?(xe&&t.texStorage3D(i.TEXTURE_3D,$,te,ee.width,ee.height,ee.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,_e,P,ee.data)):t.texImage3D(i.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,_e,P,ee.data);else if(v.isFramebufferTexture){if(xe)if(pe)t.texStorage2D(i.TEXTURE_2D,$,te,ee.width,ee.height);else{let X=ee.width,ge=ee.height;for(let Ie=0;Ie<$;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,te,X,ge,0,_e,P,null),X>>=1,ge>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let X=i.canvas;if(X.hasAttribute("layoutsubtree")||X.setAttribute("layoutsubtree","true"),ee.parentNode!==X){X.appendChild(ee),d.add(v),X.onpaint=ge=>{let Ie=ge.changedElements;for(let ce of d)Ie.includes(ce.image)&&(ce.needsUpdate=!0)},X.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{let Ie=i.RGBA,ce=i.RGBA,nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ie,ce,nt,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(pe&&xe){let X=$e(fe[0]);t.texStorage2D(i.TEXTURE_2D,$,te,X.width,X.height)}for(let X=0,ge=fe.length;X<ge;X++)Z=fe[X],pe?He&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,_e,P,Z):t.texImage2D(i.TEXTURE_2D,X,te,_e,P,Z);v.generateMipmaps=!1}else if(pe){if(xe){let X=$e(ee);t.texStorage2D(i.TEXTURE_2D,$,te,X.width,X.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,P,ee)}else t.texImage2D(i.TEXTURE_2D,0,te,_e,P,ee);w(v)&&v.mipmapsAutoUpdate===!0&&M(ae),ve.__version=ue.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Me(E,v,k){if(v.image.length!==6)return;let ae=ze(E,v),j=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+k);let ue=n.get(j);if(j.version!==ue.__version||ae===!0){t.activeTexture(i.TEXTURE0+k);let ve=lt.getPrimaries(lt.workingColorSpace),Q=v.colorSpace===ui?null:lt.getPrimaries(v.colorSpace),ee=v.colorSpace===ui||ve===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let _e=v.isCompressedTexture||v.image[0].isCompressedTexture,P=v.image[0]&&v.image[0].isDataTexture,te=[];for(let ce=0;ce<6;ce++)!_e&&!P?te[ce]=_(v.image[ce],!0,s.maxCubemapSize):te[ce]=P?v.image[ce].image:v.image[ce],te[ce]=Le(v,te[ce]);let Z=te[0],fe=r.convert(v.format,v.colorSpace),pe=r.convert(v.type),xe=T(v.internalFormat,fe,pe,v.normalized,v.colorSpace),He=v.isVideoTexture!==!0,$=ue.__version===void 0||ae===!0,X=j.dataReady,ge=b(v,Z);We(i.TEXTURE_CUBE_MAP,v);let Ie;if(v.isDepthTexture){if(xe=x(v.format===di,v.type),$)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,Z.width,Z.height);else for(let ce=0;ce<6;ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,xe,Z.width,Z.height,0,fe,pe,null)}else if(_e){He&&$&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,xe,Z.width,Z.height);for(let ce=0;ce<6;ce++){Ie=te[ce].mipmaps;for(let nt=0;nt<Ie.length;nt++){let mt=Ie[nt];v.format!==Nn?fe!==null?He?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,nt,0,0,mt.width,mt.height,fe,mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,nt,xe,mt.width,mt.height,0,mt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,nt,0,0,mt.width,mt.height,fe,pe,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,nt,xe,mt.width,mt.height,0,fe,pe,mt.data)}}}else{if(Ie=v.mipmaps,He&&$){Ie.length>0&&ge++;let ce=$e(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,xe,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(P){He?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,te[ce].width,te[ce].height,fe,pe,te[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,xe,te[ce].width,te[ce].height,0,fe,pe,te[ce].data);for(let nt=0;nt<Ie.length;nt++){let Tn=Ie[nt].image[ce].image;He?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,nt+1,0,0,Tn.width,Tn.height,fe,pe,Tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,nt+1,xe,Tn.width,Tn.height,0,fe,pe,Tn.data)}}else{He?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,fe,pe,te[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,xe,fe,pe,te[ce]);for(let nt=0;nt<Ie.length;nt++){let mt=Ie[nt];He?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,nt+1,0,0,fe,pe,mt.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,nt+1,xe,fe,pe,mt.image[ce])}}}w(v)&&v.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ue.__version=j.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function le(E,v,k,ae,j,ue){let ve=r.convert(k.format,k.colorSpace),Q=r.convert(k.type),ee=T(k.internalFormat,ve,Q,k.normalized,k.colorSpace),_e=n.get(v),P=n.get(k);if(P.__renderTarget=v,!_e.__hasExternalTextures){let te=Math.max(1,v.width>>ue),Z=Math.max(1,v.height>>ue);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ue,ee,te,Z,v.depth,0,ve,Q,null):t.texImage2D(j,ue,ee,te,Z,0,ve,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),ye(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,j,P.__webglTexture,0,tt(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,j,P.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(E,v,k){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let ae=v.depthTexture,j=ae&&ae.isDepthTexture?ae.type:null,ue=x(v.stencilBuffer,j),ve=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(v),ue,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(v),ue,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ue,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,E)}else{let ae=v.textures;for(let j=0;j<ae.length;j++){let ue=ae[j],ve=r.convert(ue.format,ue.colorSpace),Q=r.convert(ue.type),ee=T(ue.internalFormat,ve,Q,ue.normalized,ue.colorSpace);ye(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(v),ee,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(v),ee,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ee,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(E,v,k){let ae=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(v.depthTexture);j.__renderTarget=v;let ue=ae?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||ue.width!==v.width||ue.height!==v.height)&&(ue.width=v.width,ue.height=v.height,v.depthTexture.needsUpdate=!0),ae?he(v.depthTexture,0):oe(v.depthTexture,0);let ve=j.__webglTexture,Q=tt(v),ee=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,_e=v.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===si)ye(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ee,ve,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ee,ve,0);else if(v.depthTexture.format===di)ye(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ee,ve,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ee,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ue(E){let v=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let ae=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ae){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ae.removeEventListener("dispose",j)};ae.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=ae}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let ae=0;ae<6;ae++)Se(v.__webglFramebuffer[ae],E,ae);else E.texture.mipmaps.length>0?Se(v.__webglFramebuffer[0],E,0):Se(v.__webglFramebuffer,E,0);else if(k){v.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ae]),v.__webglDepthbuffer[ae]===void 0)v.__webglDepthbuffer[ae]=i.createRenderbuffer(),Oe(v.__webglDepthbuffer[ae],E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=v.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ue)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Oe(v.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(E,v,k){let ae=n.get(E);v!==void 0&&le(ae.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ue(E)}function Ze(E){let v=E.texture,k=n.get(E),ae=n.get(v);E.addEventListener("dispose",F),I(E);let j=E.textures,ue=E.isWebGLCubeRenderTarget===!0,ve=j.length>1;if(ve||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=v.version,a.memory.textures++),ue){k.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0){k.__webglFramebuffer[Q]=[];for(let ee=0;ee<v.mipmaps.length;ee++)k.__webglFramebuffer[Q][ee]=i.createFramebuffer()}else k.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let Q=0;Q<v.mipmaps.length;Q++)k.__webglFramebuffer[Q]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ve)for(let Q=0,ee=j.length;Q<ee;Q++){let _e=n.get(j[Q]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ye(E)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Q=0;Q<j.length;Q++){let ee=j[Q];k.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Q]);let _e=r.convert(ee.format,ee.colorSpace),P=r.convert(ee.type),te=T(ee.internalFormat,_e,P,ee.normalized,ee.colorSpace,E.isXRRenderTarget===!0),Z=tt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,te,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,k.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(k.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),We(i.TEXTURE_CUBE_MAP,v);for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)le(k.__webglFramebuffer[Q][ee],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else le(k.__webglFramebuffer[Q],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(v)?M(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let Q=0,ee=j.length;Q<ee;Q++){let _e=j[Q],P=n.get(_e),te=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(te=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,P.__webglTexture),We(te,_e),le(k.__webglFramebuffer,E,_e,i.COLOR_ATTACHMENT0+Q,te,0),w(_e)&&M(te)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Q=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ae.__webglTexture),We(Q,v),v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)le(k.__webglFramebuffer[ee],E,v,i.COLOR_ATTACHMENT0,Q,ee);else le(k.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,Q,0);w(v)?M(Q):v.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Ue(E)}function N(E){let v=E.textures;for(let k=0,ae=v.length;k<ae;k++){let j=v[k];if(w(j)&&j.mipmapsAutoUpdate===!0){let ue=A(E),ve=n.get(j).__webglTexture;t.bindTexture(ue,ve),M(ue),t.unbindTexture()}}}let ht=[];function Ke(E){if(E.samples>0){if(ye(E)===!1){let v=E.textures,k=E.width,ae=E.height,j=i.COLOR_BUFFER_BIT,ue=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(E),Q=v.length>1;if(Q)for(let _e=0;_e<v.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let _e=0;_e<v.length;_e++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);let P=n.get(v[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,k,ae,0,0,k,ae,j,i.NEAREST),l===!0&&(ht.length=0,ht.push(i.COLOR_ATTACHMENT0+_e),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&ht.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let _e=0;_e<v.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);let P=n.get(v[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function tt(E){return Math.min(s.maxSamples,E.samples)}function ye(E){let v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function vt(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Le(E,v){let k=E.colorSpace,ae=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==Ys&&k!==ui&&(lt.getTransfer(k)===gt?(ae!==Nn||j!==fn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",k)),v}function $e(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Te,this.resetTextureUnits=ie,this.getTextureUnits=re,this.setTextureUnits=ne,this.setTexture2D=oe,this.setTexture2DArray=me,this.setTexture3D=Ne,this.setTextureCube=he,this.rebindTextures=Je,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ye,this.dispose=O}function vx(i,e){function t(n,s=ui){let r,a=lt.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===to)return i.UNSIGNED_SHORT_4_4_4_4;if(n===no)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ql)return i.BYTE;if(n===Jl)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===eo)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===Ql)return i.ALPHA;if(n===jl)return i.RGB;if(n===Nn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===ec)return i.RED;if(n===io)return i.RED_INTEGER;if(n===Ai)return i.RG;if(n===so)return i.RG_INTEGER;if(n===ro)return i.RGBA_INTEGER;if(n===Sr||n===br||n===wr||n===Tr)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===oo||n===lo||n===co)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===Ar||n===go)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===uo)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===po)return r.COMPRESSED_R11_EAC;if(n===mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ar)return r.COMPRESSED_RG11_EAC;if(n===go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xo||n===yo||n===_o||n===vo||n===Mo||n===So||n===bo||n===wo||n===To||n===Ao||n===Eo||n===Co||n===Ro||n===Po)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_o)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===So)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===To)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ao)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Po)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Io||n===Lo||n===Do)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Io)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===No||n===Uo||n===Er||n===Fo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sx=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xn({vertexShader:Mx,fragmentShader:Sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends Hn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new Tc,p={},_=t.getContextAttributes(),w=null,M=null,A=[],T=[],x=new Ae,b=null,I=null,C=new on;C.viewport=new Et;let L=new on;L.viewport=new Et;let F=[C,L],G=new Ja,R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let oe=A[Y];return oe===void 0&&(oe=new gs,A[Y]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Y){let oe=A[Y];return oe===void 0&&(oe=new gs,A[Y]=oe),oe.getGripSpace()},this.getHand=function(Y){let oe=A[Y];return oe===void 0&&(oe=new gs,A[Y]=oe),oe.getHandSpace()};function V(Y){let oe=T.indexOf(Y.inputSource);if(oe===-1)return;let me=A[oe];me!==void 0&&(me.update(Y.inputSource,Y.frame,c||a),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",se);for(let Y=0;Y<A.length;Y++){let oe=T[Y];oe!==null&&(T[Y]=null,A[Y].disconnect(oe))}R=null,O=null,m.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(w),f=null,u=null,d=null,s=null,M=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",z),s.addEventListener("inputsourceschange",se),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ne=null,he=null;_.depth&&(he=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=_.stencil?di:si,Ne=_.stencil?Ji:In);let Pe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Pe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new gn(u.textureWidth,u.textureHeight,{format:Nn,type:fn,depthTexture:new oi(u.textureWidth,u.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new gn(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Te.setContext(s),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(Y){for(let oe=0;oe<Y.removed.length;oe++){let me=Y.removed[oe],Ne=T.indexOf(me);Ne>=0&&(T[Ne]=null,A[Ne].disconnect(me))}for(let oe=0;oe<Y.added.length;oe++){let me=Y.added[oe],Ne=T.indexOf(me);if(Ne===-1){for(let Pe=0;Pe<A.length;Pe++)if(Pe>=T.length){T.push(me),Ne=Pe;break}else if(T[Pe]===null){T[Pe]=me,Ne=Pe;break}if(Ne===-1)break}let he=A[Ne];he&&he.connect(me)}}function B(Y,oe){oe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(oe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let oe=Y.near,me=Y.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(me=m.depthFar)),G.near=L.near=C.near=oe,G.far=L.far=C.far=me,(R!==G.near||O!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),R=G.near,O=G.far),G.layers.mask=Y.layers.mask|6,C.layers.mask=G.layers.mask&-5,L.layers.mask=G.layers.mask&-3;let Ne=Y.parent,he=G.cameras;B(G,Ne);for(let Pe=0;Pe<he.length;Pe++)B(he[Pe],Ne);G.projectionMatrix.copy(C.projectionMatrix),G.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),ie(Y,G,Ne)};function ie(Y,oe,me){me===null?Y.matrix.copy(oe.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(oe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Sa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(Y){return p[Y]};let re=null;function ne(Y,oe){if(h=oe.getViewerPose(c||a),g=oe,h!==null){let me=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ne=!1;me.length!==G.cameras.length&&(G.cameras.length=0,Ne=!0);for(let Ce=0;Ce<me.length;Ce++){let We=me[Ce],ze=null;if(f!==null)ze=f.getViewport(We);else{let de=d.getViewSubImage(u,We);ze=de.viewport,Ce===0&&(e.setRenderTargetTextures(M,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(M))}let K=F[Ce];K===void 0&&(K=new on,K.layers.enable(Ce),K.viewport=new Et,F[Ce]=K),K.matrix.fromArray(We.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(We.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(ze.x,ze.y,ze.width,ze.height),Ce===0&&(G.matrix.copy(K.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Ne===!0&&G.cameras.push(K)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Ce=d.getDepthInformation(me[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,s.renderState)}if(he&&he.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Ce=0;Ce<me.length;Ce++){let We=me[Ce].camera;if(We){let ze=p[We];ze||(ze=new ir,p[We]=ze);let K=d.getCameraImage(We);ze.sourceTexture=K}}}}for(let me=0;me<A.length;me++){let Ne=T[me],he=A[me];Ne!==null&&he!==void 0&&he.update(Ne,oe,c||a)}re&&re(Y,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Te=new Pd;Te.setAnimationLoop(ne),this.setAnimationLoop=function(Y){re=Y},this.dispose=function(){}}},bx=new Tt,zd=new Qe;zd.set(-1,0,0,0,1,0,0,0,1);function wx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,lc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,w,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),w=_.envMap,M=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(bx.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tx(i,e,t,n){let s={},r={};function a(_,w){let M=w.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,w){let M=s[_.id];M===void 0&&(g(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));let A=w.program;n.updateUBOMapping(_,A);let T=e.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){let w=i.createBuffer(),M=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],M=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,x=M.length;T<x;T++){let b=M[T];if(Array.isArray(b))for(let I=0,C=b.length;I<C;I++)h(b[I],T,I,A);else h(b,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,w,M,A){if(u(_,w,M,A)===!0){let T=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){let C=x[I],L=y(C,!0);d(C,_.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function d(_,w,M){typeof _=="number"||typeof _=="boolean"?w[M]=_:_.isMatrix3?(w[M]=_.elements[0],w[M+1]=_.elements[1],w[M+2]=_.elements[2],w[M+3]=0,w[M+4]=_.elements[3],w[M+5]=_.elements[4],w[M+6]=_.elements[5],w[M+7]=0,w[M+8]=_.elements[6],w[M+9]=_.elements[7],w[M+10]=_.elements[8],w[M+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-M),M):_.toArray(w,M)}function u(_,w,M,A){let T=_.value,x=w+"_"+M;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);let b=A[x],I=!1;for(let C=0;C<T.length;C++)f(T[C],b,C)===!0&&(I=!0);return I}return f(T,A,x)}function f(_,w,M){if(w[M]===void 0)return typeof _=="number"||typeof _=="boolean"?w[M]=_:ArrayBuffer.isView(_)?w[M]=_.slice():w[M]=_.clone(),!0;{let A=w[M];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return w[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){let w=_.uniforms,M=0,A=16;for(let x=0,b=w.length;x<b;x++){let I=Array.isArray(w[x])?w[x]:[w[x]];for(let C=0,L=I.length;C<L;C++){let F=I[C],G=Array.isArray(F.value)?F.value:[F.value],R=Array.isArray(w[x])||Array.isArray(F.value),O=M;for(let z=0,se=G.length;z<se;z++){let B=G[z],ie=y(B,R),re=M%A,ne=re%ie.boundary,Te=re+ne;M+=ne,Te!==0&&A-Te<ie.storage&&(M+=A-Te),z===0&&(O=M),M+=ie.storage}let V=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new V((M-O)/Float32Array.BYTES_PER_ELEMENT),F.__offset=O}}let T=M%A;return T>0&&(M+=A-T),_.__size=M,_.__cache={},this}function y(_,w){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let w=_.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var Ax=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function Ex(){return qn===null&&(qn=new Ca(Ax,16,16,Ai,Dn),qn.name="DFG_LUT",qn.minFilter=ln,qn.magFilter=ln,qn.wrapS=kn,qn.wrapT=kn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var Rs=class{constructor(e={}){let{canvas:t=Zh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=fn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=f,m=new Set([ro,so,io]),p=new Set([fn,In,As,Ji,to,no]),_=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,T=null,x=[],b=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,F=null,G=null,R=null,O=null;this._outputColorSpace=qt;let V=0,z=0,se=null,B=-1,ie=null,re=new Et,ne=new Et,Te=null,Y=new it(0),oe=0,me=t.width,Ne=t.height,he=1,Pe=null,je=null,Ce=new Et(0,0,me,Ne),We=new Et(0,0,me,Ne),ze=!1,K=new Mi,de=new Ra,J=!1,Me=!1,le=new Tt,Oe=new D,Se=new Et,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function Ze(){return se===null?he:1}let N=n;function ht(S,U){return t.getContext(S,U)}let Ke,tt,ye,vt,Le,$e,E,v,k,ae,j,ue,ve,Q,ee,_e,P,te,Z,fe,pe,xe,He;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ce,!1),N===null){let U="webgl2";if(N=ht(U,S),N===null)throw ht(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$()}catch(S){throw t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),qe("WebGLRenderer: "+S.message),S}function $(){Ke=new B0(N),Ke.init(),pe=new vx(N,Ke),tt=new E0(N,Ke,e,pe),ye=new yx(N,Ke),tt.reversedDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),G=N.createFramebuffer(),R=N.createFramebuffer(),O=N.createFramebuffer(),vt=new H0(N),Le=new sx,$e=new _x(N,Ke,ye,Le,tt,pe,vt),E=new O0(C),v=new Vf(N),xe=new T0(N,v),k=new k0(N,v,vt,xe),ae=new V0(N,k,v,xe,vt),te=new G0(N,tt,$e),ee=new C0(Le),j=new ix(C,E,Ke,tt,xe,ee),ue=new wx(C,Le),ve=new ax,Q=new ux(Ke),P=new w0(C,E,ye,ae,g,l),_e=new xx(C,ae,tt),He=new Tx(N,vt,tt,ye),Z=new A0(N,Ke,vt),fe=new z0(N,Ke,vt),vt.programs=j.programs,C.capabilities=tt,C.extensions=Ke,C.properties=Le,C.renderLists=ve,C.shadowMap=_e,C.state=ye,C.info=vt}y!==fn&&(I=new X0(y,t.width,t.height,o,s,r));let X=new Ac(C,N);this.xr=X,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=Ke.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ke.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(S){S!==void 0&&(he=S,this.setSize(me,Ne,!1))},this.getSize=function(S){return S.set(me,Ne)},this.setSize=function(S,U,q=!0){if(X.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}me=S,Ne=U,t.width=Math.floor(S*he),t.height=Math.floor(U*he),q===!0&&(t.style.width=S+"px",t.style.height=U+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(me*he,Ne*he).floor()},this.setDrawingBufferSize=function(S,U,q){me=S,Ne=U,he=q,t.width=Math.floor(S*q),t.height=Math.floor(U*q),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(y===fn){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(re)},this.getViewport=function(S){return S.copy(Ce)},this.setViewport=function(S,U,q,H){S.isVector4?Ce.set(S.x,S.y,S.z,S.w):Ce.set(S,U,q,H),ye.viewport(re.copy(Ce).multiplyScalar(Ze()).round())},this.getScissor=function(S){return S.copy(We)},this.setScissor=function(S,U,q,H){S.isVector4?We.set(S.x,S.y,S.z,S.w):We.set(S,U,q,H),ye.scissor(ne.copy(We).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(S){ye.setScissorTest(ze=S)},this.setOpaqueSort=function(S){Pe=S},this.setTransparentSort=function(S){je=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,q=!0){let H=0;if(S){let W=!1;if(se!==null){let we=se.texture.format;W=m.has(we)}if(W){let we=se.texture.type,Fe=p.has(we),be=P.getClearColor(),Re=P.getClearAlpha(),Ve=be.r,et=be.g,at=be.b;Fe?(_[0]=Ve,_[1]=et,_[2]=at,_[3]=Re,N.clearBufferuiv(N.COLOR,0,_)):(w[0]=Ve,w[1]=et,w[2]=at,w[3]=Re,N.clearBufferiv(N.COLOR,0,w))}else H|=N.COLOR_BUFFER_BIT}U&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),P.dispose(),ve.dispose(),Q.dispose(),$e.dispose(),Le.dispose(),E.dispose(),ae.dispose(),k.dispose(),xe.dispose(),He.dispose(),j.dispose(),X.dispose(),X.removeEventListener("sessionstart",On),X.removeEventListener("sessionend",Lt),ft.stop()};function ge(S){S.preventDefault(),rc("WebGLRenderer: Context Lost."),L=!0}function Ie(){rc("WebGLRenderer: Context Restored."),L=!1;let S=vt.autoReset,U=_e.enabled,q=_e.autoUpdate,H=_e.needsUpdate,W=_e.type;$(),vt.autoReset=S,_e.enabled=U,_e.autoUpdate=q,_e.needsUpdate=H,_e.type=W}function ce(S){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function nt(S){let U=S.target;U.removeEventListener("dispose",nt),mt(U)}function mt(S){Tn(S),Le.remove(S)}function Tn(S){let U=Le.get(S).programs;U!==void 0&&(U.forEach(function(q){j.releaseProgram(q)}),S.isShaderMaterial&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,q,H,W,we){U===null&&(U=Ue);let Fe=W.isMesh&&W.matrixWorld.determinantAffine()<0,be=Ru(S,U,q,H,W);ye.setMaterial(H,Fe);let Re=q.index,Ve=1;if(H.wireframe===!0){if(Re=k.getWireframeAttribute(q),Re===void 0)return;Ve=2}let et=q.drawRange,at=q.attributes.position,Be=et.start*Ve,ot=(et.start+et.count)*Ve;we!==null&&(Be=Math.max(Be,we.start*Ve),ot=Math.min(ot,(we.start+we.count)*Ve)),Re!==null?(Be=Math.max(Be,0),ot=Math.min(ot,Re.count)):at!=null&&(Be=Math.max(Be,0),ot=Math.min(ot,at.count));let Dt=ot-Be;if(Dt<0||Dt===1/0)return;xe.setup(W,H,be,q,Re);let St,Mt=Z;if(Re!==null&&(St=v.get(Re),Mt=fe,Mt.setIndex(St)),W.isMesh)H.wireframe===!0?(ye.setLineWidth(H.wireframeLinewidth*Ze()),Mt.setMode(N.LINES)):Mt.setMode(N.TRIANGLES);else if(W.isLine){let Zt=H.linewidth;Zt===void 0&&(Zt=1),ye.setLineWidth(Zt*Ze()),W.isLineSegments?Mt.setMode(N.LINES):W.isLineLoop?Mt.setMode(N.LINE_LOOP):Mt.setMode(N.LINE_STRIP)}else W.isPoints?Mt.setMode(N.POINTS):W.isSprite&&Mt.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))Mt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Zt=W._multiDrawStarts,ke=W._multiDrawCounts,an=W._multiDrawCount,pt=Re?v.get(Re).bytesPerElement:1,Ii=Le.get(H).currentProgram.getUniforms();for(let Kt=0;Kt<an;Kt++)Ii.setValue(N,"_gl_DrawID",Kt),Mt.render(Zt[Kt]/pt,ke[Kt])}else if(W.isInstancedMesh)Mt.renderInstances(Be,Dt,W.count);else if(q.isInstancedBufferGeometry){let Zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ke=Math.min(q.instanceCount,Zt);Mt.renderInstances(Be,Dt,ke)}else Mt.render(Be,Dt)};function dt(S,U,q,H){F!==null&&S.isNodeMaterial&&F.setObject(H,S),J===!0&&ee.setState(S,q,!1),S.transparent===!0&&S.side===dn&&S.forceSinglePass===!1?(S.side=hn,S.needsUpdate=!0,Os(S,U,H),S.side=Ti,S.needsUpdate=!0,Os(S,U,H),S.side=dn):Os(S,U,H)}this.compile=function(S,U,q=null){q===null&&(q=S),F!==null&&F.renderStart(S,U,q),T=Q.get(q),T.init(U),b.push(T),q.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),S!==q&&S.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),Me=this.localClippingEnabled,J=ee.init(this.clippingPlanes,Me),J===!0&&ee.setGlobalState(this.clippingPlanes,U),F!==null&&_e.render(T.state.shadowsArray,q,U);let H=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let we=W.material;if(we)if(Array.isArray(we))for(let Fe=0;Fe<we.length;Fe++){let be=we[Fe];dt(be,q,U,W),H.add(be)}else dt(we,q,U,W),H.add(we)}),T=b.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(S,U,q=null){let H=this.compile(S,U,q);return new Promise(W=>{function we(){if(H.forEach(function(Fe){let Re=Le.get(Fe).currentProgram;(Re===void 0||Re.isReady())&&H.delete(Fe)}),H.size===0){W(S);return}setTimeout(we,10)}Ke.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Ft=null;function Ge(S){Ft&&Ft(S)}function On(){ft.stop()}function Lt(){ft.start()}let ft=new Pd;ft.setAnimationLoop(Ge),typeof self<"u"&&ft.setContext(self),this.setAnimationLoop=function(S){Ft=S,X.setAnimationLoop(S),S===null?ft.stop():ft.start()},X.addEventListener("sessionstart",On),X.addEventListener("sessionend",Lt),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(S,U);let q=X.enabled===!0&&X.isPresenting===!0,H=I!==null&&(se===null||q)&&I.begin(C,se);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,U,se),T=Q.get(S,b.length),T.init(U),T.state.textureUnits=$e.getTextureUnits(),b.push(T),le.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?de.setFromArrayCamera(U):K.setFromProjectionMatrix(le,Sn,U.reversedDepth),Me=this.localClippingEnabled,J=ee.init(this.clippingPlanes,Me),A=ve.get(S,x.length),A.init(),x.push(A),this.info.render.frame++,X.enabled===!0&&X.isPresenting===!0){let Fe=C.xr.getDepthSensingMesh();Fe!==null&&vn(Fe,U,-1/0,C.sortObjects)}vn(S,U,0,C.sortObjects),A.finish(),F!==null&&F.updateLights(T.state.lightsArray),C.sortObjects===!0&&A.sort(Pe,je),Je=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Je&&P.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),J===!0&&ee.beginShadows();let W=T.state.shadowsArray;if(_e.render(W,S,U),J===!0&&ee.endShadows(),(H&&I.hasRenderPass())===!1){let Fe=A.opaque,be=A.transmissive;if(T.setupLights(),U.isArrayCamera){let Re=U.cameras;if(be.length>0)for(let Ve=0,et=Re.length;Ve<et;Ve++){let at=Re[Ve];Us(Fe,be,S,at)}Je&&P.render(S);for(let Ve=0,et=Re.length;Ve<et;Ve++){let at=Re[Ve];fi(A,S,at,at.viewport)}}else be.length>0&&Us(Fe,be,S,U),Je&&P.render(S),fi(A,S,U)}se!==null&&z===0&&($e.updateMultisampleRenderTarget(se),$e.updateRenderTargetMipmap(se)),H&&I.end(C),S.isScene===!0&&S.onAfterRender(C,S,U),xe.resetDefaultState(),B=-1,ie=null,b.pop(),b.length>0?(T=b[b.length-1],$e.setTextureUnits(T.state.textureUnits),J===!0&&ee.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function vn(S,U,q,H){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Fe=U.isArrayCamera?de:K;if(!S.frustumCulled||S.intersectsFrustum(Fe)){H&&Se.setFromMatrixPosition(S.matrixWorld).applyMatrix4(le);let be=ae.update(S),Re=S.material;Re.visible&&A.push(S,be,Re,q,Se.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let Fe=U.isArrayCamera?de:K;if(!S.frustumCulled||S.intersectsFrustum(Fe)){let be=ae.update(S),Re=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Se.copy(S.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Se.copy(be.boundingSphere.center)),Se.applyMatrix4(S.matrixWorld).applyMatrix4(le)),Array.isArray(Re)){let Ve=be.groups;for(let et=0,at=Ve.length;et<at;et++){let Be=Ve[et],ot=Re[Be.materialIndex];ot&&ot.visible&&A.push(S,be,ot,q,Se.z,Be,U)}}else Re.visible&&A.push(S,be,Re,q,Se.z,null,U)}}}let we=S.children;for(let Fe=0,be=we.length;Fe<be;Fe++)vn(we[Fe],U,q,H)}function fi(S,U,q,H){let{opaque:W,transmissive:we,transparent:Fe}=S;T.setupLightsView(q),J===!0&&ee.setGlobalState(C.clippingPlanes,q),H&&ye.viewport(re.copy(H)),W.length>0&&Ki(W,U,q),we.length>0&&Ki(we,U,q),Fe.length>0&&Ki(Fe,U,q),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Us(S,U,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let Be=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new gn(1,1,{generateMipmaps:!0,type:Be?Dn:fn,minFilter:hi,samples:Math.max(4,tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let we=T.state.transmissionRenderTarget[H.id],Fe=H.viewport||re;we.setSize(Fe.z*C.transmissionResolutionScale,Fe.w*C.transmissionResolutionScale);let be=C.getRenderTarget(),Re=C.getActiveCubeFace(),Ve=C.getActiveMipmapLevel();C.setRenderTarget(we),C.getClearColor(Y),oe=C.getClearAlpha(),oe<1&&C.setClearColor(16777215,.5),C.clear(),Je&&P.render(q);let et=C.toneMapping;C.toneMapping=Yn;let at=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),J===!0&&ee.setGlobalState(C.clippingPlanes,H),Ki(S,q,H),$e.updateMultisampleRenderTarget(we),$e.updateRenderTargetMipmap(we),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ot=0,Dt=U.length;ot<Dt;ot++){let St=U[ot],{object:Mt,geometry:Zt,material:ke,group:an}=St;if(ke.side===dn&&Mt.layers.test(H.layers)){let pt=ke.side;ke.side=hn,ke.needsUpdate=!0,Fs(Mt,q,H,Zt,ke,an),ke.side=pt,ke.needsUpdate=!0,Be=!0}}Be===!0&&($e.updateMultisampleRenderTarget(we),$e.updateRenderTargetMipmap(we))}C.setRenderTarget(be,Re,Ve),C.setClearColor(Y,oe),at!==void 0&&(H.viewport=at),C.toneMapping=et}function Ki(S,U,q){let H=U.isScene===!0?U.overrideMaterial:null;for(let W=0,we=S.length;W<we;W++){let Fe=S[W],{object:be,geometry:Re,group:Ve}=Fe,et=Fe.material;et.allowOverride===!0&&H!==null&&(et=H),be.layers.test(q.layers)&&Fs(be,U,q,Re,et,Ve)}}function Fs(S,U,q,H,W,we){F!==null&&W.isNodeMaterial&&F.setObject(S,W),S.onBeforeRender(C,U,q,H,W,we),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(C,U,q,H,S,we),W.transparent===!0&&W.side===dn&&W.forceSinglePass===!1?(W.side=hn,W.needsUpdate=!0,C.renderBufferDirect(q,U,H,W,S,we),W.side=Ti,W.needsUpdate=!0,C.renderBufferDirect(q,U,H,W,S,we),W.side=dn):C.renderBufferDirect(q,U,H,W,S,we),S.onAfterRender(C,U,q,H,W,we)}function zr(S){let U=0;for(let q of S)q.texture!==null&&U++;return U}function Os(S,U,q){U.isScene!==!0&&(U=Ue);let H=Le.get(S),W=T.state.lights,we=T.state.shadowsArray,Fe=W.state.version,be=j.getParameters(S,W.state,we,U,q,T.state.lightProbeGridArray),Re=j.getProgramCacheKey(be),Ve=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let et=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=E.get(S.envMap||H.environment,et),H.envMapRotation=H.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Ve===void 0&&(S.addEventListener("dispose",nt),Ve=new Map,H.programs=Ve,H.programVariants=new Map);let at=Ve.get(Re);if(at!==void 0){if(H.currentProgram===at&&H.lightsStateVersion===Fe)return kc(S,be),at}else be.uniforms=j.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,q,be),S.onBeforeCompile(be,C),at=j.acquireProgram(be,Re),Ve.set(Re,at),H.uniforms=be.uniforms;let Be=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Be.clippingPlanes=ee.uniform),kc(S,be),H.needsLights=Iu(S),H.lightsStateVersion=Fe,H.needsLights&&(Be.ambientLightColor.value=W.state.ambient,Be.lightProbe.value=W.state.probe,Be.sunLights.value=W.state.sun,Be.sunLightShadows.value=W.state.sunShadow,Be.directionalLights.value=W.state.directional,Be.directionalLightShadows.value=W.state.directionalShadow,Be.spotLights.value=W.state.spot,Be.spotLightShadows.value=W.state.spotShadow,Be.rectAreaLights.value=W.state.rectArea,Be.ltc_1.value=W.state.rectAreaLTC1,Be.ltc_2.value=W.state.rectAreaLTC2,Be.pointLights.value=W.state.point,Be.pointLightShadows.value=W.state.pointShadow,Be.hemisphereLights.value=W.state.hemi,Be.sunShadowMatrix.value=W.state.sunShadowMatrix,Be.sunShadowCascade.value=W.state.sunShadowCascade,Be.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Be.spotLightMatrix.value=W.state.spotLightMatrix,Be.spotLightMap.value=W.state.spotLightMap,Be.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=zr(T.state.lightProbeGridArray),H.currentProgram=at,H.uniformsList=null,at}function Cu(S,U,q,H,W){let we=Le.get(S),Fe=we.currentProgram.id+","+H+","+W,be=we.programVariants.get(Fe);return be===void 0?(be=Os(S,U,q),we.programVariants.set(Fe,be)):(we.currentProgram=be,we.uniformsList=null,we.outputColorSpace=H,we.toneMapping=W),be}function Bc(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Cs.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function kc(S,U){let q=Le.get(S);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Ru(S,U,q,H,W){U.isScene!==!0&&(U=Ue),$e.resetTextureUnits();let we=U.fog,Fe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,be=se===null?C.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:lt.workingColorSpace,Re=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ve=E.get(H.envMap||Fe,Re),et=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,at=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Be=!!q.morphAttributes.position,ot=!!q.morphAttributes.normal,Dt=!!q.morphAttributes.color,St=Yn;H.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(St=C.toneMapping);let Mt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Zt=Mt!==void 0?Mt.length:0,ke=Le.get(H),an=T.state.lights;if(J===!0&&(Me===!0||S!==ie)){let Rt=S===ie&&H.id===B;ee.setState(H,S,Rt)}let pt=!1,Ii=!1;H.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==an.state.version||W.isBatchedMesh&&ke.batching===!1||!W.isBatchedMesh&&ke.batching===!0||W.isBatchedMesh&&ke.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&ke.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&ke.instancing===!1||!W.isInstancedMesh&&ke.instancing===!0||W.isSkinnedMesh&&ke.skinning===!1||!W.isSkinnedMesh&&ke.skinning===!0||W.isInstancedMesh&&ke.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ke.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ke.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ke.instancingMorph===!1&&W.morphTexture!==null||ke.envMap!==Ve||H.fog===!0&&ke.fog!==we||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ee.numPlanes||ke.numIntersection!==ee.numIntersection)||ke.vertexAlphas!==et||ke.vertexTangents!==at||ke.morphTargets!==Be||ke.morphNormals!==ot||ke.morphColors!==Dt||ke.morphTargetsCount!==Zt||ke.numLightProbeGrids!==zr(T.state.lightProbeGridArray)?pt=!0:(ke.outputColorSpace!==be||ke.toneMapping!==St)&&(Ii=!0):(pt=!0,ke.__version=H.version);let Kt=ke.currentProgram;(pt===!0||Ii===!0)&&(Kt=Ii===!0?Cu(H,U,W,be,St):Os(H,U,W),F&&H.isNodeMaterial&&F.onUpdateProgram(H,Kt,ke));let Hr=!1,pi=!1,Li=!1,ut=Kt.getUniforms(),Yt=ke.uniforms;if(ye.useProgram(Kt.program)&&(Hr=!0,pi=!0,Li=!0),H.id!==B&&(B=H.id,pi=!0),Hr||ie!==S){ye.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ut.setValue(N,"projectionMatrix",S.projectionMatrix),ut.setValue(N,"viewMatrix",S.matrixWorldInverse);let Ht=ut.map.cameraPosition;Ht!==void 0&&Ht.setValue(N,Oe.setFromMatrixPosition(S.matrixWorld)),tt.logarithmicDepthBuffer&&ut.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ut.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),ie!==S&&(ie=S,pi=!0,Li=!0)}if(ke.needsLights&&(an.state.sunShadowMap.length>0&&ut.setValue(N,"sunShadowMap",an.state.sunShadowMap,$e),an.state.directionalShadowMap.length>0&&ut.setValue(N,"directionalShadowMap",an.state.directionalShadowMap,$e),an.state.spotShadowMap.length>0&&ut.setValue(N,"spotShadowMap",an.state.spotShadowMap,$e),an.state.pointShadowMap.length>0&&ut.setValue(N,"pointShadowMap",an.state.pointShadowMap,$e)),W.isSkinnedMesh){ut.setOptional(N,W,"bindMatrix"),ut.setOptional(N,W,"bindMatrixInverse");let Rt=W.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),ut.setValue(N,"boneTexture",Rt.boneTexture,$e))}W.isBatchedMesh&&(ut.setOptional(N,W,"batchingTexture"),ut.setValue(N,"batchingTexture",W._matricesTexture,$e),ut.setOptional(N,W,"batchingIdTexture"),ut.setValue(N,"batchingIdTexture",W._indirectTexture,$e),ut.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&ut.setValue(N,"batchingColorTexture",W._colorsTexture,$e));let An=q.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&te.update(W,q,Kt),(pi||ke.receiveShadow!==W.receiveShadow)&&(ke.receiveShadow=W.receiveShadow,ut.setValue(N,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(Yt.envMapIntensity.value=U.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=Ex()),pi){if(ut.setValue(N,"toneMappingExposure",C.toneMappingExposure),ke.needsLights&&Pu(Yt,Li),we&&H.fog===!0&&ue.refreshFogUniforms(Yt,we),ue.refreshMaterialUniforms(Yt,H,he,Ne,T.state.transmissionRenderTarget[S.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Rt=M,Ht=0;for(let Kn of T.state.lightProbeGridArray)Kn.texture!==null&&(Rt.textures[Ht]=Kn.texture,Rt.min[Ht]=Kn.boundingBox.min,Rt.max[Ht]=Kn.boundingBox.max,Rt.resolution[Ht]=Kn.resolution,Ht++);for(let Kn in Rt)Rt[Kn].length=Ht;Yt.probesSH.value=Rt.textures,Yt.probesMin.value=Rt.min,Yt.probesMax.value=Rt.max,Yt.probesResolution.value=Rt.resolution}Cs.upload(N,Bc(ke),Yt,$e)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Cs.upload(N,Bc(ke),Yt,$e),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ut.setValue(N,"center",W.center),ut.setValue(N,"modelViewMatrix",W.modelViewMatrix),ut.setValue(N,"normalMatrix",W.normalMatrix),ut.setValue(N,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Rt=H.uniformsGroups;for(let Ht=0,Kn=Rt.length;Ht<Kn;Ht++){let Hc=Rt[Ht];He.update(Hc,Kt),He.bind(Hc,Kt)}}return Kt}function Pu(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Iu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(S,U,q){let H=Le.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Le.get(S.texture).__webglTexture=U,Le.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let q=Le.get(S);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,q=0){se=S,V=U,z=q;let H=null,W=!1,we=!1;if(S){let be=Le.get(S);if(be.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(N.FRAMEBUFFER,be.__webglFramebuffer),re.copy(S.viewport),ne.copy(S.scissor),Te=S.scissorTest,ye.viewport(re),ye.scissor(ne),ye.setScissorTest(Te),B=-1;return}else if(be.__webglFramebuffer===void 0)$e.setupRenderTarget(S);else if(be.__hasExternalTextures)$e.rebindTextures(S,Le.get(S.texture).__webglTexture,Le.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let et=S.depthTexture;if(be.__boundDepthTexture!==et){if(et!==null&&Le.has(et)&&(S.width!==et.image.width||S.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(S)}}let Re=S.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(we=!0);let Ve=Le.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ve[U])?H=Ve[U][q]:H=Ve[U],W=!0):S.samples>0&&$e.useMultisampledRTT(S)===!1?H=Le.get(S).__webglMultisampledFramebuffer:Array.isArray(Ve)?H=Ve[q]:H=Ve,re.copy(S.viewport),ne.copy(S.scissor),Te=S.scissorTest}else re.copy(Ce).multiplyScalar(he).floor(),ne.copy(We).multiplyScalar(he).floor(),Te=ze;if(q!==0&&(H=G),ye.bindFramebuffer(N.FRAMEBUFFER,H)&&ye.drawBuffers(S,H),ye.viewport(re),ye.scissor(ne),ye.setScissorTest(Te),W){let be=Le.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,q)}else if(we){let be=U;for(let Re=0;Re<S.textures.length;Re++){let Ve=Le.get(S.textures[Re]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Re,Ve.__webglTexture,q,be)}}else if(S!==null&&q!==0){let be=Le.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,be.__webglTexture,q)}B=-1};function zc(S){let U=Le.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=tt.textureFormatReadable(S.format),U.__typeReadable=tt.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,q,H,W,we,Fe,be=0){if(!(S&&S.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Le.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(Re=Re[Fe],Array.isArray(Re)&&(Re=Re[0])),Re){ye.bindFramebuffer(N.FRAMEBUFFER,Re);try{let Ve=S.textures[be],et=Ve.format,at=Ve.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+be);let Be=zc(Ve);if(Be.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-H&&q>=0&&q<=S.height-W&&N.readPixels(U,q,H,W,pe.convert(et),pe.convert(at),we)}finally{let Ve=se!==null?Le.get(se).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(S,U,q,H,W,we,Fe,be=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Le.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(Re=Re[Fe],Array.isArray(Re)&&(Re=Re[0])),Re)if(U>=0&&U<=S.width-H&&q>=0&&q<=S.height-W){ye.bindFramebuffer(N.FRAMEBUFFER,Re);let Ve=S.textures[be],et=Ve.format,at=Ve.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+be);let Be=zc(Ve);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ot),N.bufferData(N.PIXEL_PACK_BUFFER,we.byteLength,N.STREAM_READ),N.readPixels(U,q,H,W,pe.convert(et),pe.convert(at),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Dt=se!==null?Le.get(se).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,Dt);let St=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Qh(N,St,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ot),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,we),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(ot),N.deleteSync(St),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,q=0){let H=Math.pow(2,-q),W=Math.floor(S.image.width*H),we=Math.floor(S.image.height*H),Fe=U!==null?U.x:0,be=U!==null?U.y:0;$e.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,Fe,be,W,we),ye.unbindTexture()},this.copyTextureToTexture=function(S,U,q=null,H=null,W=0,we=0){let Fe,be,Re,Ve,et,at,Be,ot,Dt,St=S.isCompressedTexture?S.mipmaps[we]:S.image;if(q!==null)Fe=q.max.x-q.min.x,be=q.max.y-q.min.y,Re=q.isBox3?q.max.z-q.min.z:1,Ve=q.min.x,et=q.min.y,at=q.isBox3?q.min.z:0;else{let ut=Math.pow(2,-W);Fe=Math.floor(St.width*ut),be=Math.floor(St.height*ut),S.isDataArrayTexture?Re=St.depth:S.isData3DTexture?Re=Math.floor(St.depth*ut):Re=1,Ve=0,et=0,at=0}H!==null?(Be=H.x,ot=H.y,Dt=H.z):(Be=0,ot=0,Dt=0);let Mt=pe.convert(U.format),Zt=pe.convert(U.type),ke;U.isData3DTexture?($e.setTexture3D(U,0),ke=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?($e.setTexture2DArray(U,0),ke=N.TEXTURE_2D_ARRAY):($e.setTexture2D(U,0),ke=N.TEXTURE_2D),ye.activeTexture(N.TEXTURE0),ye.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),ye.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ye.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let an=ye.getParameter(N.UNPACK_ROW_LENGTH),pt=ye.getParameter(N.UNPACK_IMAGE_HEIGHT),Ii=ye.getParameter(N.UNPACK_SKIP_PIXELS),Kt=ye.getParameter(N.UNPACK_SKIP_ROWS),Hr=ye.getParameter(N.UNPACK_SKIP_IMAGES);ye.pixelStorei(N.UNPACK_ROW_LENGTH,St.width),ye.pixelStorei(N.UNPACK_IMAGE_HEIGHT,St.height),ye.pixelStorei(N.UNPACK_SKIP_PIXELS,Ve),ye.pixelStorei(N.UNPACK_SKIP_ROWS,et),ye.pixelStorei(N.UNPACK_SKIP_IMAGES,at);let pi=S.isDataArrayTexture||S.isData3DTexture,Li=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let ut=Le.get(S),Yt=Le.get(U),An=Le.get(ut.__renderTarget),Rt=Le.get(Yt.__renderTarget);ye.bindFramebuffer(N.READ_FRAMEBUFFER,An.__webglFramebuffer),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Ht=0;Ht<Re;Ht++)pi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Le.get(S).__webglTexture,W,at+Ht),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Le.get(U).__webglTexture,we,Dt+Ht)),N.blitFramebuffer(Ve,et,Ve+Fe,et+be,Be,ot,Be+Fe,ot+be,N.DEPTH_BUFFER_BIT,N.NEAREST);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||Le.has(S)){let ut=Le.get(S),Yt=Le.get(U);ye.bindFramebuffer(N.READ_FRAMEBUFFER,R),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,O);for(let An=0;An<Re;An++)pi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ut.__webglTexture,W,at+An):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ut.__webglTexture,W),Li?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Yt.__webglTexture,we,Dt+An):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Yt.__webglTexture,we),W!==0?N.blitFramebuffer(Ve,et,Ve+Fe,et+be,Be,ot,Be+Fe,ot+be,N.COLOR_BUFFER_BIT,N.NEAREST):Li?N.copyTexSubImage3D(ke,we,Be,ot,Dt+An,Ve,et,Fe,be):N.copyTexSubImage2D(ke,we,Be,ot,Ve,et,Fe,be);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Li?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(ke,we,Be,ot,Dt,Fe,be,Re,Mt,Zt,St.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(ke,we,Be,ot,Dt,Fe,be,Re,Mt,St.data):N.texSubImage3D(ke,we,Be,ot,Dt,Fe,be,Re,Mt,Zt,St):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,we,Be,ot,Fe,be,Mt,Zt,St.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,we,Be,ot,St.width,St.height,Mt,St.data):N.texSubImage2D(N.TEXTURE_2D,we,Be,ot,Fe,be,Mt,Zt,St);ye.pixelStorei(N.UNPACK_ROW_LENGTH,an),ye.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pt),ye.pixelStorei(N.UNPACK_SKIP_PIXELS,Ii),ye.pixelStorei(N.UNPACK_SKIP_ROWS,Kt),ye.pixelStorei(N.UNPACK_SKIP_IMAGES,Hr),we===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&N.generateMipmap(ke),ye.unbindTexture()},this.initRenderTarget=function(S){Le.get(S).__webglFramebuffer===void 0&&$e.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?$e.setTextureCube(S,0):S.isData3DTexture?$e.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?$e.setTexture2DArray(S,0):$e.setTexture2D(S,0),ye.unbindTexture()},this.resetState=function(){V=0,z=0,se=null,ye.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var xt=()=>globalThis.Logic,Wt=i=>/^H\d+[GYTPQR]$/.test(i),Vo=i=>!Wt(i)&&/[HD](~\d)?$/.test(i),Cx={S:"\uC2A4\uD398\uC774\uB4DC",H:"\uD558\uD2B8",D:"\uB2E4\uC774\uC544",C:"\uD074\uB7FD"},Rx={S:"\u2660",H:"\u2665",D:"\u2666",C:"\u2663"},Hd=i=>i.split("~")[0],yt=i=>{if(Wt(i))return`${xt().monthOf(i)}\uC6D4`;let e=Hd(i);return`${Cx[e.slice(-1)]} ${e.slice(0,-1)}`},De=i=>{if(Wt(i))return`${xt().monthOf(i)}\uC6D4`;let e=Hd(i);return`${e.slice(0,-1)}${Rx[e.slice(-1)]}`};function rn(i,e=[],t=7,n=""){let s=xt();return s.shuffle(s.fullDeck().filter(r=>!e.includes(r)),s.seeded(t)).slice(0,i).map(r=>r+n)}function Xt(i,e=[],t=7){let n=xt();return n.shuffle(n.hwatuDeck().filter(s=>!e.includes(s)),n.seeded(t)).slice(0,i)}function Lr(i){let e=i.start(),t={};Object.keys(i.piles).forEach(s=>{e[s]||(e[s]=[]),t[s]=0});let n={};return Object.entries(i.props?i.props():{}).forEach(([s,r])=>{n[s]={...Px,...r}}),{piles:e,tilt:t,face:{...i.startFace?i.startFace():{}},yaw:{},offset:{},free:i.startFree?i.startFree():{},props:n}}var Px={x:0,y:0,z:0,rx:0,ry:0,rz:0,s:1,vis:1},Un=i=>({1:{rx:0,rz:0},6:{rx:Math.PI,rz:0},2:{rx:-Math.PI/2,rz:0},5:{rx:Math.PI/2,rz:0},3:{rx:0,rz:Math.PI/2},4:{rx:0,rz:-Math.PI/2}})[i];function Dr(i){let e=(t,n)=>Math.abs(((t-n)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI)<1e-6;return[1,2,3,4,5,6].find(t=>e(i.rx,Un(t).rx)&&e(i.rz,Un(t).rz))}var Rc=(i,e)=>Object.keys(i.piles).find(t=>i.piles[t].includes(e));function Ec(i,e){let t=Rc(i,e);return t&&i.piles[t].splice(i.piles[t].indexOf(e),1),delete i.free[e],t}var Cc=i=>{let e=new Set;return i.filter(t=>e.has(t.id)?!1:e.add(t.id))};function Nr(i,e){switch(e.type){case"move":{let t=i.piles[e.from].splice(0,e.n);return t.forEach(n=>{i.yaw[n]=e.yaw||0,e.face!==void 0&&(i.face[n]=e.face)}),i.piles[e.to].unshift(...t),{dur:e.fast?600:e.n===1?950:1100,cards:t.map((n,s)=>({id:n,lift:e.fast?.2:.3,tiltZ:.2,delay:s*30}))}}case"pile":{let t=i.piles[e.from];return t.forEach(n=>{i.yaw[n]=e.yaw||0}),i.piles[e.to]=[...t,...i.piles[e.to]],i.piles[e.from]=[],{dur:1300,cards:t.map(n=>({id:n,lift:.4}))}}case"flip":{let t=i.piles[e.pile].splice(0,e.n);t.forEach(s=>{i.face[s]=!i.face[s]});let n=t.slice();return i.piles[e.pile].unshift(...t.reverse()),{dur:1300,pivot:"cards",delta:Math.PI,cards:n.map(s=>({id:s,lift:.36}))}}case"flipCard":return e.ids.forEach(t=>{i.face[t]=!i.face[t]}),{dur:1e3,cards:e.ids.map((t,n)=>({id:t,lift:.3,delay:n*(e.stagger??140)}))};case"insert":{let t=i.piles[e.pile],n=t.shift();return e.at==="bottom"?t.push(n):t.splice(e.at,0,n),{dur:e.fast?650:1600,cards:Cc([{id:n,zArc:e.fast?.55:.75},...t.map(s=>({id:s}))])}}case"toBottom":{let t=i.piles[e.pile],n=t.splice(0,e.n);return t.push(...n),{dur:e.fast?650:1200,cards:Cc([...n.map((s,r)=>({id:s,zArc:.9,delay:r*30})),...t.map(s=>({id:s}))])}}case"shift":return e.ids.forEach(t=>{let n=i.offset[t]||(i.offset[t]={dy:0,dz:0});n.dz+=e.dz||0,n.dy+=e.dy||0}),{dur:900,cards:e.ids.map(t=>({id:t}))};case"take":{let t=Ec(i,e.id);i.yaw[e.id]=0;let n=i.piles[e.to];n.splice(e.at??0,0,e.id);let s=[...t?i.piles[t]:[],...n].map(r=>({id:r}));return{dur:1700,cards:Cc([{id:e.id,lift:.3,slideOut:e.slideOut??.95},...s])}}case"collect":{let t=e.ids.slice();return t.forEach(n=>{Ec(i,n),i.yaw[n]=0,e.face!==void 0&&(i.face[n]=e.face)}),i.piles[e.to].unshift(...t),{dur:900,cards:t.slice().reverse().map((n,s)=>({id:n,lift:.25,delay:s*(e.stagger??60)}))}}case"tilt":{let t=e.angle-i.tilt[e.pile];return i.tilt[e.pile]=e.angle,{dur:1400,pivot:e.pile,delta:t,cards:i.piles[e.pile].map(n=>({id:n}))}}case"riffle":{e.from.forEach(n=>{i.piles[n]=[]}),i.piles[e.to]=e.order.slice();let t=e.order.length;return{dur:520,cards:e.order.map((n,s)=>({id:n,lift:.14,delay:(t-1-s)*110}))}}case"place":return e.cards.forEach(t=>{Ec(i,t.id),i.free[t.id]={x:t.x,y:t.y??.016/2,z:t.z,rotY:t.rotY||0},t.face!==void 0&&(i.face[t.id]=!!t.face)}),{dur:e.dur||900,cards:e.cards.map((t,n)=>({id:t.id,lift:e.lift??.25,delay:n*(e.stagger??120)}))};case"prop":{let t=Object.keys(e.set);return t.forEach(n=>{if(!i.props[n])throw new Error(`\uC5C6\uB294 \uC18C\uD488 ${n}`);Object.assign(i.props[n],e.set[n])}),{dur:e.dur||900,view:e.view,cards:[],props:t.map((n,s)=>({id:n,lift:e.lift??0,delay:s*(e.stagger??0)}))}}case"view":return{dur:1e3,view:e.name,cards:[]};default:return{dur:e.ms||1e3,cards:[]}}}function _t(i){let e=Lr(i),t=[];return{s:e,events:t,add(n){return Nr(e,n),t.push(n),n}}}var Zn=(i,{x0:e,dx:t,z:n=0,face:s,y0:r=.016/2})=>i.map((a,o)=>({id:a,x:e+o*t,z:n,y:r+o*.016*.7,face:s})),Gd=(i,e,t=0)=>{let n=i/12*Math.PI*2-Math.PI/2;return{x:Math.cos(n)*e,z:t+Math.sin(n)*e}};var Vd={"twenty-one":["deal",78,"\uC138 \uC904\uC744 \uBAA8\uC558\uB2E4\uAC00 \uD55C \uC7A5\uB9CC \uACF5\uAC1C"],"key-card":["pair",58,"\uC5F4\uC1E0 \uCE74\uB4DC\uC640 \uAD00\uAC1D \uCE74\uB4DC\uC758 \uC55E\uB4A4 \uAD00\uACC4"],"cross-cut":["cut",48,"\uAD50\uCC28\uD55C \uB450 \uBB36\uC74C\uC758 \uB192\uC774 \uCC28\uC774"],"four-aces":["cascade",68,"\uC5D0\uC774\uC2A4 \uB124 \uC7A5\uC744 \uC67C\uCABD\uBD80\uD130 \uD55C \uC7A5\uC529"],"overhand-control":["cut",51,"\uB9E8 \uC704 \uCE74\uB4DC\uC758 \uADC0\uD658"],ambitious:["rise",49,"\uB354\uBBF8 \uC704\uB85C \uB5A0\uC624\uB974\uB294 \uD55C \uC7A5"],reversed:["fan",75,"\uB4A4\uC9D1\uD78C \uCE74\uB4DC\uB9CC \uB0A8\uB294 \uBD80\uCC44\uAF34"],clock:["clock",81,"\uC2DC\uACC4\uC758 \uC6D0\uC8FC\uB97C \uB530\uB77C \uC774\uB3D9"],thirteen:["count",71,"\uC138 \uBB36\uC74C\uC758 \uB9C8\uC9C0\uB9C9 \uC22B\uC790"],kruskal:["grid",84,"\uD569\uB958 \uC9C0\uC810\uC774 \uBCF4\uC774\uB294 \uB124 \uC904"],"last-card":["count",62,"\uBC84\uB9B0 \uCE74\uB4DC\uC640 \uB0A8\uB294 \uCE74\uB4DC\uC758 \uAC04\uACA9"],"magicians-choice":["choice",76,"\uD0C8\uB77D \uB354\uBBF8\uB97C \uD558\uB2E8 \uC548\uCABD\uC5D0 \uC720\uC9C0"],"do-as-i-do":["mirror",65,"\uC11C\uB85C \uB2E4\uB978 \uB4B7\uBA74 \uB450 \uBC8C"],"five-card-code":["code",83,"\uC554\uD638 \uC21C\uC11C\uB97C \uC77D\uB294 \uB2E4\uC12F \uC790\uB9AC"],"red-black-pairs":["pair",79,"\uBE68\uAC15\uACFC \uAC80\uC815 \uB450 \uD589\uC758 \uC9DD"],stebbins:["count",62,"\uC138 \uCE78 \uAC04\uACA9\uC73C\uB85C \uB4DC\uB7EC\uB098\uB294 \uBB34\uB2AC"],"hummer-flip":["flip",78,"\uC55E\uB4A4\uAC00 \uC11E\uC778 \uAC00\uB85C \uBC30\uC5F4"],"four-burglars":["fan",68,"\uB124 \uB3C4\uB451\uC774 \uB2E4\uC2DC \uBAA8\uC774\uB294 \uC717\uC904"],"jack-sandwich":["pinch",69,"\uB450 \uC7AD \uC0AC\uC774\uC5D0\uC11C \uC62C\uB77C\uC624\uB294 \uCE74\uB4DC"],"hindu-force":["cut",46,"\uC544\uB798\uCABD\uC744 \uBCF4\uC5EC \uC8FC\uB294 \uD78C\uB450 \uCEF7"],glide:["glide",41,"\uBC14\uB2E5 \uD55C \uC7A5\uC744 \uC55E\uC73C\uB85C \uBE7C\uB294 \uACBD\uB85C"],"twenty-seven":["deal",82,"\uC544\uD649 \uC7A5\uC529 \uACB9\uCE5C \uC138\uB85C \uC5F4"],"ten-nineteen":["count",70,"\uC5F4 \uC7A5 \uC774\uD6C4\uC758 \uB098\uBA38\uC9C0 \uC704\uCE58"],"cut-deeper":["flip",65,"\uBC18\uC804\uB41C \uBB36\uC74C\uACFC \uCCAB \uB4B7\uBA74\uC758 \uACBD\uACC4"],"four-suits":["grid",82,"\uB124 \uBB34\uB2AC\uB97C \uAC19\uC740 \uC5F4\uC5D0\uC11C \uBE44\uAD50"],"count-stack":["count",81,"\uC717\uC904 \uC591\uB05D\uAE4C\uC9C0 \uC138\uB294 \uC21C\uC11C"],"false-cut":["cut",53,"\uC138 \uBB36\uC74C\uC758 \uBD84\uB9AC\uC640 \uC7AC\uACB0\uD569"],"break-control":["glide",42,"\uC0C8\uB07C\uC190\uAC00\uB77D\uC73C\uB85C \uC7A1\uB294 \uD2C8"],"red-black-balance":["mirror",80,"\uB450 \uC904\uC758 \uBE68\uAC15 \uAC80\uC815 \uADE0\uD615"],"mutus-pairs":["grid",85,"\uC9DD\uC774 \uD769\uC5B4\uC9C4 4\uD589 5\uC5F4"],princess:["fan",73,"\uC0AC\uB77C\uC9C0\uAE30 \uC804\uD6C4\uC758 \uD3BC\uCE5C \uC7A5\uC218"],monte:["choice",71,"\uD038\uC758 \uC774\uB3D9\uACFC \uB9C8\uC9C0\uB9C9 \uC704\uCE58"],"hw-think-month":["code",81,"\uC9C8\uBB38\uB9C8\uB2E4 \uC904\uC5B4\uB4DC\uB294 \uB2EC \uD6C4\uBCF4"],"hw-godori":["cascade",68,"\uACE0\uB3C4\uB9AC \uC138 \uC7A5\uC758 \uACF5\uAC1C \uC21C\uC11C"],"hw-month-cycle":["count",64,"\uB2EC\uC758 \uB2E4\uC74C \uC21C\uD658 \uC704\uCE58"],"hw-month-piles":["deal",68,"\uC138 \uB354\uBBF8 \uC704\uC5D0 \uB193\uC778 \uC6D4\uD328"],"hw-clock":["clock",82,"\uC6D0\uC744 \uADF8\uB9AC\uB294 \uC5F4\uB450 \uB2EC"],"hw-last-gwang":["count",63,"\uB9C8\uC9C0\uB9C9\uAE4C\uC9C0 \uB0A8\uC740 \uBE44\uAD11"],"hw-key-card":["pair",61,"\uC9DD\uC744 \uC774\uB8E8\uB294 \uB450 \uC6D4\uD328"],"hw-five-gwang":["choice",79,"\uC624\uAD11\uC5D0\uC11C \uBE60\uC9C0\uB294 \uD558\uB2E8 \uD328"],"hw-sandwich":["pinch",74,"\uB450 \uAD11 \uC0AC\uC774 \uBAA9\uD45C \uD328"],"hw-cross-cut":["cut",50,"\uC2ED\uC790\uB85C \uACB9\uCE5C \uC624\uB3D9\uACFC \uBB36\uC74C"],"hw-four-rain":["cascade",69,"\uBE44 \uB124 \uC7A5\uC744 \uD55C \uC7A5\uC529 \uACF5\uAC1C"],"hw-twenty-one":["deal",80,"\uC2A4\uBB3C\uD55C \uD328\uC758 \uC138 \uC5F4"],"hw-seasons":["grid",84,"\uC0AC\uACC4\uC808\uC758 \uC9DD\uC744 \uAC00\uB85C\uC138\uB85C\uB85C \uBE44\uAD50"],"hw-spell":["count",82,"\uC774\uB984 \uC74C\uC808\uB9C8\uB2E4 \uB298\uC5B4\uB098\uB294 \uD328"],"hw-rise":["rise",51,"\uB9E4\uC870\uAC00 \uB354\uBBF8 \uC704\uB85C \uADC0\uD658"],"hw-glide":["glide",45,"\uBE44\uAD11\uACFC \uBC14\uB2E5 \uD328\uB97C \uBC14\uAFB8\uB294 \uC21C\uAC04"],"hw-return":["rise",59,"\uC1A1\uD559\uC774 \uB3CC\uC544\uC624\uB294 \uCABD\uC744 \uAC15\uC870"],"hw-hindu":["cut",57,"\uBA48\uCD98 \uC790\uB9AC\uC758 \uACF5\uC0B0 \uB4A4\uC9D1\uAE30"],"hw-reversed":["fan",77,"\uAD6D\uD654\uB9CC \uBC18\uB300 \uBC29\uD5A5\uC778 \uAC00\uB85C \uD3BC\uCE68"],"hw-four-thieves":["fan",70,"\uB124 \uAD11\uC758 \uCD9C\uBC1C\uACFC \uC7AC\uB4F1\uC7A5"],"hw-pairs":["grid",85,"\uAC19\uC740 \uB2EC \uC9DD \uC0AC\uC774\uC758 \uD589\uACFC \uC5F4"],"hw-hummer":["flip",81,"\uD654\uD22C \uC55E\uB4B7\uBA74\uC744 \uAC00\uB85C\uB85C \uB300\uC870"],"hw-cut-deeper":["cut",56,"\uAE4A\uC740 \uCEF7 \uC544\uB798\uC758 \uBA67\uB3FC\uC9C0"],"hw-ten-nineteen":["count",71,"\uD558\uB2E8\uC5D0 \uC313\uC774\uB294 \uD328\uC640 \uBC9A\uAF43"],"hw-balance":["mirror",83,"\uB450 \uC904\uC5D0 \uB098\uB25C \uD53C\uC640 \uB057"],"hw-break":["glide",44,"\uB2E8\uD48D\uC744 \uB418\uB3CC\uB824 \uBCF4\uB0B4\uB294 \uAD6C\uAC04"],"hw-vanish":["fan",72,"\uADF8\uB9BC\uC774 \uD558\uB098 \uC0AC\uB77C\uC9C4 \uBD80\uCC44\uAF34"],"hw-monte":["choice",74,"\uC138 \uD6C4\uBCF4 \uC911 \uBE44\uAD11\uC744 \uCD94\uC801"],"french-drop":["transfer",51,"\uBC1B\uB294 \uC190\uC744 \uBA3C\uC800 \uB2EB\uB294 \uD504\uB80C\uCE58 \uB4DC\uB86D"],"classic-palm":["palm",58,"\uC190\uBC14\uB2E5 \uC548\uCABD\uC5D0 \uB3D9\uC804\uC744 \uAC10\uC308"],"coin-parity":["cover",79,"\uAC00\uB9B0 \uB3D9\uC804\uB9CC \uC55E\uB4A4\uAC00 \uBCF4\uC774\uC9C0 \uC54A\uAC8C"],"coin-blind-split":["split",77,"\uB098\uB208 \uB3D9\uC804\uC758 \uC591\uBA74\uC744 \uBE44\uAD50"],"num-1089":["predict",78,"\uC608\uC5B8\uC9C0\uC640 \uACC4\uC0B0 \uACB0\uACFC\uB97C \uC704\uC544\uB798\uB85C"],birthday:["math",82,"\uC0DD\uC77C \uACC4\uC0B0\uC758 \uC790\uB9AC \uAD6C\uBD84"],"always-five":["predict",81,"\uB9C8\uC9C0\uB9C9 5\uC640 \uC608\uC5B8\uC9C0\uC758 \uB300\uC870"],"missing-digit":["math",84,"\uC9C0\uC6B4 \uC22B\uC790\uB97C \uD55C \uC790\uB9AC\uB85C \uBCF5\uC6D0"],"calendar-nine":["grid",86,"\uC544\uD649 \uCE78 \uC544\uB798 \uD569\uACC4\uAC00 \uC798\uB9AC\uC9C0 \uC54A\uAC8C"],"magic-square":["grid",85,"\uBAA9\uD45C \uC218\uC5D0\uC11C \uB9C8\uBC29\uC9C4\uC73C\uB85C \uD3BC\uCE68"],"age-cards":["code",83,"\uB098\uC774 \uCE74\uB4DC \uC5EC\uC12F \uBB36\uC74C"],"dice-stack":["tower",45,"\uC8FC\uC0AC\uC704 \uD0D1\uC758 \uCE35\uBCC4 \uB208\uAE08"],"dice-sum":["roll",57,"\uC138 \uC8FC\uC0AC\uC704\uC758 \uC11C\uB85C \uB2E4\uB978 \uD68C\uC804"],"band-jump":["band",63,"\uAC80\uC9C0\uC640 \uC911\uC9C0\uC5D0\uC11C \uC57D\uC9C0\uC640 \uC18C\uC9C0\uB85C"],"rubber-pencil":["bend",55,"\uACE0\uC815\uD55C \uC190\uB05D\uC744 \uC911\uC2EC\uC73C\uB85C \uC5F0\uD544 \uD754\uB4E4\uAE30"],"three-cups":["cup",48,"\uD55C \uC30D\uC529 \uC5CE\uB294 \uCEF5"],"cups-ball":["stack",43,"\uACF5\uC744 \uB36E\uB294 \uCEF5\uACFC \uC218\uC9C1\uC73C\uB85C \uC313\uC774\uB294 \uCEF5"],"linking-clips":["link",73,"\uC811\uC740 \uC9C0\uD3D0 \uC591\uCABD \uD074\uB9BD\uC758 \uC5F0\uACB0"],"retention-vanish":["transfer",54,"\uC2DC\uC120\uC774 \uBA38\uBB34\uB294 \uCABD\uC758 \uC190 \uBA3C\uC800 \uC774\uB3D9"],"coin-multiply":["palm",66,"\uD3BC\uCE5C \uC190\uBC14\uB2E5\uC5D0\uC11C \uB3D9\uC804 \uC218 \uC99D\uAC00"],"which-hand":["cover",53,"\uC62C\uB77C\uAC14\uB2E4 \uB0B4\uB824\uC624\uB294 \uB450 \uC8FC\uBA39"],"remainder-guess":["math",83,"\uB098\uBA38\uC9C0 \uC138 \uC904\uC744 \uC21C\uC11C\uB300\uB85C \uC81C\uC2DC"],"favorite-digit":["math",84,"\uC88B\uC544\uD558\uB294 \uC22B\uC790\uC758 \uBC18\uBCF5"],"triple-37":["predict",80,"37 \uC608\uC5B8\uACFC \uB098\uB217\uC148"],"repeat-1001":["math",85,"\uB450 \uBC88 \uC4F4 \uC218\uC5D0\uC11C \uC778\uC218\uB97C \uC21C\uC11C\uB300\uB85C \uC81C\uAC70"],kaprekar:["math",83,"6174\uC5D0 \uC774\uB974\uB294 \uBE84\uC148"],"cyclic-142857":["predict",82,"\uD68C\uC804\uD558\uB294 \uC5EC\uC12F \uC790\uB9AC\uC640 \uC608\uC5B8 \uBE44\uAD50"],"bachet-guess":["math",85,"\uB450 \uBC88\uC758 \uD640\uC9DD \uC870\uAC74"],"nim-21":["mirror",86,"\uC591\uCABD \uBC1C\uD654 \uC21C\uC11C\uC640 \uB9C8\uC9C0\uB9C9 21"],"center-tear":["tear",70,"\uCC22\uC740 \uCABD\uC9C0\uC640 \uC190\uC5D0 \uB0A8\uC740 \uC870\uAC01"],"one-ahead":["switch",74,"\uBD09\uD22C \uC138 \uC7A5\uC744 \uC21C\uC11C\uB300\uB85C \uC804\uD658"],"card-calc":["code",81,"\uACC4\uC0B0\uC2DD \uC67C\uCABD\uC758 \uD2B8\uB7FC\uD504 \uACF5\uAC1C"],"hw-card-calc":["code",80,"\uACC4\uC0B0\uC2DD \uC67C\uCABD\uC758 \uD654\uD22C \uACF5\uAC1C"],"crazy-bands":["link",62,"\uC591\uC190 \uC0AC\uC774 \uB450 \uACE0\uBB34\uC904 \uAD50\uCC28"],"pencil-vanish":["vanish",52,"\uADC0 \uCABD\uC73C\uB85C \uB4E4\uC5B4 \uC62C\uB9AC\uB294 \uC5F0\uD544"],"sponge-balls":["palm",57,"\uC950\uC5C8\uB2E4 \uD3B4\uBA74 \uB2EC\uB77C\uC9C0\uB294 \uACF5\uC758 \uC218"],"card-at-number":["predict",64,"\uC9C0\uBA85\uD55C \uC218\uB9CC\uD07C \uB35C\uC5B4 \uB0B8 \uB4A4 \uD0B9 \uACF5\uAC1C"],"hw-at-number":["predict",67,"\uC9C0\uBA85\uD55C \uC704\uCE58\uC758 \uC6D4\uD328\uC640 \uC608\uC5B8"],"three-pile-sum":["count",73,"\uC138 \uBB36\uC74C\uACFC \uD569\uB9CC\uD07C \uB358 \uD328\uC758 \uACBD\uACC4"],"hw-three-pile":["count",75,"\uC138 \uB2EC\uC758 \uD569\uACFC \uB0A8\uC740 \uC6D4\uD328"],"coin-through-table":["through",44,"\uD0C1\uC790 \uC704\uC544\uB798 \uB450 \uC190\uC758 \uB192\uC774 \uCC28"],"coin-from-ear":["pinch",55,"\uADC0\uC5D0\uC11C \uC7A1\uC740 \uB3D9\uC804\uC744 \uD654\uBA74 \uC548\uC73C\uB85C"],"coin-through-hand":["through",52,"\uC190\uB4F1 \uC591\uCABD\uC758 \uAD50\uCC28"],"jumping-coin":["transfer",60,"\uC67C\uC190\uACFC \uC624\uB978\uC190 \uC0AC\uC774 \uB3D9\uC804 \uC774\uB3D9"],"coin-in-cloth":["veil",58,"\uB450 \uAD00\uAC1D\uACFC \uB9C8\uC220\uC0AC\uC758 \uC190\uC774 \uCC9C\uC5D0\uC11C \uB9CC\uB098\uB294 \uC21C\uC11C"],"rope-restore":["rope",61,"\uC591\uCABD\uC744 \uB2F9\uACA8 \uC808\uB2E8\uBA74\uC744 \uC5F0\uACB0"],"knot-vanish":["rope",66,"\uC591\uC190 \uC0AC\uC774 \uB9E4\uB4ED\uC774 \uD480\uB9AC\uB294 \uC9C0\uC810"],"bill-flip":["fold",68,"\uC9C0\uD3D0\uB97C \uC811\uC5C8\uB2E4 \uD3BC\uCE60 \uB54C\uC758 \uBC29\uD5A5 \uBC18\uC804"],"cloth-ball":["veil",60,"\uCC9C\uACFC \uBE68\uAC04 \uACF5\uC758 \uBD84\uB9AC"],"fibonacci-sum":["math",84,"\uD53C\uBCF4\uB098\uCE58 \uD56D\uACFC \uD569\uC744 \uC21C\uCC28 \uBC30\uC5F4"],"lightning-sum":["predict",85,"\uBBF8\uB9AC \uC4F4 \uD569\uC744 \uB9C8\uC9C0\uB9C9 \uC904\uACFC \uBE44\uAD50"],"weekday-2026":["math",81,"\uB0A0\uC9DC\uC5D0\uC11C \uC694\uC77C\uB85C \uB0B4\uB824\uAC00\uB294 \uC21C\uC11C"],"square-five":["math",83,"5\uB85C \uB05D\uB098\uB294 \uC218\uC758 \uACF1\uC148 \uB2E8\uACC4"],"cube-root":["math",80,"\uC138\uC81C\uACF1\uC758 \uCC98\uC74C\uACFC \uB05D \uC790\uB9AC"],"dice-position":["roll",63,"\uC8FC\uC0AC\uC704 \uB450 \uAC1C\uC640 \uCE74\uB4DC \uC704\uCE58\uC758 \uAD00\uACC4"],"hw-dice-position":["roll",61,"\uC8FC\uC0AC\uC704 \uD569\uC5D0 \uB9DE\uCD98 \uC6D4\uD328 \uACF5\uAC1C"],"magnet-hand":["fan",69,"\uD2B8\uB7FC\uD504\uB97C \uD3B4\uC11C \uC190\uBC14\uB2E5\uC5D0 \uBC00\uCC29"],"hw-magnet-hand":["fan",72,"\uD654\uD22C\uB97C \uC190\uBC14\uB2E5 \uC544\uB798\uB85C \uD3BC\uCE68"],"hw-twelve-piles":["mirror",83,"\uC704\uC544\uB798 \uC5F4\uC758 \uAC19\uC740 \uB2EC \uBE44\uAD50"],"hw-one-ahead":["predict",78,"\uBD80\uB978 \uB2EC\uACFC \uB4A4\uC9D1\uC740 \uD328\uB97C \uB300\uC870"],"riffle-force":["predict",67,"\uBA48\uCD98 \uCE74\uB4DC\uC640 \uC67C\uCABD \uC608\uC5B8\uC9C0"],"hw-riffle-force":["predict",69,"\uBA48\uCD98 \uD654\uD22C\uC640 \uC67C\uCABD \uC608\uC5B8\uC9C0"],"snap-change":["snap",54,"\uD295\uAE34 \uB4A4 \uCE74\uB4DC\uAC00 \uBC14\uB00C\uB294 \uC21C\uAC04"],"hw-snap-change":["snap",52,"\uBE44\uAD11\uC774 \uBC14\uB00C\uB294 \uC9E7\uC740 \uD68C\uC804"],"card-to-pocket":["vanish",61,"\uC8FC\uBA38\uB2C8 \uCABD\uC73C\uB85C \uD55C \uC7A5 \uC774\uB3D9"],"hw-twin-halves":["mirror",76,"\uD568\uAED8 \uBA48\uCD98 \uB450 \uB354\uBBF8\uC758 \uC6D4\uD328"],"hw-memory-grid":["grid",85,"\uD14C\uC774\uBE14\uC5D0\uC11C \uC9DD\uC774 \uB9DE\uB294 \uB450 \uC5F4"],"elbow-vanish":["vanish",56,"\uD314\uAFC8\uCE58 \uCABD\uC73C\uB85C \uBB38\uC9C0\uB974\uB294 \uACBD\uB85C"],"coin-through-cloth":["veil",58,"\uC811\uD78C \uCC9C \uC704\uC544\uB798\uB85C \uB3D9\uC804 \uD1B5\uACFC"],"misers-dream":["pinch",51,"\uD5C8\uACF5\uC5D0\uC11C \uC7A1\uC544 \uCEF5\uC73C\uB85C \uBCF4\uB0B4\uB294 \uC190"],"odd-even-hands":["cover",65,"\uB450 \uC8FC\uBA39\uACFC \uD640\uC9DD \uACB0\uACFC \uB300\uC870"],"paper-restore":["tear",71,"\uCC22\uC740 \uC885\uC774\uC640 \uBCF5\uC6D0\uB41C \uC885\uC774"],"cup-through-table":["through",47,"\uC885\uC774 \uC544\uB798 \uCEF5\uC774 \uC0AC\uB77C\uC9C0\uB294 \uB192\uC774"],"floating-pencil":["glide",56,"\uC190\uBC14\uB2E5\uACFC \uC5F0\uD544 \uC0AC\uC774\uC758 \uACE0\uC815\uC810"],"band-color-change":["band",61,"\uB450 \uC190\uC774 \uD3EC\uAC1C\uC9C8 \uB54C \uC0C9 \uC804\uD658"],"year-sum":["predict",84,"\uC11C\uB85C \uB2E4\uB978 \uACC4\uC0B0\uACFC \uAC19\uC740 \uC5F0\uB3C4"],"three-dice-number":["roll",65,"\uC8FC\uC0AC\uC704 \uC138 \uAC1C\uC640 \uAC01 \uC790\uB9BF\uC218"],"fifteen-game":["grid",85,"\uAC00\uB85C \uC138\uB85C \uB300\uAC01\uC120\uC758 15"],"sixteen-two":["deal",84,"\uC5F4\uC744 \uBC14\uAFBC \uB4A4 \uC624\uB978\uCABD \uCE74\uB4DC \uBD84\uB9AC"],"hw-sixteen-two":["deal",82,"\uB450 \uBC88\uC9F8 \uC9C8\uBB38 \uD6C4 \uC624\uB978\uCABD \uC6D4\uD328 \uBD84\uB9AC"],"count-the-cut":["count",74,"\uC790\uB978 \uBB36\uC74C\uACFC \uD3BC\uCE5C \uC22B\uC790 \uB300\uC751"],"hw-missing-month":["grid",82,"\uBE60\uC9C4 \uD55C \uC7A5\uACFC \uB098\uBA38\uC9C0 \uD654\uD22C \uB300\uC870"],"coin-cups-teleport":["cup",49,"\uB450 \uCEF5 \uC0AC\uC774 \uB3D9\uC804\uC758 \uCD9C\uBC1C\uACFC \uB3C4\uCC29"],"paper-fold-vanish":["fold",67,"\uC885\uC774\uAC00 \uB3D9\uC804\uC744 \uB36E\uB294 \uC21C\uC11C"],"rubber-coin":["bend",52,"\uC591\uC190 \uC0AC\uC774\uC5D0\uC11C \uB3D9\uC804 \uAC00\uC7A5\uC790\uB9AC \uAE30\uC6B8\uC784"],"phone-number":["math",82,"\uB9C8\uC9C0\uB9C9 \uC804\uD654\uBC88\uD638\uC758 \uC790\uB9AC \uB098\uB204\uAE30"],"force-matrix":["grid",86,"\uACE0\uB974\uB294 \uD589\uACFC \uC5F4\uC758 \uAD50\uCC28\uC810"],"age-thrice":["math",79,"\uB098\uC774\uAC00 \uC138 \uBC88 \uC774\uC5B4\uC9C0\uB294 \uB05D\uC904"],"shell-game":["cup",53,"\uC190\uC73C\uB85C \uAC00\uB9AC\uAE30 \uC804\uD6C4\uC758 \uCEF5 \uC704\uCE58"],"self-knot":["knot",58,"\uC190\uC218\uAC74 \uC591 \uB05D\uACFC \uB9E4\uB4ED \uB4DC\uB7EC\uB0B4\uAE30"],"professors-nightmare":["rope",78,"\uC138 \uAC00\uB2E5 \uAE38\uC774\uC758 \uC804\uD6C4 \uBE44\uAD50"],"lie-detector":["count",74,"\uB300\uB2F5\uD560 \uB54C\uB9C8\uB2E4 \uD55C \uC7A5\uC529 \uB298\uC5B4\uB098\uB294 \uCE74\uB4DC"],"hw-lie-detector":["count",77,"\uB300\uB2F5\uB9C8\uB2E4 \uB2EC\uB77C\uC9C0\uB294 \uD654\uD22C \uC904"],"triple-prediction":["cascade",71,"\uC138 \uB354\uBBF8 \uBC14\uB85C \uC544\uB798 \uACB0\uACFC \uC138 \uC7A5"],"hw-triple-prediction":["cascade",73,"\uC6D4\uD328 \uC138 \uC7A5\uC744 \uC608\uC5B8\uACFC \uB300\uC751"],"hw-cut-to-month":["cut",51,"\uBD80\uB978 \uB2EC\uC5D0\uC11C \uD55C \uBC88\uC5D0 \uBD84\uB9AC"],"forehead-coin":["pinch",56,"\uC774\uB9C8 \uB192\uC774\uC5D0\uC11C \uC190\uBC14\uB2E5\uC73C\uB85C \uB5A8\uC5B4\uC9D0"],"coin-roll":["roll",69,"\uC190\uB4F1 \uC704 \uC190\uAC00\uB77D\uC744 \uB530\uB77C \uB3D9\uC804 \uC774\uB3D9"],"coin-change":["switch",59,"\uC740\uC0C9\uC774 \uAE08\uC0C9\uC73C\uB85C \uBC14\uB00C\uB294 \uAD50\uCC28\uC810"],"calendar-column":["math",85,"\uB2EC\uB825\uC758 \uC138\uB85C \uB124 \uC218\uB97C \uC21C\uC11C\uB300\uB85C"],"nine-prediction":["predict",82,"\uC790\uB9BF\uC218\uC758 \uCD5C\uC885 \uD569\uACFC 9"],"square-root":["math",84,"\uC81C\uACF1\uADFC \uD6C4\uBCF4\uBD80\uD130 \uB9C8\uC9C0\uB9C9 \uC790\uB9AC\uAE4C\uC9C0"],"cloth-color-change":["veil",57,"\uB450 \uC190 \uC0AC\uC774\uC5D0\uC11C \uBC14\uB00C\uB294 \uCC9C\uC758 \uC0C9"],"one-hand-knot":["knot",54,"\uC8FC\uBA39 \uBC16\uC73C\uB85C \uBE60\uC838\uB098\uC624\uB294 \uB9E4\uB4ED"],"royal-marriage":["pair",79,"\uC655\uACFC \uC655\uBE44\uB97C \uB450 \uC7A5\uC529 \uBB36\uC5B4 \uACF5\uAC1C"],"hw-season-marriage":["pair",80,"\uAC19\uC740 \uACC4\uC808 \uD654\uD22C \uB450 \uC7A5\uC529 \uACF5\uAC1C"],"hw-cheongdan":["cascade",69,"\uC138 \uB354\uBBF8 \uC704 \uCCAD\uB2E8\uC744 \uCC28\uB840\uB85C \uACF5\uAC1C"],"lapping-vanish":["vanish",52,"\uD14C\uC774\uBE14 \uAC00\uC7A5\uC790\uB9AC\uC5D0\uC11C \uBE48\uC190\uC744 \uD3BC\uCE68"],"coin-through-hole":["through",62,"\uC885\uC774 \uAD6C\uBA4D\uACFC \uB450 \uB3D9\uC804\uC758 \uC9C0\uB984"],"digit-triangle":["predict",84,"\uC5ED\uC0BC\uAC01\uD615\uC758 \uB05D \uC218\uC640 \uC624\uB978\uCABD \uC608\uC5B8"],"times-eleven":["math",84,"11\uC744 \uACF1\uD560 \uB54C \uAC00\uC6B4\uB370 \uB4E4\uC5B4\uAC00\uB294 \uC218"],"gauss-sum":["math",81,"\uD070 \uB367\uC148 \uB450 \uC904 \uB300\uC870"],"bill-change":["fold",66,"\uC811\uC740 \uC9C0\uD3D0\uB97C \uD3B4\uBA70 \uC561\uBA74 \uC804\uD658"],"cloth-ball-vanish":["veil",57,"\uCC9C\uC744 \uAC77\uC740 \uB4A4 \uBE48\uC190 \uACF5\uAC1C"],"elmsley-count":["count",61,"\uB124 \uBC88 \uC138\uB294 \uCC99\uD558\uB294 \uBB36\uC74C\uC758 \uACBD\uACC4"],"top-palm":["vanish",59,"\uC8FC\uBA38\uB2C8\uB85C \uC190\uC774 \uD5A5\uD558\uB294 \uACBD\uB85C"],"hw-kruskal":["grid",84,"\uB450 \uC6D4\uD328 \uACBD\uB85C\uAC00 \uACB9\uCE58\uB294 \uACF3"],"touched-coin":["point",78,"\uC5F0\uD544 \uB05D\uC73C\uB85C \uC9DA\uB294 \uB3D9\uC804 \uC544\uD649 \uCE78"],"multiple-out":["choice",65,"\uC138 \uBB3C\uAC74 \uC911 \uB0A8\uAE34 \uC120\uD0DD\uACFC \uC608\uC5B8"],"seven-questions":["math",84,"\uC9C8\uBB38 \uC77C\uACF1 \uBC88\uC744 \uCC28\uB840\uB85C \uCD94\uAC00"],"afghan-bands":["link",73,"\uC798\uB77C\uC11C \uB2EC\uB77C\uC9C4 \uC885\uC774 \uACE0\uB9AC\uC758 \uD06C\uAE30"],"paddle-move":["band",65,"\uC5F0\uD544 \uC591 \uB05D\uC744 \uB530\uB77C\uAC00\uB294 \uACE0\uBB34\uC904"],"bill-balance":["balance",43,"\uC9C0\uD3D0 \uC704\uC5D0 \uC218\uC9C1\uC73C\uB85C \uC120 \uB3D9\uC804"],"hindu-glimpse":["cut",48,"\uC11E\uC73C\uBA74\uC11C \uB371 \uC544\uB7AB\uBA74\uC744 \uBCF4\uB294 \uD2C8"],"hw-hindu-glimpse":["cut",49,"\uC11E\uB2E4\uAC00 \uC5FF\uBCF4\uB294 \uC6D4\uD328"],"double-undercut":["rise",53,"\uB450 \uBC88 \uC790\uB974\uACE0 \uB9E8 \uC704\uB85C \uC62C\uB9AC\uB294 \uC704\uCE58"],"coin-from-bill":["fold",64,"\uC9C0\uD3D0\uB97C \uD3BC\uCE58\uBA70 \uB3D9\uC804 \uB4DC\uB7EC\uB0B4\uAE30"],"bobo-switch":["transfer",55,"\uACF5\uC911\uC5D0\uC11C \uC740\uC0C9\uACFC \uAE08\uC0C9\uC774 \uAD50\uCCB4"],"clock-tap":["clock",83,"\uC5F0\uD544 \uB05D\uC774 \uC6D0\uC8FC\uC758 \uC2DC\uAC01\uC744 \uAC00\uB9AC\uD0B4"],"coin-under-glass":["glass",46,"\uBB3C\uCEF5 \uBC11\uACFC \uBC1B\uCE68\uC758 \uC55E\uB4A4 \uAD00\uACC4"],"glass-paper":["glass",48,"\uB4A4\uC9D1\uC740 \uCEF5\uC758 \uC218\uBA74\uACFC \uBC1B\uCE68"],"faro-restore":["split",80,"\uBC18\uC529 \uAC00\uB978 \uB450 \uC904\uC774 \uB2E4\uC2DC \uD55C \uC904\uB85C"],"hw-faro":["split",78,"\uD654\uD22C \uC5EC\uB35F \uC7A5\uC744 \uBC88\uAC08\uC544 \uD569\uCE58\uAE30"],"crimp-locate":["glide",47,"\uC811\uC740 \uBAA8\uC11C\uB9AC\uAC00 \uC788\uB294 \uCE74\uB4DC \uBD84\uB9AC"],"russia-bear":["predict",85,"\uB7EC\uC2DC\uC544 \uACF0\uC758 \uC120\uD0DD\uACFC \uBD09\uD22C"],"coin-into-glass":["transfer",54,"\uBE48 \uCEF5\uACFC \uC954 \uC190\uC758 \uB3D9\uC804 \uAD50\uCC28"],"coin-matrix":["cover",73,"\uB124 \uBAA8\uC11C\uB9AC\uC758 \uCE74\uB4DC\uC640 \uBAA8\uC778 \uB3D9\uC804"],"wobble-flip":["toss",56,"\uACF5\uC911\uC5D0\uC11C \uB3D9\uC804 \uD55C \uBC14\uD034"],"clip-float":["glass",49,"\uBB3C \uC704 \uD074\uB9BD\uC774 \uBCF4\uC774\uB294 \uC218\uBA74"],"bill-catch":["drop",59,"\uC9C0\uD3D0 \uB099\uD558\uC640 \uB4A4\uB2A6\uAC8C \uB2EB\uD788\uB294 \uC190"],"arms-knot":["rope",60,"\uD314\uC744 \uAD50\uCC28\uD55C \uD6C4 \uC904 \uB2F9\uAE30\uAE30"],"intuition-split":["pair",78,"\uBE68\uAC15 \uAC80\uC815 \uB450 \uC904\uC758 \uBC29\uD5A5"],"hw-intuition-split":["pair",81,"\uADF8\uB9BC\uD328\uC640 \uD53C\uB97C \uB450 \uC5F4\uB85C \uB300\uC870"],"domino-chain":["grid",84,"\uB3C4\uBBF8\uB178 \uC591 \uB05D\uACFC \uBD09\uD22C"],"think-37":["predict",81,"\uC870\uAC74\uC774 \uBC14\uB00C\uC5B4\uB3C4 \uAC19\uC740 37"],"warm-coin":["pinch",76,"\uAD00\uAC1D\uC774 \uC954 \uB3D9\uC804\uACFC \uB418\uB3CC\uB824 \uB193\uB294 \uC190"],"sleeve-vanish":["vanish",54,"\uC18C\uB9E4 \uCABD\uC73C\uB85C \uBE60\uC9C0\uB294 \uB3D9\uC804"],"coin-triangle":["grid",83,"\uBC29\uD5A5\uC744 \uBC14\uAFB8\uB294 \uAF2D\uC9D3\uC810 \uC138 \uAC1C"],"inertia-coin":["snap",56,"\uBC1B\uCE68\uC744 \uD295\uAE34 \uB4A4 \uCEF5\uC73C\uB85C \uB099\uD558"],"floating-cup":["rise",47,"\uC591\uC190\uC744 \uBC8C\uB824\uB3C4 \uB5A0 \uC788\uB294 \uCEF5"],"dry-tissue":["glass",54,"\uBB3C\uC18D\uC5D0 \uC7A0\uAE34 \uCEF5\uACFC \uD734\uC9C0"],"royal-deal":["cascade",74,"\uB9C8\uC9C0\uB9C9 \uC190\uD328\uB9CC \uB85C\uC5F4 \uD50C\uB7EC\uC2DC\uB85C"],"hw-gwang-deal":["cascade",77,"\uB9C8\uC9C0\uB9C9 \uB2E4\uC12F \uC7A5\uC758 \uC624\uAD11"],"word-walk":["code",85,"\uAE00\uC790 \uC218\uB97C \uB530\uB77C\uAC00\uB294 \uC544\uB798\uCABD \uCE78"],"symbol-chart":["grid",86,"\uAE30\uD638 \uD45C\uC640 \uC120\uD0DD\uD55C \uB2F5"],"thumb-palm":["pinch",58,"\uC5C4\uC9C0 \uC548\uCABD\uC5D0 \uAC10\uCD98 \uB3D9\uC804"],"coin-cross-puzzle":["grid",83,"\uBAA8\uC11C\uB9AC \uB3D9\uC804\uC744 \uB450 \uC904\uC774 \uACF5\uC720"],"coin-rotation":["roll",70,"\uD55C \uBC14\uD034 \uB3C4\uB294 \uB3D9\uC804\uC758 \uC790\uC804"],"blow-coin":["toss",48,"\uC785\uAE40\uC744 \uB530\uB77C \uC794 \uC18D\uC73C\uB85C \uB5A8\uC5B4\uC9C0\uB294 \uB3D9\uC804"],"finger-sausage":["mirror",71,"\uB450 \uAC80\uC9C0 \uC0AC\uC774\uC5D0 \uC0DD\uAE30\uB294 \uCC29\uC2DC"],"hand-hole":["palm",66,"\uC190\uBC14\uB2E5\uACFC \uC885\uC774 \uAD00\uC758 \uC2DC\uC120 \uC815\uB82C"],"arrow-flip":["glass",52,"\uBB3C\uC744 \uBD80\uC740 \uB4A4 \uC5ED\uC804\uB418\uB294 \uD654\uC0B4\uD45C"],"back-palm":["vanish",55,"\uD2B8\uB7FC\uD504\uB97C \uC190\uB4F1 \uB4A4\uC5D0 \uB118\uAE30\uB294 \uD68C\uC804"],"hw-back-palm":["vanish",57,"\uD654\uD22C\uB97C \uC190\uB4F1 \uB4A4\uC5D0 \uB118\uAE30\uB294 \uD68C\uC804"],"pen-tap-vanish":["point",58,"\uC138 \uBC88\uC9F8 \uD39C \uB05D\uC774 \uB2FF\uB294 \uC21C\uAC04"],"coin-overhang":["balance",46,"\uD0C1\uC790 \uB05D\uC744 \uB118\uB3C4\uB85D \uD55C \uCE35\uC529 \uC313\uAE30"],"debruijn-coins":["clock",81,"\uC6D0\uD615 \uB3D9\uC804 \uC138 \uC7A5\uC758 \uC55E\uB4A4 \uCC28\uC774"],"bachet-objects":["code",80,"\uC138 \uBB3C\uAC74\uACFC \uC544\uB798\uC758 \uC8FC\uC778 \uC5F0\uACB0"],"fake-coin":["split",81,"\uC591\uD314\uC800\uC6B8 \uB450 \uADF8\uB8F9\uC774 \uC881\uD600\uC9C0\uB294 \uC21C\uC11C"],"glass-vanish":["veil",53,"\uCC9C \uC544\uB798\uC5D0\uC11C \uC0AC\uB77C\uC9C0\uB294 \uC794"],"postcard-walk":["link",74,"\uC5FD\uC11C\uB97C \uC798\uB77C \uB113\uD78C \uACE0\uB9AC \uC548\uCABD"],"finger-balance":["balance",50,"\uB450 \uC190\uC774 \uC5F0\uD544\uC758 \uBB34\uAC8C\uC911\uC2EC\uC5D0\uC11C \uB9CC\uB0A8"],"one-way-cards":["flip",78,"\uC11E\uC778 \uCE74\uB4DC \uC0AC\uC774 \uBC18\uB300\uB85C \uB4E4\uC5B4\uAC04 \uD55C \uC7A5"],"hw-one-way":["flip",79,"\uB4A4\uC9D1\uD600 \uAF42\uD78C \uD654\uD22C \uD55C \uC7A5"],"nim-coins":["count",80,"\uC0BC\uAC01\uD615\uC758 \uC544\uB798 \uC904\uBD80\uD130 \uC904\uC5B4\uB4DC\uB294 \uB3D9\uC804"],"click-pass":["transfer",54,"\uB9DE\uBD80\uB52A\uD790 \uB3D9\uC804 \uB450 \uAC1C\uC640 \uBE48\uC190"],"shell-coin":["palm",62,"\uC190\uBC14\uB2E5\uC5D0\uC11C \uC591\uC606\uC73C\uB85C \uAC08\uB77C\uC9C0\uB294 \uB3D9\uC804"],"ternary-weights":["mirror",85,"\uC800\uC6B8 \uB450 \uC811\uC2DC\uC640 \uCD94 \uB124 \uAC1C \uBE44\uAD50"],"birthday-pair":["grid",85,"\uC0DD\uC77C\uD45C\uC5D0\uC11C \uC911\uBCF5\uB41C \uCE78"],"muscle-reading":["cup",59,"\uC6C0\uC9C1\uC774\uB294 \uC190\uBAA9\uACFC \uB124 \uBC88\uC9F8 \uCEF5"],"sound-monte":["choice",70,"\uC88C\uC6B0 \uC0C1\uC790\uAC00 \uD754\uB4E4\uB9AC\uB294 \uC21C\uC11C"],"grandma-necklace":["rope",66,"\uB048\uC744 \uB2F9\uACA8 \uB5A8\uC5B4\uB728\uB9AC\uB294 \uC138 \uAD6C\uC2AC"],"bird-cage":["flip",60,"\uC0C8\uC640 \uC0C8\uC7A5 \uC591\uBA74\uC758 \uBE60\uB978 \uD68C\uC804"],"tilt-card":["rise",58,"\uC5D0\uC774\uC2A4 \uC544\uB798 \uD55C \uC7A5\uC774 \uB098\uD0C0\uB098\uB294 \uAC04\uACA9"],"hw-tilt":["rise",56,"\uBE44\uAD11 \uC544\uB798\uC5D0\uC11C \uB098\uC624\uB294 \uC6D4\uD328"],"muscle-pass":["toss",52,"\uC190\uBC14\uB2E5 \uC0AC\uC774\uB97C \uB6F0\uB294 \uB3D9\uC804\uC758 \uC815\uC810"],"han-ping-chien":["transfer",66,"\uB450 \uC190\uC744 \uD3B8 \uB4A4 \uC67C\uCABD \uB124 \uB3D9\uC804"],"bitten-coin":["pinch",64,"\uC190\uB05D\uC758 \uB3D9\uC804\uACFC \uAE68\uBB38 \uC790\uB9AC"],"coin-pairs":["pair",82,"\uB124 \uBC88\uC758 \uC774\uB3D9\uC73C\uB85C \uB0A8\uC740 \uB3D9\uC804 \uC30D"],benford:["grid",85,"\uC2E0\uBB38 \uC22B\uC790 \uCCAB \uC790\uB9AC\uC758 \uBD84\uD3EC"],"chop-cup":["cup",49,"\uB4E4\uC5B4 \uC62C\uB9B0 \uCEF5\uC758 \uBE48\uC790\uB9AC\uC640 \uACF5"],"straw-string":["rope",67,"\uB04A\uC5B4\uC9C4 \uBE68\uB300\uC640 \uC774\uC5B4\uC9C4 \uB048"],"straw-worm":["bend",63,"\uC885\uC774 \uC560\uBC8C\uB808\uAC00 \uAE38\uC5B4\uC9C0\uB294 \uBB3C\uBC29\uC6B8 \uC704\uCE58"],"paper-bridge":["glass",47,"\uC811\uC740 \uC885\uC774\uAC00 \uBC1B\uCE58\uB294 \uC794\uC758 \uB192\uC774"],"slip-force":["cut",60,"\uBA48\uCD94\uB77C\uACE0 \uD55C \uB450 \uBB36\uC74C \uC0AC\uC774 \uD55C \uC7A5"],"hw-slip-force":["cut",62,"\uBA48\uCD98 \uB450 \uB354\uBBF8 \uC544\uB798\uC11C \uB4A4\uC9D1\uB294 \uC6D4\uD328"],"penney-game":["count",78,"\uB3D9\uC804 \uB358\uC9C0\uAE30 \uACB0\uACFC\uAC00 \uCC28\uB840\uB300\uB85C \uC313\uC774\uB294 \uC904"],"envelope-coin":["through",63,"\uBD09\uD22C\uC640 \uC190\uBAA9 \uCABD\uC73C\uB85C \uB098\uC624\uB294 \uB3D9\uC804"],"backspin-coin":["roll",54,"\uC190\uC5D0\uC11C \uB5A0\uB098 \uB418\uB3CC\uC544\uC624\uB294 \uB3D9\uC804"],"graphite-palm":["transfer",68,"\uC885\uC774 \uC704 \uC810\uC5D0\uC11C \uC8FC\uBA39 \uC548\uCABD\uC73C\uB85C"],"near-hundred":["math",85,"100\uC5D0 \uAC00\uAE4C\uC6B4 \uACF1\uACFC \uD558\uB2E8 \uC815\uB2F5"],"rising-ball":["rise",50,"\uC300 \uC18D \uACF5\uC774 \uC794 \uC704\uB85C \uC62C\uB77C\uC624\uB294 \uACBD\uB85C"],"bending-water":["bend",65,"\uD750\uB974\uB294 \uBB3C\uC774 \uC606\uC73C\uB85C \uD718\uB294 \uBC29\uD5A5"],"floating-egg":["glass",50,"\uAC00\uB77C\uC549\uC740 \uB2EC\uAC40\uACFC \uB72C \uB2EC\uAC40 \uBE44\uAD50"],"mexican-turnover":["switch",57,"\uC190\uC744 \uB4A4\uC9D1\uB294 \uC21C\uAC04 \uD2B8\uB7FC\uD504 \uAD50\uD658"],"hw-mexican-turnover":["switch",60,"\uC190\uB4F1\uC774 \uB450 \uC6D4\uD328\uB97C \uB36E\uB294 \uC2DC\uC810"],"coin-hanoi":["tower",61,"\uC774\uB3D9\uD558\uB294 \uB3D9\uC804\uACFC \uC138 \uAE30\uB465\uC758 \uB192\uB0AE\uC774"],"coin-tray-game":["mirror",85,"\uC7C1\uBC18 \uC815\uC911\uC559\uC744 \uAE30\uC900\uC73C\uB85C \uB300\uCE6D \uC774\uB3D9"],"coin-in-bottle":["through",49,"\uBCD1 \uC785\uAD6C\uC640 \uB3D9\uC804\uC758 \uC218\uC9C1 \uC774\uB3D9"],"pencil-reading":["point",75,"\uC5F0\uD544 \uB05D\uC774 \uADF8\uB9AC\uB294 \uC22B\uC790 \uC21C\uC11C"],"memory-palace":["code",84,"\uC5F4 \uC790\uB9AC \uC22B\uC790\uAC00 \uAC10\uCDB0\uC84C\uB2E4 \uB3CC\uC544\uC634"],"appearing-coin-water":["glass",48,"\uBB3C\uC744 \uBD80\uC740 \uB4A4 \uCEF5 \uC704\uC5D0 \uB3D9\uC804 \uB4F1\uC7A5"],"rope-bottle":["rope",52,"\uB048\uC744 \uC7A1\uC544 \uC62C\uB9B4 \uB54C \uBCD1\uACFC\uC758 \uAC04\uACA9"],"ice-lift":["pinch",50,"\uC2E4 \uB05D\uC758 \uC5BC\uC74C\uC774 \uC218\uBA74\uC744 \uB5A0\uB098\uB294 \uC21C\uAC04"],"second-deal":["deal",68,"\uB098\uB208 \uCE74\uB4DC\uC758 \uB9E8 \uC704 \uC704\uCE58 \uB300\uC870"],"hw-second-deal":["deal",66,"\uB098\uB208 \uD654\uD22C\uC758 \uB9E8 \uC704 \uC6D4\uD328 \uB300\uC870"],"coin-star":["grid",85,"\uB2E4\uC12F \uC904\uC744 \uB9CC\uB4DC\uB294 \uBCC4 \uBAA8\uC591 \uAF2D\uC9D3\uC810"],"wythoff-coins":["split",81,"\uC740\uC0C9\uACFC \uAE08\uC0C9 \uB3D9\uC804\uC758 \uB0A8\uC740 \uAC1C\uC218"],"pull-vanish":["vanish",56,"\uC18C\uB9E4\uB85C \uB04C\uB824\uAC00\uB294 \uB3D9\uC804\uC758 \uBC29\uD5A5"],"barnum-reading":["code",79,"\uBD09\uD22C \uC544\uB798 \uC131\uACA9 \uD480\uC774 \uB300\uC870"],"fold-to-moon":["fold",78,"\uC811\uC744\uC218\uB85D \uB298\uC5B4\uB098\uB294 \uC885\uC774 \uB450\uAED8"],"singing-glass":["glass",57,"\uC794\uC758 \uAC00\uC7A5\uC790\uB9AC\uB97C \uB530\uB77C\uAC00\uB294 \uC190\uB05D"],"straw-potato":["through",51,"\uAC10\uC790\uB97C \uAFF0\uB6AB\uB294 \uBE68\uB300\uC758 \uC218\uC9C1\uC120"],"interleaved-books":["pair",69,"\uC591\uC190 \uC0AC\uC774 \uACB9\uCCD0\uC9C4 \uB450 \uACF5\uCC45"],"biddle-steal":["vanish",73,"\uB2E4\uC12F \uC7A5 \uC911 \uC8FC\uBA38\uB2C8\uC5D0\uC11C \uB098\uC628 \uD55C \uC7A5"],"hw-biddle-steal":["vanish",75,"\uC0AC\uB77C\uC9C4 \uC6D4\uD328\uC640 \uC8FC\uBA38\uB2C8 \uC704\uCE58"],"twelve-coins":["grid",85,"\uC5F4\uB450 \uB3D9\uC804\uC744 \uB124 \uAC1C\uC529 \uBB36\uB294 \uC800\uC6B8"],"bottle-cap-coin":["rise",50,"\uC591\uC190\uC73C\uB85C \uAC10\uC2FC \uBCD1 \uC785\uAD6C\uC758 \uB3D9\uC804"],"coin-cradle":["roll",74,"\uD55C \uC904 \uB05D\uC5D0\uC11C \uD295\uACA8 \uB098\uAC00\uB294 \uD55C \uAC1C"],"monty-hall":["choice",61,"\uCC98\uC74C \uACE0\uB978 \uCEF5\uACFC \uBC14\uAFBC \uCEF5"],"crowd-wisdom":["grid",78,"\uBCD1 \uC624\uB978\uCABD\uC758 \uCD94\uC815\uAC12\uACFC \uD3C9\uADE0"],"benham-disk":["flip",68,"\uD68C\uC804\uD310\uC758 \uD751\uBC31\uC5D0\uC11C \uC0C9\uC73C\uB85C \uC804\uD658"],flexagon:["fold",69,"\uC591\uCABD\uC744 \uC811\uC5B4 \uC548 \uBCF4\uC774\uB358 \uBA74 \uB178\uCD9C"],"mesh-glass":["glass",50,"\uAC70\uAFB8\uB85C \uC120 \uC794\uACFC \uCC9C\uC758 \uC811\uCD09\uBA74"],"classic-pass":["snap",55,"\uD295\uAE34 \uC21C\uAC04 \uB9E8 \uC704\uB85C \uC62C\uB77C\uC628 \uCE74\uB4DC"],"hw-classic-pass":["snap",54,"\uB36E\uACE0 \uD295\uAE34 \uB4A4 \uC6D4\uD328 \uC7AC\uB4F1\uC7A5"],"coin-lever":["balance",48,"\uC790\uAC00 \uC218\uD3C9\uC744 \uC774\uB8E8\uB294 \uBC1B\uCE68\uC810"],"coin-swirl":["roll",52,"\uC794 \uBCBD\uC744 \uB530\uB77C \uB3C4\uB294 \uB3D9\uC804"],"shuttle-pass":["transfer",57,"\uB358\uC9C0\uB294 \uCC99\uD55C \uB4A4 \uC591\uC190\uC744 \uD3BC\uCE68"],"fake-coin-flips":["mirror",83,"\uC2E4\uC81C \uAE30\uB85D\uACFC \uAFB8\uBBFC \uAE30\uB85D \uBE44\uAD50"],"arm-span-height":["rope",72,"\uC591\uC190\uC744 \uBC8C\uB9B0 \uAE38\uC774\uC640 \uD0A4\uB97C \uBE44\uAD50"],"floating-clip-magnet":["rise",52,"\uC2E4 \uC544\uB798 \uD074\uB9BD\uC774 \uBA48\uCD98 \uB192\uC774"],"blow-ball-bottle":["toss",55,"\uC785\uAD6C\uC5D0\uC11C \uBC18\uB300\uB85C \uD280\uC5B4\uB098\uC628 \uC885\uC774 \uACF5"],"raw-egg-spin":["roll",59,"\uBA48\uCDC4\uB2E4\uAC00 \uB2E4\uC2DC \uB3C4\uB294 \uB2EC\uAC40"],"rising-glass":["rise",50,"\uC794 \uBC16\uC73C\uB85C \uC62C\uB77C\uC624\uB294 \uD2B8\uB7FC\uD504"],"hw-rising-glass":["rise",52,"\uC794 \uC704\uB85C \uC19F\uB294 \uD654\uD22C \uD55C \uC7A5"],"binary-bags":["grid",84,"\uC5F4 \uBD09\uD22C\uC758 \uAC12\uACFC \uD569"],"coin-through-card":["through",53,"\uCE74\uB4DC \uC544\uB798 \uC794 \uC18D\uC73C\uB85C \uB5A8\uC5B4\uC9C0\uB294 \uB3D9\uC804"],"doomsday-any-year":["math",85,"\uB0A0\uC9DC\uC5D0\uC11C \uC694\uC77C\uC744 \uCC3E\uB294 \uB05D\uCE78"],"two-guards":["choice",82,"\uB450 \uBB38\uACFC \uB2F5\uC5D0 \uB530\uB978 \uBC29\uD5A5"],"hat-parity":["count",76,"\uC77C\uB82C\uB85C \uC120 \uB2E4\uC12F \uBAA8\uC790\uC758 \uC0C9 \uBE44\uAD50"],"foil-boat":["veil",64,"\uC740\uBC15\uC9C0 \uBC30 \uC911\uC559\uC5D0 \uBAA8\uC778 \uB3D9\uC804"],"string-phone":["rope",63,"\uB450 \uCEF5 \uC0AC\uC774 \uD33D\uD33D\uD55C \uC2E4\uACFC \uC190"],"pinhole-viewer":["flip",80,"\uC791\uC740 \uAD6C\uBA4D\uC744 \uC9C0\uB098 \uB4A4\uC9D1\uD78C \uC0C1"],"classic-force":["fan",70,"\uD3BC\uCE5C \uC911\uC559\uC5D0\uC11C \uC120\uD0DD\uD55C \uCE74\uB4DC"],"hw-classic-force":["fan",72,"\uBD80\uCC44\uAF34 \uC0AC\uC774 \uC190\uC774 \uACE0\uB978 \uC6D4\uD328"],"stripper-deck":["split",65,"\uC591\uCABD \uBB36\uC74C \uC0AC\uC774 \uBE60\uC838\uB098\uC624\uB294 \uCE74\uB4DC"],"hw-stripper-deck":["split",63,"\uB458\uB85C \uB2F9\uAE30\uBA74 \uBD84\uB9AC\uB418\uB294 \uC6D4\uD328"],"elbow-catch":["pinch",52,"\uD314\uAFC8\uCE58\uC5D0\uC11C \uC190\uBC14\uB2E5\uC73C\uB85C \uD0D1 \uC7A1\uAE30"],"three-coin-illusion":["palm",69,"\uBE44\uBE44\uB294 \uB450 \uC190 \uC0AC\uC774 \uC138 \uBC88\uC9F8 \uB3D9\uC804"],"mutilated-board":["grid",86,"\uC798\uB9B0 \uB450 \uADC0\uD241\uC774\uC640 \uB0A8\uC740 \uCE78"],"aristotle-illusion":["pinch",65,"\uAD50\uCC28\uD55C \uAC80\uC9C0\uC640 \uC911\uC9C0 \uC0AC\uC774 \uAD6C\uC2AC"],"rolling-race":["roll",68,"\uBE44\uD0C8 \uB05D\uAE4C\uC9C0 \uACE0\uB9AC\uC640 \uACF5\uC758 \uAC70\uB9AC"],"coupled-pendulums":["swing",59,"\uB450 \uC9C4\uC790\uC758 \uC704\uC0C1 \uCC28\uC774"],"memorized-deck":["count",81,"\uBC88\uD638\uC5D0 \uD574\uB2F9\uD558\uB294 \uCE74\uB4DC\uB9CC \uC544\uB798\uB85C"],"hw-memorized-deck":["count",79,"\uBD80\uB978 \uC790\uB9BF\uC218\uC758 \uD654\uD22C \uBD84\uB9AC"],"top-change":["switch",59,"\uC190\uC774 \uC9C0\uB098\uBA70 \uBC14\uB010 \uD2B8\uB7FC\uD504"],"hw-top-change":["switch",61,"\uC190\uC744 \uAC77\uC73C\uBA74 \uBC14\uB00C\uB294 \uC6D4\uD328"],"devils-board":["grid",86,"\uC5F4\uC5EC\uC12F \uB3D9\uC804 \uC911 \uB4A4\uC9D1\uC740 \uC790\uB9AC"],"euler-disk-coin":["spin",51,"\uC4F0\uB7EC\uC9C0\uAE30 \uC9C1\uC804\uC758 \uC9E7\uC740 \uD68C\uC804"],"fifth-root":["math",84,"\uB2E4\uC12F \uC81C\uACF1\uC758 \uB05D \uC790\uB9AC\uC640 \uC6D0\uB798 \uC218"],"ramsey-six":["clock",82,"\uC6D0 \uC704 \uC5EC\uC12F \uC9C0\uC810\uACFC \uC0BC\uAC01\uD615"],"cartesian-diver":["glass",48,"\uBB3C\uC18D \uC7A0\uC218\uBD80\uC640 \uBCD1\uC744 \uB204\uB974\uB294 \uC190"],"wax-resist":["point",72,"\uBD93\uB05D\uC744 \uB530\uB77C \uB098\uD0C0\uB098\uB294 \uBE44\uBC00 \uAE00\uC528"],"torn-restored-card":["tear",64,"\uC870\uAC01 \uCE74\uB4DC\uC640 \uC591\uC190\uC744 \uB9DE\uB300\uB294 \uC21C\uAC04"],"hw-torn-restored":["tear",65,"\uD654\uD22C \uC870\uAC01\uC744 \uB9DE\uCDB0 \uB2E4\uC2DC \uACF5\uAC1C"],"short-card":["glide",48,"\uB118\uAE30\uB2E4 \uBA48\uCD98 \uC9C0\uC810\uC758 \uCE74\uB4DC"],"hw-short-card":["glide",47,"\uBA48\uCD98 \uC704\uCE58\uC758 \uC6D4\uD328\uB97C \uBE7C\uB294 \uBC29\uD5A5"],"coin-paper-drop":["drop",56,"\uC885\uC774\uC640 \uB3D9\uC804\uC758 \uB3D9\uC2DC \uB099\uD558"],"straw-coin-lift":["pinch",63,"\uBE68\uB300 \uB05D\uC5D0 \uBD99\uC5EC \uCEF5\uC5D0 \uC62E\uAE30\uB294 \uB3D9\uC804"],"peasant-multiply":["grid",84,"\uC67C\uCABD \uC808\uBC18\uACFC \uC624\uB978\uCABD \uB450 \uBC30"],"nine-fingers":["count",83,"\uC811\uC740 \uC190\uAC00\uB77D \uC591\uC606\uC758 \uC218"],"teen-multiply":["math",84,"11\uC5D0\uC11C 19 \uC0AC\uC774 \uB450 \uC218\uC758 \uACF1"],"pepper-soap":["point",76,"\uC190\uB05D \uC8FC\uC704\uC5D0\uC11C \uBC14\uAE65\uC73C\uB85C \uD37C\uC9C0\uB294 \uD6C4\uCD94"],"bottom-deal":["glide",42,"\uCE74\uB4DC \uBC11\uC7A5\uC5D0\uC11C \uBE60\uC9C0\uB294 \uD55C \uC7A5"],"hw-bottom-deal":["glide",43,"\uD654\uD22C \uBC11\uC7A5\uC758 \uC218\uD3C9 \uC774\uB3D9"],shiner:["predict",73,"\uC5CE\uC5B4 \uB193\uC740 \uCE74\uB4DC\uC640 \uC801\uC5B4\uB454 \uB2F5"],"hw-shiner":["predict",76,"\uC5CE\uC740 \uD654\uD22C\uC758 \uB2EC\uACFC \uC801\uC5B4\uB454 \uB2F5"],"svengali-deck":["fan",78,"\uBA48\uCD98 \uC790\uB9AC\uB97C \uAC08\uB77C \uAC19\uC740 \uCE74\uB4DC \uACF5\uAC1C"],"bulgarian-solitaire":["count",84,"\uB3D9\uC804 \uB354\uBBF8\uC758 \uB192\uC774 1\uBD80\uD130 5\uAE4C\uC9C0"],"water-coin-drop":["drop",48,"\uBB3C\uC18D \uD45C\uC801\uACFC \uBE57\uB098\uAC00\uB294 \uB3D9\uC804"],"petals-rose":["roll",69,"\uB2E4\uC12F \uC8FC\uC0AC\uC704\uC758 \uAC00\uC6B4\uB370 \uB208"],"sixty-four-sixty-five":["fold",83,"\uC815\uC0AC\uAC01\uD615\uC774 \uC9C1\uC0AC\uAC01\uD615\uC774 \uB418\uB294 \uBA74\uC801"],"dragon-illusion":["flip",66,"\uC885\uC774 \uC6A9\uC758 \uC5BC\uAD74\uACFC \uAD00\uCC30 \uBC29\uD5A5"],"spread-cull":["cascade",77,"\uC544\uB798\uCABD\uC5D0\uC11C \uBAA8\uC774\uB294 \uC5D0\uC774\uC2A4 \uB124 \uC7A5"],"hw-spread-cull":["cascade",78,"\uD3BC\uCE5C \uB4A4 \uB2E4\uC2DC \uBAA8\uC774\uB294 \uAD11 \uB124 \uC7A5"],"pinky-count":["cut",61,"\uC9C0\uBA85\uD55C \uC7A5\uC218\uB97C \uD55C \uBC88\uC5D0 \uB5BC\uC5B4 \uD3BC\uCE68"],"hw-pinky-count":["cut",60,"\uBD80\uB978 \uC218\uB9CC\uD07C \uD654\uD22C \uBB36\uC74C\uC744 \uBD84\uB9AC"],"fair-bent-coin":["code",83,"\uD71C \uB3D9\uC804 \uC606\uC5D0 \uC313\uC774\uB294 \uACB0\uACFC\uD45C"],"water-drop-lens":["point",73,"\uBB3C\uBC29\uC6B8 \uC544\uB798 \uC791\uC740 \uAE00\uC528"],"simpson-paradox":["grid",84,"\uC804\uBC18 \uD6C4\uBC18 \uAE30\uB85D\uACFC \uD569\uC0B0 \uD589"],"schelling-point":["mirror",81,"\uB450 \uC0AC\uB78C \uB2F5\uC548\uC774 \uB3D9\uC2DC\uC5D0 \uB098\uD0C0\uB0A8"],"bottle-tornado":["spin",54,"\uB4A4\uC9D1\uC740 \uBCD1 \uC0AC\uC774 \uC18C\uC6A9\uB3CC\uC774"],"straw-oboe":["count",73,"\uC790\uB97C\uC218\uB85D \uC9E7\uC544\uC9C0\uB294 \uBE68\uB300 \uAE38\uC774"],"pocket-index":["choice",69,"\uACE0\uB978 \uBB34\uB2AC\uC5D0\uC11C \uC190\uC774 \uC8FC\uBA38\uB2C8\uB85C"],"hw-pocket-index":["choice",72,"\uBD80\uB978 \uB2EC\uC5D0\uC11C \uC8FC\uBA38\uB2C8\uB85C \uC774\uB3D9"],"card-through-hank":["veil",64,"\uCC9C \uC544\uB798\uC5D0\uC11C \uBE60\uC838\uB098\uC624\uB294 \uCE74\uB4DC"],"hw-through-hank":["veil",66,"\uCC9C \uAC00\uC7A5\uC790\uB9AC \uBC16\uC73C\uB85C \uB098\uC628 \uC6D4\uD328"],"friction-angle":["glide",63,"\uAE30\uC6B8\uC778 \uCC45\uACFC \uD568\uAED8 \uBBF8\uB044\uB7EC\uC9C0\uB294 \uB3D9\uC804"],"coin-by-sound":["drop",65,"\uBC14\uB2E5\uC5D0 \uBA3C\uC800 \uB5A8\uC5B4\uC9C0\uB294 \uB3D9\uC804"],"hand-foot-conflict":["spin",78,"\uBC1C\uC758 \uD68C\uC804\uACFC \uC190\uC73C\uB85C \uC4F4 6\uC758 \uBC29\uD5A5"],"scrambled-words":["code",84,"\uCCAB \uAE00\uC790\uC640 \uB05D \uAE00\uC790\uAC00 \uB0A8\uB294 \uBB38\uC7A5"],"paper-helicopter":["spin",61,"\uC885\uC774 \uB0A0\uAC1C\uAC00 \uB3CC\uBA70 \uB0B4\uB824\uAC00\uB294 \uACBD\uB85C"],"needle-compass":["spin",78,"\uC218\uBA74 \uC704 \uBC14\uB298\uC774 \uBD81\uCABD\uC5D0\uC11C \uBA48\uCDA4"],"peek-control":["rise",54,"\uC5FF\uBCF8 \uBAA8\uC11C\uB9AC\uC5D0\uC11C \uB9E8 \uC704\uB85C"],"hw-peek-control":["rise",56,"\uC5FF\uBCF8 \uC6D4\uD328\uB97C \uC704\uB85C \uBAA8\uC73C\uAE30"],"card-throw":["toss",63,"\uD55C \uC904\uB85C \uB0A0\uC544\uAC00\uB294 \uB450 \uCE74\uB4DC"],"hw-throw":["toss",66,"\uACB9\uCE5C \uD654\uD22C\uAC00 \uB0A0\uC544\uAC00\uBA70 \uBD84\uB9AC"],"coin-battery":["tower",47,"\uB3D9\uC804 \uC804\uC9C0\uC640 \uC0C1\uB2E8 \uBD88\uBE5B"],"vinegar-shine":["cup",52,"\uCEF5\uC5D0\uC11C \uAEBC\uB0B8 \uB3D9\uC804\uC758 \uAD11\uD0DD"],"days-later":["math",84,"\uAE30\uC900\uC77C\uACFC \uB9C8\uC9C0\uB9C9 \uC694\uC77C \uB300\uC870"],"clock-overlap":["clock",80,"\uB450 \uC2DC\uACD7\uBC14\uB298\uC774 \uACB9\uCE58\uB294 \uAC12"],"mirror-angle":["mirror",76,"\uC591\uCABD \uAC70\uC6B8 \uC0AC\uC774\uC5D0 \uC0DD\uAE34 \uB3D9\uC804"],"bag-lift":["rise",54,"\uBD09\uC9C0\uAC00 \uBD80\uD480\uBA70 \uB4E4\uB9AC\uB294 \uCC45"],"marked-deck":["code",81,"\uB4B7\uBA74 \uC544\uB798\uC758 \uC774\uB984\uACFC \uC2E4\uC81C \uC22B\uC790 \uB300\uC870"],"hw-marked":["code",83,"\uB4B7\uBA74 \uC544\uB798 \uC6D4 \uC774\uB984\uACFC \uD328\uB97C \uB300\uC870"],"oil-water":["split",79,"\uC11E\uC740 \uCE74\uB4DC\uC5D0\uC11C \uC0C9\uBCC4\uB85C \uBD84\uB9AC"],"hw-oil-water":["split",80,"\uAD11\uACFC \uD53C\uB97C \uC591\uCABD\uC73C\uB85C \uBD84\uB9AC"],"full-glass-coins":["drop",51,"\uAC00\uB4DD \uCC2C \uCEF5\uC758 \uC218\uBA74\uACFC \uB3D9\uC804 \uC218"],"grid-toss":["grid",83,"\uBC14\uB451\uD310 \uACBD\uACC4\uC120\uACFC \uB3D9\uC804\uC758 \uC911\uC2EC"],"binary-fingers":["count",82,"\uC591\uC190 \uC790\uB9BF\uAC12\uC5D0 \uB530\uB978 \uD569"],"count-squares":["grid",86,"\uB124 \uD06C\uAE30\uC758 \uC815\uC0AC\uAC01\uD615 \uAD6C\uBD84"],siphon:["glass",49,"\uB192\uC740 \uC794\uC5D0\uC11C \uB0AE\uC740 \uC794\uAE4C\uC9C0 \uC787\uB294 \uAD00"],"glass-rainbow":["glass",55,"\uC794\uC744 \uD1B5\uACFC\uD574 \uC885\uC774\uC5D0 \uBE44\uCE5C \uC0C9"],"riffle-keep":["deal",59,"\uB9AC\uD50C \uC154\uD50C \uB4A4 \uB9E8 \uC704 \uD55C \uC7A5"],"hw-riffle-keep":["deal",61,"\uB450 \uD654\uD22C \uBB36\uC74C\uC758 \uD569\uB958"],"double-backer":["vanish",74,"\uAC00\uB85C\uB85C \uD3BC\uCE5C \uCE74\uB4DC\uC758 \uBE48 \uB4B7\uBA74"],"hw-double-backer":["vanish",72,"\uD3BC\uCE5C \uD654\uD22C \uC0AC\uC774 \uB0A8\uC740 \uBD89\uC740 \uB4B7\uBA74"],"projectile-coins":["drop",53,"\uB3D9\uC2DC\uC5D0 \uBC14\uB2E5\uC5D0 \uB2FF\uB294 \uB450 \uB3D9\uC804"],"stack-height":["tower",44,"\uCE21\uC815 \uB9C9\uB300\uC640 \uB3D9\uC804 \uD0D1 \uB192\uC774"],"gamblers-fallacy":["count",77,"\uC5F0\uC18D \uC55E\uBA74 \uB2E4\uC12F \uAC1C\uC640 \uB2E4\uC74C \uC2DC\uD589"],"muller-lyer":["mirror",80,"\uB450 \uC120\uBD84\uC758 \uAE38\uC774\uB97C \uAC19\uC740 \uB208\uAE08\uC5D0\uC11C \uBE44\uAD50"],"newspaper-ruler":["cover",56,"\uC2E0\uBB38 \uB05D\uACFC \uC790\uAC00 \uB20C\uB9AC\uB294 \uC704\uCE58"],"one-finger-chair":["point",59,"\uC758\uC790 \uC704 \uC911\uC2EC\uACFC \uC190\uAC00\uB77D \uBC29\uD5A5"],"cold-deck":["cascade",75,"\uAD00\uAC1D\uC774 \uC11E\uC740 \uB4A4 \uB4DC\uB7EC\uB098\uB294 \uB2E4\uC12F \uCE74\uB4DC"],"hw-cold-deck":["cascade",73,"\uC11E\uC740 \uD654\uD22C \uC704 \uB2E4\uC12F \uAD11 \uACF5\uAC1C"],"card-through-table":["through",48,"\uD14C\uC774\uBE14 \uC544\uB798\uB85C \uB118\uC5B4\uAC04 \uCE74\uB4DC"],"hw-through-table":["through",46,"\uC591\uC190 \uC0AC\uC774 \uD0C1\uC790\uB97C \uD1B5\uACFC\uD55C \uC6D4\uD328"],"okito-box":["cup",54,"\uB69C\uAED1 \uC544\uB798\uC640 \uBE48\uC190\uC758 \uB3D9\uC804 \uC704\uCE58"],"fewest-coins":["count",75,"\uC561\uBA74\uBCC4\uB85C \uB098\uB258\uB294 \uAC70\uC2A4\uB984\uB3C8"],handshakes:["clock",82,"\uC6D0\uC744 \uB530\uB77C \uD55C \uBC88\uC529\uB9CC \uC138\uB294 \uC9DD"],"rps-psychology":["choice",80,"\uB450 \uC120\uD0DD\uC9C0\uC640 \uC774\uC5B4\uC9C0\uB294 \uC2EC\uB9AC \uC124\uBA85"],"ice-melt-race":["mirror",76,"\uB450 \uBC1B\uCE68\uD310 \uC704\uC5D0\uC11C \uB179\uB294 \uC18D\uB3C4"],"density-tower":["glass",47,"\uC794 \uC548 \uBC00\uB3C4\uC5D0 \uB530\uB77C \uB098\uB258\uB294 \uC138 \uCE35"],"palm-change":["switch",61,"\uC190\uC774 \uCE74\uB4DC\uB97C \uC644\uC804\uD788 \uB36E\uC740 \uC21C\uAC04"],"hw-palm-change":["switch",60,"\uC190\uBC14\uB2E5\uC73C\uB85C \uAC00\uB838\uB2E4 \uACF5\uAC1C\uD558\uB294 \uD654\uD22C"],"edge-line":["glide",50,"\uD2C8\uC5D0\uC11C \uBE60\uC9C4 \uD2B8\uB7FC\uD504\uC640 \uB371 \uC606\uBA74"],"hw-edge-line":["glide",49,"\uBE60\uC9C4 \uC6D4\uD328\uC640 \uC591\uCABD \uBB36\uC74C\uC758 \uACBD\uACC4"],"one-weighing":["grid",85,"\uC5F4 \uBB36\uC74C\uACFC \uD55C \uBC88\uC758 \uCE21\uC815\uAC12"],"green-patina":["veil",69,"\uB3D9\uC804 \uD45C\uBA74\uC5D0 \uB098\uD0C0\uB098\uB294 \uCD08\uB85D\uC0C9"],"day-of-year":["math",83,"\uC5F0\uCD08\uBD80\uD130 \uC624\uB298\uAE4C\uC9C0\uC758 \uB204\uC801\uAC12"],"blind-spot":["choice",84,"\uCD08\uC810 \uD45C\uC2DD\uACFC \uC0AC\uB77C\uC9C0\uB294 \uC624\uB978\uCABD \uC810"],"polarized-screen":["flip",69,"\uD3B8\uAD11\uD310\uC744 \uB3CC\uB9B4 \uB54C \uC5B4\uB450\uC6CC\uC9C0\uB294 \uD654\uBA74"],"magnet-copper-pipe":["drop",56,"\uAD00 \uC548\uACFC \uBC16\uC758 \uB099\uD558 \uC2DC\uAC04 \uBE44\uAD50"],"card-transpose":["switch",63,"\uC190\uD328\uC640 \uB371 \uCE74\uB4DC\uC758 \uC790\uB9AC \uAD50\uD658"],"hw-transpose":["switch",65,"\uB450 \uC704\uCE58\uC758 \uC6D4\uD328 \uB3D9\uC2DC \uACF5\uAC1C"],"standing-card":["balance",42,"\uCE74\uB4DC \uB4B7\uBA74\uC758 \uBC1B\uCE68\uACFC \uC138\uC6B4 \uAC01\uB3C4"],"hw-standing":["balance",44,"\uC190\uC744 \uB5C0 \uB4A4 \uC11C \uC788\uB294 \uC6D4\uD328"],"two-coin-chance":["pair",81,"\uB450 \uB3D9\uC804\uC758 \uB124 \uAC00\uC9C0 \uC55E\uB4A4 \uC870\uD569"],"bounce-coin-cup":["toss",48,"\uBC14\uB2E5\uC5D0 \uD55C \uBC88 \uD280\uC5B4 \uCEF5\uC5D0 \uB4E4\uC5B4\uAC10"],"times-25":["math",84,"25\uB97C \uACF1\uD55C \uB124 \uC790\uB9AC \uB2F5"],"necker-cube":["flip",68,"\uACB9\uCE5C \uC0C1\uC790\uC758 \uC55E\uB4A4 \uCC29\uC2DC"],"soda-glove":["rise",56,"\uBCD1 \uC785\uAD6C\uC5D0\uC11C \uCEE4\uC9C0\uB294 \uC7A5\uAC11"],"cabbage-indicator":["glass",55,"\uC138 \uC794\uC758 \uC0C9 \uBCC0\uD654\uB97C \uC67C\uCABD\uBD80\uD130"],"drop-catch":["drop",65,"\uD769\uC5B4\uC838 \uB5A8\uC5B4\uC9C0\uB294 \uCE74\uB4DC\uC640 \uC7A1\uC740 \uD55C \uC7A5"],"hw-drop-catch":["drop",67,"\uC190\uC5D0 \uB0A8\uB294 \uC6D4\uD328\uC640 \uD769\uC5B4\uC9C4 \uD328"],"wallet-load":["vanish",73,"\uC9C0\uAC11\uC744 \uC5F4\uBA70 \uC120\uD0DD \uCE74\uB4DC \uB4F1\uC7A5"],"hw-wallet-load":["vanish",71,"\uB2EB\uD78C \uC9C0\uAC11\uC5D0\uC11C \uB098\uD0C0\uB09C \uD654\uD22C \uD55C \uC7A5"],"peg-triangle":["grid",83,"\uAC74\uB108\uB6F4 \uB3D9\uC804\uC744 \uBE80 \uB4A4 \uB0A8\uB294 \uD55C \uAC1C"],"coin-in-ice":["cup",53,"\uCEF5 \uC55E \uC5BC\uC74C\uACFC \uC548\uC5D0 \uB4E0 \uB3D9\uC804"],"reverse-add":["math",82,"\uC22B\uC790\uB97C \uAC70\uAFB8\uB85C \uB354\uD558\uB294 \uACBD\uB85C"],collatz:["grid",84,"\uC904\uC744 \uB530\uB77C 1\uC5D0 \uB3C4\uB2EC\uD558\uB294 \uC218\uC5F4"],"funnel-airlock":["glass",48,"\uAE54\uB54C\uAE30\uC640 \uBCD1 \uC0AC\uC774 \uBB3C\uC758 \uC774\uB3D9"],"warm-rubber-band":["band",65,"\uACE0\uBB34\uC904 \uC591\uCABD\uACFC \uC190\uC758 \uAC04\uACA9"],"deal-mate":["pair",73,"\uD3BC\uCE5C \uC904 \uC911\uC559\uC758 \uAC19\uC740 \uC22B\uC790 \uB450 \uC7A5"],"hw-deal-mate":["pair",76,"\uB098\uB780\uD788 \uB193\uC778 \uAC19\uC740 \uB2EC \uB450 \uD328"],"pirate-gold":["grid",84,"\uD574\uC801 \uB2E4\uC12F \uBA85\uC758 \uAE08\uD654 \uBC30\uBD84 \uBE44\uAD50"],"same-side-bias":["toss",57,"\uC190\uC744 \uB5A0\uB09C \uB3D9\uC804\uC758 \uBA74 \uBCC0\uD654"],tiddlywinks:["toss",54,"\uB9DE\uC740 \uB3D9\uC804\uC774 \uCEF5\uC744 \uD5A5\uD574 \uD280\uB294 \uACBD\uB85C"],"socks-pigeonhole":["pair",75,"\uC591\uB9D0\uC758 \uC0C9\uC774 \uC9DD\uC744 \uC774\uB8E8\uB294 \uC2DC\uC810"],"square-near-50":["math",83,"50\uACFC\uC758 \uCC28\uC774\uC640 \uC815\uB2F5"],"bottle-organ":["glass",52,"\uB124 \uBCD1\uC758 \uC11C\uB85C \uB2E4\uB978 \uC218\uBA74 \uB192\uC774"],"light-in-water":["bend",58,"\uBE5B\uC774 \uBB3C\uC904\uAE30\uC5D0\uC11C \uD718\uB294 \uACBD\uB85C"],"chopstick-rice":["rise",51,"\uC813\uAC00\uB77D\uACFC \uD568\uAED8 \uC62C\uB77C\uAC00\uB294 \uC300 \uBCD1"],"invisible-deck":["flip",78,"\uCE74\uB4DC \uC904 \uC911\uC559\uC5D0 \uC0DD\uAE30\uB294 \uBE48\uC790\uB9AC"],"hw-invisible-deck":["flip",79,"\uC6D4\uD328\uB97C \uAEBC\uB0B4\uBA70 \uAC08\uB77C\uC9C0\uB294 \uC904"],"torn-corner":["tear",76,"\uBD09\uD22C\uC5D0\uC11C \uB098\uC628 \uCE74\uB4DC\uC640 \uBAA8\uC11C\uB9AC \uC870\uAC01"],"hw-torn-corner":["tear",77,"\uD654\uD22C \uBAA8\uC11C\uB9AC\uC640 \uBD09\uD22C \uC18D \uD328\uC758 \uC811\uC810"],"crawling-coin":["glide",58,"\uC720\uB9AC\uCEF5 \uC544\uB798\uC5D0\uC11C \uBC14\uAE65\uC73C\uB85C \uB098\uC624\uB294 \uB3D9\uC804"],"mirror-glass":["glass",53,"\uCC9C\uC744 \uAC77\uAE30 \uC804\uD6C4 \uC794 \uC548\uC758 \uB3D9\uC804"],"billet-switch":["fold",68,"\uC811\uD78C \uCABD\uC9C0\uC640 \uCEF5 \uC606\uC758 \uB2F5"],"carbon-impression":["mirror",80,"\uBA3C\uC800 \uADF8\uB9B0 \uADF8\uB9BC\uACFC \uBCF5\uC81C\uD55C \uADF8\uB9BC"],"peppers-ghost":["rise",52,"\uC720\uB9AC\uD310\uC5D0 \uACB9\uCE58\uB294 \uB450 \uAD6C\uC758 \uB192\uC774"],"dancing-rice":["toss",58,"\uC9C4\uB3D9\uC5D0 \uB9DE\uCDB0 \uD280\uB294 \uC300\uC54C"],"forcing-deck":["choice",74,"\uCE74\uB4DC \uC904\uC5D0\uC11C \uBF51\uD78C \uD55C \uC7A5\uACFC \uC608\uC5B8"],"hw-forcing-deck":["choice",75,"\uACE8\uB77C\uB0B8 \uC6D4\uD328\uC640 \uBBF8\uB9AC \uC4F4 \uB2EC"],"wild-card":["cascade",77,"\uC67C\uCABD\uBD80\uD130 \uC5D0\uC774\uC2A4\uB85C \uBC14\uB00C\uB294 \uC21C\uC11C"],"hw-wild-card":["cascade",79,"\uCC28\uB840\uB85C 12\uC6D4\uB85C \uBCC0\uD558\uB294 \uD328"],"heads-call":["toss",57,"\uB3D9\uC804 \uB099\uD558 \uB4A4 \uAD00\uAC1D \uC120\uD0DD \uACF5\uAC1C"],subitizing:["grid",83,"\uD769\uC5B4\uC9C4 \uB3D9\uC804\uACFC \uC815\uB82C\uD55C \uB3D9\uC804 \uAC1C\uC218"],"finger-multiply":["mirror",82,"\uC591\uC190\uC758 \uC138\uC6B4 \uC190\uAC00\uB77D\uACFC \uC811\uC740 \uC218"],"durer-square":["grid",86,"\uB9C8\uBC29\uC9C4\uC758 \uAC00\uB85C \uC138\uB85C \uB300\uAC01\uC120"],"newton-disk":["spin",73,"\uBB34\uC9C0\uAC1C \uC6D0\uD310\uC774 \uD770\uC0C9\uC73C\uB85C \uBCF4\uC774\uB294 \uD68C\uC804"],"bottle-flip":["toss",53,"\uD55C \uBC14\uD034 \uB3CC\uC544 \uB611\uBC14\uB85C \uC11C\uB294 \uBB3C\uBCD1"],"hw-gergonne-27":["deal",74,"\uD654\uD22C \uC2A4\uBB3C\uC77C\uACF1 \uC7A5 \uC911 \uC9C0\uC815\uD55C \uC704\uCE58"],"dribble-force":["drop",63,"\uC704\uCABD \uC190\uC5D0\uC11C \uC544\uB798 \uC190\uC73C\uB85C \uB5A8\uC5B4\uC9C0\uB294 \uCE74\uB4DC"],"hw-dribble-force":["drop",64,"\uD758\uB824 \uB193\uC740 \uD654\uD22C \uC0AC\uC774 \uBA48\uCD98 \uD55C \uD328"],"josephus-coins":["clock",81,"\uC6D0\uC5D0\uC11C \uD55C \uCE78\uC529 \uAC74\uB108\uB6F4 \uB9C8\uC9C0\uB9C9 \uAE08\uD654"],"locker-coins":["grid",85,"\uB124 \uC904\uC5D0\uC11C \uC81C\uACF1\uC218 \uC704\uCE58\uB9CC \uB4A4\uC9D1\uAE30"],"choice-blindness":["switch",71,"\uC0AC\uC9C4\uC744 \uAC00\uB9B0 \uC190\uC774 \uC9C0\uB098\uAC00\uB294 \uACBD\uB85C"],"chevreul-pendulum":["swing",59,"\uC190\uBAA9\uACFC \uB9E4\uB2EC\uB9B0 \uCD94\uC758 \uC9C4\uD3ED"],"bernoulli-papers":["mirror",65,"\uACF5\uAE30\uB97C \uBD88\uC5B4 \uB450 \uC9C0\uD3D0\uAC00 \uAC00\uAE4C\uC6CC\uC9D0"],"fork-balance":["balance",47,"\uC794\uC5D0 \uB2FF\uB294 \uBC1B\uCE68\uACFC \uB450 \uD3EC\uD06C\uC758 \uADE0\uD615"],"charlier-cut":["cut",52,"\uD55C \uC190 \uC548\uC5D0\uC11C \uAD50\uCC28\uD558\uB294 \uB450 \uCE74\uB4DC \uBB36\uC74C"],"hw-charlier-cut":["cut",49,"\uC190\uBC14\uB2E5 \uC704 \uD654\uD22C \uBB36\uC74C\uC758 \uC790\uB9AC \uAD50\uD658"],"piano-trick":["transfer",73,"\uD640\uB85C \uB0A8\uC740 \uCE74\uB4DC\uAC00 \uC62E\uACA8\uAC00\uB294 \uAC74\uB108\uD3B8"],"hw-piano-trick":["transfer",74,"\uD640\uB85C \uB0A8\uC740 \uD654\uD22C\uAC00 \uAC74\uB108\uAC04 \uB354\uBBF8"],"ribbon-turnover":["cascade",69,"\uC67C\uCABD\uBD80\uD130 \uC4F0\uB7EC\uC9C0\uB294 \uCE74\uB4DC \uB9AC\uBCF8"],"hw-ribbon-turnover":["cascade",70,"\uC67C\uCABD\uBD80\uD130 \uB4A4\uC9D1\uD788\uB294 \uD654\uD22C \uB9AC\uBCF8"],"balloon-coin":["spin",57,"\uD48D\uC120 \uC548\uCABD\uC744 \uB530\uB77C \uB3C4\uB294 \uB3D9\uC804"],"ebbinghaus-coins":["mirror",85,"\uC591\uC606 \uB3D9\uC804\uACFC \uB450 \uC911\uC559 \uB3D9\uC804\uC758 \uD06C\uAE30"],"buffon-needle":["grid",84,"\uD3C9\uD589\uC120\uACFC \uC774\uC464\uC2DC\uAC1C\uC758 \uAD50\uCC28"],"stacked-balls":["toss",57,"\uB450 \uACF5\uC758 \uCDA9\uB3CC\uACFC \uC791\uC740 \uACF5\uC758 \uC0C1\uC2B9"],"upside-down-word":["flip",79,"\uBC18 \uBC14\uD034 \uB3CC\uB9B0 \uACF0\uACFC \uBB38\uC758 \uBC29\uD5A5"]};var zt=Math.PI,Pc=zt/180,Is=(i,e,t)=>Math.max(e,Math.min(t,i)),Ix={deal:[.17,.26],cascade:[.21,.32],count:[.13,.24],fan:[.12,.23],pair:[.12,.18],clock:[.1,.24],grid:[.08,.13],mirror:[.1,.12],split:[.15,.11],code:[.11,.16],pinch:[.12,.1],cut:[.26,.05],glide:[.06,0],rise:[.28,0],flip:[.17,.17],choice:[.13,.16],math:[.08,.19],predict:[.12,.14],switch:[.14,0],transfer:[.12,0],through:[.07,.04],cover:[.05,.05],palm:[.08,0],vanish:[.1,.04],snap:[.14,0],tower:[.15,.18],roll:[.07,.07],bend:[.03,0],band:[.06,0],cup:[.16,.02],stack:[.23,.06],link:[.09,0],rope:[.04,0],knot:[.04,0],veil:[.14,0],fold:[.1,0],tear:[.11,.13],glass:[.1,0],point:[.05,.03],toss:[.27,0],swing:[.04,0],spin:[.04,0],balance:[.06,.12],drop:[.02,0]};function Ic(i){let[e,t,n]=Vd[i]||["deal",67,""],[s,r]=Ix[e];return{id:i,mode:e,angle:t*Pc,note:n,height:s,stagger:r}}function Lc(i,e){let t=globalThis.TRICKS?.find(a=>a.proto3d===i)?.id,n=Ic(t),s=e.views?.[0],r=["cut","glide","balance","glass","through","cup","tower","stack"].includes(n.mode);return{...n,view:s==="below"||s==="side"?s:n.angle>1.3&&(!e.views||e.views.includes("top"))?"top":r?"diag":s||"diag"}}function Wo(i){return["pinch","through","link","band","switch","bend","glide","point"].includes(i)?"pinch":["rope","knot","veil","palm","transfer","vanish","cover"].includes(i)?"fist":i==="roll"?"roll":"rest"}function Xd(i,e,t,n){let{mode:s,id:r,angle:a}=e,l=i.filter(h=>h.item.p==="hand")[0],c=i.find(h=>h.item.p==="coin");for(let h of i){let d=h.item,u=d.p,f=h.width,g=h.depth,y=Math.sin(a),m=Math.cos(a),p=(T,x)=>{h.x=T,h.y=x};if(h.roll=0,h.mode=s,u==="hand"){let T=d.side==="L";d.palm==="down"&&(h.rz=zt),d.palm==="front"&&(h.rx=.46),d.r||(h.yaw=T?-.1:.1),r==="coin-roll"&&(h.rz=zt,h.yaw=0,h.roll=c?Is((c.x-h.x)/.084+1.5,0,3):0),r==="coin-in-cloth"&&h!==l&&(h.yaw=h.x>0?1.14:-1.14),r==="french-drop"&&(h.yaw=T?-.22:.27,!T&&h.x<0&&(h.x=l.x+.23,h.y=l.y-.43,h.level=.47))}if(r==="coin-roll"&&u==="coin"&&l&&(h.x=l.x+(1.5-Is((h.x-l.x)/.084+1.5,0,3))*.118,h.sx*=.72,h.sy*=.72,h.sz*=.72,h.y=l.y-.255),r==="aristotle-illusion"&&u==="ball"&&l&&(h.y=l.y-.36,h.x=l.x+.065+(h.x-l.x)*.49,h.level=l.level+.16),u==="coin"&&d.stand&&(h.rx=zt/2),s==="knot"&&l&&u==="hand"&&(h.yaw=zt,h.rx=.12,h.y=-n*.19),s==="knot"&&l&&(u==="rope"||u==="ball")&&(h.x=l.x+.02,h.y=-n*.19+(u==="rope"?.51:.93),u==="rope"&&(h.sx=1.34)),r==="paddle-move"&&u==="pencil"&&(h.yaw=0,h.rx=d.r*Pc,h.level=.15),r==="paddle-move"&&u==="band"){let T=i.find(x=>x.item.p==="pencil");h.rx=0,h.yaw=0,h.sz=.97,h.sy=.97,h.sx=1.7,h.level=T.level,h.y=T.y,h.x=d.x>54?-.5:.04}["standing-card","hw-standing"].includes(r)&&!u&&i.some(T=>T.item.txt==="\uC6B0\uB69D!")&&(h.rx=zt+1.39,h.level=.455*h.sz,h.yaw=.24,h.y=0),r==="band-jump"&&u==="band"&&l&&(h.level=.42,h.y=l.y-(l.closed?.16:.23),h.x=l.x+(d.x-50)*.014),r==="rubber-coin"&&u==="coin"&&(h.rx=(d.r||0)*Pc),r==="bill-balance"&&u==="coin"&&(h.y-=.135,h.level=.19),r==="french-drop"&&u==="coin"&&l&&(l.closed?(h.x=l.x,h.y=l.y,d.xr?h.level=l.level+.32:h.sx=h.sy=h.sz=0):(h.x=l.x+.12,h.y=l.y-(d.y<38?.495:.21),h.level=l.level+.15)),d.txt==="\uC6B0\uB69D!"&&(h.x=.94,h.y=-.61),s==="band"&&r==="band-jump"&&u==="band"&&(h.y-=.038),s==="stack"&&u==="ball"&&(h.y+=.032),r==="clock-tap"&&u==="pencil"&&(h.x-=(1-.64)*f*Math.cos(h.yaw)/2,h.y+=(1-.64)*f*Math.sin(h.yaw)*y/2,h.sx*=.64,h.width*=.64);let _=Math.abs(Math.cos(h.yaw)),w=Math.abs(Math.sin(h.yaw)),M=Math.min(t*.49,(h.width*_+g*w)*.5+t*.023),A=Math.min(n*.49,(h.width*w*y+g*_)*.5+n*.023);p(Is(h.x,M-t/2,t/2-M),Is(h.y,A-n/2,n/2-A)),h.z=(h.y+h.level*m)/y}if(s==="swing"){let h=i.filter(f=>f.item.p==="ball"),d=i.filter(f=>f.item.p==="rope"&&f.item.r),u=i.find(f=>f.item.p==="rope"&&!f.item.r);l&&(l.yaw=zt,l.closed=.84,l.y=-n*.265,l.z=(l.y+l.level*Math.cos(a))/Math.sin(a));for(let[f,g]of d.entries()){let y=h[f];if(!y||!(l||u))continue;l&&(y.y+=.57,y.z=(y.y+y.level*Math.cos(a))/Math.sin(a));let m=l?l.x:(f?1:-1)*.5,p=l?l.y+.14:u.y,_=y.x-m,w=(y.y-p)/Math.sin(a);g.x=(m+y.x)*.5,g.y=(p+y.y)*.5,g.z=(g.y+g.level*Math.cos(a))/Math.sin(a),g.yaw=-Math.atan2(w,_),g.sx=Math.hypot(_,w)/.8,g.sy=.86,g.sz=1}}}function $d(i,e,t,n){if(n<2||e.item.p==="hand")return 0;let s=t/(n-1);return i.mode==="clock"&&(s=(Math.atan2(e.x,-e.y)+zt*2)%(zt*2)/(zt*2)),i.mode==="pair"&&(s=Math.floor(t/2)/Math.max(1,Math.floor((n-1)/2))),i.mode==="mirror"&&(s=Math.min(1,Math.abs(e.x)*.55)),i.mode==="grid"&&(s=Is((e.y+1.4)/2.8,0,1)),(i.mode==="cascade"||i.mode==="fan")&&(s=Is(.5+e.x/4,0,1)),i.stagger*s}function Yd(i,e,t,n,s,r){let{mode:a,id:o}=i,l=t.item.p,c=l==="hand",h=Math.sin(n*zt),d=Math.sin(2*zt*n)*h,u=0,f=0,g=0,y=0,m=0,p=0;if(c){let _=t.item.side==="L"?-1:1,w=Math.max(s,Math.abs(e.closed-t.closed)*.68);u=_*.054*w*h,f=.089*h*w,g=.041*d*w,y=.14*d*w,m=_*.16*h*w,p=_*.125*d*w,a==="knot"&&(g+=.09*d,y+=.37*d),a==="bend"&&(m+=.07*d),a==="transfer"&&(p+=_*.21*h),a==="veil"&&(f+=.04*h)}else{if(f=h*(r?Math.min(.55,t.depth*.52):s*i.height),l||(a==="cut"&&(g=.14*h*Math.sign(t.x-e.x)),a==="glide"&&(g=.22*h*s),a==="fan"&&(m=.14*d*s,g=.075*s*h),a==="clock"&&(u-=t.z*.12*h*s,g+=t.x*.12*h*s),a==="rise"&&r&&(f+=.091*h),a==="snap"&&(p=.29*d),(a==="vanish"||a==="switch")&&(m=.19*d*s)),l==="note"){let _=e.item.txt!==t.item.txt||t.item.hl&&!e.item.hl;(a==="math"||a==="code"||a==="predict")&&_&&(y=.31*h,f+=.078*h),a==="tear"&&(m=.18*d*s),a==="flip"&&_&&(y=zt*2*n)}l==="coin"&&(a==="roll"&&s>.018&&(y=zt*2*n),a==="toss"&&s>.02&&(y=zt*2*n,f+=.155*h),a==="bend"&&(y=.34*d),a==="switch"&&(m=.29*d),a==="through"&&(f-=.048*h)),l==="die"&&(e.item.v!==t.item.v||s>.06)&&(y=zt*2*n,f+=.094*h),l==="cloth"&&(y=.2*d,m=.17*h*s),l==="rope"&&(p=.11*d,a==="knot"&&(m=.29*d)),l==="cup"&&a==="cup"&&r&&(f+=.1*h),l==="glass"&&a==="glass"&&(p=.08*d*s),l==="band"&&a==="link"&&(y=.66*h,g=.06*d),l==="clip"&&a==="link"&&(m=.48*h),o==="paddle-move"&&(l==="pencil"||l==="band")&&(f=0),l==="pencil"&&a==="point"&&(y=.16*d),l==="pencil"&&o==="rubber-pencil"&&(m=.26*d,g=.161*d),l==="bill"&&a==="fold"&&(y=.42*h),a==="spin"&&["coin","note","clip"].includes(l)&&(o==="euler-disk-coin"&&(p=h*.6*Math.cos(zt*6*n)),(l==="coin"||o==="paper-helicopter"||o==="newton-disk")&&(m=zt*4*n)),l==="glass"&&o==="bottle-flip"&&s>.01&&(p=zt*2*n),l==="ball"&&o==="stacked-balls"&&t.item.s===1&&(g+=.05*h),l==="ball"&&(a==="stack"||a==="rope")&&(f+=.055*Math.abs(d))}return{x:u,y:f,z:g,rx:y,ry:m,rz:p}}var Wd={"remainder-guess":"1 \u2013 100","favorite-digit":"1 2 3 4 5 6 7   9","repeat-1001":"582  \xB7  582","bachet-guess":"?  \u2192  13","nim-21":"1  \xB7  2  \xB7  3","fibonacci-sum":"3   7   \u2026","weekday-2026":"2026  /  ?  /  ?","square-five":"\u25A15 \xD7 \u25A15","cube-root":"n \xD7 n \xD7 n","phone-number":"010 \u2013 \u25A1\u25A1\u25A1\u25A1 \u2013 \u25A1\u25A1\u25A1\u25A1","age-thrice":"\uB098\uC774  \u2192  ?","calendar-column":`?
?
?
?`,"square-root":"n\xB2 = ?","times-eleven":"\u25A1\u25A1 \xD7 11","gauss-sum":"a + \u2026 + b","seven-questions":"1 \u2013 100",benford:"\uCCAB\uC9F8 \uC790\uB9AC  1 \u2013 9"};function qd(i,e){if(i.id==="finger-multiply"){let n=e.cards.filter(s=>s.p!=="pencil").map(s=>({...s,y:s.y<40?14:s.y}));return n.push({id:"left0",p:"hand",side:"L",x:37,y:40,s:1.04,r:90,palm:"down"},{id:"right0",p:"hand",side:"R",x:63,y:46,s:1.04,r:-90,palm:"down"}),{...e,cards:n}}if(i.id==="nine-fingers"||i.id==="binary-fingers"){let n=i.id==="nine-fingers",s=!e.cards.some(a=>a.id===(n?"ob6":"ob4")),r=e.cards.filter(a=>a.p!=="pencil").map(a=>a.txt==="\uC67C\uC190"||a.txt==="\uC624\uB978\uC190"?{...a,y:83}:a.txt==="9 \xD7 7 = 63"?{...a,y:87}:a.y<40?{...a,y:n?18:20}:a);return n&&r.push({id:"left0",p:"hand",side:"L",x:31,y:51,s:1.27}),r.push({id:"right0",p:"hand",side:"R",x:69,y:51,s:1.27,closed:+s}),{...e,cards:r}}if(e.cards.length||i.show[0]!==e||!Wd[i.id])return e;let t=i.id==="calendar-column";return{...e,cards:[{id:"prompt0",p:"note",x:50,y:50,pwp:t?19:48,php:t?67:26,txt:Wd[i.id]}]}}var Ur=new D;function wn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ur.copy(e),Ur[n]=0,Ur.normalize();let c=.5*a/(a+o),h=1-Ur.angleTo(i)/l;return Math.sign(Ur[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Ei=class i extends bn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,y=new D,m=.5/a;for(let p=0,_=0;p<d.length;p+=3,_+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/g)){case 0:y.set(1,0,0),f[_+0]=wn(y,c,"z","y",r,n),f[_+1]=1-wn(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),f[_+0]=1-wn(y,c,"z","y",r,n),f[_+1]=1-wn(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),f[_+0]=1-wn(y,c,"x","z",r,e),f[_+1]=wn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[_+0]=1-wn(y,c,"x","z",r,e),f[_+1]=1-wn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[_+0]=1-wn(y,c,"x","y",r,e),f[_+1]=1-wn(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),f[_+0]=wn(y,c,"x","y",r,e),f[_+1]=1-wn(y,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Ci=(i,e)=>Object.assign(document.createElement("canvas"),{width:i,height:e}),At={coin:.011,die:.085,cup:.16,ball:.055,band:.012,note:.004,hand:.035,pencil:.018,clip:.003,bill:.002,rope:.014,cloth:.003,glass:.16};function Jd(i,e){let t=Ci(256,256),n=t.getContext("2d"),s=e?["#976021","#ffe8a5","#d79b40","#fff0ad","#b27427"]:["#777980","#fefefa","#afb4be","#fffdf0","#9499a3"],r=n.createLinearGradient(24,20,240,230);s.forEach((a,o)=>r.addColorStop(o/4,a)),n.fillStyle=r,n.fillRect(0,0,256,256),n.translate(128,128),n.rotate(i==="t"?Math.PI/2:-Math.PI/2),n.strokeStyle=n.fillStyle=e?"#825018":"#515563";for(let a of[100,118,125])n.beginPath(),n.arc(0,0,a,0,Math.PI*2),n.lineWidth=a===118?5:2,n.stroke();for(let a=0;a<72;a++)n.fillRect(-1.6,104,3.2,8),n.rotate(Math.PI/36);if(n.shadowColor="#fff5d8",n.shadowOffsetY=3,i==="t")n.font="bold 97px Georgia,serif",n.textAlign="center",n.fillText(e?"500":"100",0,31);else{n.fill(new Path2D("M-46 56 Q-12 36 -22 15 C-67 -25 -33 -80 9 -63 Q42 -53 34 -21 L46 -4 L35 0 Q34 24 15 22 Q6 32 42 56 Z"));for(let a of[-1,1]){n.save(),n.scale(a,1);for(let o=0;o<9;o++)n.beginPath(),n.ellipse(76,-10,5,13,.45,0,Math.PI*2),n.fill(),n.rotate(.23);n.restore()}}return t}var Lx={1:[[64,64]],2:[[34,34],[94,94]],3:[[34,34],[64,64],[94,94]],4:[[34,34],[94,34],[34,94],[94,94]],5:[[34,34],[94,34],[64,64],[34,94],[94,94]],6:[[34,30],[94,30],[34,64],[94,64],[34,98],[94,98]]};function Dx(i){let e=Ci(128,128),t=e.getContext("2d");return t.fillStyle="#fbf8f1",t.fillRect(0,0,128,128),t.fillStyle=i===1?"#c8263a":"#2b2320",Lx[i].forEach(([n,s])=>{t.beginPath(),t.arc(n,s,i===1?17:12,0,Math.PI*2),t.fill()}),e}function Nx(i,e,t){let n=Ci(Math.min(2048,Math.round(384*e/t)),384),s=n.getContext("2d");s.fillStyle="#fbf5e4",s.fillRect(0,0,n.width,n.height),s.strokeStyle="#e4d8b8",s.lineWidth=8,s.strokeRect(4,4,n.width-8,n.height-8);let r=String(i).split(`
`);s.strokeStyle="#bb904e",s.lineWidth=3,s.strokeRect(13,13,n.width-26,n.height-26);for(let l of[14,n.width-14])for(let c of[14,n.height-14])s.fillStyle="#956b30",s.beginPath(),s.arc(l,c,8,0,Math.PI*2),s.fill();s.fillStyle="#182c29",s.textAlign="center",s.textBaseline="middle";let a=Math.min(239,280/r.length);s.font=`700 ${a}px "Gowun Batang", serif`;let o=Math.max(...r.map(l=>s.measureText(l).width));return o>n.width*.85&&(a*=n.width*.85/o),s.font=`700 ${a}px "Gowun Batang", serif`,r.forEach((l,c)=>s.fillText(l,n.width/2,n.height/2+(c-(r.length-1)/2)*a*1.15)),n}function Ux(i="1000",e="#9fc3d8"){let t=Ci(512,240),n=t.getContext("2d");n.fillStyle=e,n.fillRect(0,0,512,240),n.strokeStyle="#5f8aa3",n.lineWidth=8,n.strokeRect(8,8,496,224),n.fillStyle="rgba(255,255,255,0.4)",n.beginPath(),n.arc(370,120,64,0,Math.PI*2),n.fill(),n.strokeStyle="#28495388",n.lineWidth=1.4;for(let s=0;s<36;s++)n.beginPath(),n.ellipse(370,120,76,38,s*Math.PI/36,0,2*Math.PI),n.stroke();return n.strokeRect(17,17,478,206),n.fillStyle="#2b2f3a",n.font='700 72px "Gowun Batang", serif',n.fillText(i,60,146),t}function Fx(i,e,t,n){let s=new en,r=new en;t==="L"&&(r.scale.x=-1),s.add(r);let a=new Ei(.279,.078,.3,6,.038),o=a.attributes.position;for(let A=0;A<o.count;A++){let T=o.getZ(A),x=(T+.15)/.3,b=o.getX(A),I=o.getY(A);o.setXYZ(A,b*(1-.28*x*x)+.011*x,I*(1.18-.22*(b/.14)**2),T+.016*(b/.14)**2)}a.computeVertexNormals();let l=new Xe(a,i);l.position.z=.016,r.add(l);let c=new Xe(new zi(.07,.096,5,12),i);c.rotation.x=Math.PI/2,c.position.z=.202,c.scale.z=.7,r.add(c);let h=new Xe(new Ei(.184,.115,.069,3,.024),n({color:"#fff4d9"}));h.position.set(0,-.005,.225);let d=new Xe(new Ei(.21,.13,.097,3,.026),n({color:"#1e2934"}));d.position.set(0,-.008,.295);let u=new Xe(new Vi(.013,12,8),n({color:"#ffcc6b",metalness:.4,roughness:.26}));u.position.set(.061,.055,.283),r.add(h,d,u);let f=new Xe(new Vi(.074,16,12),e);f.scale.set(1,.65,1.37),f.position.set(-.084,.002,.045),r.add(f);let g=n({color:"#eac2ac",roughness:.45});function y(A,T,x,b){let I=new Xe(new Ei(b,.006,b*1.26,2,.003),g);I.position.set(0,x,T),A.add(I)}let m=[];for(let[A,T]of[.188,.21,.195,.154].entries()){let x=r,b=[];for(let[I,C]of[.46,.31,.23].entries()){let L=new en;I?L.position.z=-T*(I===1?.46:.31):L.position.set((A-1.5)*.068,.003,A===3?-.095:-.114),x.add(L);let F=new Xe(new zi(.033-I*.002-(A===3?.003:0),T*C,4,10),i);F.rotation.x=Math.PI/2,F.position.z=-T*C/2,L.add(F),I===2&&y(L,-T*C*.81,A===3?-.025:-.028,A===3?.031:.038),b.push(L),x=L}m.push(b)}let p=new en;p.position.set(-.108,.008,.085),r.add(p);let _=new en;_.position.z=-.084,p.add(_);for(let[A,T,x]of[[p,.084,.038],[_,.072,.033]]){let b=new Xe(new zi(x,T,5,12),i);b.rotation.x=Math.PI/2,b.position.z=-T/2,A.add(b)}y(_,-.055,-.032,.045);let w=A=>Math.max(0,Math.min(1,A)),M=A=>A*A*(3-2*A);return s.userData.curl=(A,T="rest",x=0,b="")=>{let I=w(A),C=T==="pinch",L=T==="fist",F=T==="roll";m.forEach((R,O)=>{let z=(b==="nine-fingers"?O===0:b==="binary-fingers"?O===1||O===2:!0)&&M(w((I-(3-O)*.056)/.832)),se=[.048,.066,.095,.142][O],B=C&&!O?.52:L?.94:1,ie=b==="finger-multiply"&&O===(t==="L"?2:1),re=F?.32*Math.exp(-((O-x)**2)*2.8):0;for(let ne=0;ne<3;ne++){let Te=R[ne],Y=b==="finger-multiply"?ie?.03:.43:se*(1-z)+B*z;if(Te.rotation.x=[1.12,1.64,1.05][ne]*Y+re*(ne?-.6:1),!ne){let oe=b==="aristotle-illusion"?[-.4,.4,0,0][O]:0;Te.rotation.y=(1.5-O)*.105*(1-z)+oe,oe&&O===0&&(Te.rotation.x+=.31)}}});let G=["nine-fingers","binary-fingers"].includes(b)?0:M(w((I-.17)/.83));p.position.set(-.099+.016*G,.006+.045*G,.076-.027*G),p.rotation.set(.16+.7*G,(C?.74:.92)-(C?.98:1.44)*G,-.66*G),_.rotation.x=.12+.4*G,_.rotation.y=-.12-.55*G,s.userData.grip=I},s.userData.curl(0),s}function Fr(i,e,t){let n=a=>e(new Ot({roughness:.55,...a})),s=new en,r=a=>(a.castShadow=!0,a.receiveShadow=!0,s.add(a),a);switch(i.kind){case"coin":{let a=n({color:i.gold?"#f1bb58":"#d6d3cc",metalness:.48,roughness:.24});for(let o of[-.01,.01]){let l=r(new Xe(e(new Wn(.124,.005,6,48)),a));l.rotation.x=Math.PI/2,l.position.y=o}r(new Xe(e(new Jt(.13,.13,.022,40)),[a,n({map:t(Jd("h",i.gold)),metalness:.22,roughness:.37}),n({map:t(Jd("t",i.gold)),metalness:.22,roughness:.37})]));break}case"die":{let a=[3,4,1,6,2,5].map(o=>n({map:t(Dx(o)),roughness:.27}));r(new Xe(e(new Ei(.17,.17,.17,3,.022)),a));break}case"cup":{let a=n({color:"#f4b657",metalness:.46,roughness:.27});for(let[f,g]of[[.156,.12],[-.155,.17],[-.073,.156],[.105,.13]]){let y=r(new Xe(e(new Wn(g,.006,8,48)),a));y.rotation.x=Math.PI/2,y.position.y=f}let o=Ci(256,16),l=o.getContext("2d"),c=l.createLinearGradient(0,0,256,0);for(let[f,g]of[[0,"#a9686c"],[.13,"#ffeee1"],[.21,"#bda3a1"],[.49,"#594946"],[.68,"#71535d"],[.87,"#ffe8ce"],[.92,"#fff8ea"],[1,"#a9686c"]])c.addColorStop(f,g);l.fillStyle=c,l.fillRect(0,0,256,16);let h=n({color:i.color||"#c92e3a",map:t(o),side:dn,roughness:.26,metalness:.12});r(new Xe(e(new Jt(.12,.17,.32,32,1,!0)),h));let d=r(new Xe(e(new Hi(.12,32)),n({color:"#8e221b",side:dn})));d.rotation.x=-Math.PI/2,d.position.y=.16;let u=r(new Xe(e(new Wn(.152,.006,6,40)),n({color:"#e0a81c",metalness:.4})));u.rotation.x=Math.PI/2,u.position.y=-.05;break}case"ball":if(["one-hand-knot","self-knot"].includes(i.trick)){let a=r(new Xe(e(new mr(.054,.021,90,10,2,3)),n({color:i.color||"#d9c49a"})));a.rotation.x=-Math.PI/2;break}r(new Xe(e(new Vi(.055,24,16)),n({color:i.color||"#d23a2e",roughness:.8})));break;case"band":if(i.trick==="paddle-move"){let a=r(new Xe(e(new Jt(.088,.088,.053,24)),n({color:"#b7202e"})));a.rotation.z=Math.PI/2;for(let o of[-.03,.03]){let l=r(new Xe(e(new Wn(.085,.008,8,24)),n({color:"#ffe7ae"})));l.position.x=o,l.rotation.y=Math.PI/2}break}r(new Xe(e(new Wn(i.r||.11,.012,10,48)),n({color:i.color||"#e8892b",roughness:.7})));break;case"note":{i.trick==="glass-rainbow"&&i.txt==="\uD770 \uC885\uC774"&&(i={...i,txt:""});let a=i.w||.46,o=i.h||.28,l=n({color:"#efe6cf"});if(["newton-disk","benham-disk"].includes(i.trick)&&o>.23&&a<.92){let c=Ci(256,256),h=c.getContext("2d"),d=i.trick==="benham-disk"?["#161616","#fff6e4"]:["#c83e4c","#fa9247","#fad05f","#44a872","#3da0ce","#4454aa","#85429e"];if(h.fillStyle="#fff9ed",h.fillRect(0,0,256,256),!String(i.txt).includes("\uD558\uC597"))for(let f=0;f<d.length;f++)h.beginPath(),h.moveTo(128,128),h.arc(128,128,127,f*Math.PI*2/d.length,(f+1)*Math.PI*2/d.length+.01),h.fillStyle=d[f],h.fill();h.fillStyle="#dab36b",h.beginPath(),h.arc(128,128,13,0,Math.PI*2),h.fill(),r(new Xe(e(new Jt(.5,.5,.01,56)),[l,n({map:t(c)}),l])).scale.set(a,1,o);break}if(i.trick==="polarized-screen"&&!i.txt){r(new Xe(e(new bn(a,.009,o)),n({color:"#10131a"})));break}r(new Xe(e(new bn(a,.008,o)),[l,l,n({map:t(Nx(i.txt||"",a,o)),roughness:.8}),l,l,l]));break}case"hand":{let a=Fx(n({color:"#dba988",roughness:.75}),n({color:"#d7a584",roughness:.75}),i.side,n);a.traverse(o=>{o.isMesh&&(o.castShadow=!0,e(o.geometry))}),s.add(a),s.userData=a.userData;break}case"pencil":{let a=r(new Xe(e(new Jt(.018,.018,.5,6)),n({color:"#f2c230"})));a.rotation.z=Math.PI/2;let o=r(new Xe(e(new sr(.018,.07,6)),n({color:"#e9cfa3"})));o.rotation.z=Math.PI/2,o.position.x=-.285;for(let[c,h,d,u]of[[-.315,.006,.021,"#222124"],[.242,.02,.036,"#ced2d5"]]){let f=r(new Xe(e(new Jt(h,h,d,12)),n({color:u})));f.rotation.z=Math.PI/2,f.position.x=c}let l=r(new Xe(e(new Jt(.019,.019,.05,12)),n({color:"#e58a9a"})));l.rotation.z=Math.PI/2,l.position.x=.275;break}case"clip":{let a=new _s([[-33,70],[-33,-45],[-27,-70],[0,-80],[27,-70],[33,-45],[33,52],[13,75],[-10,54],[-10,-40]].map(([o,l])=>new D(o*.001,0,l*.001)));r(new Xe(e(new gr(a,48,.006,8,!1)),n({color:"#ecedea",metalness:.38,roughness:.27})));break}case"glass":{let a=n({color:"#dcebf5",transparent:!0,opacity:.28,roughness:.05,metalness:.1,side:dn,depthWrite:!1}),o=i.trick==="bottle-organ",l=o?.065+.067*Number(i.slot.slice(-1)):.24,c=l-.15;for(let[u,f]of[[.16,.15],[-.15,.12],[c,.12+.088*l]]){if(u===c&&!i.water)continue;let g=r(new Xe(e(new Wn(f,.004,6,40)),n({color:u===c?"#99deff":"#ddffff",transparent:!0,opacity:.8})));g.position.y=u,g.rotation.x=Math.PI/2,g.castShadow=!1}let h=r(new Xe(e(new Jt(.15,.12,.32,32,1,!0)),a));h.castShadow=!1;let d=r(new Xe(e(new Jt(.12,.12,.012,32)),a));if(d.position.y=-.154,i.trick==="density-tower")["#d77a32","#3e9dd3","#f4d64d"].forEach((u,f)=>{let g=r(new Xe(e(new Jt(.125+f*.009,.117+f*.009,.092,40)),n({color:u,opacity:.66,transparent:!0,depthWrite:!1})));g.position.y=-.099+f*.093,g.castShadow=!1});else if(i.water){let u=r(new Xe(e(new Jt(.12+l*.088,.12,l,32)),n({color:"#5aa0dc",transparent:!0,opacity:o?.73:.35,roughness:.1,depthWrite:!1})));u.position.y=l/2-.15,u.castShadow=!1}break}case"rope":{let a=i.len||.8,o=Ci(64,512),l=o.getContext("2d");l.fillStyle="#eed7a3",l.fillRect(0,0,64,512),l.strokeStyle="#966d40",l.lineWidth=5;for(let h=-64;h<=512;h+=24)l.beginPath(),l.moveTo(0,h),l.lineTo(64,h+48),l.stroke();let c=r(new Xe(e(new Jt(.014,.014,a,16)),n(i.color?{color:i.color,roughness:.6}:{map:t(o),roughness:.87})));c.rotation.z=Math.PI/2,s.userData.rope=c,s.userData.ropeBase=a,s.userData.curLen=a;break}case"cloth":{let a=i.w||.55,o=Ci(256,256),l=o.getContext("2d");l.fillStyle=i.color||"#2f6fa8",l.fillRect(0,0,256,256),l.strokeStyle="rgba(255,255,255,0.35)",l.lineWidth=8,[85,171].forEach(u=>{l.beginPath(),l.moveTo(u,0),l.lineTo(u,256),l.moveTo(0,u),l.lineTo(256,u),l.stroke()});let c=n({map:t(o),roughness:.95,side:dn});l.strokeStyle="#fae5b2",l.lineWidth=3,l.strokeRect(9,9,238,238),l.strokeRect(15,15,226,226);let h=e(new li(a,a,30,30).rotateX(-Math.PI/2)),d=h.attributes.position;for(let u=0;u<d.count;u++){let f=d.getX(u)/a,g=d.getZ(u)/a;d.setY(u,.008*(1+Math.sin(26*f+3*Math.sin(6*g))*.7+.3*Math.cos(25*g+3*f)))}h.computeVertexNormals(),r(new Xe(h,c));break}case"bill":{let a=n({color:i.color||"#9fc3d8"});r(new Xe(e(new bn(.7,.004,.33)),[a,a,n({map:t(Ux(i.txt,i.color))}),a,a,a]));break}default:throw new Error(`\uBAA8\uB974\uB294 \uC18C\uD488 ${i.kind}`)}return i.mark&&s.traverse(a=>{if(!a.isMesh)return;let o=l=>{let c=e(l.clone());return c.emissive.set("#6a4a12"),c.emissiveIntensity=.55,c};a.material=Array.isArray(a.material)?a.material.map(o):o(a.material)}),s}var Ct=Math.PI,Ut=()=>xt(),un=({props:i,plan:e,...t})=>({piles:{},start:()=>({}),props:i,minR:1.3,marks:[],labels:[],plan:()=>{let n=[];return e({set:(r,a,o={})=>n.push({type:"prop",set:a,say:r,...o}),hold:(r,a=2e3)=>n.push({type:"hold",ms:a,say:r}),view:(r,a)=>n.push({type:"view",name:r,say:a})}),n},...t}),$t=(i,e,t,n={})=>({kind:"note",txt:i,x:e,y:At.note,z:t,vis:0,...n}),Ox=(i,e={})=>Object.fromEntries(i.map(t=>[t,{vis:1,...e}]));function Bx(){let i=Ut().kruskalDeck(Ut().seeded(20261102),28,5),e=Ut().kruskalPath(i,1),t=Ut().kruskalPath(i,4),n=i[e[e.length-1]],s=(r,a)=>({id:i[r],x:-.99+r%7*.33,z:-.95+Math.floor(r/7)*.58,y:.016*(.5+r*.6)+(a?.1:0),face:!0});return{piles:{deck:{x:0,z:1.7}},start:()=>({deck:i.slice()}),views:["top","diag","side"],fit:1.6,fitV:1.9,lookAt:[0,0,-.1],marks:[n],labels:[{id:n,text:`\uB3C4\uCC29 ${De(n)}`}],intro:"\uCE74\uB4DC 28\uC7A5\uC744 \uC55E\uBA74\uC73C\uB85C \uC77C\uACF1 \uC7A5\uC529 \uB124 \uC904 \uD3BC\uCE69\uB2C8\uB2E4",plan:r=>{let a=_t(r);return a.add({type:"place",cards:i.map((o,l)=>s(l)),stagger:50,dur:600,say:"\uCE74\uB4DC 28\uC7A5\uC744 \uC55E\uBA74\uC73C\uB85C \uC77C\uACF1 \uC7A5\uC529 \uB124 \uC904 \uD3BC\uCE69\uB2C8\uB2E4"}),a.add({type:"hold",ms:2200,say:"A\uB294 1, \uC22B\uC790\uB294 \uADF8\uB300\uB85C, J\xB7Q\xB7K\uB294 5\uB85C \uC149\uB2C8\uB2E4"}),e.forEach((o,l)=>a.add({type:"place",cards:[s(o,!0)],dur:600,gap:300,say:l===0?"\uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC740 1\uBC88\uC9F8 \uCE74\uB4DC\uC5D0\uC11C \uCD9C\uBC1C\uD574 \uAC12\uB9CC\uD07C \uC55E\uC73C\uB85C \uC149\uB2C8\uB2E4":`\uAC12\uB9CC\uD07C \uC55E\uC73C\uB85C: ${o+1}\uBC88\uC9F8 \uCE74\uB4DC (${De(i[o])})`})),a.add({type:"hold",ms:2e3,say:`\uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC740 ${De(n)}\uC5D0 \uB3C4\uCC29\uD588\uC2B5\uB2C8\uB2E4`}),a.add({type:"place",cards:e.map(o=>s(o)),stagger:40,dur:500,say:"\uB4E4\uC5B4 \uC62C\uB9B0 \uCE74\uB4DC\uB97C \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),t.forEach((o,l)=>a.add({type:"place",cards:[s(o,!0)],dur:600,gap:300,say:l===0?"\uB450 \uBC88\uC9F8 \uC0AC\uB78C\uC740 4\uBC88\uC9F8 \uCE74\uB4DC\uC5D0\uC11C \uCD9C\uBC1C\uD569\uB2C8\uB2E4":`\uAC12\uB9CC\uD07C \uC55E\uC73C\uB85C: ${o+1}\uBC88\uC9F8 \uCE74\uB4DC (${De(i[o])})`})),a.add({type:"hold",ms:3e3,say:`\uB2E4\uB978 \uACF3\uC5D0\uC11C \uCD9C\uBC1C\uD574\uB3C4 \uAC19\uC740 ${De(n)}\uC5D0 \uB3C4\uCC29\uD569\uB2C8\uB2E4`}),a.events},check:r=>r.free[n]&&r.free[n].y>.05&&Object.keys(r.free).length===28}}function kx(){let i=["6C","QH","KS"],e=(t,n={})=>({id:i[t],x:-.7+t*.7,z:.1,face:!1,...n});return{piles:{deck:{x:0,z:1.6},out:{x:1.4,z:-.9}},start:()=>({deck:i.slice()}),props:()=>({pred:$t("\uC608\uC5B8: \u2665Q",0,-.85,{w:.6,h:.3,vis:1})}),fit:1.4,marks:["QH"],labels:[{id:"QH",text:"\uC608\uC5B8\uD55C \u2665Q"}],intro:"\uC608\uC5B8\uC740 \uD558\uD2B8 \uD038\uC785\uB2C8\uB2E4. \uCE74\uB4DC \uC138 \uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4",plan:t=>{let n=_t(t);return n.add({type:"place",cards:[0,1,2].map(s=>e(s)),stagger:200,say:"\uC608\uC5B8\uC740 \uD558\uD2B8 \uD038\uC785\uB2C8\uB2E4. \uCE74\uB4DC \uC138 \uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"}),n.add({type:"place",cards:[e(0,{z:.35}),e(1,{z:.35})],stagger:150,say:'"\uB450 \uC7A5\uC744 \uACE0\uB974\uC138\uC694." \uAD00\uAC1D\uC774 6\u2663\uC640 \u2665Q\uB97C \uACE0\uB985\uB2C8\uB2E4'}),n.add({type:"take",id:"KS",to:"out",say:"\uACE0\uB978 \uB450 \uC7A5\uC5D0 \uC608\uC5B8 \uCE74\uB4DC\uAC00 \uC788\uC73C\uB2C8, \uACE0\uB974\uC9C0 \uC54A\uC740 K\u2660\uB97C \uCE58\uC6C1\uB2C8\uB2E4"}),n.add({type:"hold",ms:1800,say:'"\uC774\uBC88\uC5D0\uB294 \uD55C \uC7A5\uC744 \uACE0\uB974\uC138\uC694." \uAD00\uAC1D\uC774 6\u2663\uB97C \uACE0\uB985\uB2C8\uB2E4'}),n.add({type:"take",id:"6C",to:"out",say:"\uACE0\uB978 \uCE74\uB4DC\uAC00 \uC608\uC5B8\uC774 \uC544\uB2C8\uB2C8 \uADF8 \uCE74\uB4DC\uB97C \uCE58\uC6C1\uB2C8\uB2E4"}),n.add({type:"flipCard",ids:["QH"],say:"\uB0A8\uC740 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),n.add({type:"hold",ms:2800,say:"\uC608\uC5B8\uD55C \uD558\uD2B8 \uD038\uC785\uB2C8\uB2E4. \uC5B4\uB5A4 \uC120\uD0DD\uC744 \uD574\uB3C4 \uC5EC\uAE30\uC5D0 \uB3C4\uCC29\uD569\uB2C8\uB2E4"}),n.events},check:t=>t.face.QH===!0&&t.piles.out.length===2}}function zx(){let i=["3S","10H","KD","7S","6C"],e=Ut().cheneyEncode(i);return{piles:{deck:{x:0,z:1.6},hide:{x:0,z:-.85}},start:()=>({deck:i.slice()}),fit:1.55,marks:[e.hidden],labels:[{id:e.hidden,text:`\uC228\uAE34 \uCE74\uB4DC ${De(e.hidden)}`},{id:e.shown[0],text:"\uCCAB \uCE74\uB4DC",plain:!0}],intro:"\uAD00\uAC1D\uC774 \uACE0\uB978 \uB2E4\uC12F \uC7A5\uC785\uB2C8\uB2E4. \uC870\uC218\uAC00 \uD55C \uC7A5\uC744 \uC228\uAE30\uACE0 \uB124 \uC7A5\uC744 \uB298\uC5B4\uB193\uC2B5\uB2C8\uB2E4",plan:t=>{let n=_t(t);return n.add({type:"place",cards:i.map((s,r)=>({id:s,x:-1+r*.5,z:.2,face:!0})),stagger:150,say:"\uAD00\uAC1D\uC774 \uACE0\uB978 \uB2E4\uC12F \uC7A5\uC785\uB2C8\uB2E4"}),n.add({type:"hold",ms:2200,say:`\uAC19\uC740 \uBB34\uB2AC \uB450 \uC7A5(${De(e.shown[0])}, ${De(e.hidden)}) \uC911 \uD558\uB098\uB97C \uC228\uAE30\uACE0, \uD558\uB098\uB97C \uCCAB \uCE74\uB4DC\uB85C \uC501\uB2C8\uB2E4`}),n.add({type:"take",id:e.hidden,to:"hide",say:`\uC870\uC218\uB294 ${De(e.hidden)}\uB97C \uB4B7\uBA74\uC73C\uB85C \uC228\uAE41\uB2C8\uB2E4`}),n.add({type:"flipCard",ids:[e.hidden],say:`\uC870\uC218\uB294 ${De(e.hidden)}\uB97C \uB4B7\uBA74\uC73C\uB85C \uC228\uAE41\uB2C8\uB2E4`}),n.add({type:"place",cards:e.shown.map((s,r)=>({id:s,x:-.75+r*.5,z:.35,face:!0})),stagger:220,say:"\uB098\uBA38\uC9C0 \uB124 \uC7A5\uC744 \uC815\uD574\uC9C4 \uC21C\uC11C\uB85C \uB298\uC5B4\uB193\uC2B5\uB2C8\uB2E4"}),n.add({type:"hold",ms:2600,say:`\uCCAB \uCE74\uB4DC ${De(e.shown[0])}: \uC228\uAE34 \uCE74\uB4DC\uC758 \uBB34\uB2AC\uC774\uC790 \uAE30\uC900 \uC22B\uC790\uC785\uB2C8\uB2E4`}),n.add({type:"hold",ms:2800,say:`\uB098\uBA38\uC9C0 \uC138 \uC7A5\uC758 \uD06C\uAE30 \uC21C\uC11C\uAC00 ${e.distance}\uC744 \uB73B\uD569\uB2C8\uB2E4. \uAE30\uC900\uC5D0\uC11C ${e.distance}\uB9CC\uD07C \uC138\uBA74\u2026`}),n.add({type:"flipCard",ids:[e.hidden],say:"\uC228\uAE34 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),n.add({type:"hold",ms:2800,say:`${yt(e.hidden)}\uC785\uB2C8\uB2E4`}),n.events},check:t=>t.face[e.hidden]===!0&&Ut().cheneyDecode(e.shown)===e.hidden}}function Hx(){let i=Ut().RANKS.map(s=>`${s}S`),e=i.map((s,r)=>[s,r+1]),t=Ut().spellStack(e),n=s=>({x:-1.05+s%7*.35,z:s<7?.3:1.15,y:.016*(.5+s*.6),face:!0});return{piles:{hand:{x:0,y:.3,z:-.75}},start:()=>({hand:t.slice()}),fit:1.45,fitV:1.6,lookAt:[0,.05,.2],marks:[],labels:[],intro:"\uC2A4\uD398\uC774\uB4DC 13\uC7A5\uC744 \uBBF8\uB9AC \uC815\uD55C \uC21C\uC11C\uB85C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4",plan:s=>{let r=_t(s);return r.add({type:"hold",ms:1800,say:"\uC2A4\uD398\uC774\uB4DC 13\uC7A5\uC744 \uBBF8\uB9AC \uC815\uD55C \uC21C\uC11C\uB85C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4"}),e.forEach(([,a],o)=>{let l=r.s.piles.hand.length;if(a<=3)for(let h=0;h<a;h++)r.add({type:"insert",pile:"hand",at:"bottom",fast:!0,gap:90,say:`"${["\uD558\uB098","\uB458","\uC14B"][h]}" \uD55C \uC7A5\uC529 \uC544\uB798\uB85C`});else a%l&&r.add({type:"toBottom",pile:"hand",n:a%l,fast:!0,say:`${a}\uAE4C\uC9C0 \uC138\uBA70 \uD55C \uC7A5\uC529 \uC544\uB798\uB85C (\uB0A8\uC740 ${l}\uC7A5\uC744 \uB3CC\uB824 \uC149\uB2C8\uB2E4)`});let c=r.s.piles.hand[0];r.add({type:"place",cards:[{id:c,...n(o)}],dur:700,gap:250,say:`\uB2E4\uC74C \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74 ${De(c)}`})}),r.add({type:"hold",ms:3e3,say:"A\uBD80\uD130 K\uAE4C\uC9C0 \uC21C\uC11C\uB300\uB85C \uB098\uC654\uC2B5\uB2C8\uB2E4"}),r.events},check:s=>i.every((r,a)=>s.free[r]&&s.free[r].x===n(a).x&&s.free[r].z===n(a).z&&s.face[r])}}function Zd({first:i,second:e,unit:t}){let n=(s,r)=>s.map((a,o)=>{let l=o-(s.length-1)/2;return{id:a,x:l*.32,z:r+Math.abs(l)*.04,y:.016*(.5+o),rotY:-l*.12,face:!0}});return{piles:{hand:{x:0,z:1.5},pocket:{x:1.25,y:.05,z:.85},away:{x:-1.25,y:.05,z:.85}},start:()=>({hand:i.slice(),pocket:e.slice()}),fit:1.75,marks:[],labels:[],intro:`${t} \uB2E4\uC12F \uC7A5\uC744 \uBCF4\uC5EC \uC8FC\uACE0, \uB098\uC911\uC5D0 \uBCF4\uC5EC \uC904 \uB124 \uC7A5\uC740 \uC624\uB978\uCABD \uC8FC\uBA38\uB2C8\uC5D0 \uC228\uACA8 \uB461\uB2C8\uB2E4`,plan:s=>{let r=_t(s);return r.add({type:"hold",ms:2e3,say:"\uB098\uC911\uC5D0 \uBCF4\uC5EC \uC904 \uB124 \uC7A5\uC740 \uC624\uB978\uCABD \uC8FC\uBA38\uB2C8\uC5D0 \uC228\uACA8 \uB461\uB2C8\uB2E4"}),r.add({type:"place",cards:n(i,0),stagger:120,say:`${t} \uB2E4\uC12F \uC7A5\uC744 \uD3BC\uCCD0 \uBCF4\uC5EC \uC8FC\uACE0, \uAD00\uAC1D\uC774 \uD55C \uC7A5\uC744 \uB9C8\uC74C\uC18D\uC73C\uB85C \uACE0\uB985\uB2C8\uB2E4`}),r.add({type:"hold",ms:2600,say:"\uAD00\uAC1D\uC740 \uC790\uAE30\uAC00 \uACE0\uB978 \uD55C \uC7A5\uB9CC \uAE30\uC5B5\uD569\uB2C8\uB2E4"}),r.add({type:"collect",ids:i.slice(),to:"away",face:!1,say:'"\uD55C \uC7A5\uC744 \uBE7C\uACA0\uC2B5\uB2C8\uB2E4." \uB2E4\uC12F \uC7A5\uC744 \uBAA8\uB450 \uC8FC\uBA38\uB2C8\uC5D0 \uB123\uC2B5\uB2C8\uB2E4'}),r.add({type:"place",cards:n(e,0),stagger:140,say:"\uAEBC\uB0B4\uB294 \uAC83\uC740 \uC228\uACA8 \uB454 \uB2E4\uB978 \uB124 \uC7A5\uC785\uB2C8\uB2E4"}),r.add({type:"hold",ms:3e3,say:"\uAD00\uAC1D\uC758 \uAC83\uB9CC \uC0AC\uB77C\uC9C4 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC9C0\uB9CC, \uB2E4\uC12F \uC7A5\uC774 \uBAA8\uB450 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4"}),r.events},check:s=>e.every(r=>s.free[r]&&s.face[r])&&i.every(r=>s.piles.away.includes(r))}}function Gx(){let i=Ut().BINARY_BITS,e=i.map((o,l)=>Ut().monthsWithBit(o).map(c=>`H${c}${Ut().HWATU_KINDS[c][l]}`)),t=7,n=`H${t}${Ut().HWATU_KINDS[t][3]}`,s=e.flat(),r=e.map((o,l)=>Ut().monthsWithBit(i[l]).includes(t)?l:-1).filter(o=>o>=0),a=(o,l,c)=>({id:e[o][l],x:-.85+l*.34,z:-.9+o*.55,y:.016*(.5+l*.6)+(c?.1:0),face:!0});return{piles:{deck:{x:0,z:1.7},ans:{x:1.35,z:1}},start:()=>({deck:s.slice(),ans:[n]}),views:["top","diag","side"],fit:1.65,fitV:1.95,lookAt:[.15,0,-.1],marks:r.map(o=>e[o][0]),labels:[],intro:"\uCCAB \uD328\uAC00 1, 2, 4, 8\uC6D4\uC778 \uBB36\uC74C \uB124 \uAC1C\uC785\uB2C8\uB2E4",plan:o=>{let l=_t(o);return e.forEach((c,h)=>l.add({type:"place",cards:c.map((d,u)=>a(h,u)),stagger:80,dur:600,say:`${i[h]}\uC6D4 \uBB36\uC74C: \uCCAB \uD328\uAC00 ${i[h]}\uC6D4\uC785\uB2C8\uB2E4`})),l.add({type:"hold",ms:2200,say:`\uAD00\uAC1D\uC774 \uC0DD\uAC01\uD55C \uB2EC(\uC608: ${t}\uC6D4)\uC774 \uC788\uB294 \uBB36\uC74C\uC744 \uCC28\uB840\uB85C \uBB3B\uC2B5\uB2C8\uB2E4`}),r.forEach(c=>l.add({type:"place",cards:[a(c,0,!0)],dur:700,say:`${i[c]}\uC6D4 \uBB36\uC74C\uC5D0 \uC788\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uCCAB \uD328 ${i[c]}\uC744 \uB354\uD569\uB2C8\uB2E4`})),l.add({type:"hold",ms:2400,say:`${r.map(c=>i[c]).join(" + ")} = ${t}`}),l.add({type:"flipCard",ids:[n],say:`\uC0DD\uAC01\uD55C \uB2EC\uC740 ${t}\uC6D4\uC785\uB2C8\uB2E4`}),l.add({type:"hold",ms:2600,say:`\uC0DD\uAC01\uD55C \uB2EC\uC740 ${t}\uC6D4\uC785\uB2C8\uB2E4`}),l.events},check:o=>o.face[n]===!0&&r.reduce((l,c)=>l+i[c],0)===t}}function Vx(){let i=["H1G","H3G","H12G","H8G","H11G"],e=n=>({id:i[n],x:-1+n*.5,z:.2,face:!1}),t=(n,s)=>({id:n,x:-.9+s*.6,z:-.85,face:!0});return{piles:{deck:{x:0,z:1.6}},start:()=>({deck:i.slice()}),props:()=>({pred:$t("\uC608\uC5B8: \uBE44\uAD11",1,-.85,{w:.6,h:.3,vis:1})}),fit:1.5,marks:["H12G"],labels:[{id:"H12G",text:"\uBE44\uAD11"}],intro:"\uAD11 \uB2E4\uC12F \uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uBE44\uAD11\uC758 \uC790\uB9AC\uB9CC \uC555\uB2C8\uB2E4",plan:n=>{let s=_t(n);return s.add({type:"place",cards:i.map((r,a)=>e(a)),stagger:150,say:"\uAD11 \uB2E4\uC12F \uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uBE44\uAD11\uC758 \uC790\uB9AC\uB9CC \uC555\uB2C8\uB2E4"}),["H1G","H8G","H3G"].forEach((r,a)=>s.add({type:"place",cards:[t(r,a)],say:`"\uD55C \uC7A5\uC744 \uACE0\uB974\uC138\uC694." ${yt(r)} \uAD11\uC744 \uACE0\uB974\uBA74 "\uADF8 \uD328\uB294 \uCE58\uC6C1\uB2C8\uB2E4"`})),s.add({type:"hold",ms:2200,say:'"\uC774\uBC88\uC5D0\uB3C4 \uACE0\uB974\uC138\uC694." \uAD00\uAC1D\uC774 \uBE44\uAD11\uC744 \uACE0\uB974\uBA74 "\uC774 \uD328\uB97C \uB0A8\uAE30\uACA0\uC2B5\uB2C8\uB2E4"'}),s.add({type:"place",cards:[t("H11G",3)],say:"\uB0A8\uAE30\uAE30\uB85C \uD55C \uBE44\uAD11\uB9CC \uB450\uACE0 \uB098\uBA38\uC9C0\uB97C \uCE58\uC6C1\uB2C8\uB2E4"}),s.add({type:"flipCard",ids:["H12G"],say:"\uB0A8\uC740 \uD328\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),s.add({type:"hold",ms:2800,say:"\uC608\uC5B8\uACFC \uAC19\uC740 \uBE44\uAD11\uC785\uB2C8\uB2E4. \uACE0\uB978 \uD328\uB97C \uC4F8\uC9C0 \uCE58\uC6B8\uC9C0\uB294 \uB9C8\uC220\uC0AC\uAC00 \uC815\uD569\uB2C8\uB2E4"}),s.events},check:n=>n.face.H12G===!0&&["H1G","H8G","H3G","H11G"].every(s=>n.free[s].z===-.85)}}var Ds=(i,e,t,n,s={})=>({kind:"hand",side:i,x:e,y:t,z:n,...s}),Kd=(i,e,t=!0,n={})=>({kind:"coin",x:i,y:At.coin,z:e,rx:t?0:Ct,...n}),Wx=()=>un({props:()=>({L:Ds("L",-.45,.3,.15),R:Ds("R",.6,.48,.1,{rz:Ct}),coin:{kind:"coin",x:-.45,y:.44,z:-.2,rx:Ct/2}}),fit:.82,lookAt:[.07,.32,0],views:["diag","side","top"],marks:["coin"],labels:[{id:"coin",text:"\uB3D9\uC804"}],intro:"\uC67C\uC190 \uC190\uB05D\uC5D0 \uB3D9\uC804\uC744 \uC138\uC6CC \uB4ED\uB2C8\uB2E4",plan:i=>{i.hold("\uC67C\uC190 \uC190\uB05D\uC5D0 \uB3D9\uC804\uC744 \uC138\uC6CC \uB4ED\uB2C8\uB2E4",1800),i.set("\uC624\uB978\uC190\uC774 \uB2E4\uAC00\uC640 \uB3D9\uC804\uC744 \uB36E\uC2B5\uB2C8\uB2E4",{R:{x:-.43,y:.56,z:-.08}},{dur:1100}),i.set("\uB36E\uB294 \uC21C\uAC04 \uC67C\uC190\uC774 \uB3D9\uC804\uC744 \uB193\uC544 \uC190\uBC14\uB2E5 \uC548\uC73C\uB85C \uB5A8\uC5B4\uB728\uB9BD\uB2C8\uB2E4",{coin:{y:.35,z:.1,rx:0},R:{closed:1}},{dur:700}),i.set("\uC624\uB978\uC190\uC740 \uB3D9\uC804\uC744 \uC954 \uCC99 \uB5A0\uB098\uACE0, \uB9C8\uC220\uC0AC\uC758 \uB208\uB3C4 \uC624\uB978\uC190\uC744 \uB530\uB77C\uAC11\uB2C8\uB2E4",{R:{x:.55,y:.5,z:.05}},{dur:1200}),i.set("\uC67C\uC190\uC740 \uB3D9\uC804\uC744 \uC954 \uCC44 \uD798\uC744 \uBE7C\uACE0 \uB0B4\uB9BD\uB2C8\uB2E4",{L:{y:.22,closed:1},coin:{y:.27}},{dur:900}),i.hold("\uAD00\uAC1D\uC740 \uC624\uB978\uC190\uC5D0 \uB3D9\uC804\uC774 \uC788\uB2E4\uACE0 \uBBFF\uC2B5\uB2C8\uB2E4",2200),i.set("\uC624\uB978\uC190\uC744 \uD3B4\uBA74 \uBE44\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",{R:{closed:0,rz:0}},{dur:1e3}),i.hold("\uC624\uB978\uC190\uC744 \uD3B4\uBA74 \uBE44\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",1600),i.set("\uB3D9\uC804\uC740 \uCC98\uC74C\uBD80\uD130 \uC67C\uC190\uC5D0 \uC788\uC5C8\uC2B5\uB2C8\uB2E4",{L:{closed:0,y:.3},coin:{y:.35}},{dur:900}),i.hold("\uB3D9\uC804\uC740 \uCC98\uC74C\uBD80\uD130 \uC67C\uC190\uC5D0 \uC788\uC5C8\uC2B5\uB2C8\uB2E4",2400)},check:i=>i.props.coin.x===i.props.L.x&&i.props.R.closed===0&&i.props.L.closed===0}),Xx=()=>un({props:()=>({R:Ds("R",0,.3,0),coin:{kind:"coin",x:0,y:.35,z:-.12,gold:!0}}),fit:.55,lookAt:[0,.27,0],views:["diag","below","side"],marks:["coin"],labels:[{id:"coin",text:"500\uC6D0"}],intro:"\uC190\uBC14\uB2E5 \uC704\uC5D0 \uB3D9\uC804\uC744 \uC62C\uB9BD\uB2C8\uB2E4",plan:i=>{i.hold("\uC190\uBC14\uB2E5 \uC704\uC5D0 \uB3D9\uC804\uC744 \uC62C\uB9BD\uB2C8\uB2E4",1800),i.set("\uAC00\uC6B4\uB370 \uC190\uAC00\uB77D\uC73C\uB85C \uB3D9\uC804\uC744 \uC190\uBC14\uB2E5 \uAC00\uC6B4\uB370\uB85C \uBC00\uC5B4 \uB123\uC2B5\uB2C8\uB2E4",{coin:{z:.03}},{dur:1e3}),i.set("\uC190\uC744 \uC0B4\uC9DD \uC624\uBBC0\uB824 \uC5C4\uC9C0 \uCABD\uACFC \uC0C8\uB07C \uCABD \uB450\uB369 \uC0AC\uC774\uC5D0 \uB07C\uC6CC \uC7A1\uC2B5\uB2C8\uB2E4",{R:{closed:1}},{dur:900}),i.set("\uC190\uC744 \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4",{R:{rz:Ct,closed:0},coin:{y:.25,rz:Ct}},{dur:1300}),i.view("below","\uC544\uB798\uC5D0\uC11C \uBCF4\uBA74 \uB3D9\uC804\uC774 \uC190\uBC14\uB2E5\uC5D0 \uBD99\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"),i.hold("\uC544\uB798\uC5D0\uC11C \uBCF4\uBA74 \uB3D9\uC804\uC774 \uC190\uBC14\uB2E5\uC5D0 \uBD99\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",2400),i.view("diag","\uAD00\uAC1D \uCABD\uC5D0\uC11C\uB294 \uC190\uB4F1\uB9CC \uBCF4\uC785\uB2C8\uB2E4. \uC190\uAC00\uB77D\uC740 \uC0B4\uC9DD \uAD7D\uD799\uB2C8\uB2E4"),i.hold("\uAD00\uAC1D \uCABD\uC5D0\uC11C\uB294 \uC190\uB4F1\uB9CC \uBCF4\uC785\uB2C8\uB2E4. \uC190\uAC00\uB77D\uC740 \uC0B4\uC9DD \uAD7D\uD799\uB2C8\uB2E4",2200),i.set("\uB450\uB369\uC758 \uD798\uC744 \uBE7C\uBA74 \uB3D9\uC804\uC774 \uB5A8\uC5B4\uC838 \uB098\uC635\uB2C8\uB2E4",{coin:{y:At.coin,x:.08,z:.1,rz:0}},{dur:800}),i.hold("\uB450\uB369\uC758 \uD798\uC744 \uBE7C\uBA74 \uB3D9\uC804\uC774 \uB5A8\uC5B4\uC838 \uB098\uC635\uB2C8\uB2E4",2200)},check:i=>i.props.coin.y===At.coin&&i.props.R.rz===Ct});function $x(){let i=[!0,!1,!1,!0,!1,!0,!1],e=[1,4,4,6,2],t=3,n=i.filter(Boolean).length,s=i.slice();e.forEach(l=>{s[l]=!s[l]});let r=s.filter((l,c)=>l&&c!==t).length,a=Ut().coveredIsHeads(n,e.length,r),o={H:Ds("R",1.5,.35,.3,{rz:Ct})};return i.forEach((l,c)=>{o[`c${c}`]=Kd(-.84+c*.28,0,l)}),un({props:()=>JSON.parse(JSON.stringify(o)),fit:.98,views:["top","diag","side"],marks:[`c${t}`],intro:`\uB3D9\uC804 7\uAC1C, \uC55E\uBA74\uC740 ${n}\uAC1C(${n%2?"\uD640\uC218":"\uC9DD\uC218"})\uC785\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uB3CC\uC544\uC12D\uB2C8\uB2E4`,plan:l=>{l.hold(`\uB3D9\uC804 7\uAC1C, \uC55E\uBA74\uC740 ${n}\uAC1C(${n%2?"\uD640\uC218":"\uC9DD\uC218"})\uC785\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uB3CC\uC544\uC12D\uB2C8\uB2E4`,2400);let c=i.map(h=>h?0:Ct);e.forEach((h,d)=>{c[h]+=Ct,l.set(`"\uB4A4\uC9D1\uC5C8\uC5B4\uC694" ${d+1}\uBC88: \uB9C8\uC220\uC0AC\uB294 \uD640\uC9DD\uB9CC \uBC14\uAFD4 \uAE30\uC5B5\uD569\uB2C8\uB2E4 (${(n+d+1)%2?"\uD640":"\uC9DD"})`,{[`c${h}`]:{rx:c[h]}},{dur:700,lift:.18,gap:500})}),l.set("\uAD00\uAC1D\uC774 \uB3D9\uC804 \uD558\uB098\uB97C \uC190\uC73C\uB85C \uB36E\uC2B5\uB2C8\uB2E4",{H:{x:-.84+t*.28,y:.09,z:.05}},{dur:1100}),l.hold(`\uBCF4\uC774\uB294 \uC55E\uBA74\uC740 ${r}\uAC1C(${r%2?"\uD640":"\uC9DD"}). \uAE30\uB300\uD55C \uD640\uC9DD\uC740 ${(n+e.length)%2?"\uD640":"\uC9DD"}`,2800),l.hold(`\uADF8\uB798\uC11C \uB36E\uC778 \uB3D9\uC804\uC740 ${a?"\uC55E\uBA74":"\uB4B7\uBA74"}\uC785\uB2C8\uB2E4`,2200),l.set("\uC190\uC744 \uCE58\uC6B0\uBA74\u2026",{H:{x:1.5,y:.35,z:.3}},{dur:1e3}),l.hold(`${a?"\uC55E\uBA74":"\uB4B7\uBA74"}\uC785\uB2C8\uB2E4`,2400)},check:l=>(h=>Math.round(h.rx/Ct)%2===0)(l.props[`c${t}`])===a})}function Yx(){let i=[!1,!0,!1,!1,!0,!1,!1,!0,!1,!1],e=[0,4,6],t={};return i.forEach((n,s)=>{t[`c${s}`]=Kd(-.4+s%5*.3,-.25+Math.floor(s/5)*.32,n)}),un({props:()=>JSON.parse(JSON.stringify(t)),fit:1.2,lookAt:[-.05,0,0],views:["top","diag","side"],marks:e.map(n=>`c${n}`),intro:"\uB3D9\uC804 10\uAC1C, \uC55E\uBA74\uC740 3\uAC1C\uC785\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uB208\uC744 \uAC10\uC2B5\uB2C8\uB2E4",plan:n=>{n.hold("\uB3D9\uC804 10\uAC1C, \uC55E\uBA74\uC740 3\uAC1C\uC785\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uB208\uC744 \uAC10\uC2B5\uB2C8\uB2E4",2400),e.forEach((a,o)=>n.set("\uC55E\uBA74 \uC218\uC640 \uAC19\uC740 3\uAC1C\uB97C \uC544\uBB34\uAC70\uB098 \uC67C\uCABD\uC73C\uB85C \uC62E\uAE41\uB2C8\uB2E4",{[`c${a}`]:{x:-.95,z:-.3+o*.3}},{dur:800,lift:.1})),n.set("\uC62E\uAE34 3\uAC1C\uB97C \uBAA8\uB450 \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4",Object.fromEntries(e.map(a=>[`c${a}`,{rx:i[a]?Ct:0}])),{dur:900,lift:.18,stagger:200});let s=e.filter(a=>!i[a]).length,r=i.filter((a,o)=>a&&!e.includes(o)).length;n.hold(`\uB208\uC744 \uB728\uBA74 \uC67C\uCABD \uC55E\uBA74 ${s}\uAC1C, \uC624\uB978\uCABD \uC55E\uBA74 ${r}\uAC1C\uB85C \uAC19\uC2B5\uB2C8\uB2E4`,3200)},check:n=>{let s=l=>Math.round(l.rx/Ct)%2===0,r=Object.keys(n.props),a=r.filter(l=>n.props[l].x<-.7),o=r.filter(l=>n.props[l].x>=-.7);return a.length===3&&a.filter(l=>s(n.props[l])).length===o.filter(l=>s(n.props[l])).length}})}function Xo({lines:i,intro:e,env:t,final:n,fit:s=1.15}){let r={};return i.forEach(([a],o)=>{r[`n${o}`]=$t(a,0,-.75+o*.32,{w:1.1,h:.26})}),t&&(r.env=$t("\uC608\uC5B8",1,-.75,{w:.42,h:.28,vis:1}),r.pred=$t(t,1,-.75,{w:.42,h:.28})),un({props:()=>JSON.parse(JSON.stringify(r)),fit:t?1.45:s,fitV:.25+i.length*.2,lookAt:[t?.25:0,0,-.75+(i.length-1)*.16],views:["top","diag"],marks:n?[`n${i.length-1}`,...t?["pred"]:[]]:[],intro:e,plan:a=>{a.hold(e,2e3),i.forEach(([,o],l)=>a.set(o,{[`n${l}`]:{vis:1}},{dur:700,lift:.08,gap:900})),t&&a.set("\uC608\uC5B8\uC744 \uD3BC\uCE58\uBA74\u2026",{env:{vis:0},pred:{vis:1}},{dur:900,lift:.1}),a.hold(n||"\uB05D",2800)},check:a=>i.every((o,l)=>a.props[`n${l}`].vis===1)&&(!t||a.props.pred.vis===1)})}function qx(){let i=Ut().trick1089(732);return Xo({intro:"\uC608\uC5B8\uC744 \uC801\uC5B4 \uB450\uACE0, \uAD00\uAC1D\uC774 \uC138 \uC790\uB9AC \uC218\uB97C \uC815\uD569\uB2C8\uB2E4",env:"1089",lines:[["732","\uCCAB \uC790\uB9AC\uC640 \uB05D \uC790\uB9AC\uAC00 \uB2E4\uB978 \uC138 \uC790\uB9AC \uC218: 732"],[`${i.a} \u2212 ${i.b} = ${i.diff}`,"\uB4A4\uC9D1\uC740 \uC218\uC640 \uBE44\uAD50\uD574 \uD070 \uC218\uC5D0\uC11C \uC791\uC740 \uC218\uB97C \uBE8D\uB2C8\uB2E4"],[`${i.diff} + ${i.diffRev} = ${i.sum}`,"\uADF8 \uB2F5\uC744 \uB4A4\uC9D1\uC5B4 \uB354\uD569\uB2C8\uB2E4"]],final:"\uC608\uC5B8\uACFC \uAC19\uC740 1089\uC785\uB2C8\uB2E4"})}function Jx(){let r=Ut().birthdayCode(8,15);return Xo({intro:"\uAD00\uAC1D\uC774 \uACC4\uC0B0\uAE30\uB85C \uC0DD\uC77C\uC744 \uACC4\uC0B0\uD569\uB2C8\uB2E4. \uC608: 8\uC6D4 15\uC77C",lines:[["8 \xD7 5 = 40","\uD0DC\uC5B4\uB09C \uB2EC \xD7 5"],["(40 + 6) \xD7 4 = 184","6\uC744 \uB354\uD558\uACE0 4\uB97C \uACF1\uD569\uB2C8\uB2E4"],["(184 + 9) \xD7 5 = 965","9\uB97C \uB354\uD558\uACE0 5\uB97C \uACF1\uD569\uB2C8\uB2E4"],[`965 + 15 = ${r}`,`\uD0DC\uC5B4\uB09C \uB0A0\uC744 \uB354\uD574 ${r}\uB9CC \uC54C\uB824 \uC90D\uB2C8\uB2E4`],[`${r} \u2212 165 = ${r-165}`,"\uB9C8\uC220\uC0AC\uB294 165\uB97C \uBE8D\uB2C8\uB2E4"],["8\uC6D4 15\uC77C","\uC55E\uC790\uB9AC\uB294 \uB2EC, \uB4A4 \uB450 \uC790\uB9AC\uB294 \uB0A0\uC785\uB2C8\uB2E4"]],final:"\uC0DD\uC77C\uC740 8\uC6D4 15\uC77C\uC785\uB2C8\uB2E4"})}function Zx(){return Xo({intro:"\uAD00\uAC1D\uC774 \uB9C8\uC74C\uC18D\uC73C\uB85C \uC22B\uC790 \uD558\uB098\uB97C \uC0DD\uAC01\uD569\uB2C8\uB2E4. \uC608: 7",env:"5",lines:[["7 \xD7 2 = 14","2\uB97C \uACF1\uD558\uC138\uC694"],["14 + 10 = 24","10\uC744 \uB354\uD558\uC138\uC694"],[`24 \xF7 2 = ${24/2}`,"2\uB85C \uB098\uB204\uC138\uC694"],[`${24/2} \u2212 7 = 5`,"\uCC98\uC74C \uC0DD\uAC01\uD55C \uC218\uB97C \uBE7C\uC138\uC694"]],final:"\uCC98\uC74C \uC218\uAC00 \uC0AC\uB77C\uC838\uC11C \uB2F5\uC740 \uC5B8\uC81C\uB098 10\uC758 \uC808\uBC18, 5\uC785\uB2C8\uB2E4"})}function Kx(){return Xo({intro:"\uAD00\uAC1D\uC774 \uC218\uB97C \uC801\uACE0, \uAC19\uC740 \uC22B\uC790\uB97C \uC11E\uC740 \uC218\uC640\uC758 \uCC28\uB97C \uAD6C\uD569\uB2C8\uB2E4",lines:[["5284 \u2212 4825 = 459","\uC11E\uC740 \uC218\uC640\uC758 \uCC28\uB294 \uC5B8\uC81C\uB098 9\uC758 \uBC30\uC218\uC785\uB2C8\uB2E4"],["4 \xB7 \u25CB \xB7 9","0\uC774 \uC544\uB2CC \uC22B\uC790 \uD558\uB098(5)\uB97C \uC228\uAE30\uACE0 \uB098\uBA38\uC9C0\uB97C \uBD88\uB7EC \uC90D\uB2C8\uB2E4"],["4 + 9 = 13 \u2192 1 + 3 = 4","\uBD88\uB7EC \uC900 \uC22B\uC790\uB97C \uB354\uD574 \uD55C \uC790\uB9AC\uB85C \uC904\uC785\uB2C8\uB2E4"],["9 \u2212 4 = 5","9\uC5D0\uC11C \uBE7C\uBA74 \uC228\uAE34 \uC22B\uC790\uC785\uB2C8\uB2E4"]],final:"\uC228\uAE34 \uC22B\uC790\uB294 5\uC785\uB2C8\uB2E4"})}function Qx(){let t=[0,1,2,7,8,9,14,15,16].map(s=>9+s),n={};for(let s=0;s<28;s++){let r=3+s;n[`d${r}`]={kind:"note",txt:String(r),w:.24,h:.2,x:-.84+s%7*.28,y:At.note,z:-.5+Math.floor(s/7)*.24}}return n.sum=$t("17 \xD7 9 = 153",0,.62,{w:.9,h:.24}),un({props:()=>JSON.parse(JSON.stringify(n)),fit:1.05,fitV:.85,lookAt:[0,0,.05],views:["top","diag"],marks:["d17","sum"],intro:"\uB2EC\uB825\uC5D0\uC11C \uAD00\uAC1D\uC774 3\xD73 \uB124\uBAA8\uB97C \uACE0\uB985\uB2C8\uB2E4",plan:s=>{s.hold("\uB2EC\uB825\uC5D0\uC11C \uAD00\uAC1D\uC774 3\xD73 \uB124\uBAA8\uB97C \uACE0\uB985\uB2C8\uB2E4",2e3),s.set("\uC774 \uC544\uD649 \uB0A0\uC9DC\uC785\uB2C8\uB2E4",Object.fromEntries(t.map(r=>[`d${r}`,{y:.05}])),{dur:800,stagger:60}),s.hold("\uB9C8\uC220\uC0AC\uB294 \uAC00\uC6B4\uB370 \uB0A0\uC9DC(17\uC77C)\uB9CC \uBD05\uB2C8\uB2E4",2400),s.set("\uAC00\uC6B4\uB370 \xD7 9\uAC00 \uC544\uD649 \uB0A0\uC9DC\uC758 \uD569\uC785\uB2C8\uB2E4",{sum:{vis:1}},{dur:800,lift:.08}),s.hold("\uD569\uC740 153\uC785\uB2C8\uB2E4. \uACC4\uC0B0\uAE30\uB85C \uB354\uD574\uB3C4 \uAC19\uC2B5\uB2C8\uB2E4",3e3)},check:s=>t.every(r=>s.props[`d${r}`].y===.05)&&s.props.sum.vis===1})}function jx(){let e=Ut().magicSquare(52),t=[[0,0],[1,2],[2,3],[3,1]],n={};e.forEach((r,a)=>r.forEach((o,l)=>{n[`q${a}${l}`]=$t(String(o),-.48+l*.32,-.48+a*.32,{w:.28,h:.28})})),n.n=$t("52",.95,-.48,{w:.34,h:.3,vis:1});let s=[...t,...e.flatMap((r,a)=>r.map((o,l)=>[a,l])).filter(([r,a])=>!t.some(([o,l])=>o===r&&l===a))];return un({props:()=>JSON.parse(JSON.stringify(n)),fit:1.2,fitV:.85,lookAt:[.2,0,0],views:["top","diag"],marks:t.map(([r,a])=>`q${r}${a}`),intro:"\uAD00\uAC1D\uC774 \uBD80\uB978 \uC22B\uC790\uB294 52\uC785\uB2C8\uB2E4",plan:r=>{r.hold("\uAD00\uAC1D\uC774 \uBD80\uB978 \uC22B\uC790\uB294 52\uC785\uB2C8\uB2E4",2e3),s.forEach(([a,o],l)=>r.set(l<4?`\uAE08\uC0C9 \uB124 \uCE78\uB9CC \uACC4\uC0B0\uD569\uB2C8\uB2E4: ${["N\u221220","N\u221221","N\u221218","N\u221219"][l]} = ${e[a][o]}`:"\uB098\uBA38\uC9C0 \uCE78\uC740 \uC678\uC6CC \uB454 1~12\uB97C \uCC44\uC6C1\uB2C8\uB2E4",{[`q${a}${o}`]:{vis:1}},{dur:500,lift:.06,gap:l<4?700:120})),r.hold("\uAC00\uB85C, \uC138\uB85C, \uB300\uAC01\uC120, \uB124 \uADC0\uD241\uC774\uC758 \uD569\uC774 \uBAA8\uB450 52\uC785\uB2C8\uB2E4",3200)},check:r=>Object.keys(r.props).every(a=>r.props[a].vis===1)})}function ey(){let i=Ut().ageCards(),e=[1,2,8,16],t={};return i.forEach((n,s)=>{t[`a${s}`]=$t(`${n[0]}
${n.slice(1,4).join(" ")} \u2026`,-.6+s%3*.6,-.35+Math.floor(s/3)*.45,{w:.5,h:.36,vis:1})}),t.age=$t("27",0,.55,{w:.4,h:.3}),un({props:()=>JSON.parse(JSON.stringify(t)),fit:1,fitV:.85,views:["top","diag"],marks:["age"],intro:"1~63\uC774 \uB098\uB258\uC5B4 \uC801\uD78C \uCE74\uB4DC \uC5EC\uC12F \uC7A5\uC785\uB2C8\uB2E4",plan:n=>{n.hold("1~63\uC774 \uB098\uB258\uC5B4 \uC801\uD78C \uCE74\uB4DC \uC5EC\uC12F \uC7A5\uC785\uB2C8\uB2E4. \uCCAB \uC22B\uC790\uB294 1, 2, 4, 8, 16, 32\uC785\uB2C8\uB2E4",2600),n.set("\uAD00\uAC1D\uC774 \uB098\uC774\uAC00 \uC801\uD78C \uCE74\uB4DC\uB97C \uACE8\uB77C \uC55E\uC73C\uB85C \uB0C5\uB2C8\uB2E4",Object.fromEntries(i.map((s,r)=>[r,s[0]]).filter(([,s])=>e.includes(s)).map(([s])=>[`a${s}`,{y:.06,z:t[`a${s}`].z+.06}])),{dur:900,stagger:150}),n.hold(`\uACE0\uB978 \uCE74\uB4DC\uC758 \uCCAB \uC22B\uC790\uB97C \uB354\uD569\uB2C8\uB2E4: ${e.join(" + ")}`,2600),n.set(`\uB098\uC774\uB294 ${e.reduce((s,r)=>s+r,0)}\uC0B4\uC785\uB2C8\uB2E4`,{age:{vis:1}},{dur:800,lift:.08}),n.hold(`\uB098\uC774\uB294 ${e.reduce((s,r)=>s+r,0)}\uC0B4\uC785\uB2C8\uB2E4`,2600)},check:n=>n.props.age.vis===1&&e.reduce((s,r)=>s+r,0)===27})}var Ls=(i,e,t,n={})=>({kind:"die",x:e,y:At.die,z:t,...Un(i),...n});function ty(){let i=[5,3,2],e=Ut().diceHiddenSum(i[0]);return un({props:()=>({d0:Ls(i[0],-.6,.3),d1:Ls(i[1],0,.45),d2:Ls(i[2],.6,.25),h0:$t(`${7-i[0]}`,-.55,.55,{w:.34,h:.22}),h1:$t(`${i[1]} + ${7-i[1]}`,0,.55,{w:.4,h:.22}),h2:$t(`${i[2]} + ${7-i[2]}`,.55,.55,{w:.4,h:.22}),total:$t(`21 \u2212 ${i[0]} = ${e}`,0,-.55,{w:.8,h:.26})}),fit:1.05,lookAt:[0,.15,0],views:["diag","side","top"],marks:["d0","total"],labels:[{id:"d0",text:`\uB9E8 \uC704 ${i[0]}`}],intro:"\uAD00\uAC1D\uC774 \uC8FC\uC0AC\uC704 \uC138 \uAC1C\uB97C \uAD74\uB838\uC2B5\uB2C8\uB2E4",plan:t=>{t.hold("\uAD00\uAC1D\uC774 \uC8FC\uC0AC\uC704 \uC138 \uAC1C\uB97C \uAD74\uB838\uC2B5\uB2C8\uB2E4",1600),t.set("\uD0D1\uC73C\uB85C \uC313\uC2B5\uB2C8\uB2E4",{d2:{x:0,z:0}},{dur:800,lift:.15}),t.set("\uD0D1\uC73C\uB85C \uC313\uC2B5\uB2C8\uB2E4",{d1:{x:0,z:0,y:At.die*3}},{dur:800,lift:.15}),t.set("\uD0D1\uC73C\uB85C \uC313\uC2B5\uB2C8\uB2E4",{d0:{x:0,z:0,y:At.die*5}},{dur:800,lift:.15}),t.hold(`\uBCF4\uC774\uB294 \uAC83\uC740 \uB9E8 \uC704 ${i[0]}\uBFD0\uC785\uB2C8\uB2E4. \uB9DE\uB2FF\uC740 \uB2E4\uC12F \uBA74\uC740 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4`,2400),t.set("\uB9C8\uC8FC \uBCF4\uB294 \uBA74\uC758 \uD569\uC740 7\uC774\uBBC0\uB85C \uC228\uC740 \uD569\uC740 21 \u2212 \uB9E8 \uC704",{total:{vis:1}},{dur:800,lift:.08}),t.hold(`\uC228\uC740 \uB2E4\uC12F \uBA74\uC758 \uD569\uC740 ${e}\uC785\uB2C8\uB2E4`,2400),t.set("\uD0D1\uC744 \uD5C8\uBB3C\uC5B4 \uC228\uC740 \uBA74\uC744 \uB354\uD574 \uBD05\uB2C8\uB2E4",{d0:{x:-.55,y:At.die,z:.25},d1:{x:0,y:At.die,z:.25},d2:{x:.55,z:.25}},{dur:1e3,lift:.15,stagger:150}),t.set(`${7-i[0]} + ${i[1]} + ${7-i[1]} + ${i[2]} + ${7-i[2]} = ${e}`,Ox(["h0","h1","h2"]),{dur:800,stagger:150}),t.hold(`${7-i[0]} + ${i[1]} + ${7-i[1]} + ${i[2]} + ${7-i[2]} = ${e}`,3e3)},check:t=>Dr(t.props.d0)===i[0]&&t.props.total.vis===1&&7-i[0]+7+7===e})}function ny(){let i=[4,2,6],e=3,t=i.reduce((n,s)=>n+s,0)+(7-i[0])+e;return un({props:()=>({d0:Ls(i[0],-.45,0),d1:Ls(i[1],0,0),d2:Ls(i[2],.45,0),s1:$t(`${i.join(" + ")} = ${i.reduce((n,s)=>n+s,0)}`,-.5,-.55,{w:.7,h:.22}),s2:$t(`+ \uBC14\uB2E5 ${7-i[0]}`,.35,-.55,{w:.55,h:.22}),s3:$t(`+ \uB2E4\uC2DC \uAD74\uB9B0 ${e} = ${t}`,-.1,-.85,{w:.95,h:.22}),m:$t(`${e} + ${i[1]} + ${i[2]} + 7 = ${t}`,0,.6,{w:1.1,h:.26})}),fit:1.05,fitV:.95,views:["diag","top","side"],marks:["m"],labels:[{id:"d0",text:"\uAD00\uAC1D\uC774 \uACE0\uB978 \uC8FC\uC0AC\uC704"}],intro:"\uB9C8\uC220\uC0AC\uAC00 \uB3CC\uC544\uC120 \uC0AC\uC774 \uAD00\uAC1D\uC774 \uC8FC\uC0AC\uC704 \uC138 \uAC1C\uB97C \uAD74\uB9BD\uB2C8\uB2E4",plan:n=>{n.set("\uAD00\uAC1D\uC774 \uC138 \uC717\uBA74\uC744 \uB354\uD569\uB2C8\uB2E4",{s1:{vis:1}},{dur:700}),n.set(`\uC544\uBB34 \uC8FC\uC0AC\uC704\uB098 \uB4E4\uC5B4 \uBC14\uB2E5 \uBA74(${7-i[0]})\uB3C4 \uB354\uD569\uB2C8\uB2E4`,{d0:{y:.35,...Un(7-i[0]),rx:Un(7-i[0]).rx}},{dur:1100}),n.set(`\uC544\uBB34 \uC8FC\uC0AC\uC704\uB098 \uB4E4\uC5B4 \uBC14\uB2E5 \uBA74(${7-i[0]})\uB3C4 \uB354\uD569\uB2C8\uB2E4`,{s2:{vis:1}},{dur:600});let s=Un(e);n.set("\uADF8 \uC8FC\uC0AC\uC704\uB97C \uB2E4\uC2DC \uAD74\uB9BD\uB2C8\uB2E4",{d0:{y:At.die,rx:s.rx+4*Ct,rz:s.rz+2*Ct,x:-.5}},{dur:1300,lift:.3}),n.set("\uC0C8 \uC717\uBA74\uB3C4 \uB354\uD574 \uD569\uACC4\uB9CC \uAE30\uC5B5\uD569\uB2C8\uB2E4",{s3:{vis:1}},{dur:700}),n.hold("\uB9C8\uC220\uC0AC\uB294 \uB3CC\uC544\uC11C\uC11C \uC9C0\uAE08 \uBCF4\uC774\uB294 \uC138 \uC717\uBA74\uC5D0 7\uC744 \uB354\uD569\uB2C8\uB2E4",2400),n.set(`${e} + ${i[1]} + ${i[2]} + 7 = ${t}`,{m:{vis:1}},{dur:800,lift:.08}),n.hold(`\uD569\uACC4\uB294 ${t}\uC785\uB2C8\uB2E4`,2800)},check:n=>Dr(n.props.d0)+Dr(n.props.d1)+Dr(n.props.d2)+7===t})}var iy=()=>un({props:()=>({H:Ds("R",0,.38,0,{rx:Ct/2}),B:{kind:"band",r:.075,x:-.07,y:.52,z:0,rx:Ct/2}}),fit:.45,lookAt:[0,.48,0],views:["diag","side","top"],marks:["B"],labels:[{id:"B",text:"\uACE0\uBB34\uC904"}],intro:"\uAC80\uC9C0\uC640 \uAC00\uC6B4\uB370 \uC190\uAC00\uB77D \uBC11\uB3D9\uC5D0 \uACE0\uBB34\uC904\uC744 \uAC81\uB2C8\uB2E4",plan:i=>{i.hold("\uAC80\uC9C0\uC640 \uAC00\uC6B4\uB370 \uC190\uAC00\uB77D \uBC11\uB3D9\uC5D0 \uACE0\uBB34\uC904\uC744 \uAC81\uB2C8\uB2E4",2200),i.view("top","\uC8FC\uBA39\uC744 \uC958 \uB54C \uACE0\uBB34\uC904\uC744 \uC190\uBC14\uB2E5 \uCABD\uC73C\uB85C \uB2F9\uACA8 \uB298\uB9BD\uB2C8\uB2E4"),i.set("\uC8FC\uBA39\uC744 \uC958 \uB54C \uACE0\uBB34\uC904\uC744 \uC190\uBC14\uB2E5 \uCABD\uC73C\uB85C \uB2F9\uACA8 \uB298\uB9BD\uB2C8\uB2E4",{B:{x:0,z:.08,s:1.6}},{dur:1e3}),i.set("\uB124 \uC190\uAC00\uB77D \uB05D\uC744 \uBAA8\uB450 \uACE0\uBB34\uC904 \uC548\uC5D0 \uB123\uC73C\uBA70 \uC8FC\uBA39\uC744 \uC961\uB2C8\uB2E4",{H:{closed:1},B:{y:.46}},{dur:1e3}),i.view("diag","\uC190\uB4F1 \uCABD\uC5D0\uC11C\uB294 \uB450 \uC190\uAC00\uB77D\uC5D0\uB9CC \uAC78\uB9B0 \uAC83\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4"),i.hold("\uC190\uB4F1 \uCABD\uC5D0\uC11C\uB294 \uB450 \uC190\uAC00\uB77D\uC5D0\uB9CC \uAC78\uB9B0 \uAC83\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4",2200),i.set("\uC190\uAC00\uB77D\uC744 \uD3B4\uBA74 \uACE0\uBB34\uC904\uC774 \uC57D\uC9C0\uC640 \uC0C8\uB07C\uC190\uAC00\uB77D\uC73C\uB85C \uAC74\uB108\uAC11\uB2C8\uB2E4",{H:{closed:0},B:{x:.07,y:.52,z:0,s:1}},{dur:800,lift:.04}),i.hold("\uC190\uAC00\uB77D\uC744 \uD3B4\uBA74 \uACE0\uBB34\uC904\uC774 \uC57D\uC9C0\uC640 \uC0C8\uB07C\uC190\uAC00\uB77D\uC73C\uB85C \uAC74\uB108\uAC11\uB2C8\uB2E4",2600)},check:i=>i.props.B.x>0&&i.props.H.closed===0}),sy=()=>un({props:()=>({P:{kind:"pencil",x:0,y:.42,z:0},H:Ds("R",.32,.38,.05,{closed:1,ry:-Ct/2})}),fit:.6,lookAt:[.05,.4,0],views:["side","diag","top"],intro:"\uC5F0\uD544 \uB05D\uC5D0\uC11C 3\uBD84\uC758 1\uCBE4\uC744 \uC5C4\uC9C0\uC640 \uAC80\uC9C0\uB85C \uB290\uC2A8\uD558\uAC8C \uC7A1\uC2B5\uB2C8\uB2E4",plan:i=>{i.hold("\uC5F0\uD544 \uB05D\uC5D0\uC11C 3\uBD84\uC758 1\uCBE4\uC744 \uC5C4\uC9C0\uC640 \uAC80\uC9C0\uB85C \uB290\uC2A8\uD558\uAC8C \uC7A1\uC2B5\uB2C8\uB2E4",2200);for(let e=0;e<10;e++){let t=e%2===0;i.set("\uC190\uBAA9\uC73C\uB85C \uC704\uC544\uB798\uB85C \uC791\uAC8C \uD754\uB4E4\uBA74 \uC5F0\uD544\uC774 \uC190\uAC00\uB77D \uC0AC\uC774\uC5D0\uC11C \uC2DC\uC18C\uCC98\uB7FC \uD754\uB4E4\uB9BD\uB2C8\uB2E4",{H:{y:t?.42:.34},P:{y:t?.44:.4,rz:t?-.32:.32}},{dur:200,gap:0})}i.set("\uBA48\uCD94\uBA74 \uD3C9\uBC94\uD55C \uC5F0\uD544\uC785\uB2C8\uB2E4",{H:{y:.38},P:{y:.42,rz:0}},{dur:600}),i.hold("\uD754\uB4E4\uB9AC\uB294 \uB05D\uACFC \uC190\uC758 \uC6C0\uC9C1\uC784\uC774 \uACB9\uCCD0 \uB208\uC5D0\uB294 \uC5F0\uD544\uC774 \uD718\uC5B4 \uBCF4\uC785\uB2C8\uB2E4",2800)},check:i=>i.props.P.rz===0});function ry(){let i=[-.45,0,.45],e=At.cup;return un({props:()=>({c0:{kind:"cup",x:i[0],y:e,z:0},c1:{kind:"cup",x:i[1],y:e,z:0,rx:Ct},c2:{kind:"cup",x:i[2],y:e,z:0}}),fit:1,lookAt:[0,.12,0],views:["diag","side","top"],intro:"\uAC00\uC6B4\uB370 \uCEF5\uB9CC \uBC14\uB85C \uC11C \uC788\uACE0 \uC591\uCABD\uC740 \uC5CE\uC5B4\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC5CE\uC5B4\uC9C4 \uCEF5\uC740 2\uAC1C(\uC9DD\uC218)",plan:t=>{let n=[0,Ct,0],s=(a,o,l)=>{n[a]+=Ct,n[o]+=Ct,t.set(l,{[`c${a}`]:{rx:n[a]},[`c${o}`]:{rx:n[o]}},{dur:900,lift:.3,gap:500})};t.hold("\uAC00\uC6B4\uB370 \uCEF5\uB9CC \uBC14\uB85C \uC11C \uC788\uACE0 \uC591\uCABD\uC740 \uC5CE\uC5B4\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC5CE\uC5B4\uC9C4 \uCEF5\uC740 2\uAC1C(\uC9DD\uC218)",2600),Ut().cupsSolution([!1,!0,!1]).forEach(([a,o],l)=>s(a,o,`${l+1}\uBC88\uC9F8: ${a+1}\uBC88\uACFC ${o+1}\uBC88 \uCEF5\uC744 \uD568\uAED8 \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4`)),t.hold("\uC138 \uBC88 \uB9CC\uC5D0 \uBAA8\uB450 \uBC14\uB85C \uC130\uC2B5\uB2C8\uB2E4",2e3),n[1]+=Ct,t.set('"\uCC98\uC74C\uCC98\uB7FC \uB193\uACA0\uC2B5\uB2C8\uB2E4" \uD558\uBA70 \uAC00\uC6B4\uB370 \uCEF5\uB9CC \uC5CE\uC2B5\uB2C8\uB2E4. \uC5CE\uC5B4\uC9C4 \uCEF5\uC740 1\uAC1C(\uD640\uC218)',{c1:{rx:n[1]}},{dur:900,lift:.3}),t.hold("\uAD00\uAC1D \uCC28\uB840\uC785\uB2C8\uB2E4. \uCC98\uC74C\uACFC \uAC19\uC544 \uBCF4\uC774\uC9C0\uB9CC \uBC18\uB300\uC785\uB2C8\uB2E4",2400),s(0,1,"\uAD00\uAC1D\uC774 \uB450 \uAC1C\uB97C \uB4A4\uC9D1\uC5B4\uB3C4 \uC5CE\uC5B4\uC9C4 \uCEF5\uC740 \uC5EC\uC804\uD788 \uD640\uC218"),s(1,2,"\uB610 \uB4A4\uC9D1\uC5B4\uB3C4 \uD640\uC218"),s(0,2,"\uC138 \uBC88\uC9F8\uC5D0\uB3C4 \uD640\uC218. \uBAA8\uB450 \uBC14\uB85C \uC138\uC6B8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4"),t.hold("\uB450 \uAC1C\uC529 \uB4A4\uC9D1\uC73C\uBA74 \uC5CE\uC5B4\uC9C4 \uCEF5 \uC218\uC758 \uD640\uC9DD\uC740 \uBC14\uB00C\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4",3e3)},check:t=>["c0","c1","c2"].filter(n=>Math.round(t.props[n].rx/Ct)%2===0).length%2===1})}function ay(){let i=[-.5,0,.5],e=At.cup;return un({props:()=>({c0:{kind:"cup",x:i[0],y:e,z:0},c1:{kind:"cup",x:i[1],y:e,z:0},c2:{kind:"cup",x:i[2],y:e,z:0},b1:{kind:"ball",x:.35,y:At.ball,z:.45},b2:{kind:"ball",x:0,y:At.ball,z:0}}),fit:1.05,lookAt:[0,.25,0],views:["diag","side","below"],marks:["b2"],labels:[{id:"b2",text:"\uC228\uAE34 \uACF5"},{id:"b1",text:"\uBCF4\uC774\uB294 \uACF5",plain:!0}],intro:"\uAC00\uC6B4\uB370 \uCEF5 \uC548\uC5D0\uB294 \uACF5 \uD558\uB098\uAC00 \uBBF8\uB9AC \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",plan:t=>{t.hold("\uAC00\uC6B4\uB370 \uCEF5 \uC548\uC5D0\uB294 \uACF5 \uD558\uB098\uAC00 \uBBF8\uB9AC \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",2400),t.set("\uBCF4\uC774\uB294 \uACF5\uC744 \uAC00\uC6B4\uB370 \uCEF5 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4",{b1:{x:0,y:.32+At.ball,z:0}},{dur:1e3,lift:.2}),t.set("\uC624\uB978\uCABD \uCEF5\uC744 \uADF8 \uC704\uC5D0 \uACB9\uCCD0 \uB36E\uC2B5\uB2C8\uB2E4",{c2:{x:0,y:e+.11}},{dur:1100,lift:.3}),t.view("side","\uC606\uC5D0\uC11C \uBCF4\uBA74 \uACF5\uC740 \uB450 \uCEF5 \uC0AC\uC774\uC5D0 \uAC07\uD600 \uC788\uC2B5\uB2C8\uB2E4"),t.hold("\uC606\uC5D0\uC11C \uBCF4\uBA74 \uACF5\uC740 \uB450 \uCEF5 \uC0AC\uC774\uC5D0 \uAC07\uD600 \uC788\uC2B5\uB2C8\uB2E4",2400),t.view("diag","\uD1A1 \uB450\uB4DC\uB9AC\uACE0 \uB450 \uCEF5\uC744 \uD568\uAED8 \uB4E4\uC5B4 \uC62C\uB9BD\uB2C8\uB2E4"),t.set("\uD1A1 \uB450\uB4DC\uB9AC\uACE0 \uB450 \uCEF5\uC744 \uD568\uAED8 \uB4E4\uC5B4 \uC62C\uB9BD\uB2C8\uB2E4",{c1:{y:e+.5},c2:{y:e+.61},b1:{y:.32+At.ball+.5}},{dur:1300}),t.hold("\uC228\uACA8 \uB454 \uACF5\uC774 \uB4DC\uB7EC\uB098\uC11C, \uACF5\uC774 \uCEF5\uC744 \uB6AB\uACE0 \uB0B4\uB824\uAC04 \uAC83\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4",3e3)},check:t=>t.props.c1.y>.5&&t.props.b2.y===At.ball&&t.props.b1.y>.8})}var oy=()=>un({props:()=>({bill:{kind:"bill",x:0,y:At.bill,z:0},k1:{kind:"clip",x:-.35,y:At.clip,z:.45,s:1.6},k2:{kind:"clip",x:.35,y:At.clip,z:.45,s:1.6}}),fit:.85,lookAt:[0,.15,0],views:["diag","top","side"],marks:["k1","k2"],intro:"\uC9C0\uD3D0 \uD55C \uC7A5\uACFC \uD074\uB9BD \uB450 \uAC1C\uC785\uB2C8\uB2E4",plan:i=>{i.hold("\uC9C0\uD3D0 \uD55C \uC7A5\uACFC \uD074\uB9BD \uB450 \uAC1C\uC785\uB2C8\uB2E4",1800),i.set("\uC9C0\uD3D0\uB97C \uC138\uC6CC S\uC790\uB85C \uC811\uC2B5\uB2C8\uB2E4",{bill:{y:.2,rx:Ct/2,s:.55}},{dur:1100}),i.set("\uAC01 \uD074\uB9BD\uC774 \uC11C\uB85C \uB2E4\uB978 \uB450 \uACB9\uC744 \uBB3C\uB3C4\uB85D \uAF42\uC2B5\uB2C8\uB2E4",{k1:{x:-.08,y:.38,z:.01,rx:0},k2:{x:.08,y:.38,z:-.01,rx:0}},{dur:1e3,stagger:200,lift:.1}),i.hold("\uC704\uC5D0\uC11C \uBCF4\uBA74 S\uC790\uC758 \uBC14\uAE65 \uB450 \uACB9\uC529\uC744 \uAC01\uAC01 \uBB3C\uACE0 \uC788\uC2B5\uB2C8\uB2E4",2200),i.set("\uC591 \uB05D\uC744 \uC7A1\uACE0 \uD671 \uB2F9\uAE41\uB2C8\uB2E4",{bill:{s:1},k1:{x:-.02,y:.7,rz:1.2},k2:{x:.03,y:.75,rz:-1.2}},{dur:600}),i.set("\uD074\uB9BD\uC774 \uB5A8\uC5B4\uC9C0\uBA74 \uC11C\uB85C \uAC78\uB824 \uC788\uC2B5\uB2C8\uB2E4",{bill:{y:At.bill,rx:0,z:-.2},k1:{x:-.04,y:.006,z:.38,rx:0,rz:0,ry:.5},k2:{x:.05,y:.014,z:.4,rx:0,rz:0,ry:-.6}},{dur:900}),i.hold("\uD074\uB9BD\uC774 \uB5A8\uC5B4\uC9C0\uBA74 \uC11C\uB85C \uAC78\uB824 \uC788\uC2B5\uB2C8\uB2E4",2800)},check:i=>Math.abs(i.props.k1.x-i.props.k2.x)<.1&&i.props.bill.s===1}),Qd={kruskal3d:Bx,magchoice:kx,fivecard:zx,countstack:Hx,princess:()=>Zd({first:["KS","QH","JC","KD","QC"],second:["KC","QD","JS","QS"],unit:"\uADF8\uB9BC \uCE74\uB4DC"}),hwvanish:()=>Zd({first:["H2Y","H4Y","H6Y","H9Y","H10Y"],second:["H5Y","H7Y","H8Y","H12Y"],unit:"\uC5F4\uB057 \uD328"}),hwthinkmonth:Gx,hwfivegwang:Vx,frenchdrop:Wx,classicpalm:Xx,coinparity:$x,coinsplit:Yx,num1089:qx,birthday:Jx,alwaysfive:Zx,missingdigit:Kx,calendar:Qx,magicsquare:jx,agecards:ey,dicestack:ty,dicesum:ny,bandjump:iy,rubberpencil:sy,threecups:ry,cupsball:ay,linkingclips:oy};var eu=Math.PI/180,Dc=i=>i.k==="card",Or=i=>({x:i.x||0,z:i.z||0,y:i.hide?-.6:i.y??.016/2,rotY:-(i.r||0)*eu,face:!!i.face});function Br(i){let e={x:i.x||0,y:i.y??At[i.k],z:i.z||0,rx:0,ry:-(i.r||0)*eu,rz:0,s:i.s||1,vis:i.hide?0:1};return i.k==="coin"&&i.face===!1&&(e.rx=Math.PI),i.k==="coin"&&i.stand&&(e.rx=Math.PI/2),i.k==="die"&&Object.assign(e,Un(i.v||1)),i.k==="cup"&&i.down===!1&&(e.rx=Math.PI),i.k==="glass"&&i.flip&&(e.rx=Math.PI),i.k==="hand"&&(e.closed=i.closed?1:0,i.palm==="down"&&(e.rz=Math.PI),i.palm==="front"&&(e.rx=Math.PI/2)),(i.k==="band"||i.k==="clip")&&(e.rx=i.k==="band"?Math.PI/2:0),i.k==="rope"&&(e.len=i.len||.8),e}var jd=(i,e)=>JSON.stringify(i)===JSON.stringify(e);function ly(i,e){let t=e==="nine-fingers";function n(s){let r={};for(let[a,o]of Object.entries(s))o.k!=="pencil"&&(o.txt==="\uC67C\uC190"||o.txt==="\uC624\uB978\uC190"?r[a]={...o,z:.69}:e!=="finger-multiply"&&o.z<-.32?r[a]={...o,z:-.76}:r[a]=o);return e==="finger-multiply"?(r.left={k:"hand",side:"L",x:-.41,z:-.04,y:.14,r:90,palm:"down",s:1.22},r.right={k:"hand",side:"R",x:.41,z:.06,y:.14,r:-90,palm:"down",s:1.22},r):(t&&(r.left={k:"hand",side:"L",x:-.62,s:1.45,y:.085}),r.right={k:"hand",side:"R",x:t?.72:.6,s:1.45,y:.085,closed:!!s[t?"f7":"f2"].hide},r)}return{...i,start:n(i.start),steps:i.steps.map(s=>({...s,state:n(s.state)}))}}function tu(i,e){if(["nine-fingers","binary-fingers","finger-multiply"].includes(e)&&(i=ly(i,e)),e==="paddle-move"||e==="chevreul-pendulum"){let p=_=>e==="paddle-move"?{..._,H:{..._.H,x:.268,y:.239,z:.076}}:{..._,R:{..._.R,r:180,closed:!0}};i={...i,start:p(i.start),steps:i.steps.map(_=>({..._,state:p(_.state)}))}}let{start:t,steps:n}=i,s=Object.keys(t),r=s.filter(p=>Dc(t[p])),a=s.filter(p=>!Dc(t[p])),o=p=>Dc(t[p])?t[p].id:p,l=[t,...n.map(p=>p.state)].flatMap(p=>s.filter(_=>!p[_].hide).map(_=>p[_])),c={card:[.32,.44],note:null,hand:[.2,.3],coin:[.13,.13],die:[.09,.09],cup:[.17,.17],ball:[.06,.06],band:[.12,.12],pencil:[.3,.05],clip:[.05,.08],bill:[.35,.17],cloth:[.3,.3],glass:[.16,.16]},h=p=>p.k==="note"?[(p.w||.46)/2,(p.h||.28)/2]:p.k==="rope"?[(p.len||.8)/2,.05]:p.k==="cloth"?[(p.w||.55)/2,(p.w||.55)/2]:c[p.k]||[.2,.2],d=l.flatMap(p=>[(p.x||0)-h(p)[0],(p.x||0)+h(p)[0]]),u=l.flatMap(p=>[(p.z||0)-h(p)[1],(p.z||0)+h(p)[1]]),f=l.map(p=>p.y||0),g=(Math.min(...d)+Math.max(...d))/2,y=(Math.min(...u)+Math.max(...u))/2,m=p=>t[p];return{piles:{},start:()=>({}),startFree:()=>Object.fromEntries(r.map(p=>{let _=Or(m(p));return[t[p].id,{x:_.x,y:_.y,z:_.z,rotY:_.rotY}]})),startFace:()=>Object.fromEntries(r.map(p=>[t[p].id,!!t[p].face])),props:()=>Object.fromEntries(a.map(p=>{let _=t[p];return[p,{kind:_.k,side:_.side,gold:_.gold,txt:_.txt,w:_.w,h:_.h,len:_.len,color:_.color,water:_.water,r:_.k==="band"?_.ring:void 0,...Br(_)}]})),minR:1.3,fit:(Math.max(...d)-Math.min(...d))/2+.18,fitV:(Math.max(...u)-Math.min(...u))/2+.22,lookAt:[g,Math.min(.3,Math.max(...f)*.45),y],views:i.views||["diag","top","side"],marks:(i.marks||[]).map(o),labels:(i.labels3d||[]).map(p=>({...p,id:o(p.id)})),intro:n[0]?n[0].say:"",plan:()=>{let p=[],_=t;return n.forEach(w=>{let M=w.state,A=r.filter(x=>!jd(Or(_[x]),Or(M[x]))),T=a.filter(x=>!jd(Br(_[x]),Br(M[x])));A.length&&p.push({type:"place",cards:A.map(x=>({id:t[x].id,...Or(M[x])})),stagger:A.length>6?50:120,dur:800,say:w.say}),T.length&&p.push({type:"prop",set:Object.fromEntries(T.map(x=>[x,Br(M[x])])),dur:900,say:w.say,lift:0}),p.push({type:"hold",ms:w.ms||Math.max(1500,(w.say||"").length*55),say:w.say}),_=M}),p},check:p=>{let _=n[n.length-1].state,w=r.every(A=>{let T=Or(_[A]),x=p.free[t[A].id];return x&&Math.abs(x.x-T.x)<1e-9&&Math.abs(x.z-T.z)<1e-9&&!!p.face[t[A].id]===T.face}),M=a.every(A=>{let T=Br(_[A]),x=p.props[A];return Math.abs(x.x-T.x)<1e-9&&Math.abs(x.z-T.z)<1e-9&&x.vis===T.vis});return w&&M}}}var nu=["AS","7D","KC","3H","JS","9C","QD","5H","2S","10D","6C","8H","4D","QS"],cy=["9C","4H","KD","2S","JH","6C","QS","3D","8H","5S","10C","7D","AH","JD"],hy=["5C","JD","8S","3H","KS","6D","10S","4C","AH","7H","2D","QS"],dy=["QD","3C","9H","6S","JC","2H","KD","5S","10H","7C","4S","AD","JH","8S"],xu=["3H","8S","QD","2C","7H","KS","5D","9C","JH","4S","10D","6C"],uy=["2C","9S","KD","4H","JC","7D","AS","3H","QS","5C","10H","8D","6S","KC","2D","9H","JS","4C","QD","7H","10S"],bt=(i,e)=>Wt(i)?{\uB294:"\uC740",\uAC00:"\uC774",\uB97C:"\uC744",\uB77C\uACE0:"\uC774\uB77C\uACE0"}[e]:e,_n=i=>Wt(i)?"\uD328":"\uCE74\uB4DC";function yu(i,e=4){let t=xt(),n=[],s=t.overhandPeelTop(i,e),r=De(i[0]),a=i.length;s.forEach((c,h)=>{n.push({type:"move",from:"right",to:"left",n:a-c.right.length,say:h===0?`\u2460 \uB9E8 \uC704 \uD55C \uC7A5(${r})\uB9CC \uBA3C\uC800 \uC67C\uCABD\uC5D0 \uB5A8\uC5B4\uB728\uB9BD\uB2C8\uB2E4`:"\u2461 \uB098\uBA38\uC9C0\uB294 \uBA87 \uC7A5\uC529 \uB369\uC5B4\uB9AC\uC9F8 \uADF8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4"}),a=c.right.length}),n.push({type:"hold",ms:1800,say:`${r}\uC740 \uC774\uC81C \uB9E8 \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`}),n.push({type:"pile",from:"left",to:"right",say:"\u2462 \uC774 \uB371\uC744 \uB2E4\uC2DC \uB4E4\uACE0 \uD55C \uBC88 \uB354 \uC11E\uC2B5\uB2C8\uB2E4"});let o=s[s.length-1].left,l=t.overhandRunToLast(o,1,e);return a=o.length,l.forEach((c,h)=>{n.push({type:"move",from:"right",to:"left",n:a-c.right.length,say:h===l.length-1?`\u2464 \uB05D\uC5D0 \uB0A8\uACA8 \uB454 \uD55C \uC7A5(${r})\uC744 \uB9C8\uC9C0\uB9C9\uC73C\uB85C \uC5B9\uC2B5\uB2C8\uB2E4`:"\u2463 \uC774\uBC88\uC5D0\uB3C4 \uB369\uC5B4\uB9AC\uC9F8 \uB0B4\uB9AC\uACE0, \uB9E8 \uB05D \uD55C \uC7A5\uC740 \uB0A8\uACA8 \uB461\uB2C8\uB2E4"}),a=c.right.length}),n.push({type:"flip",pile:"left",n:1,say:"\u2465 \uB9E8 \uC704 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC5B4 \uBCFC\uAE4C\uC694?"}),n.push({type:"hold",ms:2800,say:`${r}\uC774 \uB9E8 \uC704\uB85C \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4`}),n}var fy=i=>({piles:{right:{x:.52},left:{x:-.52}},start:()=>({right:i.slice(),left:[]}),marks:[i[0]],labels:[{id:i[0],text:De(i[0])}],intro:`\uB9E8 \uC704 ${De(i[0])}(\uAE08\uC0C9 \uD14C\uB450\uB9AC)\uC774 \uC5B4\uB514\uB85C \uAC00\uB294\uC9C0 \uC9C0\uCF1C\uBCF4\uC138\uC694`,plan:()=>yu(i),check:e=>e.piles.left[0]===i[0]&&e.face[i[0]]===!0}),py=({deck:i,sel:e,other:t,at:n=7,selName:s=De(e)})=>({piles:{deck:{x:0}},start:()=>({deck:i.slice()}),marks:[e],labels:[{id:e,text:De(e)},{id:t,text:De(t),plain:!0}],intro:`\uAD00\uAC1D\uC774 \uACE0\uB978 ${s}${bt(e,"\uB294")} \uC704\uC5D0\uC11C \uB458\uC9F8\uC785\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0\uB294 \uB2E4\uB978 \uCE74\uB4DC ${De(t)}${bt(t,"\uAC00")} \uC788\uC2B5\uB2C8\uB2E4`,plan:()=>[{type:"hold",ms:1800,say:`\uAD00\uAC1D\uC774 \uACE0\uB978 ${s}${bt(e,"\uB294")} \uC704\uC5D0\uC11C \uB458\uC9F8\uC785\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0\uB294 \uB2E4\uB978 \uD328 ${De(t)}${bt(t,"\uAC00")} \uC788\uC2B5\uB2C8\uB2E4`},{type:"view",name:"side",say:"\uB9E8 \uC704 \uB450 \uC7A5\uC758 \uB05D\uC744 \uC815\uD655\uD788 \uB9DE\uCDB0 \uD55C \uB369\uC5B4\uB9AC\uB85C \uC7A1\uC2B5\uB2C8\uB2E4"},{type:"flip",pile:"deck",n:2,say:`\uB450 \uC7A5\uC744 \uD55C \uC7A5\uCC98\uB7FC \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4. \uAD00\uAC1D\uC5D0\uAC8C\uB294 ${s}${bt(e,"\uAC00")} \uBCF4\uC785\uB2C8\uB2E4`},{type:"hold",ms:2200,say:"\uC606\uC5D0\uC11C \uBCF4\uBA74 \uB450 \uC7A5\uC774\uC9C0\uB9CC, \uC815\uBA74\uC5D0\uC11C\uB294 \uD55C \uC7A5\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4"},{type:"flip",pile:"deck",n:2,say:`\uB450 \uC7A5\uC744 \uD568\uAED8 \uB2E4\uC2DC \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4. \uC774\uC81C \uB9E8 \uC704\uB294 ${De(t)}\uC785\uB2C8\uB2E4`},{type:"view",name:"diag",say:`\uAD00\uAC1D\uC740 \uB9E8 \uC704\uAC00 \uC5EC\uC804\uD788 ${s}${bt(e,"\uB77C\uACE0")} \uBBFF\uC2B5\uB2C8\uB2E4`},{type:"insert",pile:"deck",at:n,say:`\uB9E8 \uC704 \uD55C \uC7A5(\uC0AC\uC2E4\uC740 ${De(t)})\uC744 \uAC00\uC6B4\uB370\uC5D0 \uAF42\uC2B5\uB2C8\uB2E4`},{type:"hold",ms:1400,say:"\uC190\uAC00\uB77D\uC744 \uD55C \uBC88 \uD295\uAE30\uBA74\u2026"},{type:"flip",pile:"deck",n:1,say:`\uB9E8 \uC704\uB97C \uB4A4\uC9D1\uC73C\uBA74 ${s}${bt(e,"\uAC00")} \uC62C\uB77C\uC640 \uC788\uC2B5\uB2C8\uB2E4`},{type:"hold",ms:2800,say:`${s}${bt(e,"\uAC00")} \uAC00\uC6B4\uB370\uC5D0\uC11C \uB9E8 \uC704\uB85C \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4`}],check:r=>r.piles.deck[0]===e&&r.face[e]===!0&&r.piles.deck.indexOf(t)===n}),my=({deck:i,bottom:e,second:t})=>({piles:{hand:{x:-.3,y:.55},table:{x:.58,z:.4}},fit:1.12,start:()=>({hand:i.slice(),table:[]}),lookAt:[.1,.3,0],views:["diag","side","below"],marks:[e],labels:[{id:e,text:De(e)},{id:t,text:De(t),plain:!0}],intro:"\uB4B7\uBA74\uC774 \uC704\uB85C \uC624\uAC8C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uB9E8 \uC544\uB798\uB97C \uAE30\uC5B5\uD558\uC138\uC694",plan:()=>[{type:"view",name:"below",say:`\uC544\uB798\uC5D0\uC11C \uBCF4\uBA74 \uB9E8 \uC544\uB798\uB294 ${yt(e)}\uC785\uB2C8\uB2E4`},{type:"hold",ms:1800,say:"\uAD00\uAC1D\uC5D0\uAC8C \uC774 \uD328\uB97C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"},{type:"shift",ids:[e],dz:-.18,say:"\uC57D\uC9C0\uB85C \uB9E8 \uC544\uB798 \uD55C \uC7A5\uB9CC \uBAB8 \uCABD\uC73C\uB85C \uC0B4\uC9DD \uB2F9\uAE41\uB2C8\uB2E4"},{type:"hold",ms:1800,say:`\uC55E\uCABD\uC5D0 \uB458\uC9F8 \uC7A5(${De(t)})\uC758 \uB05D\uC774 \uB4DC\uB7EC\uB0A9\uB2C8\uB2E4`},{type:"take",id:t,to:"table",say:"\uC624\uB978\uC190\uC740 \uB4DC\uB7EC\uB09C \uB458\uC9F8 \uC7A5\uC744 \uBE7C\uB0B4 \uD14C\uC774\uBE14\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"},{type:"shift",ids:[e],dz:.18,say:"\uB2F9\uACBC\uB358 \uB9E8 \uC544\uB798 \uC7A5\uC740 \uC81C\uC790\uB9AC\uB85C \uBC00\uC5B4 \uB123\uC2B5\uB2C8\uB2E4"},{type:"view",name:"diag",say:`\uAD00\uAC1D\uC740 ${yt(e)}${bt(e,"\uAC00")} \uD14C\uC774\uBE14\uC5D0 \uB193\uC600\uB2E4\uACE0 \uBBFF\uC2B5\uB2C8\uB2E4`},{type:"flip",pile:"table",n:1,say:"\uD14C\uC774\uBE14\uC758 \uD328\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"},{type:"hold",ms:2800,say:`${yt(e)}${bt(e,"\uAC00")} ${yt(t)}\uB85C \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4`}],check:n=>n.piles.table[0]===t&&n.face[t]===!0&&n.piles.hand[n.piles.hand.length-1]===e}),gy=({deck:i,bottom:e})=>({piles:{right:{x:.42,y:.5},left:{x:-.5,z:.1}},start:()=>({right:i.slice(),left:[]}),lookAt:[0,.25,0],marks:[e],labels:[{id:e,text:`${De(e)} \uC608\uC5B8`}],intro:`\uC608\uC5B8\uC740 \uB9E8 \uC544\uB798 \uD328, ${yt(e)}\uC785\uB2C8\uB2E4`,plan:()=>[{type:"hold",ms:1600,say:"\uC624\uB978\uC190\uC740 \uC9E7\uC740 \uCABD\uC744 \uC704\uC5D0\uC11C \uC7A1\uACE0 \uC788\uC2B5\uB2C8\uB2E4"},...[3,2,3,2].map((t,n)=>({type:"move",from:"right",to:"left",n:t,fast:!0,say:n===0?"\uC67C\uC190\uC73C\uB85C \uC704\uCABD \uBA87 \uC7A5\uC744 \uB04C\uC5B4\uB0B4\uB9BD\uB2C8\uB2E4":"\uACC4\uC18D \uB0B4\uB9BD\uB2C8\uB2E4. \uC624\uB978\uC190 \uB369\uC5B4\uB9AC\uC758 \uB9E8 \uC544\uB798\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"})),{type:"hold",ms:1300,say:'\uAD00\uAC1D\uC774 "\uBA48\uCDB0"\uB77C\uACE0 \uB9D0\uD569\uB2C8\uB2E4'},{type:"tilt",pile:"right",angle:-1.25,say:"\uC624\uB978\uC190 \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uBC14\uB2E5 \uD328\uB97C \uAD00\uAC1D\uC5D0\uAC8C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"},{type:"hold",ms:2600,say:`\uC5B8\uC81C \uBA48\uCDB0\uB3C4 \uBCF4\uC774\uB294 \uAC83\uC740 \uCC98\uC74C \uBC14\uB2E5 \uD328, ${yt(e)}\uC785\uB2C8\uB2E4`},{type:"tilt",pile:"right",angle:0,say:"\uB369\uC5B4\uB9AC\uB97C \uB2E4\uC2DC \uB0B4\uB9BD\uB2C8\uB2E4"},{type:"hold",ms:2e3,say:`\uBD09\uD22C \uC18D \uC608\uC5B8\uB3C4 ${yt(e)}\uC785\uB2C8\uB2E4`}],check:t=>t.piles.right[t.piles.right.length-1]===e&&t.tilt.right===0}),xy=({deck:i,n:e=7})=>{let t=i[0];return{piles:{deck:{x:-.5},a:{x:.45}},start:()=>({deck:i.slice()}),fit:1.15,marks:[t],labels:[{id:t,text:`\uC608\uC5B8 ${De(t)}`}],intro:`\uB9E8 \uC704 ${De(t)}${bt(t,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`,plan:()=>[{type:"hold",ms:1800,say:`\uB9E8 \uC704 ${De(t)}${bt(t,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`},{type:"move",from:"deck",to:"a",n:e,say:`\uAD00\uAC1D\uC774 \uC704\uCABD \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. ${De(t)}${bt(t,"\uB294")} \uADF8 \uB369\uC5B4\uB9AC \uB9E8 \uC704\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`},{type:"pile",from:"deck",to:"a",yaw:Math.PI/2,say:"\uB0A8\uC740 \uB369\uC5B4\uB9AC\uB97C 90\uB3C4 \uB3CC\uB824 \uADF8 \uC704\uC5D0 \uC2ED\uC790\uB85C \uC62C\uB9BD\uB2C8\uB2E4"},{type:"view",name:"side",say:"\uC7A0\uC2DC \uB2E4\uB978 \uC774\uC57C\uAE30\uB85C \uC2DC\uAC04\uC744 \uB055\uB2C8\uB2E4"},{type:"hold",ms:2400,say:`\uC2ED\uC790 \uC544\uB798\uC5D0\uB294 \uCC98\uC74C\uC758 \uB9E8 \uC704 ${De(t)}${bt(t,"\uAC00")} \uADF8\uB300\uB85C \uC788\uC2B5\uB2C8\uB2E4`},{type:"view",name:"diag",say:"\uAD00\uAC1D\uC740 \uC5B4\uB290 \uB369\uC5B4\uB9AC\uAC00 \uC704\uC600\uB294\uC9C0 \uC78A\uC5B4\uBC84\uB9BD\uB2C8\uB2E4"},{type:"move",from:"a",to:"deck",n:i.length-e,say:"\uC2ED\uC790\uB85C \uC62C\uB9B0 \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uCE58\uC6C1\uB2C8\uB2E4"},{type:"flipCard",ids:[t],say:'"\uC798\uB9B0 \uC790\uB9AC"\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026'},{type:"hold",ms:2800,say:`\uC608\uC5B8\uD55C ${yt(t)}\uC785\uB2C8\uB2E4`}],check:n=>n.piles.a[0]===t&&n.face[t]===!0}};function yy(){let i=xt(),e=[];for(let s=0;s<6;s++)e.push({type:"move",from:"deck",to:"right",n:1,fast:!0,say:"\uC704\uC5D0\uC11C 6\uC7A5\uC744 \uD55C \uC7A5\uC529 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. \uADF8\uB7EC\uBA74 \uC774 \uB369\uC5B4\uB9AC\uB294 \uC21C\uC11C\uAC00 \uB4A4\uC9D1\uD799\uB2C8\uB2E4"});e.push({type:"pile",from:"deck",to:"left",say:"\uB0A8\uC740 6\uC7A5\uC744 \uC606\uC5D0 \uB461\uB2C8\uB2E4"});let t=i.gilbreath(xu,6,i.seeded(12));e.push({type:"riffle",from:["left","right"],to:"mix",order:t,say:"\uAD00\uAC1D\uC774 \uB450 \uB369\uC5B4\uB9AC\uB97C \uD55C \uBC88 \uB9AC\uD50C \uC154\uD50C\uD569\uB2C8\uB2E4"}),e.push({type:"hold",ms:1400,say:"\uC11E\uC778 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC9C0\uB9CC \uADDC\uCE59\uC740 \uADF8\uB300\uB85C \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4"}),e.push({type:"view",name:"top",say:"\uC704\uC5D0\uC11C\uBD80\uD130 \uB450 \uC7A5\uC529 \uC9D1\uC5B4 \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"});let n=[];for(let s=0;s<6;s++){let r=s%2===0?-.6:.6,a=(Math.floor(s/2)-1)*1;n.push({id:t[2*s],x:r-.16,z:a,face:!0}),n.push({id:t[2*s+1],x:r+.16,z:a,y:.016*1.5,face:!0})}return e.push({type:"place",cards:n,say:"\uC704\uC5D0\uC11C\uBD80\uD130 \uB450 \uC7A5\uC529 \uC9D1\uC5B4 \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"}),e.push({type:"hold",ms:3200,say:"\uC5B4\uB290 \uC30D\uC774\uB098 \uBE68\uAC15 \uD558\uB098, \uAC80\uC815 \uD558\uB098\uC785\uB2C8\uB2E4"}),e}var _y=[-.85,-.15,.55],vy=["\uB9E8 \uC704","\uAC00\uC6B4\uB370","\uB9E8 \uC544\uB798"];function _u(i,{pick:e,places:t=[1,1,1],rowGap:n=.3,z0:s=-.95}){let r=_t(i),a=r.s.piles.hand.length,o=Wt(e)?"\uD328":"\uCE74\uB4DC",l=["\uAD00\uAC1D\uC740 \uB9C8\uC74C\uC18D\uC73C\uB85C \uD55C \uC7A5\uC744 \uACE0\uB974\uACE0, \uC5B4\uB290 \uC5F4\uC5D0 \uC788\uB294\uC9C0\uB9CC \uB9D0\uD569\uB2C8\uB2E4","\uC774\uBC88\uC5D0\uB294 \uC5B4\uB290 \uC5F4\uC778\uC9C0 \uB2E4\uC2DC \uBB3B\uC2B5\uB2C8\uB2E4","\uB9C8\uC9C0\uB9C9\uC73C\uB85C \uD55C \uBC88\uB9CC \uB354 \uBB3B\uC2B5\uB2C8\uB2E4"];r.add({type:"hold",ms:1600,say:`${a}\uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB4E4\uACE0 \uC2DC\uC791\uD569\uB2C8\uB2E4. \uAE08\uC0C9 ${o}\uAC00 \uAD00\uAC1D\uC774 \uACE0\uB97C ${o}\uC785\uB2C8\uB2E4`});for(let h=0;h<3;h++){let d=r.s.piles.hand.slice(),u=d.map((p,_)=>{let w=Math.floor(_/3);return{id:p,x:_y[_%3],z:s+w*n,y:.016/2+w*.016*1.5,face:!0}});r.add({type:"place",cards:u,stagger:150,lift:.18,dur:700,say:h===0?`\uB9E8 \uC704 ${o}\uBD80\uD130 \uC67C\uCABD, \uAC00\uC6B4\uB370, \uC624\uB978\uCABD \uC21C\uC11C\uB85C \uD55C \uC7A5\uC529 \uB3CC\uC544\uAC00\uBA70 \uB193\uC2B5\uB2C8\uB2E4`:"\uB2E4\uC2DC \uC67C\uCABD, \uAC00\uC6B4\uB370, \uC624\uB978\uCABD \uC21C\uC11C\uB85C \uD55C \uC7A5\uC529 \uB3CC\uC544\uAC00\uBA70 \uB193\uC2B5\uB2C8\uB2E4"});let f=p=>d.filter((_,w)=>w%3===p),g=[0,1,2].find(p=>f(p).includes(e));r.add({type:"hold",ms:1800,say:l[h]});let y=[0,1,2].filter(p=>p!==g);y.splice(t[h],0,g);let m=(p,_)=>p!==g?_===0?"\uB2E4\uB978 \uC5F4 \uD558\uB098\uB97C \uBA3C\uC800 \uBAA8\uC74D\uB2C8\uB2E4":"\uB098\uBA38\uC9C0 \uC5F4\uC744 \uBAA8\uC544 \uC5B9\uC2B5\uB2C8\uB2E4":t[h]===1&&t.every(w=>w===1)?"\uACE0\uB978 \uC5F4\uC744 \uADF8 \uC704\uC5D0 \uC313\uC2B5\uB2C8\uB2E4. \uACE0\uB978 \uC5F4\uC740 \uBC18\uB4DC\uC2DC \uAC00\uC6B4\uB370\uC785\uB2C8\uB2E4":`\uACE0\uB978 \uC5F4\uC744 \uBAA8\uC74D\uB2C8\uB2E4. \uC774\uBC88 \uB77C\uC6B4\uB4DC\uC5D0\uB294 ${vy[t[h]]}\uC5D0 \uC624\uAC8C \uD569\uB2C8\uB2E4`;y.forEach((p,_)=>r.add({type:"collect",ids:f(p).slice().reverse(),to:"hand",say:m(p,_)})),r.add({type:"flip",pile:"hand",n:a,say:"\uBAA8\uC740 \uB354\uBBF8\uB97C \uB4A4\uC9D1\uC5B4 \uB2E4\uC2DC \uB4B7\uBA74\uC774 \uC704\uB85C \uC624\uAC8C \uB4ED\uB2C8\uB2E4"})}let c=r.s.piles.hand.indexOf(e)+1;for(let h=0;h<c-1;h++)r.add({type:"move",from:"hand",to:"count",n:1,fast:!0,gap:110,say:`\uC704\uC5D0\uC11C ${c-1}\uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4`});return r.add({type:"flipCard",ids:[r.s.piles.hand[0]],say:`${c}\uBC88\uC9F8 ${o}\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026`}),r.add({type:"hold",ms:2800,say:`\uAD00\uAC1D\uC774 \uACE0\uB978 ${yt(e)}\uC785\uB2C8\uB2E4`}),r.events}var My=i=>_u(i,{pick:"9H"}),iu=({deck:i,pick:e,places:t=[1,1,1],rowGap:n,z0:s,fit:r=1.65,fitV:a=1.5,hw:o,target:l})=>({piles:{hand:{x:1.25,z:-.15},count:{x:1.25,z:-1.1}},start:()=>({hand:i.slice()}),fit:r,fitV:a,lookAt:[.2,.1,-.05],marks:[e],labels:[{id:e,text:`\uACE0\uB978 ${o?"\uD328":"\uCE74\uB4DC"} ${De(e)}`}],intro:`${i.length}\uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB4E4\uACE0 \uC2DC\uC791\uD569\uB2C8\uB2E4`,plan:c=>_u(c,{pick:e,places:t,rowGap:n,z0:s}),check:c=>c.piles.hand[0]===e&&c.face[e]===!0&&c.piles.count.length===(l||11)-1});function Yo({deck:i,sel:e,key:t,keyTop:n,intro:s,pickSay:r,cutSay:a,revealSay:o,endSay:l,hw:c}){return{piles:{deck:{x:-.55},spect:{x:.6,z:.55},cut:{x:.6,z:-.45}},start:()=>({deck:i()}),fit:1.45,marks:[e],labels:[{id:e,text:`\uAD00\uAC1D ${De(e)}`},{id:t,text:`\uC5F4\uC1E0 ${De(t)}`,plain:!0},...n?[{id:n,text:De(n),plain:!0}]:[]],intro:s,plan:h=>{let d=_t(h);d.add({type:"hold",ms:1800,say:s}),d.add({type:"take",id:e,to:"spect",say:r}),d.add({type:"flipCard",ids:[e],say:"\uAD00\uAC1D\uC774 \uCE74\uB4DC\uB97C \uBCF4\uACE0 \uAE30\uC5B5\uD569\uB2C8\uB2E4"}),d.add({type:"flipCard",ids:[e],say:"\uB2E4\uC2DC \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4"}),d.add({type:"take",id:e,to:"deck",slideOut:0,say:"\uADF8 \uCE74\uB4DC\uB97C \uB371 \uB9E8 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"}),d.add({type:"move",from:"deck",to:"cut",n:Math.floor(d.s.piles.deck.length/2),say:"\uC704\uCABD \uC808\uBC18\uC744 \uB4E4\uC5B4 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),d.add({type:"pile",from:"deck",to:"cut",say:a}),d.add({type:"hold",ms:1600,say:a});let u=d.s.piles.cut.slice(),f=c?.12:.13;return d.add({type:"place",cards:Zn(u,{x0:-(u.length-1)*f/2,dx:f,z:.05,face:!0}),stagger:70,say:o}),d.add({type:"hold",ms:3e3,say:l}),d.events},check:h=>{let d=Object.keys(h.free).sort((f,g)=>h.free[f].x-h.free[g].x),u=d.indexOf(t);return d[u+1]===e&&(!n||d[u+2]===n)}}}function su({deck:i,known:e,n:t,hw:n,intro:s}){return{views:["top","diag","side"],piles:{deck:{x:-1.8,z:1.5},pocket:{x:1.8,z:1.5},twelve:{x:-1.8,z:-1.5}},start:()=>({deck:i()}),fit:2.5,fitV:2.25,marks:[e],labels:[{id:e,text:`\uC608\uC5B8 ${De(e)}`}],intro:s,plan:r=>{let a=_t(r);a.add({type:"hold",ms:2e3,say:s}),a.add({type:"move",from:"deck",to:"pocket",n:t,say:`\uAD00\uAC1D\uC774 1~12 \uC911 \uC22B\uC790(\uC608: ${t})\uB97C \uC815\uD574 \uADF8\uB9CC\uD07C \uC704\uC5D0\uC11C \uBE7C\uC5B4 \uC228\uAE41\uB2C8\uB2E4`});for(let l=0;l<12;l++)a.add({type:"move",from:"deck",to:"twelve",n:1,fast:!0,gap:120,say:"12\uC7A5\uC744 \uD55C \uC7A5\uC529 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. \uC21C\uC11C\uAC00 \uB4A4\uC9D1\uD799\uB2C8\uB2E4"});a.add({type:"pile",from:"twelve",to:"deck",say:"\uC774 \uB354\uBBF8\uB97C \uB2E4\uC2DC \uB371 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"});let o=a.s.piles.deck.slice(0,12).map((l,c)=>({id:l,...Gd(c+1,1.2),face:!1}));return a.add({type:"place",cards:o,stagger:230,say:"\uC704\uC5D0\uC11C\uBD80\uD130 1\uC2DC, 2\uC2DC \u2026 12\uC2DC \uC790\uB9AC\uC5D0 \uCC28\uB840\uB85C \uB193\uC2B5\uB2C8\uB2E4"}),a.add({type:"view",name:"top",say:`\uC228\uAE34 \uC7A5\uC218\uC640 \uAC19\uC740 ${t}\uC2DC \uC790\uB9AC\uB97C \uBD05\uB2C8\uB2E4`}),a.add({type:"flipCard",ids:[o[t-1].id],say:`${t}\uC2DC \uC790\uB9AC \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026`}),a.add({type:"hold",ms:2800,say:`\uC608\uC5B8\uD55C ${yt(e)}\uC785\uB2C8\uB2E4`}),a.events},check:r=>r.face[e]===!0&&!!r.free[e]}}function ru({deck:i,bases:e,top:t,sub:n,remaining:s,hw:r}){return{t:.008,piles:{deck:{x:0,z:-.95},p1:{x:r?-.65:-.75,z:.35},p2:{x:0,z:.35},p3:{x:r?.65:.75,z:.35}},start:()=>({deck:i()}),fit:1.2,fitV:1.4,lookAt:[0,.1,-.25],marks:e.map(a=>a.id),labels:[],intro:"\uB9E8 \uC704 \uCE74\uB4DC\uC758 \uAC12\uBD80\uD130 \uC138\uC5B4 \uB354\uBBF8\uB97C \uB9CC\uB4ED\uB2C8\uB2E4",plan:a=>{let o=_t(a);o.add({type:"hold",ms:1600,say:r?"\uD328\uB97C \uD55C \uC7A5 \uC55E\uBA74\uC73C\uB85C \uB193\uACE0 \uADF8 \uB2EC\uBD80\uD130 12\uAE4C\uC9C0 \uC138\uBA70 \uC5B9\uC2B5\uB2C8\uB2E4":"A=1, J=11, Q=12, K=13\uC73C\uB85C \uC149\uB2C8\uB2E4"}),e.forEach((c,h)=>{let d=`p${h+1}`;o.add({type:"move",from:"deck",to:d,n:1,face:!0,say:`${De(c.id)}\uB97C \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4`}),o.add({type:"move",from:"deck",to:d,n:c.size-1,face:!0,say:`${c.value}\uBD80\uD130 ${t}\uAE4C\uC9C0 \uC138\uBA70 ${c.size-1}\uC7A5\uC744 \uC5B9\uC2B5\uB2C8\uB2E4 (${t+1} \u2212 ${c.value} = ${c.size}\uC7A5)`}),o.add({type:"flip",pile:d,n:c.size,say:"\uB354\uBBF8\uB97C \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC5B4 \uB193\uC2B5\uB2C8\uB2E4. \uCC98\uC74C \uCE74\uB4DC\uB294 \uC774\uC81C \uB9E8 \uC704\uC5D0 \uB4B7\uBA74\uC73C\uB85C \uC788\uC2B5\uB2C8\uB2E4"})}),o.add({type:"hold",ms:2200,say:`\uC138 \uB354\uBBF8\uB97C \uACE0\uB974\uACE0 \uB098\uBA38\uC9C0\uB97C \uBC1B\uC544 \uC149\uB2C8\uB2E4. \uB0A8\uC740 \uCE74\uB4DC\uB294 ${s}\uC7A5\uC785\uB2C8\uB2E4`}),o.add({type:"flipCard",ids:[e[0].id,e[1].id],stagger:400,say:"\uB450 \uB354\uBBF8\uC758 \uB9E8 \uC704(\uCC98\uC74C \uB193\uC740 \uCE74\uB4DC)\uB97C \uB4A4\uC9D1\uC5B4 \uBD05\uB2C8\uB2E4"});let l=s-n-e[0].value-e[1].value;return o.add({type:"hold",ms:2600,say:`${s} \u2212 ${n} \u2212 ${e[0].value} \u2212 ${e[1].value} = ${l}`}),o.add({type:"flipCard",ids:[e[2].id],say:`\uB9C8\uC9C0\uB9C9 \uB354\uBBF8\uC758 \uCC98\uC74C \uCE74\uB4DC\uB294 ${l}${r?"\uC6D4":""}\uC785\uB2C8\uB2E4`}),o.add({type:"hold",ms:2600,say:`\uB9C8\uC9C0\uB9C9 \uB354\uBBF8\uC758 \uCC98\uC74C \uCE74\uB4DC\uB294 ${l}${r?"\uC6D4":""}\uC785\uB2C8\uB2E4`}),o.events},check:a=>a.piles.p3[0]===e[2].id&&a.face[e[2].id]===!0&&a.piles.deck.length===s}}function au({deck:i,sel:e,intro:t,endSay:n}){return{piles:{hand:{x:.5,y:.3},table:{x:-.5}},start:()=>({hand:i()}),marks:[e],labels:[{id:e,text:De(e)}],intro:t,plan:s=>{let r=_t(s);for(r.add({type:"hold",ms:1800,say:t});r.s.piles.hand.length>1;)r.add({type:"move",from:"hand",to:"table",n:1,fast:!0,gap:120,say:"\uD55C \uC7A5\uC740 \uD14C\uC774\uBE14\uC5D0 \uB0B4\uB9AC\uACE0"}),r.s.piles.hand.length>1&&r.add({type:"insert",pile:"hand",at:"bottom",fast:!0,gap:120,say:"\uB2E4\uC74C \uD55C \uC7A5\uC740 \uB9E8 \uC544\uB798\uB85C \uBCF4\uB0C5\uB2C8\uB2E4"});return r.add({type:"flipCard",ids:[r.s.piles.hand[0]],say:"\uB9C8\uC9C0\uB9C9 \uB0A8\uC740 \uD55C \uC7A5\uC744 \uB4A4\uC9D1\uC73C\uBA74\u2026"}),r.add({type:"hold",ms:2800,say:n}),r.events},check:s=>s.piles.hand.length===1&&s.piles.hand[0]===e&&s.face[e]===!0}}function Uc({deck:i,targets:e,xs:t,fit:n,intro:s,hw:r,what:a="\uC5D0\uC774\uC2A4",endSay:o=r?"\uACE0\uB3C4\uB9AC \uC138 \uC7A5\uC785\uB2C8\uB2E4":"\uB124 \uC7A5 \uBAA8\uB450 \uC5D0\uC774\uC2A4\uC785\uB2C8\uB2E4"}){let l=e.length,c={};return t.forEach((h,d)=>{c[`p${d+1}`]={x:h}}),{piles:c,start:()=>({p1:i()}),fit:n,marks:e,labels:[],intro:s,plan:h=>{let d=_t(h),u=d.s.piles.p1.length;d.add({type:"hold",ms:1800,say:s}),l===4?(d.add({type:"move",from:"p1",to:"p3",n:u/2,say:"\uAD00\uAC1D\uC774 \uC704\uCABD \uC808\uBC18\uC744 \uC624\uB978\uCABD\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),d.add({type:"move",from:"p1",to:"p2",n:u/4,say:"\uC67C\uCABD \uB369\uC5B4\uB9AC\uC758 \uC704\uCABD \uC808\uBC18\uC744 \uADF8 \uC606\uC5D0"}),d.add({type:"move",from:"p3",to:"p4",n:u/4,say:`\uC624\uB978\uCABD \uB369\uC5B4\uB9AC\uC758 \uC704\uCABD \uC808\uBC18\uC744 \uB9E8 \uC624\uB978\uCABD\uC5D0. ${a}\uB294 \uB9E8 \uC624\uB978\uCABD \uB354\uBBF8\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`})):(d.add({type:"move",from:"p1",to:"p3",n:u/3,say:"\uAD00\uAC1D\uC774 \uC704\uCABD 3\uBD84\uC758 1\uC744 \uC624\uB978\uCABD \uB05D\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),d.add({type:"move",from:"p1",to:"p2",n:u/3,say:"\uB2E4\uC74C \uB369\uC5B4\uB9AC\uB97C \uAC00\uC6B4\uB370\uC5D0. \uC0C8 \uC138 \uC7A5\uC740 \uC624\uB978\uCABD \uB05D \uB354\uBBF8\uC5D0 \uC788\uC2B5\uB2C8\uB2E4"}));let f=Object.keys(c);return f.forEach((g,y)=>{let m=y===f.length-1?"\uB9C8\uC9C0\uB9C9 \uB354\uBBF8":`${y+1}\uBC88\uC9F8 \uB354\uBBF8`;d.add({type:"toBottom",pile:g,n:l-1,say:`${m}: \uC704 ${l-1}\uC7A5\uC744 \uB369\uC5B4\uB9AC\uC9F8 \uB9E8 \uC544\uB798\uB85C`}),f.filter(p=>p!==g).forEach(p=>d.add({type:"move",from:g,to:p,n:1,fast:!0,gap:150,say:`${m}: \uB2E4\uC74C ${l-1}\uC7A5\uC744 \uB2E4\uB978 \uB354\uBBF8\uC5D0 \uD55C \uC7A5\uC529`}))}),d.add({type:"flipCard",ids:f.map(g=>d.s.piles[g][0]),say:"\uAC01 \uB354\uBBF8\uC758 \uB9E8 \uC704\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),d.add({type:"hold",ms:2800,say:o}),d.events},check:h=>Object.keys(c).map(d=>h.piles[d][0]).sort().join()===e.slice().sort().join()&&e.every(d=>h.face[d])}}function ou({deck:i,next:e,intro:t,ruleSay:n,hw:s}){return{t:.007,piles:{deck:{x:-.45},cut:{x:.45},spect:{x:.45,z:1.05}},start:()=>({deck:i()}),fit:1.25,fitV:1.45,lookAt:[0,.1,.15],marks:[],labels:[],intro:t,plan:r=>{let a=_t(r),o=a.s.piles.deck.slice(0,6),l=s?.3:.34;a.add({type:"place",cards:Zn(o,{x0:-.85,dx:l,z:1.05,face:!0}),stagger:160,say:n}),a.add({type:"hold",ms:2600,say:n}),a.add({type:"collect",ids:o,to:"deck",face:!1,say:"\uB2E4\uC2DC \uB371 \uC704\uC5D0 \uADF8\uB300\uB85C \uBAA8\uC74D\uB2C8\uB2E4"}),a.add({type:"move",from:"deck",to:"cut",n:17,say:"\uAD00\uAC1D\uC774 \uC704\uCABD \uB369\uC5B4\uB9AC\uB97C \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),a.add({type:"pile",from:"deck",to:"cut",say:"\uC544\uB798 \uB369\uC5B4\uB9AC\uB97C \uADF8 \uC704\uC5D0 \uC5B9\uC5B4 \uCEF7\uC744 \uB9C8\uCE69\uB2C8\uB2E4. \uC21C\uC11C\uB294 \uADF8\uB300\uB85C \uB3CC\uAE30\uB9CC \uD569\uB2C8\uB2E4"});let c=a.s.piles.cut[a.s.piles.cut.length-1],h=a.s.piles.cut[0];return a.add({type:"tilt",pile:"cut",angle:-1.2,say:"\uB371\uC744 \uC815\uB9AC\uD558\uB294 \uCC99 \uAE30\uC6B8\uC5EC \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB97C \uC2AC\uCA4D \uBD05\uB2C8\uB2E4"}),a.add({type:"hold",ms:2200,say:`\uB9E8 \uC544\uB798\uB294 ${yt(c)}\uC785\uB2C8\uB2E4`}),a.add({type:"tilt",pile:"cut",angle:0,say:`\uB9E8 \uC544\uB798\uB294 ${yt(c)}\uC785\uB2C8\uB2E4`}),a.add({type:"take",id:h,to:"spect",slideOut:0,say:"\uAD00\uAC1D\uC774 \uB9E8 \uC704 \uCE74\uB4DC\uB97C \uAC00\uC838\uAC11\uB2C8\uB2E4"}),a.add({type:"hold",ms:2600,say:e(c,h)}),a.add({type:"flipCard",ids:[h],say:`\uB9DE\uC2B5\uB2C8\uB2E4. ${yt(h)}\uC785\uB2C8\uB2E4`}),a.add({type:"hold",ms:2400,say:`\uB9DE\uC2B5\uB2C8\uB2E4. ${yt(h)}\uC785\uB2C8\uB2E4`}),a.events},check:r=>{let a=r.piles.spect[0],o=r.piles.cut[r.piles.cut.length-1];return r.face[a]===!0&&(s?xt().nextMonth(xt().monthOf(o))===xt().monthOf(a):xt().stebbinsNext(o)===a)}}}var qo=["2S","9H","KC","6D","4D","JS","7C","QH","5S","8D"];function Sy(i){let e=_t(i),t="6D",n=o=>Zn(o,{x0:-.765,dx:.17,z:.5});e.add({type:"place",cards:n(e.s.piles.a.slice()),stagger:60,dur:600,say:"\uC55E\uB4A4\uB97C \uBC88\uAC08\uC544 \uB193\uC740 \uCE74\uB4DC 10\uC7A5\uC785\uB2C8\uB2E4. \uAD00\uAC1D\uC774 \uC55E\uBA74 \uCE74\uB4DC \uD558\uB098\uB97C \uAE30\uC5B5\uD558\uACE0 \uB4A4\uC9D1\uC5B4 \uB461\uB2C8\uB2E4"}),e.add({type:"hold",ms:2600,say:"\uAD00\uAC1D \uCE74\uB4DC 6\u2666\uB9CC \uBC88\uAC08\uC544 \uB193\uC778 \uADDC\uCE59\uC5D0\uC11C \uBC97\uC5B4\uB098 \uC788\uC2B5\uB2C8\uB2E4"}),e.add({type:"collect",ids:qo.slice(),to:"a",say:"\uC21C\uC11C\uC640 \uBC29\uD5A5 \uADF8\uB300\uB85C \uD55C \uBB36\uC74C\uC73C\uB85C \uBAA8\uC74D\uB2C8\uB2E4"});let s="a";[3,6,2,7].forEach((o,l)=>{let c=s==="a"?"b":"a";e.add({type:"flip",pile:s,n:2,say:"\uAD00\uAC1D\uC774 \uB9E8 \uC704 \uB450 \uC7A5\uC744 \uD568\uAED8 \uB4A4\uC9D1\uACE0"}),e.add({type:"move",from:s,to:c,n:o,say:"\uC6D0\uD558\uB294 \uACF3\uC5D0\uC11C \uCEF7\uD569\uB2C8\uB2E4"}),e.add({type:"pile",from:s,to:c,say:"\uC6D0\uD558\uB294 \uACF3\uC5D0\uC11C \uCEF7\uD569\uB2C8\uB2E4"}),s=c}),e.add({type:"hold",ms:1600,say:"\uC644\uC804\uD788 \uB4A4\uC11E\uC600\uC2B5\uB2C8\uB2E4. \uD0C1\uC790 \uC544\uB798\uB85C \uAC00\uC838\uAC11\uB2C8\uB2E4"});let a=e.s.piles[s].slice();return e.add({type:"flipCard",ids:a.filter((o,l)=>l%2===1),stagger:120,say:"\uB458\uC9F8, \uB137\uC9F8, \uC5EC\uC12F\uC9F8\u2026 \uCE74\uB4DC\uB9CC \uC81C\uC790\uB9AC\uC5D0\uC11C \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4"}),e.add({type:"place",cards:n(e.s.piles[s].slice()),stagger:60,dur:600,say:"\uD3BC\uCE58\uBA74 \uAD00\uAC1D \uCE74\uB4DC\uB9CC \uBC29\uD5A5\uC774 \uB2E4\uB985\uB2C8\uB2E4"}),e.add({type:"hold",ms:3e3,say:"\uD3BC\uCE58\uBA74 \uAD00\uAC1D \uCE74\uB4DC\uB9CC \uBC29\uD5A5\uC774 \uB2E4\uB985\uB2C8\uB2E4"}),e.events}function by(i){let e=_t(i),t="JD";e.add({type:"hold",ms:2e3,say:"\uB9E8 \uC544\uB798 \uCE74\uB4DC 2\u2660 \uD55C \uC7A5\uB9CC \uC55E\uB4A4\uB97C \uBC18\uB300\uB85C \uB123\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4"}),e.add({type:"take",id:t,to:"spect",say:"\uAD00\uAC1D\uC774 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:[t],say:"\uAD00\uAC1D\uC774 \uCE74\uB4DC\uB97C \uBCF4\uB294 \uC0AC\uC774\uC5D0"}),e.add({type:"flip",pile:"deck",n:e.s.piles.deck.length,say:"\uB9C8\uC220\uC0AC\uB294 \uB371\uC744 \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0 \uBCF4\uC774\uB294 \uAC83\uC740 2\u2660\uC758 \uB4B7\uBA74\uC785\uB2C8\uB2E4"}),e.add({type:"hold",ms:2200,say:"\uAC89\uBCF4\uAE30\uC5D0\uB294 \uADF8\uB300\uB85C\uC9C0\uB9CC \uADF8 \uC544\uB798\uB294 \uC804\uBD80 \uC55E\uBA74\uC785\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:[t],say:"\uAD00\uAC1D\uC774 \uCE74\uB4DC\uB97C \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4"}),e.add({type:"take",id:t,to:"deck",at:6,slideOut:0,say:"\uB4B7\uBA74 \uADF8\uB300\uB85C \uB371 \uAC00\uC6B4\uB370\uC5D0 \uB123\uC2B5\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:[e.s.piles.deck[0]],say:"\uD0C1\uC790 \uC544\uB798\uC5D0\uC11C \uB9E8 \uC704 \uCE74\uB4DC(2\u2660) \uD55C \uC7A5\uB9CC \uBC14\uB85C\uC7A1\uC2B5\uB2C8\uB2E4"}),e.add({type:"flip",pile:"deck",n:e.s.piles.deck.length,say:"\uB371 \uC804\uCCB4\uB97C \uB2E4\uC2DC \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4"});let n=e.s.piles.deck.slice();return e.add({type:"place",cards:Zn(n,{x0:-((n.length-1)*.13)/2,dx:.13,z:.2}),stagger:70,say:"\uD3BC\uCE58\uBA74 \uAD00\uAC1D \uCE74\uB4DC\uB9CC \uC55E\uBA74\uC785\uB2C8\uB2E4"}),e.add({type:"hold",ms:3e3,say:"\uD3BC\uCE58\uBA74 \uAD00\uAC1D \uCE74\uB4DC\uB9CC \uC55E\uBA74\uC785\uB2C8\uB2E4"}),e.events}var $o=["JS","JH","JD","JC"],kr=["5D","9C","2H"];function wy(i){let e=_t(i),t=[...kr.map((r,a)=>({id:r,x:-.75,z:.15,y:.016*(.5+a),rotY:.24,face:!0})),{id:"JS",x:-.75,z:.15,y:.016*3.5,rotY:.24,face:!0},{id:"JH",x:-.53,z:.08,y:.016*4.5,rotY:.08,face:!0},{id:"JD",x:-.31,z:.08,y:.016*5.5,rotY:-.08,face:!0},{id:"JC",x:-.09,z:.15,y:.016*6.5,rotY:-.24,face:!0}];e.add({type:"place",cards:t,stagger:60,dur:700,say:"\uC7AD \uB124 \uC7A5\uC744 \uD3BC\uCCD0 \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"}),e.add({type:"hold",ms:2e3,say:"\uC55E\uC5D0\uC11C\uB294 \uC7AD \uB124 \uC7A5\uB9CC \uBCF4\uC785\uB2C8\uB2E4"}),e.add({type:"view",name:"side",say:"\uC606\uC5D0\uC11C \uBCF4\uBA74 \uCCAB \uBC88\uC9F8 \uC7AD \uC544\uB798\uC5D0 \uC138 \uC7A5\uC774 \uACB9\uCCD0 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"}),e.add({type:"hold",ms:2200,say:"\uC606\uC5D0\uC11C \uBCF4\uBA74 \uCCAB \uBC88\uC9F8 \uC7AD \uC544\uB798\uC5D0 \uC138 \uC7A5\uC774 \uACB9\uCCD0 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"}),e.add({type:"view",name:"diag",say:"\uBD80\uCC44\uB97C \uC811\uC5B4 \uB4A4\uC9D1\uC5B4 \uB371 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"}),e.add({type:"collect",ids:[...kr,"JS","JH","JD","JC"],to:"deck",face:!1,say:"\uBD80\uCC44\uB97C \uC811\uC5B4 \uB4A4\uC9D1\uC5B4 \uB371 \uC704\uC5D0 \uC62C\uB9AC\uBA74 \uB9E8 \uC704 3\uC7A5\uC740 \uC7AD\uC774 \uC544\uB2CC \uC228\uAE34 \uCE74\uB4DC\uC785\uB2C8\uB2E4"}),[9,5,11].forEach((r,a)=>e.add({type:"insert",pile:"deck",at:r,say:['"\uCCAB \uBC88\uC9F8 \uB3C4\uB451\uC740 3\uCE35\uC73C\uB85C" \uB9E8 \uC704 \uCE74\uB4DC\uB97C \uAC00\uC6B4\uB370\uC5D0 \uB123\uC2B5\uB2C8\uB2E4','"\uB450 \uBC88\uC9F8\uB294 2\uCE35\uC73C\uB85C"','"\uC138 \uBC88\uC9F8\uB294 1\uCE35\uC73C\uB85C"'][a]}));let n=e.s.piles.deck[0];e.add({type:"flipCard",ids:[n],say:"\uB124 \uBC88\uC9F8 \uB3C4\uB451\uC740 \uC9C4\uC9DC \uC7AD\uC774\uB2C8 \uBCF4\uC5EC \uC918\uB3C4 \uB429\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:[n],say:"\uB2E4\uC2DC \uB9E8 \uC704\uC5D0 \uB461\uB2C8\uB2E4"});let s=e.s.piles.deck.slice(0,4);return e.add({type:"place",cards:s.map((r,a)=>({id:r,x:-.68+a*.45,z:.75,face:!0})),stagger:200,say:"\uB371\uC744 \uD1A1 \uB450\uB4DC\uB9AC\uACE0 \uB9E8 \uC704 \uB124 \uC7A5\uC744 \uB4A4\uC9D1\uC73C\uBA74\u2026"}),e.add({type:"hold",ms:2800,say:"\uB124 \uB3C4\uB451\uC774 \uBAA8\uB450 \uC625\uC0C1(\uB9E8 \uC704)\uC73C\uB85C \uB3C4\uB9DD\uCCD0 \uC788\uC2B5\uB2C8\uB2E4"}),e.events}function Ty(i){let e=_t(i);e.add({type:"hold",ms:2e3,say:"\uBE68\uAC04 \uB371\uC740 \uB9C8\uC220\uC0AC, \uD30C\uB780 \uB371\uC740 \uAD00\uAC1D\uC758 \uAC83\uC785\uB2C8\uB2E4"}),e.add({type:"hold",ms:2e3,say:"\uB371\uC744 \uBC14\uAFB8\uAE30 \uC804\uC5D0 \uBE68\uAC04 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC 3\u2660\uB97C \uC2AC\uCA4D \uAE30\uC5B5\uD569\uB2C8\uB2E4"}),e.add({type:"pile",from:"L",to:"M",say:"\uB371\uC744 \uC11C\uB85C \uBC14\uAFC9\uB2C8\uB2E4"}),e.add({type:"pile",from:"R",to:"L",say:"\uB371\uC744 \uC11C\uB85C \uBC14\uAFC9\uB2C8\uB2E4"}),e.add({type:"pile",from:"M",to:"R",say:"\uB371\uC744 \uC11C\uB85C \uBC14\uAFC9\uB2C8\uB2E4"}),e.add({type:"take",id:"8H",to:"R",say:"\uAD00\uAC1D\uC740 \uBE68\uAC04 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5(8\u2665)\uC744 \uACE8\uB77C \uAE30\uC5B5\uD558\uACE0 \uB9E8 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"}),e.add({type:"take",id:e.s.piles.L[5],to:"L",say:"\uB9C8\uC220\uC0AC\uB3C4 \uB611\uAC19\uC774 \uD558\uB294 \uCC99\uD569\uB2C8\uB2E4. \uC774 \uCE74\uB4DC\uB294 \uAE30\uC5B5\uD558\uC9C0 \uC54A\uC544\uB3C4 \uB429\uB2C8\uB2E4"}),e.add({type:"move",from:"R",to:"M",n:6,say:"\uAD00\uAC1D\uC774 \uBE68\uAC04 \uB371\uC744 \uCEF7\uD569\uB2C8\uB2E4"}),e.add({type:"pile",from:"R",to:"M",say:"\uC5F4\uC1E0 \uCE74\uB4DC 3\u2660\uAC00 8\u2665 \uBC14\uB85C \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4"}),e.add({type:"pile",from:"L",to:"R",say:"\uB371\uC744 \uB2E4\uC2DC \uBC14\uAFC9\uB2C8\uB2E4"}),e.add({type:"pile",from:"M",to:"L",say:"\uB371\uC744 \uB2E4\uC2DC \uBC14\uAFC9\uB2C8\uB2E4"});let t=e.s.piles.L.slice();return e.add({type:"place",cards:Zn(t,{x0:-((t.length-1)*.13)/2,dx:.13,z:-.95,face:!0}),stagger:70,say:"\uB9C8\uC220\uC0AC\uB294 \uBE68\uAC04 \uB371\uC744 \uD6D1\uC5B4 3\u2660 \uB2E4\uC74C \uC7A5(8\u2665)\uC744 \uCC3E\uC2B5\uB2C8\uB2E4"}),e.add({type:"take",id:"8H~2",to:"O",say:"\uAD00\uAC1D\uC740 \uD30C\uB780 \uB371\uC5D0\uC11C \uC790\uAE30 \uCE74\uB4DC\uB97C \uCC3E\uC544 \uB0B4\uB193\uC2B5\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:["8H~2"],say:"\uD568\uAED8 \uB4A4\uC9D1\uC73C\uBA74\u2026"}),e.add({type:"hold",ms:2800,say:"\uB450 \uC0AC\uB78C\uC758 \uCE74\uB4DC\uAC00 \uB611\uAC19\uC774 \uD558\uD2B8 8\uC785\uB2C8\uB2E4"}),e.events}var lu=({deck:i,n:e,seed:t,kind:n,intro:s,ruleSay:r,endSay:a,hw:o})=>{let l=h=>n==="month"?xt().monthOf(h):xt().suitOf(h),c=o?"\uD328":"\uCE74\uB4DC";return{piles:{deck:{x:0,z:-.25},right:{x:.55,z:.3},left:{x:-.55,z:.3},mix:{x:0,z:-.25}},start:()=>({deck:i.slice()}),fit:1.25,fitV:1.95,marks:[],labels:[],intro:s,plan:()=>{let h=xt().gilbreath(i,e,xt().seeded(t)),d=[{type:"hold",ms:2e3,say:r}];for(let g=0;g<e;g++)d.push({type:"move",from:"deck",to:"right",n:1,fast:!0,say:`\uC704\uC5D0\uC11C ${e}\uC7A5\uC744 \uD55C \uC7A5\uC529 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. \uC774 \uB369\uC5B4\uB9AC\uB294 \uC21C\uC11C\uAC00 \uB4A4\uC9D1\uD799\uB2C8\uB2E4`});d.push({type:"pile",from:"deck",to:"left",say:`\uB0A8\uC740 ${c}\uB97C \uC606\uC5D0 \uB461\uB2C8\uB2E4`}),d.push({type:"riffle",from:["left","right"],to:"mix",order:h,say:"\uAD00\uAC1D\uC774 \uB450 \uB369\uC5B4\uB9AC\uB97C \uD55C \uBC88 \uB9AC\uD50C \uC154\uD50C\uD569\uB2C8\uB2E4"}),d.push({type:"hold",ms:1400,say:"\uC11E\uC778 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC9C0\uB9CC \uADDC\uCE59\uC740 \uADF8\uB300\uB85C \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4"}),d.push({type:"view",name:"top",say:"\uC704\uC5D0\uC11C\uBD80\uD130 \uB124 \uC7A5\uC529 \uC9D1\uC5B4 \uD55C \uC904\uC5D0 \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"});let u=o?.5:.55,f=h.map((g,y)=>({id:g,x:(y%4-1.5)*u,z:(Math.floor(y/4)-1.5)*.72,y:.016*(.5+y*.8),face:!0}));return d.push({type:"place",cards:f,stagger:110,say:"\uC704\uC5D0\uC11C\uBD80\uD130 \uB124 \uC7A5\uC529 \uC9D1\uC5B4 \uD55C \uC904\uC5D0 \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"}),d.push({type:"hold",ms:3200,say:a}),d},check:h=>{let d=Object.keys(h.free);if(d.length!==i.length)return!1;let u={};return d.forEach(f=>{(u[h.free[f].z.toFixed(2)]=u[h.free[f].z.toFixed(2)]||[]).push(f)}),Object.values(u).every(f=>f.length===4&&new Set(f.map(l)).size===4)}}},Ay=({deck:i,sel:e,rev:t,at:n=6})=>({piles:{deck:{x:-.4},spect:{x:.6,z:.45}},start:()=>({deck:i.slice()}),startFace:()=>({[t]:!0}),fit:Wt(e)?1.5:1.3,marks:[e],labels:[{id:e,text:`\uAD00\uAC1D ${De(e)}`},{id:t,text:De(t),plain:!0}],intro:`\uB9E8 \uC544\uB798 ${De(t)} \uD55C \uC7A5\uB9CC \uC55E\uB4A4\uB97C \uBC18\uB300\uB85C \uB123\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`,plan:s=>{let r=_t(s),a=Wt(e)?"\uD328":"\uCE74\uB4DC";r.add({type:"hold",ms:2e3,say:`\uB9E8 \uC544\uB798 ${De(t)} \uD55C \uC7A5\uB9CC \uC55E\uB4A4\uB97C \uBC18\uB300\uB85C \uB123\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`}),r.add({type:"take",id:e,to:"spect",say:"\uAD00\uAC1D\uC774 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4"}),r.add({type:"flipCard",ids:[e],say:`\uAD00\uAC1D\uC774 ${a}\uB97C \uBCF4\uB294 \uC0AC\uC774\uC5D0`}),r.add({type:"flip",pile:"deck",n:r.s.piles.deck.length,say:`\uB9C8\uC220\uC0AC\uB294 \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0 \uBCF4\uC774\uB294 \uAC83\uC740 ${De(t)}\uC758 \uB4B7\uBA74\uC785\uB2C8\uB2E4`}),r.add({type:"hold",ms:2200,say:"\uAC89\uBCF4\uAE30\uC5D0\uB294 \uADF8\uB300\uB85C\uC9C0\uB9CC \uADF8 \uC544\uB798\uB294 \uC804\uBD80 \uC55E\uBA74\uC785\uB2C8\uB2E4"}),r.add({type:"flipCard",ids:[e],say:`\uAD00\uAC1D\uC774 ${a}\uB97C \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4`}),r.add({type:"take",id:e,to:"deck",at:n,slideOut:0,say:"\uB4B7\uBA74 \uADF8\uB300\uB85C \uAC00\uC6B4\uB370\uC5D0 \uB123\uC2B5\uB2C8\uB2E4"}),r.add({type:"flipCard",ids:[r.s.piles.deck[0]],say:`\uD0C1\uC790 \uC544\uB798\uC5D0\uC11C \uB9E8 \uC704(${De(t)}) \uD55C \uC7A5\uB9CC \uBC14\uB85C\uC7A1\uC2B5\uB2C8\uB2E4`}),r.add({type:"flip",pile:"deck",n:r.s.piles.deck.length,say:"\uC804\uCCB4\uB97C \uB2E4\uC2DC \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4"});let o=r.s.piles.deck.slice(),l=Wt(e)?.17:.13;return r.add({type:"place",cards:Zn(o,{x0:-((o.length-1)*l)/2,dx:l,z:.2}),stagger:70,say:`\uD3BC\uCE58\uBA74 \uAD00\uAC1D\uC758 ${a}\uB9CC \uC55E\uBA74\uC785\uB2C8\uB2E4`}),r.add({type:"hold",ms:3e3,say:`\uD3BC\uCE58\uBA74 \uAD00\uAC1D\uC758 ${a}\uB9CC \uC55E\uBA74\uC785\uB2C8\uB2E4`}),r.events},check:s=>Object.keys(s.free).length===i.length&&Object.keys(s.free).every(r=>s.face[r]===(r===e))}),Ey=({thieves:i,hidden:e,rest:t,word:n,endSay:s})=>({piles:{deck:{x:.75,z:-.3}},start:()=>({deck:[...e,...i,...t]}),fit:1.45,marks:i,labels:[],intro:`${n} \uB124 \uC7A5\uC774 \uC624\uB298\uC758 \uB3C4\uB451\uC785\uB2C8\uB2E4`,plan:r=>{let a=_t(r),o=[...e.map((h,d)=>({id:h,x:-.75,z:.15,y:.016*(.5+d),rotY:.24,face:!0})),...i.map((h,d)=>({id:h,x:-.75+d*.22,z:d===0||d===3?.15:.08,y:.016*(3.5+d),rotY:[.24,.08,-.08,-.24][d],face:!0}))];a.add({type:"place",cards:o,stagger:60,dur:700,say:`${n} \uB124 \uC7A5\uC744 \uD3BC\uCCD0 \uBCF4\uC5EC \uC90D\uB2C8\uB2E4`}),a.add({type:"hold",ms:2e3,say:`\uC55E\uC5D0\uC11C\uB294 ${n} \uB124 \uC7A5\uB9CC \uBCF4\uC785\uB2C8\uB2E4`}),a.add({type:"view",name:"side",say:`\uC606\uC5D0\uC11C \uBCF4\uBA74 \uCCAB \uBC88\uC9F8 ${n} \uC544\uB798\uC5D0 \uC138 \uC7A5\uC774 \uACB9\uCCD0 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4`}),a.add({type:"hold",ms:2200,say:`\uC606\uC5D0\uC11C \uBCF4\uBA74 \uCCAB \uBC88\uC9F8 ${n} \uC544\uB798\uC5D0 \uC138 \uC7A5\uC774 \uACB9\uCCD0 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4`}),a.add({type:"view",name:"diag",say:"\uBD80\uCC44\uB97C \uC811\uC5B4 \uB4A4\uC9D1\uC5B4 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"}),a.add({type:"collect",ids:[...e,...i],to:"deck",face:!1,say:`\uBD80\uCC44\uB97C \uC811\uC5B4 \uB4A4\uC9D1\uC5B4 \uC62C\uB9AC\uBA74 \uB9E8 \uC704 3\uC7A5\uC740 ${n}\uC774 \uC544\uB2CC \uC228\uAE34 \uD328\uC785\uB2C8\uB2E4`}),[9,5,11].forEach((h,d)=>a.add({type:"insert",pile:"deck",at:h,say:['"\uCCAB \uBC88\uC9F8 \uB3C4\uB451\uC740 3\uCE35\uC73C\uB85C" \uB9E8 \uC704 \uD55C \uC7A5\uC744 \uAC00\uC6B4\uB370\uC5D0 \uB123\uC2B5\uB2C8\uB2E4','"\uB450 \uBC88\uC9F8\uB294 2\uCE35\uC73C\uB85C"','"\uC138 \uBC88\uC9F8\uB294 1\uCE35\uC73C\uB85C"'][d]}));let l=a.s.piles.deck[0];a.add({type:"flipCard",ids:[l],say:`\uB124 \uBC88\uC9F8 \uB3C4\uB451\uC740 \uC9C4\uC9DC ${n}\uC774\uB2C8 \uBCF4\uC5EC \uC918\uB3C4 \uB429\uB2C8\uB2E4`}),a.add({type:"flipCard",ids:[l],say:"\uB2E4\uC2DC \uB9E8 \uC704\uC5D0 \uB461\uB2C8\uB2E4"});let c=a.s.piles.deck.slice(0,4);return a.add({type:"place",cards:c.map((h,d)=>({id:h,x:-.68+d*.45,z:.75,face:!0})),stagger:200,say:"\uD1A1 \uB450\uB4DC\uB9AC\uACE0 \uB9E8 \uC704 \uB124 \uC7A5\uC744 \uB4A4\uC9D1\uC73C\uBA74\u2026"}),a.add({type:"hold",ms:2800,say:s}),a.events},check:r=>i.every(a=>r.free[a]&&r.face[a])&&e.every(a=>r.piles.deck.includes(a))}),Cy=({items:i})=>{let e=()=>xt().spellStack(i.map(([n,s])=>[n,s.length])),t=n=>({x:-1.25+n%6*.5,z:n<6?.2:1.2});return{piles:{hand:{x:0,y:.25,z:-.9}},start:()=>({hand:e()}),fit:2,fitV:1.7,lookAt:[0,.05,.25],marks:[],labels:[],intro:"\uC5F4\uB450 \uB2EC\uC758 \uD654\uD22C 12\uC7A5\uC744 \uBBF8\uB9AC \uC815\uD55C \uC21C\uC11C\uB85C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4",plan:n=>{let s=_t(n);return s.add({type:"hold",ms:2e3,say:"\uC5F4\uB450 \uB2EC\uC758 \uD654\uD22C 12\uC7A5\uC744 \uBBF8\uB9AC \uC815\uD55C \uC21C\uC11C\uB85C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4"}),i.forEach(([,r],a)=>{r.split("").forEach((l,c)=>s.add({type:"insert",pile:"hand",at:"bottom",fast:!0,gap:90,say:`"${r.slice(0,c+1)}" \uD55C \uAE00\uC790\uC5D0 \uD55C \uC7A5\uC529 \uB9E8 \uC544\uB798\uB85C`}));let o=s.s.piles.hand[0];s.add({type:"place",cards:[{id:o,...t(a),face:!0}],dur:800,gap:300,say:`\uB2E4\uC74C \uD328\uB97C \uB4A4\uC9D1\uC73C\uBA74 ${yt(o)} ${r}`})}),s.add({type:"hold",ms:3e3,say:"\uC774\uB984\uC744 \uBD80\uB97C \uB54C\uB9C8\uB2E4 \uADF8 \uB2EC\uC758 \uD328\uAC00 \uB098\uC654\uC2B5\uB2C8\uB2E4"}),s.events},check:n=>i.every(([s],r)=>n.free[s]&&n.face[s]&&n.free[s].x===t(r).x&&n.free[s].z===t(r).z)}},cu=({deck:i,n:e})=>{let t=i[9],n=Math.floor(e/10)+e%10;return{piles:{deck:{x:-.8},dealt:{x:.1},counted:{x:.95}},start:()=>({deck:i.slice()}),fit:1.5,marks:[t],labels:[{id:t,text:`\uC608\uC5B8 ${De(t)}`}],intro:`\uC704\uC5D0\uC11C 10\uBC88\uC9F8 ${_n(t)} ${De(t)}${bt(t,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`,plan:s=>{let r=_t(s);r.add({type:"hold",ms:2e3,say:`\uC704\uC5D0\uC11C 10\uBC88\uC9F8 ${_n(t)} ${De(t)}${bt(t,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`}),r.add({type:"hold",ms:1600,say:`\uAD00\uAC1D\uC774 10~19 \uC911\uC5D0\uC11C \uACE0\uB978 \uC22B\uC790\uB294 ${e}\uC785\uB2C8\uB2E4`});for(let a=0;a<e;a++)r.add({type:"move",from:"deck",to:"dealt",n:1,fast:!0,gap:90,say:`${e}\uC7A5\uC744 \uD55C \uC7A5\uC529 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. \uC21C\uC11C\uAC00 \uB4A4\uC9D1\uD799\uB2C8\uB2E4`});r.add({type:"hold",ms:2200,say:`${e}\uC758 \uB450 \uC790\uB9AC\uB97C \uB354\uD558\uBA74 ${Math.floor(e/10)} + ${e%10} = ${n}\uC785\uB2C8\uB2E4`});for(let a=0;a<n-1;a++)r.add({type:"move",from:"dealt",to:"counted",n:1,fast:!0,gap:200,say:`\uB0B4\uB824\uB193\uC740 \uB354\uBBF8\uC5D0\uC11C ${n}\uC7A5\uC744 \uC149\uB2C8\uB2E4`});return r.add({type:"flipCard",ids:[t],say:`${n}\uBC88\uC9F8 ${_n(t)}\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026`}),r.add({type:"hold",ms:2800,say:`\uC608\uC5B8\uD55C ${yt(t)}\uC785\uB2C8\uB2E4`}),r.events},check:s=>s.piles.dealt[0]===t&&s.face[t]===!0&&s.piles.counted.length===n-1}},hu=({deck:i,a:e,b:t})=>{let n=i[0];return{piles:{deck:{x:-.35},aside:{x:.7,z:.25}},start:()=>({deck:i.slice()}),fit:1.2,marks:[n],labels:[{id:n,text:`\uC608\uC5B8 ${De(n)}`}],intro:`\uB9E8 \uC704 ${_n(n)} ${De(n)}${bt(n,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`,plan:()=>[{type:"hold",ms:2e3,say:`\uB9E8 \uC704 ${_n(n)} ${De(n)}${bt(n,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`},{type:"flip",pile:"deck",n:e,say:"\uAD00\uAC1D\uC774 \uC704\uCABD\uC744 \uC870\uAE08 \uC798\uB77C \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC5B4 \uC5B9\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:2e3,say:`${De(n)}${bt(n,"\uB294")} \uC55E\uBA74 \uB369\uC5B4\uB9AC\uC758 \uB9E8 \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`},{type:"flip",pile:"deck",n:t,say:"\uC774\uBC88\uC5D0\uB294 \uB354 \uAE4A\uC774 \uC798\uB77C \uB2E4\uC2DC \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC5B4 \uC5B9\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:2400,say:`\uCC98\uC74C \uB369\uC5B4\uB9AC\uB294 \uC6D0\uB798 \uBC29\uD5A5\uC73C\uB85C \uB3CC\uC544\uAC00\uACE0, ${De(n)}${bt(n,"\uB294")} \uC55E\uBA74 ${_n(n)}\uB4E4 \uBC14\uB85C \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`},{type:"move",from:"deck",to:"aside",n:t-e,say:`\uC55E\uBA74\uC774 \uBCF4\uC774\uB294 ${_n(n)}\uB97C \uBAA8\uB450 \uAC77\uC5B4 \uB0C5\uB2C8\uB2E4`},{type:"flipCard",ids:[n],say:`\uCC98\uC74C \uB098\uC624\uB294 \uB4B7\uBA74 ${_n(n)}\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026`},{type:"hold",ms:2800,say:`\uC608\uC5B8\uD55C ${yt(n)}\uC785\uB2C8\uB2E4`}],check:s=>s.piles.deck[0]===n&&s.face[n]===!0&&s.piles.aside.length===t-e&&s.piles.aside.every(r=>s.face[r])}},Ry=({deck:i,a:e=5,b:t=5})=>{let n=i[0];return{piles:{deck:{x:0,z:.75,y:.2},R:{x:.85,z:-.25},L:{x:-.85,z:-.25},M:{x:0,z:-.25}},start:()=>({deck:i.slice()}),fit:1.45,marks:[n],labels:[{id:n,text:De(n)}],intro:`\uB9E8 \uC704 ${De(n)}\uB97C \uAE30\uC5B5\uD574 \uB450\uC138\uC694`,plan:()=>[{type:"hold",ms:1800,say:`\uB9E8 \uC704 ${De(n)}\uB97C \uAE30\uC5B5\uD574 \uB450\uC138\uC694`},{type:"move",from:"deck",to:"R",n:e,say:"\u2460 \uB9E8 \uC704 \uB369\uC5B4\uB9AC\uB97C \uC624\uB978\uCABD\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"},{type:"move",from:"deck",to:"L",n:t,say:"\u2461 \uB2E4\uC74C \uB369\uC5B4\uB9AC\uB97C \uC67C\uCABD\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"},{type:"pile",from:"deck",to:"M",say:"\u2462 \uC190\uC5D0 \uB0A8\uC740 \uBC14\uB2E5 \uB369\uC5B4\uB9AC\uB97C \uAC00\uC6B4\uB370\uC5D0 \uB193\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:1400,say:"\uB369\uC5B4\uB9AC \uC138 \uAC1C\uAC00 \uC5EC\uAE30\uC800\uAE30 \uB193\uC600\uC2B5\uB2C8\uB2E4"},{type:"pile",from:"L",to:"M",say:"\uC67C\uCABD \uB354\uBBF8\uB97C \uAC00\uC6B4\uB370 \uB354\uBBF8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4"},{type:"pile",from:"R",to:"M",say:"\uC624\uB978\uCABD \uB354\uBBF8\uB97C \uB9E8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:1600,say:"\uC11E\uC778 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC9C0\uB9CC \uC21C\uC11C\uB294 \uCC98\uC74C \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"},{type:"flipCard",ids:[n],say:"\uB9E8 \uC704\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"},{type:"hold",ms:2600,say:`\uCC98\uC74C \uB9E8 \uC704\uC758 ${yt(n)} \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4`}],check:s=>s.piles.M.join()===i.join()&&s.face[n]===!0}},du=({deck:i,sel:e,at:t=6})=>({piles:{deck:{x:-.3},spect:{x:.7,z:.5}},start:()=>({deck:i.slice()}),fit:1.25,marks:[e],labels:[{id:e,text:`\uAD00\uAC1D ${De(e)}`}],intro:"\uAD00\uAC1D\uC774 \uD55C \uC7A5\uC744 \uACE0\uB985\uB2C8\uB2E4",plan:n=>{let s=_t(n),r=Wt(e),a=_n(e),o=r?"\uD654\uD22C":"\uB371";s.add({type:"take",id:e,to:"spect",say:`\uAD00\uAC1D\uC774 ${o} \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4`}),s.add({type:"flipCard",ids:[e],say:`\uAD00\uAC1D\uC774 ${a}\uB97C \uBCF4\uACE0 \uAE30\uC5B5\uD569\uB2C8\uB2E4`}),s.add({type:"flipCard",ids:[e],say:"\uB2E4\uC2DC \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4"}),s.add({type:"take",id:e,to:"deck",at:t,slideOut:0,say:`\uAD00\uAC1D ${a}\uB97C ${o} \uAC00\uC6B4\uB370\uC5D0 \uB3CC\uB824\uB193\uC2B5\uB2C8\uB2E4`});let l=s.s.piles.deck.slice(0,t);return s.add({type:"view",name:"side",say:`${a}\uB97C \uBC00\uC5B4 \uB123\uB294 \uC21C\uAC04 \uADF8 \uC704 \uB369\uC5B4\uB9AC \uC544\uB798\uC5D0 \uC0C8\uB07C\uC190\uAC00\uB77D \uC0B4\uC744 \uB07C\uC6C1\uB2C8\uB2E4`}),s.add({type:"shift",ids:l,dy:.05,say:"\uB4A4\uCABD\uC5D0\uB9CC \uC791\uC740 \uD2C8(\uBE0C\uB808\uC774\uD06C)\uC774 \uC0DD\uAE41\uB2C8\uB2E4"}),s.add({type:"hold",ms:2200,say:`\uC55E\uC5D0\uC11C \uBCF4\uBA74 ${r?"\uD654\uD22C\uB294":"\uB371\uC740"} \uAC00\uC9C0\uB7F0\uD569\uB2C8\uB2E4`}),s.add({type:"shift",ids:l,dy:-.05,say:"\uD2C8 \uC704 \uB369\uC5B4\uB9AC\uB9CC \uC624\uB978\uC190\uC73C\uB85C \uC9D1\uC2B5\uB2C8\uB2E4"}),s.add({type:"view",name:"diag",say:"\uD2C8 \uC704 \uB369\uC5B4\uB9AC\uB9CC \uC624\uB978\uC190\uC73C\uB85C \uC9D1\uC2B5\uB2C8\uB2E4"}),s.add({type:"toBottom",pile:"deck",n:t,say:"\uADF8 \uB369\uC5B4\uB9AC\uB97C \uC544\uB798\uB85C \uC62E\uAE41\uB2C8\uB2E4. \uD3C9\uBC94\uD55C \uCEF7\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4"}),s.add({type:"flipCard",ids:[e],say:"\uB9E8 \uC704\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),s.add({type:"hold",ms:2800,say:`\uAD00\uAC1D\uC774 \uACE0\uB978 ${yt(e)}\uC785\uB2C8\uB2E4`}),s.events},check:n=>n.piles.deck[0]===e&&n.face[e]===!0}),uu=({deck:i,isA:e=Vo,aName:t="\uBE68\uAC15",bName:n="\uAC80\uC815",unit:s="\uCE74\uB4DC"})=>{let r=i.filter((c,h)=>h%2===0),a=i.filter((c,h)=>h%2===1),o=r.filter(e).length,l=`${t} 10\uC7A5, ${n} 10\uC7A5\uC744 \uC11E\uC5C8\uC2B5\uB2C8\uB2E4. \uAE08\uC0C9 \uD14C\uB450\uB9AC\uB294 \uB098\uC911\uC5D0 \uC140 ${s}\uC785\uB2C8\uB2E4`;return{piles:{deck:{x:0,z:-.9},A:{x:-.6,z:.2},B:{x:.6,z:.2}},start:()=>({deck:i.slice()}),views:["diag","top","side"],fit:1.45,fitV:1.6,lookAt:[0,0,.2],marks:[...r.filter(e),...a.filter(c=>!e(c))],labels:[],intro:l,plan:c=>{let h=_t(c);return h.add({type:"hold",ms:2200,say:l}),i.forEach((d,u)=>h.add({type:"move",from:"deck",to:u%2===0?"A":"B",n:1,fast:!0,gap:80,say:"\uD55C \uC7A5\uC529 \uBC88\uAC08\uC544 \uB450 \uB354\uBBF8\uB85C \uB098\uB215\uB2C8\uB2E4"})),h.add({type:"hold",ms:2400,say:`\uC608\uC5B8: \uC67C\uCABD \uB354\uBBF8\uC758 ${t} \uC218\uC640 \uC624\uB978\uCABD \uB354\uBBF8\uC758 ${n} \uC218\uAC00 \uAC19\uC2B5\uB2C8\uB2E4`}),h.add({type:"view",name:"top",say:"\uB450 \uB354\uBBF8\uB97C \uD3BC\uCCD0 \uC149\uB2C8\uB2E4"}),h.add({type:"place",cards:Zn(h.s.piles.A.slice(),{x0:-.9,dx:.2,z:-.35,face:!0}),stagger:70,say:"\uC67C\uCABD \uB354\uBBF8\uB97C \uC704 \uC904\uC5D0 \uD3BC\uCE69\uB2C8\uB2E4"}),h.add({type:"place",cards:Zn(h.s.piles.B.slice(),{x0:-.9,dx:.2,z:.75,face:!0}),stagger:70,say:"\uC624\uB978\uCABD \uB354\uBBF8\uB97C \uC544\uB798 \uC904\uC5D0 \uD3BC\uCE69\uB2C8\uB2E4"}),h.add({type:"hold",ms:3200,say:`\uC704 \uC904\uC758 ${t} ${o}\uC7A5, \uC544\uB798 \uC904\uC758 ${n} ${o}\uC7A5. \uC5B8\uC81C\uB098 \uAC19\uC2B5\uB2C8\uB2E4`}),h.events},check:c=>{let h=Object.keys(c.free).filter(u=>c.free[u].z===-.35),d=Object.keys(c.free).filter(u=>c.free[u].z===.75);return h.length===10&&d.length===10&&h.filter(e).length===d.filter(u=>!e(u)).length}}},Py=({ids:i,sel:e,dx:t=.17})=>{let n=_n(e);return{piles:{a:{x:-.45,y:.25},b:{x:.45,y:.25}},start:()=>({a:i.slice()}),startFace:()=>Object.fromEntries(i.map((s,r)=>[s,r%2===1!=(s===e)])),fit:1.45,marks:[e],labels:[{id:e,text:`\uAD00\uAC1D ${De(e)}`}],intro:`\uC55E\uB4A4\uB97C \uBC88\uAC08\uC544 \uB193\uC740 ${n} 10\uC7A5\uC785\uB2C8\uB2E4`,plan:s=>{let r=_t(s),a=c=>Zn(c,{x0:-t*4.5,dx:t,z:.5});r.add({type:"place",cards:a(r.s.piles.a.slice()),stagger:60,dur:600,say:`\uC55E\uB4A4\uB97C \uBC88\uAC08\uC544 \uB193\uC740 ${n} 10\uC7A5\uC785\uB2C8\uB2E4. \uAD00\uAC1D\uC774 \uC55E\uBA74 ${n} \uD558\uB098\uB97C \uAE30\uC5B5\uD558\uACE0 \uB4A4\uC9D1\uC5B4 \uB461\uB2C8\uB2E4`}),r.add({type:"hold",ms:2600,say:`\uAD00\uAC1D\uC758 ${De(e)}\uB9CC \uBC88\uAC08\uC544 \uB193\uC778 \uADDC\uCE59\uC5D0\uC11C \uBC97\uC5B4\uB098 \uC788\uC2B5\uB2C8\uB2E4`}),r.add({type:"collect",ids:i.slice(),to:"a",say:"\uC21C\uC11C\uC640 \uBC29\uD5A5 \uADF8\uB300\uB85C \uD55C \uBB36\uC74C\uC73C\uB85C \uBAA8\uC74D\uB2C8\uB2E4"});let o="a";[3,6,2,7].forEach(c=>{let h=o==="a"?"b":"a";r.add({type:"flip",pile:o,n:2,say:"\uAD00\uAC1D\uC774 \uB9E8 \uC704 \uB450 \uC7A5\uC744 \uD568\uAED8 \uB4A4\uC9D1\uACE0"}),r.add({type:"move",from:o,to:h,n:c,say:"\uC6D0\uD558\uB294 \uACF3\uC5D0\uC11C \uCEF7\uD569\uB2C8\uB2E4"}),r.add({type:"pile",from:o,to:h,say:"\uC6D0\uD558\uB294 \uACF3\uC5D0\uC11C \uCEF7\uD569\uB2C8\uB2E4"}),o=h}),r.add({type:"hold",ms:1600,say:"\uC644\uC804\uD788 \uB4A4\uC11E\uC600\uC2B5\uB2C8\uB2E4. \uD0C1\uC790 \uC544\uB798\uB85C \uAC00\uC838\uAC11\uB2C8\uB2E4"});let l=r.s.piles[o].slice();return r.add({type:"flipCard",ids:l.filter((c,h)=>h%2===1),stagger:120,say:`\uB458\uC9F8, \uB137\uC9F8, \uC5EC\uC12F\uC9F8\u2026 ${n}\uB9CC \uC81C\uC790\uB9AC\uC5D0\uC11C \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4`}),r.add({type:"place",cards:a(r.s.piles[o].slice()),stagger:60,dur:600,say:`\uD3BC\uCE58\uBA74 \uAD00\uAC1D\uC758 ${n}\uB9CC \uBC29\uD5A5\uC774 \uB2E4\uB985\uB2C8\uB2E4`}),r.add({type:"hold",ms:3e3,say:`\uD3BC\uCE58\uBA74 \uAD00\uAC1D\uC758 ${n}\uB9CC \uBC29\uD5A5\uC774 \uB2E4\uB985\uB2C8\uB2E4`}),r.events},check:s=>{let r=i.filter(a=>a!==e).map(a=>!!s.face[a]);return r.every(a=>a===r[0])&&!!s.face[e]!==r[0]&&Object.keys(s.free).length===10}}},fu=({pairs:i,chosen:e,rows:t,rowIdx:n})=>{let s=()=>xt(),r=Wt(i[0][0]),a=r?.62:.72,o=r?.86:.98,l=(c,h)=>({x:(h-2)*a,z:(c-1.5)*o});return{piles:{deck:{x:0,z:2}},start:()=>({deck:i.flat()}),views:["top","diag","side"],fit:1.75,fitV:2.05,marks:i[e],labels:[],intro:`\uAC19\uC740 ${r?"\uB2EC":"\uC22B\uC790"} \uB450 \uC7A5\uC529 10\uC30D\uC744 \uCC28\uB840\uB85C \uC313\uC558\uC2B5\uB2C8\uB2E4. \uAE08\uC0C9\uC740 \uAD00\uAC1D\uC774 \uAE30\uC5B5\uD55C \uC9DD\uC785\uB2C8\uB2E4`,plan:c=>{let h=_t(c),d=s().mutusLayout(i);h.add({type:"hold",ms:2400,say:`\uAC19\uC740 ${r?"\uB2EC":"\uC22B\uC790"} \uB450 \uC7A5\uC529 10\uC30D\uC744 \uCC28\uB840\uB85C \uC313\uC558\uC2B5\uB2C8\uB2E4. \uAE08\uC0C9\uC740 \uAD00\uAC1D\uC774 \uAE30\uC5B5\uD55C \uC9DD\uC785\uB2C8\uB2E4`});let u=h.s.piles.deck.slice(),f={};d.forEach((y,m)=>y.forEach((p,_)=>{f[p]=l(m,_)})),h.add({type:"place",cards:u.map(y=>({id:y,...f[y],face:!0})),stagger:200,dur:700,say:"\uC8FC\uBB38 MUTUS \xB7 DEDIT \xB7 NOMEN \xB7 COCIS\uC758 \uAC19\uC740 \uAE00\uC790 \uC790\uB9AC\uC5D0 \uC9DD\uC744 \uB193\uC2B5\uB2C8\uB2E4"}),h.add({type:"hold",ms:2600,say:`\uAD00\uAC1D: "${t}"`});let g=s().mutusFind(d,...n);return h.add({type:"place",cards:g.map(y=>({id:y,...f[y],y:.18,face:!0})),stagger:300,say:`\uB450 \uC904\uC5D0 \uD568\uAED8 \uC788\uB294 \uAE00\uC790 \uC790\uB9AC\uC758 ${r?"\uD328":"\uCE74\uB4DC"}\uAC00 \uC9DD\uC785\uB2C8\uB2E4`}),h.add({type:"flipCard",ids:u.filter(y=>!g.includes(y)),stagger:40,say:"\uB098\uBA38\uC9C0\uB97C \uB4A4\uC9D1\uC73C\uBA74 \uC9DD\uB9CC \uB0A8\uC2B5\uB2C8\uB2E4"}),h.add({type:"hold",ms:3e3,say:`\uAD00\uAC1D\uC774 \uAE30\uC5B5\uD55C \uC9DD\uC740 ${yt(g[0])} \uB450 \uC7A5\uC785\uB2C8\uB2E4`}),h.events},check:c=>i[e].every(h=>c.free[h]&&c.free[h].y===.18&&c.face[h])&&Object.keys(c.free).length===20&&Object.keys(c.free).filter(h=>c.face[h]).length===2}},pu=({t:i,a:e,b:t})=>({piles:{hand:{x:0,y:.45,z:.35},table:{x:.85,z:-.2}},start:()=>({hand:[e,i],table:[t]}),startFace:()=>({}),fit:1.3,views:["diag","side","below"],marks:[i],labels:[{id:i,text:De(i)}],intro:`\uC624\uB978\uC190\uC5D0 \uB450 \uC7A5\uC744 \uACB9\uCCD0 \uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC544\uB798\uAC00 ${De(i)}\uC785\uB2C8\uB2E4`,plan:n=>{let s=_t(n);return s.add({type:"hold",ms:1600,say:`\uC624\uB978\uC190\uC5D0 \uB450 \uC7A5\uC744 \uACB9\uCCD0 \uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC544\uB798\uAC00 ${De(i)}\uC785\uB2C8\uB2E4`}),s.add({type:"tilt",pile:"hand",angle:-1.15,say:`\uC190\uC744 \uAE30\uC6B8\uC5EC \uC544\uB798 ${_n(i)}, ${yt(i)}${bt(i,"\uB97C")} \uBCF4\uC5EC \uC90D\uB2C8\uB2E4`}),s.add({type:"hold",ms:1800,say:`\uAD00\uAC1D\uC740 ${yt(i)}${bt(i,"\uB97C")} \uB208\uC73C\uB85C \uB530\uB77C\uAC11\uB2C8\uB2E4`}),s.add({type:"tilt",pile:"hand",angle:0,say:"\uC190\uC744 \uB0B4\uB9BD\uB2C8\uB2E4"}),s.add({type:"place",cards:[{id:e,x:0,z:-.2,face:!1}],dur:700,say:`\uC544\uB798 ${_n(i)}\uAC00 \uC544\uB2C8\uB77C \uC704 ${_n(i)}\uB97C \uBA3C\uC800 \uAC00\uC6B4\uB370\uC5D0 \uB5A8\uC5B4\uB728\uB9BD\uB2C8\uB2E4`}),s.add({type:"place",cards:[{id:i,x:-.85,z:-.2,face:!1}],dur:700,say:`\uB0A8\uC740 ${yt(i)}${bt(i,"\uB294")} \uC67C\uCABD\uC5D0 \uB193\uC2B5\uB2C8\uB2E4`}),s.add({type:"hold",ms:1800,say:`\uAD00\uAC1D\uC740 \uCC98\uC74C \uB5A8\uC5B4\uC9C4 \uAC00\uC6B4\uB370\uAC00 ${yt(i)}${bt(i,"\uB77C\uACE0")} \uBBFF\uC2B5\uB2C8\uB2E4`}),s.add({type:"flipCard",ids:[e],say:"\uAC00\uC6B4\uB370\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),s.add({type:"flipCard",ids:[i],stagger:0,say:`${yt(i)}${bt(i,"\uB294")} \uC67C\uCABD\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`}),s.add({type:"hold",ms:2600,say:`${yt(i)}${bt(i,"\uB294")} \uC67C\uCABD\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`}),s.events},check:n=>n.free[e]&&n.free[e].x===0&&n.face[e]&&n.free[i].x===-.85&&n.face[i]}),Iy=["H2T","H5P","H9Y","H12T","H1P","H8G","H4T","H7P","H10Y","H3Q","H6T","H11P","H2P","H9T","H5Y","H12Y","H7T","H1T","H10P","H4P","H6P"],Ly=[0,1,2,3].flatMap(i=>[3,6,9,12].map(e=>`H${e}${{3:"GTPQ",6:"YTPQ",9:"YTPQ",12:"GYTP"}[e][i]}`)),Dy=["AS","5H","9C","KD","3S","JH","6C","2D","8S","QH","4C","10D","7S","2H","JC","5D"],Ny=[["H1G","\uC1A1\uD559"],["H2Y","\uB9E4\uC870"],["H3G","\uBC9A\uAF43"],["H4Y","\uD751\uC2F8\uB9AC"],["H5Y","\uB09C\uCD08"],["H6Y","\uBAA8\uB780"],["H7Y","\uD64D\uC2F8\uB9AC"],["H8G","\uACF5\uC0B0"],["H9Y","\uAD6D\uD654"],["H10Y","\uB2E8\uD48D"],["H11G","\uC624\uB3D9"],["H12G","\uBE44"]],Nc=["H12G","H12Y","H12T","H12P"],Uy=[["H1G","H1T"],["H2Y","H2T"],["H3G","H3T"],["H4Y","H4T"],["H5Y","H5T"],["H6Y","H6T"],["H7Y","H7T"],["H8G","H8Y"],["H9Y","H9T"],["H10Y","H10T"]],Fy=[["AS","AH"],["2C","2D"],["3S","3H"],["4C","4D"],["5S","5H"],["6C","6D"],["7S","7H"],["8C","8D"],["9S","9H"],["10C","10D"]],mu=["H1G","H3G","H8G","H11G"],Fc=i=>{let e;return()=>e||(e=i())},gu=Fc(()=>xt().shuffle(xt().fullDeck(),xt().seeded(51)).slice(0,27)),Oy={hwsandwich:()=>Yo({deck:()=>{let i=Xt(12,["H6Y","H1G","H3G"],41);return["H1G",...i.slice(0,6),"H6Y",...i.slice(6),"H3G"]},sel:"H6Y",key:"H3G",keyTop:"H1G",hw:!0,intro:"\uC1A1\uD559 \uAD11\uC740 \uB9E8 \uC704, \uBC9A\uAF43 \uAD11\uC740 \uB9E8 \uC544\uB798\uC5D0 \uB450\uC5C8\uC2B5\uB2C8\uB2E4",pickSay:"\uAD00\uAC1D\uC774 \uD654\uD22C \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4",cutSay:"\uC544\uB798\uCABD \uC808\uBC18\uC744 \uC5B9\uC73C\uBA74 \uBC9A\uAF43 \uAD11\uC774 \uAD00\uAC1D \uD328 \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4",revealSay:"\uD3BC\uCE58\uBA74 \uB450 \uAD11\uC774 \uAD00\uAC1D\uC758 \uD328\uB97C \uB04C\uC5B4\uC548\uACE0 \uC788\uC2B5\uB2C8\uB2E4",endSay:"\uBC9A\uAF43 \uAD11, 6\uC6D4 \uBAA8\uB780, \uC1A1\uD559 \uAD11\uC774 \uB098\uB780\uD788 \uBD99\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"}),hwcrosscut:()=>xy({deck:["H11G",...Xt(13,["H11G"],42)]}),hwfour:()=>Uc({deck:()=>[...Nc,...Xt(20,Nc,43)],targets:Nc,xs:[-.9,-.3,.3,.9],fit:1.45,hw:!0,what:"\uBE44",intro:"\uD654\uD22C \uB9E8 \uC704 4\uC7A5\uC774 12\uC6D4 \uBE44\uC785\uB2C8\uB2E4",endSay:"\uB124 \uB354\uBBF8 \uB9E8 \uC704\uAC00 \uBAA8\uB450 12\uC6D4 \uBE44\uC785\uB2C8\uB2E4"}),hwdeal21:()=>iu({deck:Iy,pick:"H8G",hw:!0}),hwseasons:()=>lu({deck:Ly,n:7,seed:44,kind:"month",hw:!0,intro:"3\uC6D4, 6\uC6D4, 9\uC6D4, 12\uC6D4\uC774 \uCC28\uB840\uB85C \uB124 \uBC88 \uBC18\uBCF5\uB429\uB2C8\uB2E4",ruleSay:"\uBC9A\uAF43(3\uC6D4), \uBAA8\uB780(6\uC6D4), \uAD6D\uD654(9\uC6D4), \uBE44(12\uC6D4) \uC21C\uC11C\uAC00 \uB124 \uBC88 \uBC18\uBCF5\uB429\uB2C8\uB2E4",endSay:"\uC5B4\uB290 \uC904\uC5D0\uB098 3\uC6D4, 6\uC6D4, 9\uC6D4, 12\uC6D4\uC774 \uD55C \uC7A5\uC529 \uC788\uC2B5\uB2C8\uB2E4"}),hwspell:()=>Cy({items:Ny}),hwrise:()=>py({deck:["H7P","H2Y",...Xt(12,["H7P","H2Y"],45)],sel:"H2Y",other:"H7P"}),hwglide:()=>my({deck:[...Xt(10,["H5Y","H12G"],46),"H5Y","H12G"],bottom:"H12G",second:"H5Y"}),hwreturn:()=>fy(["H1G",...Xt(13,["H1G"],47)]),hwhindu:()=>gy({deck:[...Xt(13,["H8G"],48),"H8G"],bottom:"H8G"}),hwreversed:()=>{let i=Xt(12,["H9Y","H4P"],49);return Ay({deck:[...i.slice(0,6),"H9Y",...i.slice(6),"H4P"],sel:"H9Y",rev:"H4P"})},hwthieves:()=>Ey({thieves:mu,hidden:["H5P","H9P","H10P"],rest:Xt(12,[...mu,"H5P","H9P","H10P"],50),word:"\uAD11",endSay:"\uAD11 \uB124 \uC7A5\uC774 \uBAA8\uB450 \uB9E8 \uC704\uB85C \uBAA8\uC600\uC2B5\uB2C8\uB2E4"}),deal27:()=>iu({deck:gu(),pick:gu()[4],places:xt().gergonnePlaces(20),rowGap:.24,z0:-1,fit:1.95,fitV:1.75,target:20}),tennineteen:()=>{let i=rn(19,["7S"],53);return cu({deck:[...i.slice(0,9),"7S",...i.slice(9)],n:15})},cutdeeper:()=>hu({deck:["QD",...rn(13,["QD"],55)],a:3,b:7}),foursuits:()=>lu({deck:Dy,n:6,seed:45,kind:"suit",intro:"\uC2A4\uD398\uC774\uB4DC, \uD558\uD2B8, \uD074\uB7FD, \uB2E4\uC774\uC544\uAC00 \uCC28\uB840\uB85C \uB124 \uBC88 \uBC18\uBCF5\uB429\uB2C8\uB2E4",ruleSay:"\u2660 \u2665 \u2663 \u2666 \uC21C\uC11C\uAC00 \uB124 \uBC88 \uBC18\uBCF5\uB429\uB2C8\uB2E4",endSay:"\uC5B4\uB290 \uC904\uC5D0\uB098 \uB124 \uBB34\uB2AC\uAC00 \uD55C \uC7A5\uC529 \uC788\uC2B5\uB2C8\uB2E4"}),falsecut:()=>Ry({deck:["AS",...rn(14,["AS"],56)]}),breakcontrol:()=>{let i=rn(13,["6H"],57);return du({deck:[...i.slice(0,8),"6H",...i.slice(8)],sel:"6H"})},hwpairs:()=>fu({pairs:Uy,chosen:8,rows:"\uC14B\uC9F8 \uC904\uACFC \uB137\uC9F8 \uC904\uC5D0 \uC788\uC5B4\uC694",rowIdx:[2,3]}),pairs:()=>fu({pairs:Fy,chosen:2,rows:"\uCCAB\uC9F8 \uC904\uACFC \uB458\uC9F8 \uC904\uC5D0 \uC788\uC5B4\uC694",rowIdx:[0,1]}),hwhummer:()=>Py({ids:["H1P","H5T","H8Y","H3P","H11G","H6P","H9T","H2P","H12Y","H7P"],sel:"H11G",dx:.15}),hwcutdeeper:()=>hu({deck:["H7Y",...Xt(13,["H7Y"],63)],a:3,b:7}),hwtennineteen:()=>{let i=Xt(19,["H3G"],64);return cu({deck:[...i.slice(0,9),"H3G",...i.slice(9)],n:13})},hwbalance:()=>{let i=["H1P","H2P","H3P","H4P","H5P","H6P","H7P","H8P","H9P","H10P"],e=["H1G","H2Y","H3T","H4Y","H5T","H6Y","H7T","H8G","H9Y","H10Y"];return uu({deck:xt().shuffle([...i,...e],xt().seeded(62)),isA:t=>xt().isPi(t),aName:"\uD53C",bName:"\uB057",unit:"\uD328"})},hwbreak:()=>{let i=Xt(13,["H10Y"],65);return du({deck:[...i.slice(0,8),"H10Y",...i.slice(8)],sel:"H10Y"})},hwmonte:()=>pu({t:"H12G",a:"H3P",b:"H5P"}),monte:()=>pu({t:"QH",a:"2S",b:"7C"}),balance:()=>{let i=["AH","3H","5H","7H","9H","2D","4D","6D","8D","10D"],e=["AS","3S","5S","7S","9S","2C","4C","6C","8C","10C"];return uu({deck:xt().shuffle([...i,...e],xt().seeded(52))})}},Ri={overhand:{piles:{right:{x:.52},left:{x:-.52}},start:()=>({right:nu.slice(),left:[]}),marks:["AS"],labels:[{id:"AS",text:"A\u2660"}],intro:"\uB9E8 \uC704 \uCE74\uB4DC A\u2660(\uAE08\uC0C9 \uD14C\uB450\uB9AC)\uC774 \uC5B4\uB514\uB85C \uAC00\uB294\uC9C0 \uC9C0\uCF1C\uBCF4\uC138\uC694",plan:()=>yu(nu),check:i=>i.piles.left[0]==="AS"&&i.face.AS===!0},ambitious:{piles:{deck:{x:0}},start:()=>({deck:cy.slice()}),marks:["4H"],labels:[{id:"4H",text:"4\u2665"},{id:"9C",text:"9\u2663",plain:!0}],intro:"\uAD00\uAC1D\uC774 \uACE0\uB978 4\u2665\uB294 \uC704\uC5D0\uC11C \uB458\uC9F8\uC785\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0\uB294 \uB2E4\uB978 \uCE74\uB4DC 9\u2663\uAC00 \uC788\uC2B5\uB2C8\uB2E4",plan:()=>[{type:"hold",ms:1800,say:"\uAD00\uAC1D\uC774 \uACE0\uB978 4\u2665\uB294 \uC704\uC5D0\uC11C \uB458\uC9F8\uC785\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0\uB294 \uB2E4\uB978 \uCE74\uB4DC 9\u2663\uAC00 \uC788\uC2B5\uB2C8\uB2E4"},{type:"view",name:"side",say:"\uB9E8 \uC704 \uB450 \uC7A5\uC758 \uB05D\uC744 \uC815\uD655\uD788 \uB9DE\uCDB0 \uD55C \uB369\uC5B4\uB9AC\uB85C \uC7A1\uC2B5\uB2C8\uB2E4"},{type:"flip",pile:"deck",n:2,say:"\uB450 \uC7A5\uC744 \uD55C \uC7A5\uCC98\uB7FC \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4. \uAD00\uAC1D\uC5D0\uAC8C\uB294 4\u2665\uAC00 \uBCF4\uC785\uB2C8\uB2E4"},{type:"hold",ms:2200,say:"\uC606\uC5D0\uC11C \uBCF4\uBA74 \uB450 \uC7A5\uC774\uC9C0\uB9CC, \uC815\uBA74\uC5D0\uC11C\uB294 \uD55C \uC7A5\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4"},{type:"flip",pile:"deck",n:2,say:"\uB450 \uC7A5\uC744 \uD568\uAED8 \uB2E4\uC2DC \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4. \uC774\uC81C \uB9E8 \uC704\uB294 9\u2663\uC785\uB2C8\uB2E4"},{type:"view",name:"diag",say:"\uAD00\uAC1D\uC740 \uB9E8 \uC704 \uCE74\uB4DC\uAC00 \uC5EC\uC804\uD788 4\u2665\uB77C\uACE0 \uBBFF\uC2B5\uB2C8\uB2E4"},{type:"insert",pile:"deck",at:7,say:"\uB9E8 \uC704 \uCE74\uB4DC(\uC0AC\uC2E4\uC740 9\u2663)\uB97C \uB371 \uAC00\uC6B4\uB370\uC5D0 \uAF42\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:1400,say:"\uC190\uAC00\uB77D\uC744 \uD55C \uBC88 \uD295\uAE30\uBA74\u2026"},{type:"flip",pile:"deck",n:1,say:"\uB9E8 \uC704 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74 4\u2665\uAC00 \uC62C\uB77C\uC640 \uC788\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:2800,say:"4\u2665\uAC00 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uB9E8 \uC704\uB85C \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4"}],check:i=>i.piles.deck[0]==="4H"&&i.face["4H"]===!0&&i.piles.deck.indexOf("9C")===7},glide:{piles:{hand:{x:-.3,y:.55},table:{x:.58,z:.4}},fit:1.12,start:()=>({hand:hy.slice(),table:[]}),lookAt:[.1,.3,0],views:["diag","side","below"],marks:["QS"],labels:[{id:"QS",text:"Q\u2660"},{id:"2D",text:"2\u2666",plain:!0}],intro:"\uB371\uC744 \uB4B7\uBA74\uC774 \uC704\uB85C \uC624\uAC8C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB97C \uAE30\uC5B5\uD558\uC138\uC694",plan:()=>[{type:"view",name:"below",say:"\uC544\uB798\uC5D0\uC11C \uBCF4\uBA74 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uC2A4\uD398\uC774\uB4DC \uD038\uC785\uB2C8\uB2E4"},{type:"hold",ms:1800,say:"\uAD00\uAC1D\uC5D0\uAC8C \uC774 \uCE74\uB4DC\uB97C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"},{type:"shift",ids:["QS"],dz:-.18,say:"\uC57D\uC9C0\uB85C \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB9CC \uBAB8 \uCABD\uC73C\uB85C \uC0B4\uC9DD \uB2F9\uAE41\uB2C8\uB2E4"},{type:"hold",ms:1800,say:"\uC55E\uCABD\uC5D0 \uB458\uC9F8 \uC7A5(2\u2666)\uC758 \uB05D\uC774 \uB4DC\uB7EC\uB0A9\uB2C8\uB2E4"},{type:"take",id:"2D",to:"table",say:"\uC624\uB978\uC190\uC740 \uB4DC\uB7EC\uB09C \uB458\uC9F8 \uC7A5\uC744 \uBE7C\uB0B4 \uD14C\uC774\uBE14\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"},{type:"shift",ids:["QS"],dz:.18,say:"\uB2F9\uACBC\uB358 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uC81C\uC790\uB9AC\uB85C \uBC00\uC5B4 \uB123\uC2B5\uB2C8\uB2E4"},{type:"view",name:"diag",say:"\uAD00\uAC1D\uC740 \uC2A4\uD398\uC774\uB4DC \uD038\uC774 \uD14C\uC774\uBE14\uC5D0 \uB193\uC600\uB2E4\uACE0 \uBBFF\uC2B5\uB2C8\uB2E4"},{type:"flip",pile:"table",n:1,say:"\uD14C\uC774\uBE14\uC758 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"},{type:"hold",ms:2800,say:"\uC2A4\uD398\uC774\uB4DC \uD038\uC774 \uB2E4\uC774\uC544 2\uB85C \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4"}],check:i=>i.piles.table[0]==="2D"&&i.face["2D"]===!0&&i.piles.hand[i.piles.hand.length-1]==="QS"},hindu:{piles:{right:{x:.42,y:.5},left:{x:-.5,z:.1}},start:()=>({right:dy.slice(),left:[]}),lookAt:[0,.25,0],marks:["8S"],labels:[{id:"8S",text:"8\u2660 \uC608\uC5B8"}],intro:"\uC608\uC5B8\uC740 \uC774 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC, \uC2A4\uD398\uC774\uB4DC 8\uC785\uB2C8\uB2E4",plan:()=>[{type:"hold",ms:1600,say:"\uC624\uB978\uC190\uC740 \uB371\uC758 \uC9E7\uC740 \uCABD\uC744 \uC704\uC5D0\uC11C \uC7A1\uACE0 \uC788\uC2B5\uB2C8\uB2E4"},{type:"move",from:"right",to:"left",n:3,fast:!0,say:"\uC67C\uC190\uC73C\uB85C \uC704\uCABD \uBA87 \uC7A5\uC744 \uB04C\uC5B4\uB0B4\uB9BD\uB2C8\uB2E4"},{type:"move",from:"right",to:"left",n:2,fast:!0,say:"\uACC4\uC18D \uB0B4\uB9BD\uB2C8\uB2E4. \uC624\uB978\uC190 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"},{type:"move",from:"right",to:"left",n:3,fast:!0,say:"\uACC4\uC18D \uB0B4\uB9BD\uB2C8\uB2E4. \uC624\uB978\uC190 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"},{type:"move",from:"right",to:"left",n:2,fast:!0,say:"\uACC4\uC18D \uB0B4\uB9BD\uB2C8\uB2E4. \uC624\uB978\uC190 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"},{type:"hold",ms:1300,say:'\uAD00\uAC1D\uC774 "\uBA48\uCDB0"\uB77C\uACE0 \uB9D0\uD569\uB2C8\uB2E4'},{type:"tilt",pile:"right",angle:-1.25,say:"\uC624\uB978\uC190 \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uBC14\uB2E5 \uCE74\uB4DC\uB97C \uAD00\uAC1D\uC5D0\uAC8C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"},{type:"hold",ms:2600,say:"\uC5B8\uC81C \uBA48\uCDB0\uB3C4 \uBCF4\uC774\uB294 \uCE74\uB4DC\uB294 \uCC98\uC74C \uBC14\uB2E5 \uCE74\uB4DC, \uC2A4\uD398\uC774\uB4DC 8\uC785\uB2C8\uB2E4"},{type:"tilt",pile:"right",angle:0,say:"\uB369\uC5B4\uB9AC\uB97C \uB2E4\uC2DC \uB0B4\uB9BD\uB2C8\uB2E4"},{type:"hold",ms:2e3,say:"\uBD09\uD22C \uC18D \uC608\uC5B8\uB3C4 \uC2A4\uD398\uC774\uB4DC 8\uC785\uB2C8\uB2E4"}],check:i=>i.piles.right[i.piles.right.length-1]==="8S"&&i.tilt.right===0},riffle:{piles:{deck:{x:0,z:-.25},right:{x:.55,z:.3},left:{x:-.55,z:.3},mix:{x:0,z:-.25}},start:()=>({deck:xu.slice()}),fit:1.15,fitV:1.5,marks:[],labels:[],intro:"\uBE68\uAC15\uACFC \uAC80\uC815\uC774 \uBC88\uAC08\uC544 \uB193\uC778 \uCE74\uB4DC 12\uC7A5\uC785\uB2C8\uB2E4",plan:yy,check:i=>{let e=Object.keys(i.free);if(e.length!==12)return!1;let t=e.sort((n,s)=>i.free[n].z-i.free[s].z||i.free[n].x-i.free[s].x);for(let n=0;n<12;n+=2)if(Vo(t[n])===Vo(t[n+1]))return!1;return!0}},deal21:{piles:{hand:{x:1.25,z:-.15},count:{x:1.25,z:-1.1}},start:()=>({hand:uy.slice()}),fit:1.65,fitV:1.5,lookAt:[.2,.1,-.05],marks:["9H"],labels:[{id:"9H",text:"\uACE0\uB978 \uCE74\uB4DC 9\u2665"}],intro:"21\uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB4E4\uACE0 \uC2DC\uC791\uD569\uB2C8\uB2E4",plan:My,check:i=>i.piles.hand[0]==="9H"&&i.face["9H"]===!0&&i.piles.count.length===10},keycard:Yo({deck:()=>{let i=rn(12,["QH","7C"],21);return[...i.slice(0,6),"QH",...i.slice(6),"7C"]},sel:"QH",key:"7C",intro:"\uB9E8 \uC544\uB798 \uCE74\uB4DC 7\u2663\uB97C \uC5F4\uC1E0 \uCE74\uB4DC\uB85C \uAE30\uC5B5\uD569\uB2C8\uB2E4",pickSay:"\uAD00\uAC1D\uC774 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4",cutSay:"\uC544\uB798\uCABD \uC808\uBC18\uC744 \uADF8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4. \uC5F4\uC1E0 \uCE74\uB4DC 7\u2663\uAC00 \uAD00\uAC1D \uCE74\uB4DC \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4",revealSay:"\uC55E\uBA74\uC774 \uBCF4\uC774\uAC8C \uD3BC\uCE58\uBA74 \uC5F4\uC1E0 \uCE74\uB4DC \uBC14\uB85C \uB2E4\uC74C\uC774 \uAD00\uAC1D \uCE74\uB4DC\uC785\uB2C8\uB2E4",endSay:"7\u2663 \uB2E4\uC74C \uC7A5, \uD558\uD2B8 \uD038\uC774 \uAD00\uAC1D\uC758 \uCE74\uB4DC\uC785\uB2C8\uB2E4"}),sandwich:Yo({deck:()=>{let i=rn(11,["10H","JC","JS"],22);return["JC",...i.slice(0,6),"10H",...i.slice(6),"JS"]},sel:"10H",key:"JS",keyTop:"JC",intro:"\uAC80\uC740 \uC7AD J\u2663\uB294 \uB9E8 \uC704, J\u2660\uB294 \uB9E8 \uC544\uB798\uC5D0 \uB450\uC5C8\uC2B5\uB2C8\uB2E4",pickSay:"\uAD00\uAC1D\uC774 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4",cutSay:"\uC544\uB798\uCABD \uC808\uBC18\uC744 \uC5B9\uC73C\uBA74 J\u2660\uAC00 \uAD00\uAC1D \uCE74\uB4DC \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4",revealSay:"\uD3BC\uCE58\uBA74 \uB450 \uC7AD\uC774 \uAD00\uAC1D \uCE74\uB4DC\uB97C \uB04C\uC5B4\uC548\uACE0 \uC788\uC2B5\uB2C8\uB2E4",endSay:"J\u2660, \uD558\uD2B8 10, J\u2663\uAC00 \uB098\uB780\uD788 \uBD99\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"}),hwkey:Yo({deck:()=>{let i=Xt(12,["H9Y","H1G"],23);return[...i.slice(0,6),"H9Y",...i.slice(6),"H1G"]},sel:"H9Y",key:"H1G",hw:!0,intro:"\uB9E8 \uC544\uB798 \uD328, 1\uC6D4 \uC1A1\uD559 \uAD11\uC744 \uC9DD\uAFCD \uD328\uB85C \uAE30\uC5B5\uD569\uB2C8\uB2E4",pickSay:"\uAD00\uAC1D\uC774 \uD654\uD22C \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4",cutSay:"\uC544\uB798\uCABD \uC808\uBC18\uC744 \uADF8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4. \uC9DD\uAFCD \uD328\uAC00 \uAD00\uAC1D \uD328 \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4",revealSay:"\uC55E\uBA74\uC774 \uBCF4\uC774\uAC8C \uD3BC\uCE58\uBA74 \uC9DD\uAFCD \uD328 \uBC14\uB85C \uB2E4\uC74C\uC774 \uAD00\uAC1D\uC758 \uD328\uC785\uB2C8\uB2E4",endSay:"1\uC6D4 \uAD11 \uB2E4\uC74C \uC7A5, 9\uC6D4 \uAD6D\uD654\uAC00 \uAD00\uAC1D\uC758 \uD328\uC785\uB2C8\uB2E4"}),crosscut:{piles:{deck:{x:-.5},a:{x:.45}},start:()=>({deck:["7D",...rn(13,["7D"],24)]}),fit:1.15,marks:["7D"],labels:[{id:"7D",text:"\uC608\uC5B8 7\u2666"}],intro:"\uB9E8 \uC704 \uCE74\uB4DC 7\u2666\uB97C \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4",plan:()=>[{type:"hold",ms:1800,say:"\uB9E8 \uC704 \uCE74\uB4DC 7\u2666\uB97C \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4"},{type:"move",from:"deck",to:"a",n:7,say:"\uAD00\uAC1D\uC774 \uC704\uCABD \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. 7\u2666\uB294 \uADF8 \uB369\uC5B4\uB9AC \uB9E8 \uC704\uC5D0 \uC788\uC2B5\uB2C8\uB2E4"},{type:"pile",from:"deck",to:"a",yaw:Math.PI/2,say:"\uB0A8\uC740 \uB369\uC5B4\uB9AC\uB97C 90\uB3C4 \uB3CC\uB824 \uADF8 \uC704\uC5D0 \uC2ED\uC790\uB85C \uC62C\uB9BD\uB2C8\uB2E4"},{type:"view",name:"side",say:"\uC7A0\uC2DC \uB2E4\uB978 \uC774\uC57C\uAE30\uB85C \uC2DC\uAC04\uC744 \uB055\uB2C8\uB2E4"},{type:"hold",ms:2400,say:"\uC2ED\uC790 \uC544\uB798\uC5D0\uB294 \uCC98\uC74C\uC758 \uB9E8 \uC704 \uCE74\uB4DC 7\u2666\uAC00 \uADF8\uB300\uB85C \uC788\uC2B5\uB2C8\uB2E4"},{type:"view",name:"diag",say:"\uAD00\uAC1D\uC740 \uC5B4\uB290 \uB369\uC5B4\uB9AC\uAC00 \uC704\uC600\uB294\uC9C0 \uC78A\uC5B4\uBC84\uB9BD\uB2C8\uB2E4"},{type:"move",from:"a",to:"deck",n:7,say:"\uC2ED\uC790\uB85C \uC62C\uB9B0 \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uCE58\uC6C1\uB2C8\uB2E4"},{type:"flipCard",ids:["7D"],say:'"\uC798\uB9B0 \uC790\uB9AC"\uC758 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026'},{type:"hold",ms:2800,say:"\uC608\uC5B8\uD55C \uB2E4\uC774\uC544 7\uC785\uB2C8\uB2E4"}],check:i=>i.piles.a[0]==="7D"&&i.face["7D"]===!0},fouraces:Uc({deck:()=>["AS","AH","AD","AC",...rn(20,["AS","AH","AD","AC"],25)],targets:["AS","AH","AD","AC"],xs:[-1.05,-.35,.35,1.05],fit:1.7,intro:"\uB371 \uB9E8 \uC704 4\uC7A5\uC774 \uC5D0\uC774\uC2A4\uC785\uB2C8\uB2E4"}),godori:Uc({deck:()=>["H2Y","H4Y","H8Y",...Xt(15,["H2Y","H4Y","H8Y"],26)],targets:["H2Y","H4Y","H8Y"],xs:[-.7,0,.7],fit:1.1,intro:"\uD654\uD22C \uB9E8 \uC704 3\uC7A5\uC774 \uACE0\uB3C4\uB9AC \uC0C8 \uC138 \uB9C8\uB9AC\uC785\uB2C8\uB2E4",hw:!0}),reversed:{piles:{deck:{x:-.4},spect:{x:.6,z:.45}},start:()=>{let i=rn(12,["JD","2S"],27);return{deck:[...i.slice(0,6),"JD",...i.slice(6),"2S"]}},startFace:()=>({"2S":!0}),fit:1.3,marks:["JD"],labels:[{id:"JD",text:"\uAD00\uAC1D J\u2666"},{id:"2S",text:"2\u2660",plain:!0}],intro:"\uB9E8 \uC544\uB798 \uCE74\uB4DC 2\u2660 \uD55C \uC7A5\uB9CC \uC55E\uB4A4\uB97C \uBC18\uB300\uB85C \uB123\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4",plan:by,check:i=>Object.keys(i.free).length===14&&Object.keys(i.free).every(e=>i.face[e]===(e==="JD"))},clock:su({deck:()=>{let i=rn(17,["JS"],28);return[...i.slice(0,12),"JS",...i.slice(12)]},known:"JS",n:5,intro:"\uC704\uC5D0\uC11C 13\uBC88\uC9F8 \uCE74\uB4DC J\u2660\uB97C \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB461\uB2C8\uB2E4"}),hwclock:su({deck:()=>{let i=Xt(20,["H8G"],29);return[...i.slice(0,12),"H8G",...i.slice(12)]},known:"H8G",n:9,hw:!0,intro:"\uC704\uC5D0\uC11C 13\uBC88\uC9F8 \uD328, 8\uC6D4 \uACF5\uC0B0 \uAD11\uC744 \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB461\uB2C8\uB2E4"}),thirteen:ru({deck:()=>{let e=rn(49,["5H","9D","8C"],30);return["5H",...e.slice(0,8),"9D",...e.slice(8,12),"8C",...e.slice(12,17),...e.slice(17)]},bases:[{id:"5H",value:5,size:9},{id:"9D",value:9,size:5},{id:"8C",value:8,size:6}],top:13,sub:10,remaining:32}),monthpiles:ru({deck:()=>{let e=Xt(45,["H3T","H8Y","H6T"],31);return["H3T",...e.slice(0,9),"H8Y",...e.slice(9,13),"H6T",...e.slice(13,19),...e.slice(19)]},bases:[{id:"H3T",value:3,size:10},{id:"H8Y",value:8,size:5},{id:"H6T",value:6,size:7}],top:12,sub:9,remaining:26,hw:!0}),lastcard:au({deck:()=>[...rn(15,["10C"],32),"10C"],sel:"10C",intro:"\uAD00\uAC1D \uCE74\uB4DC 10\u2663\uB294 16\uC7A5 \uBB36\uC74C\uC758 \uB9E8 \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4",endSay:"\uB05D\uAE4C\uC9C0 \uB0A8\uC740 \uCE74\uB4DC\uB294 \uAD00\uAC1D\uC758 \uD074\uB7FD 10\uC785\uB2C8\uB2E4"}),lastgwang:au({deck:()=>[...Xt(15,["H12G"],33),"H12G"],sel:"H12G",intro:"\uBE44\uAD11\uC740 16\uC7A5 \uBB36\uC74C\uC758 \uB9E8 \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4",endSay:"\uB05D\uAE4C\uC9C0 \uC0B4\uC544\uB0A8\uC740 \uD328\uB294 \uBE44\uAD11\uC785\uB2C8\uB2E4"}),doasido:{piles:{L:{x:-.65},R:{x:.65},M:{x:0,z:.6},O:{x:0,z:.75}},start:()=>{let i=rn(10,["8H","3S"],34),e=rn(11,["8H"],35,"~2");return{L:[...i.slice(0,5),"8H",...i.slice(5),"3S"],R:[...e.slice(0,6),"8H~2",...e.slice(6)]}},blue:i=>i.endsWith("~2"),fit:1.5,fitV:1.5,marks:["8H","8H~2"],labels:[{id:"8H",text:"\uAD00\uAC1D 8\u2665"},{id:"3S",text:"\uC5F4\uC1E0 3\u2660",plain:!0}],intro:"\uBE68\uAC04 \uB371\uC740 \uB9C8\uC220\uC0AC, \uD30C\uB780 \uB371\uC740 \uAD00\uAC1D\uC758 \uAC83\uC785\uB2C8\uB2E4",plan:Ty,check:i=>{let e=Object.keys(i.free).sort((t,n)=>i.free[t].x-i.free[n].x);return e[e.indexOf("3S")+1]==="8H"&&i.face["8H~2"]===!0}},stebbins:ou({deck:()=>xt().stebbinsDeck(),next:(i,e)=>`\uBC14\uB2E5 ${De(i)}\uC5D0 3\uC744 \uB354\uD558\uACE0 \uB2E4\uC74C \uBB34\uB2AC\uB85C: \uB9E8 \uC704\uB294 ${De(e)}`,intro:"\uB371\uC740 \uC22B\uC790 +3, \uBB34\uB2AC \uD074\xB7\uD558\xB7\uC2A4\xB7\uB2E4 \uC21C\uC11C\uB85C \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4",ruleSay:"\uC22B\uC790\uB294 3\uC529 \uCEE4\uC9C0\uACE0 \uBB34\uB2AC\uB294 \uD074\uB7FD, \uD558\uD2B8, \uC2A4\uD398\uC774\uB4DC, \uB2E4\uC774\uC544 \uC21C\uC11C\uB85C \uB3D5\uB2C8\uB2E4"}),monthcycle:ou({deck:()=>xt().cycleDeck(),next:(i,e)=>`\uBC14\uB2E5\uC774 ${De(i)}\uC774\uB2C8 \uB9E8 \uC704\uB294 \uADF8\uB2E4\uC74C \uB2EC, ${De(e)}`,intro:"\uD654\uD22C\uB294 1\uC6D4\uBD80\uD130 12\uC6D4\uAE4C\uC9C0 \uB124 \uBC14\uD034 \uC21C\uC11C\uB85C \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4",ruleSay:"1\uC6D4, 2\uC6D4, 3\uC6D4 \u2026 \uC21C\uC11C\uB85C \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4",hw:!0}),hummer:{piles:{a:{x:-.45,y:.25},b:{x:.45,y:.25}},start:()=>({a:qo.slice()}),startFace:()=>Object.fromEntries(qo.map((i,e)=>[i,e%2===1&&i!=="6D"])),fit:1.45,marks:["6D"],labels:[{id:"6D",text:"\uAD00\uAC1D 6\u2666"}],intro:"\uC55E\uB4A4\uB97C \uBC88\uAC08\uC544 \uB193\uC740 \uCE74\uB4DC 10\uC7A5\uC785\uB2C8\uB2E4",plan:Sy,check:i=>{let e=qo.filter(t=>t!=="6D").map(t=>!!i.face[t]);return e.every(t=>t===e[0])&&!!i.face["6D"]!==e[0]&&Object.keys(i.free).length===10}},burglars:{piles:{deck:{x:.75,z:-.3}},start:()=>({deck:[...kr,...$o,...rn(12,[...$o,...kr],36)]}),fit:1.45,marks:$o,labels:[],intro:"\uC7AD \uB124 \uC7A5\uC774 \uC624\uB298\uC758 \uB3C4\uB451\uC785\uB2C8\uB2E4",plan:wy,check:i=>$o.every(e=>i.free[e]&&i.face[e])&&kr.every(e=>i.piles.deck.includes(e))}};Object.entries({...Oy,...Qd}).forEach(([i,e])=>{Object.defineProperty(Ri,i,{get:Fc(e),enumerable:!0})});(globalThis.TRICKS||[]).filter(i=>i.kf).forEach(i=>{Object.defineProperty(Ri,i.proto3d,{get:Fc(()=>tu(i.kf,i.id)),enumerable:!0})});var vu=i=>[...Object.values(i.start()).flat(),...Object.keys(i.startFree?i.startFree():{})];var Mu=.88,Su=(i,e)=>Object.assign(document.createElement("canvas"),{width:i,height:e});function By(i){return new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(i.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '))}`})}async function Jo(i){let[,e,t]=/^H(\d+)([A-Z])$/.exec(i),n=Su(200,326),s=n.getContext("2d");s.fillStyle="#fbf6ea",s.fillRect(0,0,200,326);let r=await By(globalThis.CardUI.hwatuArt(Number(e),t));return r&&s.drawImage(r,0,3,200,320),s.fillStyle="rgba(251,246,234,0.92)",s.fillRect(6,6,e.length>1?72:41,54),s.fillStyle="#1d1a24",s.font='700 48px "Gowun Batang", serif',s.textBaseline="top",s.fillText(e,10,8),n}function Zo(){let i=Su(200,326),e=i.getContext("2d"),t=e.createLinearGradient(0,0,200,326);t.addColorStop(0,"#b3202f"),t.addColorStop(1,"#7c1320"),e.fillStyle=t,e.fillRect(0,0,200,326),e.strokeStyle="rgba(255,255,255,0.18)",e.lineWidth=3,e.strokeRect(10,10,180,306),e.strokeStyle="#ffc573",e.lineWidth=1.4,e.strokeRect(14,14,172,298),e.translate(100,163);for(let n=0;n<12;n++)e.beginPath(),e.ellipse(0,-35,16,38,0,0,Math.PI*2),e.stroke(),e.rotate(Math.PI/6);return e.fillStyle="#f2c584",e.beginPath(),e.arc(0,0,12,0,Math.PI*2),e.fill(),i}function Ns(i,e,t){let n=i/2,s=Mu/2,r=t,a=new vs;a.moveTo(-n+r,-s),a.lineTo(n-r,-s),a.quadraticCurveTo(n,-s,n,-s+r),a.lineTo(n,s-r),a.quadraticCurveTo(n,s,n-r,s),a.lineTo(-n+r,s),a.quadraticCurveTo(-n,s,-n,s-r),a.lineTo(-n,-s+r),a.quadraticCurveTo(-n,-s,-n+r,-s);let o=new pr(a,{depth:e,bevelEnabled:!1,curveSegments:4}),{position:l,uv:c,normal:h}=o.attributes,d=o.groups[0].count;for(let u=0;u<d;u++)c.setXY(u,.5+l.getX(u)/i,.5+h.getZ(u)*l.getY(u)/Mu);return o.clearGroups(),o.addGroup(0,d/2,0),o.addGroup(d/2,d/2,1),o.addGroup(d,l.count-d,2),o.translate(0,0,-e/2).rotateX(-Math.PI/2)}var Pi=Math.PI,Fn=.63/.155,Ko=i=>Math.max(0,Math.min(1,i)),ky={coin:[.26,.26,.03],die:[.17,.17,.17],cup:[.34,.34,.32],ball:[.11,.11,.11],band:[.244,.244,.024],note:[.46,.28,.008],hand:[.45,.61,.18],pencil:[.63,.036,.038],clip:[.076,.17,.012],bill:[.7,.33,.004],rope:[.8,.028,.028],cloth:[.55,.55,.017],glass:[.3,.3,.32]};function zy(i,e,t,n){let s=Fn/e,r=Math.sin(t),a=Math.cos(t),o=[];for(let l of i.cards){let{p:c,id:h}=l,[d,u,f]=c?ky[c]:[.63,.88,.014],[g,y]=c?n[c]:[1,1.4],m=l.s||1,p=(c==="coin"?.91:l.hw?.84:1)*(l.pwp?l.pwp*Fn/100:g*.63)*m,_=(l.php?l.php*s/100:y*.63)*m,w=p/d,A=["die","cup","glass","ball","coin"].includes(c)?w:_/(u*r),T=c==="rope"?Math.min(w,1.65):w,x=(l.x-50)*Fn/100,b=(l.y-50)*s/100,I=o.find(se=>se.item.p==="hand"),C=I&&c==="band"&&l.r===90&&l.s===.55;C&&(x=I.x+Math.sign(x-I.x)*I.sx*.069,b=I.y-I.depth*.218);let L=.002;for(let se of o){let B=c==="coin"&&se.item.p==="coin"?.4:.47;Math.abs(x-se.x)<(p+se.width)*B&&Math.abs(b-se.y)<(_+se.depth)*B&&(L=Math.max(L,se.top))}let F=L+f*T,G=(F+L)/2,R=(b+G*a)/r,O=0,V=0;!c&&(l.up||l.xr)&&(O=Pi),(c==="coin"&&l.side==="t"||c==="cup"&&l.down===!1)&&(O=Pi),c==="band"&&(O=Pi/2),c==="die"&&({rx:O,rz:V}=Un(l.v||1)),c==="glass"&&l.r===180&&(O=Pi);let z=C||c==="glass"&&l.r===180?0:-(l.r||0)*Pi/180;o.push({id:h,item:l,width:p,depth:_,top:F,x,y:b,z:R,level:G,rx:O,rz:V,yaw:z,sx:C?1.24:w,sy:T,sz:C?.56:A,closed:+!!l.closed})}return o}async function Hy(i,e,t,n){let s=globalThis.DeckArt,r=Ic(e.id),o=[...e.show,...e.steps.flatMap(ne=>ne.frames)].flatMap(ne=>ne.cards),l=o.some(ne=>ne.blue),c=new Map;await Promise.all([...new Set(o.filter(ne=>Wt(ne.id)).map(ne=>ne.id))].map(async ne=>c.set(ne,await Jo(ne)))),t.throwIfAborted();let h=new Rs({alpha:!0,antialias:!0}),d=h.domElement;d.className="live-table",d.setAttribute("aria-hidden","true"),h.shadowMap.enabled=!0,h.shadowMap.type=ci,h.setPixelRatio(Math.min(2,window.devicePixelRatio||1));let u=new Bi,f=new Xi(-Fn/2,Fn/2,1,-1,.05,30),g=r.angle;f.position.set(0,10*Math.sin(g),10*Math.cos(g)),f.lookAt(0,0,0);let y=new $n("#fff1d9",2.18);y.position.set(-2.8,5,-1.5),y.castShadow=!0,y.shadow.mapSize.set(1024,1024),y.shadow.radius=3,y.shadow.normalBias=.003,y.shadow.bias=-35e-5,Object.assign(y.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.2,far:14});let m=new $n("#e0f4ff",1.45);m.position.set(2,1,2),u.add(y,m,new Wi("#fff9ec","#b8b4aa",1.4));let p=new Set,_=ne=>(p.add(ne),ne),w=ne=>{let Te=_(new ki(ne));return Te.colorSpace=qt,Te.anisotropy=Math.min(4,h.capabilities.getMaxAnisotropy()),Te},M=new Xe(_(new li(12,12)),_(new xr({opacity:.56,color:new it("#00140c")})));M.rotation.x=-Pi/2,M.receiveShadow=!0,u.add(M);let A=_(Ns(.63,.014,.043)),T=_(Ns(.63,.014,.021)),x=new Map,b=new Map,I=(ne,Te)=>(x.has(ne)||x.set(ne,_(new Ot({map:w(Te()),roughness:.64}))),x.get(ne)),C=_(new Ot({color:"#c3a676",roughness:.78})),L=_(new Ot({color:"#6b1015"})),F=Zo(),G=ne=>{let{id:Te,p:Y,side:oe,txt:me,gold:Ne,color:he,water:Pe}=ne,je=JSON.stringify([Te,Y,Y==="hand"?oe:"",me,Ne,he,Pe,ne.pwp,ne.php]),Ce=b.get(je);if(!Ce){let We=ne.pwp&&ne.php?ne.pwp*z/ne.php:1.6428571428571428,ze=Y?Fr({trick:e.id,slot:Te,kind:Y,side:oe,txt:me,gold:Ne,color:he,water:Pe,...Y==="note"?{w:.28*We,h:.28}:{}},_,w):new Xe(c.has(Te)?T:A,[C,C,C]);Y==="note"&&(ze.scale.x=.46/(.28*We)),ze.castShadow=ze.receiveShadow=!0;let K=new en;K.add(ze),u.add(K),Ce={body:ze,root:K},b.set(je,Ce)}if(!Y){let We=ne.blue?"blue":l?"ruby":"emerald",ze=c.has(Te)||ne.hw?I("hw",()=>F):I(We,()=>s.back(We)),K=ne.strip?"strip":ne.s<.7?"small":"",de=c.has(Te)?I(Te,()=>c.get(Te)):ne.up||ne.xr?I(Te+K,()=>s.face(Te,K)):Ce.face||ze;(ne.up||ne.xr)&&(Ce.face=de),Ce.body.material=[de,ze,c.has(Te)||ne.hw?L:C]}return Ce},R=o.some(ne=>!ne.p)&&!o.some(ne=>ne.p==="hand")&&["cut","glide","rise","flip","snap","fan","pinch","deal","count","cascade"].includes(r.mode)?Fr({kind:"hand",side:"R"},_,w):null;R&&(u.add(R),R.scale.setScalar(.99),R.visible=!1);let O=0,V,z,se=!0,B=new Map;function ie(ne,Te=!1,Y=!1){if(!se||!i.clientWidth||!i.clientHeight)return;cancelAnimationFrame(O);let oe=i.clientWidth,me=i.clientHeight;(!V||oe!==V.w||me!==V.h)&&(h.setSize(oe,me,!1),z=oe/me,f.top=Fn/z/2,f.bottom=-f.top,f.updateProjectionMatrix());let Ne=!V;V?.frame===ne&&V.w===oe&&V.h===me&&(Te=!0),V={w:oe,h:me,frame:ne};let he=new Map;b.forEach(({root:J})=>J.visible=!1);let Pe=zy(qd(e,ne),z,g,globalThis.CardUI.PROP_SIZE);Xd(Pe,r,Fn,Fn/z);for(let J of i.querySelectorAll(".pc")){let Me=Pe.find(Oe=>Oe.id===J.dataset.id),le=ne.cards.find(Oe=>Oe.id===J.dataset.id);J.classList.toggle("stage-replaced",!Me&&!!le),!(!Me||!le)&&(J.style.setProperty("--dx",50+Me.x*100/Fn-le.x+"%"),J.style.setProperty("--dy",50+Me.y*z*100/Fn-le.y+"%"))}let je=Pe.map((J,Me)=>{let le=G(J.item);le.root.visible=!0;let Oe=Ne&&e.id==="finger-multiply"&&J.item.p==="hand"?{...J,x:J.x*1.9}:Ne&&!J.item.p?{...J,x:0,z:.28,level:.26+Me*.007,yaw:-.18}:J.item.p==="note"?{...J,item:{...J.item,txt:null},level:J.level+.042}:J,Se=B.get(J.id)||(Ne&&J.id==="right0"&&J.closed?{...Oe,closed:0}:J.item.hl?{...Oe,item:{...J.item,hl:!1}}:Oe),Ue=$d(r,J,Me,Pe.length);return he.set(J.id,J),{obj:le,from:Se,to:J,delay:Ue}}),Ce=R&&je.filter(J=>!J.to.item.p&&B.has(J.to.id)).map(J=>({...J,dist:Math.hypot(J.from.x-J.to.x,J.from.z-J.to.z)+Math.abs(J.from.rx-J.to.rx)*.17})).sort((J,Me)=>Me.dist-J.dist)[0];B=he;let We=Te||matchMedia("(prefers-reduced-motion: reduce)").matches?0:Math.min(Math.max(ne.mv||(["snap","switch"].includes(r.mode)?530:810),Y?1290:0),(ne.ms||2e3)*.78*(Y?1.8:1)),ze=performance.now();function K(J){let Me=!0;for(let{obj:{body:le,root:Oe},from:Se,to:Ue,delay:Je}of je){let Ze=We?Ko(((J-ze)/We-Je)/(1-Je)):1;Ze<1&&(Me=!1);let N=r.mode==="drop"&&Ue.item.p!=="hand"?Ze*Ze:Ze,ht=N*N*(3-2*N),Ke=Math.sin(ht*Pi),tt=ae=>Se[ae]+(Ue[ae]-Se[ae])*ht,ye=Math.min(1,Math.hypot(Se.x-Ue.x,Se.z-Ue.z)),vt=Math.abs(Se.rx-Ue.rx)>.5||Math.abs(Se.rz-Ue.rz)>.5,Le=Yd(r,Se,Ue,ht,ye,vt),$e=Ue.item.hl&&!Se.item.hl&&!Ue.item.strip,E=Ue.item.p?0:Ke*((Ue.x-Se.x)*.077+($e?.19:0)),v=$e&&["coin","note",void 0].includes(Ue.item.p)?.087*Ke:0;Oe.position.set(tt("x")+Le.x,tt("level")+Le.y+v,tt("z")+Le.z),Oe.rotation.y=tt("yaw")+Le.ry,Oe.scale.set(tt("sx"),tt("sy"),tt("sz")),Oe.scale.multiplyScalar(1+v),le.rotation.set(tt("rx")+Le.rx,0,tt("rz")+E+Le.rz);let k=Se.closed<Ue.closed?Ko((Ze-.15)/.85):Ko(Ze/.82);le.userData.curl?.(Se.closed+(Ue.closed-Se.closed)*k,Wo(r.mode),tt("roll"),e.id)}if(R){let le=We?Ko((J-ze)/We):1;if(R.visible=Ce?.dist>.31&&le>0&&le<1,R.visible){let Oe=Ce.obj.root.position,Se=Math.min(1,le*4,(1-le)*4),Ue=1-Se*Se*(3-2*Se),Je=Oe.x>1?-1:1,Ze=Ce.to.depth*.45;R.position.set(Oe.x+Je*(.12+Ue*.18),Oe.y+.27,Oe.z+Ze+.46+Ue*(Fn/z+1)),R.rotation.set(-.06,-Je*.23,Pi,"YXZ"),R.userData.curl(.48*Se,"pinch")}}h.render(u,f),Me||(O=requestAnimationFrame(de))}function de(J){try{K(J)}catch{n()}}K(ze),d.isConnected||i.prepend(d),i.classList.add("in-3d")}function re(){se&&(se=!1,cancelAnimationFrame(O),d.removeEventListener("webglcontextlost",n),i.classList.remove("in-3d"),d.remove(),p.forEach(ne=>ne.dispose()),y.shadow.dispose(),h.dispose(),h.forceContextLoss())}return d.addEventListener("webglcontextlost",n),t.addEventListener("abort",re,{once:!0}),{render:ie,destroy:re,reset(){B.clear()}}}var BS=i=>Lc(i,Ri[i]).note,bu=.63,wu=.54,Gy={diag:{az:0,el:.62},side:{az:0,el:.2},top:{az:0,el:1.45},below:{az:0,el:-.5}},Vy={diag:"\uBE44\uC2A4\uB4EC\uD788",side:"\uC606\uC5D0\uC11C",top:"\uC704\uC5D0\uC11C",below:"\uC544\uB798\uC5D0\uC11C"},kS=i=>(Ri[i].views||["diag","side","top"]).map(e=>[e,Vy[e]]);function*Wy(i){let e=Ri[i],t=Lr(e);for(let n of e.plan(e))Nr(t,n),yield{ev:n,state:t}}function zS(i){let e=null;for(let t of Wy(i))e=t.state;return{state:e,ok:Ri[i].check(e)}}function Au(i,e,t){let n=i.y-e.y,s=i.z-e.z;return i.y=e.y+n*Math.cos(t)-s*Math.sin(t),i.z=e.z+n*Math.sin(t)+s*Math.cos(t),i}function Eu(i,e,t){let n=i.piles[t],s=i.t||.016;return new D(n.x??0,(n.y??0)+e.piles[t].length*s/2,n.z??0)}function Xy(i,e,t){let n=e.face[t]?Math.PI:0;if(e.free[t]){let u=e.free[t];return{pos:new D(u.x,u.y,u.z),rotX:n,rotY:u.rotY||0}}let s=Rc(e,t),r=i.piles[s],a=e.piles[s],o=i.t||.016,l=a.length-1-a.indexOf(t),c=e.offset[t]||{dy:0,dz:0},h=new D(r.x??0,(r.y??0)+o/2+l*o+c.dy,(r.z??0)+c.dz),d=e.tilt[s];return d&&Au(h,Eu(i,e,s),d),{pos:h,rotX:n+d,rotY:e.yaw[t]||0}}var Tu=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Oc=i=>Math.min(1,Math.max(0,i));async function HS(i,e,{onSay:t=()=>{},onView:n=()=>{},slow:s=!1,onPosition:r=()=>{},signal:a}={}){let o=Ri[e],l=o.t||.016,c=Lc(e,o);function h($,X){let ge=Xy(o,$,X);return(c.id==="standing-card"||c.id==="hw-standing")&&ge.pos.y>.25&&(ge.pos.y=.442,ge.rotX+=1.42),ge}try{await document.fonts.load('700 40px "Gowun Batang"')}catch{}let d=vu(o),u={};await Promise.all(d.filter(Wt).map(async $=>{u[$]=await Jo($)})),a?.throwIfAborted();let f=new Rs({antialias:!0});f.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),f.shadowMap.enabled=!0,f.shadowMap.type=ci,i.appendChild(f.domElement);let g=new Bi;g.background=new it("#041b14"),g.fog=new Qs("#041b14",5,11);let y=new on(36,1,.05,40);g.add(new Wi("#fff6e6","#6e7a72",1.6));let m=new $n("#fff6e3",2.45);m.position.set(-1.6,3.4,1.4),m.castShadow=!0,m.shadow.mapSize.set(1024,1024),Object.assign(m.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:.5,far:10}),m.shadow.bias=-4e-4,m.shadow.normalBias=.003,m.shadow.radius=3,g.add(m);let p=new $n("#c5e8ff",1.26);p.position.set(2,1,-4),g.add(p);let _=new $n("#fff6e6",1.3);_.position.set(.6,-3,2.2),g.add(_);let w=[],M=$=>(w.push($),$),A=$=>{let X=M(new ki($));return X.colorSpace=qt,X.anisotropy=Math.min(8,f.capabilities.getMaxAnisotropy()),X},T=globalThis.DeckArt,x=A(T.velvet());x.repeat.set(6,6),x.offset.set(-2.5,-2.5);let b=new Xe(M(new Hi(20,96)),M(new Ot({map:x,roughness:.97})));b.rotation.x=-Math.PI/2,b.receiveShadow=!0,g.add(b);let I=M(Ns(bu,l,.045)),C=M(Ns(wu,l,.018)),L={red:M(new Ot({map:A(T.back(o.blue?"ruby":"emerald")),roughness:.55})),blue:M(new Ot({map:A(T.back("blue")),roughness:.55})),hwatu:M(new Ot({map:A(Zo()),roughness:.5}))},F=M(new Ot({color:"#ead6ab",roughness:.8})),G=M(new Ot({color:"#baa077",roughness:.8})),R=M(new Ot({color:"#5a0f18",roughness:.7})),O=M(new Ot({color:"#dcb76f",emissive:"#5a3f10",emissiveIntensity:.5,roughness:.4})),V={};d.forEach(($,X)=>{let ge=Wt($),Ie=M(new Ot({map:A(ge?u[$]:T.face($)),roughness:.55})),ce=o.marks.includes($)?O:ge?R:X%2?G:F,nt=ge?L.hwatu:o.blue&&o.blue($)?L.blue:L.red,mt=new Xe(ge?C:I,[Ie,nt,ce]);mt.castShadow=!0,mt.receiveShadow=!0,g.add(mt),V[$]=mt});let z=o.props?o.props():{},se=Object.keys(z),B={};se.forEach($=>{let X=Fr({trick:c.id,slot:$,...z[$],mark:(o.marks||[]).includes($)},M,A);g.add(X),B[$]=X});let ie=($,X)=>{$.position.set(X.x,X.y,X.z),$.rotation.set(X.rx,X.ry,X.rz),$.scale.setScalar(Math.max(1e-4,X.s*X.vis)),$.visible=X.vis>.001,$.userData.rope&&X.len&&($.userData.rope.scale.y=X.len/$.userData.ropeBase,$.userData.curLen=X.len),$.userData.curl?.(Number(X.closed||0),Wo(c.mode),0,c.id)},re=$=>V[$]||B[$],ne=o.labels.map($=>{let X=document.createElement("span");return X.className=`gl-label${$.plain?" plain":""}`,i.appendChild(X),{...$,el:X}}),Te=c.view,Y={...Gy,diag:{az:0,el:Math.min(1.09,c.angle*.78)}},oe={...Y[Te]},me={...Y[Te]},Ne=$=>{Object.assign(oe,Y[$]||Y.diag),n($)},he,Pe,je,Ce,We,ze=!matchMedia("(prefers-reduced-motion: reduce)").matches,K=s?1.8:1;function de(){r(je,Pe.length,ze)}function J(){he=Lr(o),Pe=o.plan(o),d.forEach($=>{let X=h(he,$);V[$].position.copy(X.pos),V[$].rotation.set(X.rotX,X.rotY,0)}),se.forEach($=>ie(B[$],he.props[$])),je=0,Ce=null,We=1400*K,Ne(Te),t(o.intro),de()}function Me($){$.say&&t($.say);let X={};d.forEach(dt=>{X[dt]={pos:V[dt].position.clone(),rotX:V[dt].rotation.x,rotY:V[dt].rotation.y}});let ge=null,Ie=Nr(he,$);Ie.view&&Ne(Ie.view),Ie.pivot==="cards"?(ge=new D,Ie.cards.forEach(dt=>ge.add(X[dt.id].pos)),ge.multiplyScalar(1/Ie.cards.length)):Ie.pivot&&(ge=Eu(o,he,Ie.pivot));let ce=Ie.dur*K,nt=Ie.cards.map(dt=>({...dt,m:V[dt.id],from:X[dt.id],to:h(he,dt.id),delay:(dt.delay||0)*K})),mt=(Ie.props||[]).map(dt=>{let Ft=B[dt.id],Ge=Ft.visible?1:0;return{...dt,g:Ft,delay:(dt.delay||0)*K,to:{...he.props[dt.id]},from:{x:Ft.position.x,y:Ft.position.y,z:Ft.position.z,rx:Ft.rotation.x,ry:Ft.rotation.y,rz:Ft.rotation.z,sv:Ft.scale.x*Ge,closed:Ft.userData.grip||0,len:Ft.userData.curLen}}}),Tn=new D;return{t:0,update(dt){let Ft=dt>=ce;return mt.forEach(Ge=>{let On=Oc((dt-Ge.delay)/ce);On<1&&(Ft=!1);let Lt=Tu(On),ft=(Fs,zr)=>Fs+(zr-Fs)*Lt,vn=ft(Ge.from.sv,Ge.to.s*Ge.to.vis),fi=!!Ge.g.userData.curl,Us=fi?Math.sin(2*Math.PI*Lt)*Math.sin(Math.PI*Lt):0,Ki=Oc(Ge.from.closed<Ge.to.closed?(On-.16)/.84:On/.83);ie(Ge.g,{x:ft(Ge.from.x,Ge.to.x),y:ft(Ge.from.y,Ge.to.y)+Math.sin(Math.PI*Lt)*(Ge.lift||(fi?.052:0)),z:ft(Ge.from.z,Ge.to.z),rx:ft(Ge.from.rx,Ge.to.rx)+Us*.17,ry:ft(Ge.from.ry,Ge.to.ry)+Us*.108,rz:ft(Ge.from.rz,Ge.to.rz),s:1,vis:vn,closed:Ge.from.closed+(Number(Ge.to.closed||0)-Ge.from.closed)*Ki,len:Ge.to.len?ft(Ge.from.len,Ge.to.len):void 0})}),nt.forEach(Ge=>{let On=Oc((dt-Ge.delay)/ce);On<1&&(Ft=!1);let Lt=Tu(On),ft=Ge.m;if(ge){let vn=Lt*Ie.delta;ft.position.copy(Au(Tn.copy(Ge.from.pos),ge,vn)),ft.position.y+=Math.sin(Math.PI*Lt)*(Ge.lift||0),ft.rotation.x=Ge.from.rotX+vn}else if(Ge.slideOut){let vn=Tn.copy(Ge.from.pos);if(vn.z+=Ge.slideOut,Lt<.4)ft.position.lerpVectors(Ge.from.pos,vn,Lt/.4);else{let fi=(Lt-.4)/.6;ft.position.lerpVectors(vn,Ge.to.pos,fi),ft.position.y+=Math.sin(Math.PI*fi)*(Ge.lift||0)}ft.rotation.x=Ge.from.rotX+(Ge.to.rotX-Ge.from.rotX)*Lt,ft.rotation.y=Ge.from.rotY+(Ge.to.rotY-Ge.from.rotY)*Lt}else ft.position.lerpVectors(Ge.from.pos,Ge.to.pos,Lt),ft.position.y+=Math.sin(Math.PI*Lt)*(Ge.lift||0),ft.position.z+=Math.sin(Math.PI*Lt)*(Ge.zArc||0),ft.rotation.x=Ge.from.rotX+(Ge.to.rotX-Ge.from.rotX)*Lt,ft.rotation.y=Ge.from.rotY+(Ge.to.rotY-Ge.from.rotY)*Lt,ft.rotation.z=Math.sin(Math.PI*Lt)*(Ge.tiltZ||0)}),Ft},finish(){mt.forEach(dt=>ie(dt.g,dt.to)),nt.forEach(dt=>{dt.m.position.copy(dt.to.pos),dt.m.rotation.set(dt.to.rotX,dt.to.rotY,0)})}}}function le($){if(ze){if(We>0){We-=$;return}Ce||(Ce=Me(Pe[je])),Ce.t+=$,Ce.update(Ce.t)&&(Ce.finish(),Ce=null,We=(Pe[je].gap??450)*K,je+=1,je>=Pe.length&&(ze=!1),de())}}function Oe($){let X=Math.max(0,Math.min(Pe.length,Math.trunc($)));for(ze=!1,he=Lr(o),Ce=null,je=0;je<X;)Nr(he,Pe[je++]);for(let ge of d){let Ie=h(he,ge);V[ge].position.copy(Ie.pos),V[ge].rotation.set(Ie.rotX,Ie.rotY,0)}for(let ge of se)ie(B[ge],he.props[ge]);We=0,t(Pe.slice(0,je).reverse().find(ge=>ge.say)?.say||o.intro),de(),ae(1e3),fe()}let Se=new D(...o.lookAt||[0,.12,0]),Ue=3.2,Je=1,Ze=1,N=1,ht=new Vn,Ke=new D,tt=new D,ye=new D,vt=new D,Le=0,$e=new D(0,1,0),E=new D,v=new D;function k($,X,ge,Ie){let ce=$.userData.rope;E.copy(X.position),E.x+=Ie,v.copy(ge.position),$.worldToLocal(E),$.worldToLocal(v),ce.position.lerpVectors(E,v,.5),v.sub(E),ce.scale.y=v.length()/$.userData.ropeBase,ce.quaternion.setFromUnitVectors($e,v.normalize())}function ae($){if(c.id==="coupled-pendulums"&&(k(B.sa,B.bar,B.a,-.4),k(B.sb,B.bar,B.b,.4)),c.id==="chevreul-pendulum"&&k(B.st,B.R,B.bob,0),c.id==="paddle-move")for(let ce of[B.b1,B.b2])ce.quaternion.copy(B.pen.quaternion);if(c.id==="one-hand-knot"||c.id==="self-knot"){let ce=B.rope||B.cloth;ce.rotation.set(0,0,Math.PI/2),ce.position.y=B.R.position.y-ce.userData.curLen/2}let X=Math.min(1,$*.005);me.az+=(oe.az-me.az)*X,me.el+=(oe.el-me.el)*X,tt.set(Math.cos(me.el)*Math.sin(me.az),Math.sin(me.el),Math.cos(me.el)*Math.cos(me.az)),ye.set(Math.cos(me.az),0,-Math.sin(me.az)),vt.crossVectors(tt,ye);let ge=Math.tan(y.fov*Math.PI/360)*.9,Ie=Ue;for(let ce of[...Object.values(V),...Object.values(B)])if(!(!ce.visible||ce.position.y<-.4)&&(ht.setFromObject(ce),!ht.isEmpty()))for(let nt=0;nt<8;nt++){Ke.set((nt&1?ht.min:ht.max).x,(nt&2?ht.min:ht.max).y,(nt&4?ht.min:ht.max).z).sub(Se);let mt=Math.max(Math.abs(Ke.dot(ye))/y.aspect,Math.abs(Ke.dot(vt)))/ge;Ie=Math.max(Ie,Ke.dot(tt)+mt)}Le=Math.max(Ie,Le+(Ie-Le)*X*.25),$>=999&&(Le=Ie),y.position.copy(Se).addScaledVector(tt,Le/Je),g.fog.near=Le/Je+1.5,g.fog.far=Le/Je+10,y.lookAt(Se)}let j=f.domElement,ue=null,ve=$=>{ue={x:$.clientX,y:$.clientY},j.setPointerCapture($.pointerId)},Q=$=>{ue&&(oe.az-=($.clientX-ue.x)*.009,oe.el=Math.min(1.5,Math.max(-.9,oe.el+($.clientY-ue.y)*.007)),n(""),ue={x:$.clientX,y:$.clientY})},ee=()=>{ue=null};j.addEventListener("pointerdown",ve),j.addEventListener("pointermove",Q),j.addEventListener("pointerup",ee),j.addEventListener("pointercancel",ee);function _e(){Ze=i.clientWidth||1,N=i.clientHeight||1,f.setSize(Ze,N,!1),y.aspect=Ze/N;let $=Math.tan(y.fov*Math.PI/360);Ue=Math.max(o.minR||2.4,(o.fit||1.02)/($*y.aspect),(o.fitV||0)/$),c.view==="top"&&(Ue=Math.max(Ue,(o.fitV||o.fit||1.02)*1.08/$)),g.fog.near=Ue+1.5,g.fog.far=Ue+9,y.updateProjectionMatrix(),he&&(ae(1e3),fe())}let P=new ResizeObserver(_e);P.observe(i),_e();let te=new D;function Z(){ne.forEach($=>{let X=re($.id);if($.el.hidden=!X.visible||X.position.y<-.3,$.el.hidden)return;let ge=(X.position.x<Se.x?1:-1)*($.plain?-1:1);te.copy(X.position),te.x+=ge*(B[$.id]?.16:(Wt($.id)?wu:bu)/2+.03),te.project(y);let Ie=(te.x*.5+.5)*Ze,ce=(-te.y*.5+.5)*N,nt=ge>0?`\u25C2 ${$.text}`:`${$.text} \u25B8`;$.el.textContent!==nt&&($.el.textContent=nt);let mt=Math.max(7,Math.min(Ze-$.el.offsetWidth-7,Ie-(ge>0?0:$.el.offsetWidth)));$.el.style.transform=`translate(${mt.toFixed(1)}px, ${Math.max(18,Math.min(N-18,ce)).toFixed(1)}px) translateY(-50%)`})}function fe(){f.render(g,y),Z()}let pe=performance.now(),xe=0;function He($){let X=Math.min(64,$-pe);if(pe=$,ze||Math.abs(oe.az-me.az)+Math.abs(oe.el-me.el)>1e-4){let ge=ze&&We<=0;le(X),(ge||Math.abs(oe.az-me.az)+Math.abs(oe.el-me.el)>1e-5)&&(ae(X),fe())}xe=requestAnimationFrame(He)}return J(),ae(1e3),fe(),xe=requestAnimationFrame(He),{advance($){for(let X=$;X>0;X-=32)le(Math.min(32,X));ae(1e3),fe()},get position(){return{index:je,total:Pe.length}},get canvas(){return j},seek:Oe,setView:Ne,setZoom($){Je=Math.max(.75,Math.min(2.5,$)),ae(1e3),fe()},setSlow($){K=$?1.8:1},toggle(){return je===Pe.length&&J(),ze=!ze,de(),ze},restart(){ze=!0,J(),ae(1e3),fe()},destroy(){cancelAnimationFrame(xe),P.disconnect(),j.removeEventListener("pointerdown",ve),j.removeEventListener("pointermove",Q),j.removeEventListener("pointerup",ee),j.removeEventListener("pointercancel",ee),w.forEach($=>$.dispose()),m.shadow.dispose(),f.dispose(),f.forceContextLoss(),ne.forEach($=>$.el.remove()),j.remove()}}}export{Ri as SCENARIOS,Hy as createPerformance,HS as mount,Wy as run,zS as simulate,BS as studyTip,kS as viewsOf};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
