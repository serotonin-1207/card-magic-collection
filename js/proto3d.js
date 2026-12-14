var Kc=0,hl=1,Qc=2;var wi=1,jc=2,ns=3,ui=0,en=1,tn=2,Ti=0,is=1,ul=2,dl=3,fl=4,eh=5;var Ei=100,th=101,nh=102,ih=103,sh=104,rh=200,ah=201,oh=202,lh=203,pl=204,ml=205,ch=206,hh=207,uh=208,dh=209,fh=210,ph=211,mh=212,gh=213,_h=214,zr=0,kr=1,Hr=2,Xi=3,Gr=4,Vr=5,Wr=6,Xr=7,gl=0,xh=1,yh=2,Ln=0,_l=1,xl=2,yl=3,vl=4,Sl=5,Ml=6,bl=7;var wl=300,Ai=301,ss=302,Ta=303,Ea=304,$r=1e3,An=1001,Yr=1002,Ft=1003,vh=1004;var Ks=1005;var Kt=1006,Aa=1007;var Yn=1008;var rn=1009,Tl=1010,El=1011,rs=1012,Ca=1013,Mn=1014,bn=1015,wn=1016,Ra=1017,Pa=1018,Ci=1020,Al=35902,Cl=35899,Rl=1021,Pl=1022,Tn=1023,Vn=1026,qn=1027,Il=1028,Ia=1029,di=1030,La=1031;var Da=1033,Qs=33776,js=33777,er=33778,tr=33779,Na=35840,Ua=35841,Fa=35842,Oa=35843,Ba=36196,za=37492,ka=37496,Ha=37488,Ga=37489,nr=37490,Va=37491,Wa=37808,Xa=37809,$a=37810,Ya=37811,qa=37812,Ja=37813,Za=37814,Ka=37815,Qa=37816,ja=37817,eo=37818,to=37819,no=37820,io=37821,so=36492,ro=36494,ao=36495,oo=36283,lo=36284,ir=36285,co=36286;var vs=2300,qr=2301,Or=2302,jo=2303,el=2400,tl=2401,nl=2402;var Sh=3200;var ho=0,Mh=1,Jn="",Jt="srgb",Ss="srgb-linear",Ms="linear",lt="srgb";var Br=7680;var bh=519,wh=512,Th=513,Eh=514,Ll=515,Ah=516,Ch=517,Dl=518,Nl=519,Rh=35044;var Ul="300 es",mn=2e3,$i=2001;function ud(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function dd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ph(){let i=bs("canvas");return i.style.display="block",i}var Mc={},Yi=null;function Fl(...i){let e="THREE."+i.shift();Yi?Yi("log",e,...i):console.log(e,...i)}function Ih(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=Ih(i);let e="THREE."+i.shift();if(Yi)Yi("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ke(...i){i=Ih(i);let e="THREE."+i.shift();if(Yi)Yi("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _s(...i){let e=i.join(" ");e in Mc||(Mc[e]=!0,ze(...i))}function Lh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Dh={[zr]:zr,[Hr]:Wr,[Gr]:Gr,[Xi]:Vr,[kr]:kr,[Wr]:Hr,[Xr]:Xr,[Vr]:Xi},Rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Co=Math.PI/180,Jr=180/Math.PI;function as(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function fd(i,e){return(i%e+e)%e}function Ro(i,e,t){return(1-t)*i+t*e}function Nh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ol(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pd(i,e){if(e.constructor===Float32Array)return i;let t=Ol(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function md(i,e){if(e.constructor===Float32Array)return i;let t=Ol(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Vl=class Vl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vl.prototype.isVector2=!0;var Se=Vl,Pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==m||h!==g){let f=l*d+c*m+h*g+u*v;f<0&&(d=-d,m=-m,g=-g,v=-v,f=-f);let p=1-o;if(f<.9995){let S=Math.acos(f),T=Math.sin(S);p=Math.sin(p*S)/T,o=Math.sin(o*S)/T,l=l*p+d*o,c=c*p+m*o,h=h*p+g*o,u=u*p+v*o}else{l=l*p+d*o,c=c*p+m*o,h=h*p+g*o,u=u*p+v*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*m-c*d,e[t+1]=l*g+h*d+c*u-o*m,e[t+2]=c*g+h*m+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wl=class Wl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Po.copy(this).projectOnVector(e),this.sub(Po)}reflect(e){return this.sub(Po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wl.prototype.isVector3=!0;var U=Wl,Po=new U,bc=new Pn,Xl=class Xl{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],v=s[0],f=s[3],p=s[6],S=s[1],T=s[4],M=s[7],A=s[2],E=s[5],_=s[8];return r[0]=a*v+o*S+l*A,r[3]=a*f+o*T+l*E,r[6]=a*p+o*M+l*_,r[1]=c*v+h*S+u*A,r[4]=c*f+h*T+u*E,r[7]=c*p+h*M+u*_,r[2]=d*v+m*S+g*A,r[5]=d*f+m*T+g*E,r[8]=d*p+m*M+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,m=c*r-a*l,g=t*u+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return _s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Io.makeScale(e,t)),this}rotate(e){return _s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Io.makeRotation(-e)),this}translate(e,t){return _s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Io.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xl.prototype.isMatrix3=!0;var Ge=Xl,Io=new Ge,wc=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gd(){let i={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?Ms:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ss]:{primaries:e,whitePoint:n,transfer:Ms,toXYZ:wc,fromXYZ:Tc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:wc,fromXYZ:Tc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),i}var it=gd();function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ii,Zr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ii===void 0&&(Ii=bs("canvas")),Ii.width=e.width,Ii.height=e.height;let s=Ii.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ii}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gn(t[n]/255)*255):t[n]=Gn(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_d=0,qi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Lo(s[a].image)):r.push(Lo(s[a]))}else r=Lo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var xd=0,Do=new U,Qt=class i extends Rn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=An,s=An,r=Kt,a=Yn,o=Tn,l=rn,c=i.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=as(),this.name="",this.source=new qi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Do).x}get height(){return this.source.getSize(Do).y}get depth(){return this.source.getSize(Do).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $r:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case Yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $r:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case Yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=wl;Qt.DEFAULT_ANISOTROPY=1;var $l=class $l{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],v=l[2],f=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(m+1)/2,A=(p+1)/2,E=(h+d)/4,_=(u+v)/4,b=(g+f)/4;return T>M&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=_/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=b/r),this.set(n,s,r,t),this}let S=Math.sqrt((f-g)*(f-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(f-g)/S,this.y=(u-v)/S,this.z=(d-h)/S,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$l.prototype.isVector4=!0;var Mt=$l,Kr=class extends Rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Kr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ws=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qr=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wa=class wa{constructor(e,t,n,s,r,a,o,l,c,h,u,d,m,g,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,m,g,v,f)}set(e,t,n,s,r,a,o,l,c,h,u,d,m,g,v,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=m,p[7]=g,p[11]=v,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Li.setFromMatrixColumn(e,0).length(),r=1/Li.setFromMatrixColumn(e,1).length(),a=1/Li.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,m=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,m=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,m=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,m=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-m,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,m=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,m=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yd,e,vd)}lookAt(e,t,n){let s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),jn.crossVectors(n,an),jn.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),jn.crossVectors(n,an)),jn.normalize(),mr.crossVectors(an,jn),s[0]=jn.x,s[4]=mr.x,s[8]=an.x,s[1]=jn.y,s[5]=mr.y,s[9]=an.y,s[2]=jn.z,s[6]=mr.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],v=n[6],f=n[10],p=n[14],S=n[3],T=n[7],M=n[11],A=n[15],E=s[0],_=s[4],b=s[8],N=s[12],R=s[1],D=s[5],O=s[9],V=s[13],P=s[2],H=s[6],Z=s[10],G=s[14],se=s[3],$=s[7],j=s[11],te=s[15];return r[0]=a*E+o*R+l*P+c*se,r[4]=a*_+o*D+l*H+c*$,r[8]=a*b+o*O+l*Z+c*j,r[12]=a*N+o*V+l*G+c*te,r[1]=h*E+u*R+d*P+m*se,r[5]=h*_+u*D+d*H+m*$,r[9]=h*b+u*O+d*Z+m*j,r[13]=h*N+u*V+d*G+m*te,r[2]=g*E+v*R+f*P+p*se,r[6]=g*_+v*D+f*H+p*$,r[10]=g*b+v*O+f*Z+p*j,r[14]=g*N+v*V+f*G+p*te,r[3]=S*E+T*R+M*P+A*se,r[7]=S*_+T*D+M*H+A*$,r[11]=S*b+T*O+M*Z+A*j,r[15]=S*N+T*V+M*G+A*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],m=e[14],g=e[3],v=e[7],f=e[11],p=e[15],S=l*m-c*d,T=o*m-c*u,M=o*d-l*u,A=a*m-c*h,E=a*d-l*h,_=a*u-o*h;return t*(v*S-f*T+p*M)-n*(g*S-f*A+p*E)+s*(g*T-v*A+p*_)-r*(g*M-v*E+f*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],m=e[11],g=e[12],v=e[13],f=e[14],p=e[15],S=t*o-n*a,T=t*l-s*a,M=t*c-r*a,A=n*l-s*o,E=n*c-r*o,_=s*c-r*l,b=h*v-u*g,N=h*f-d*g,R=h*p-m*g,D=u*f-d*v,O=u*p-m*v,V=d*p-m*f,P=S*V-T*O+M*D+A*R-E*N+_*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/P;return e[0]=(o*V-l*O+c*D)*H,e[1]=(s*O-n*V-r*D)*H,e[2]=(v*_-f*E+p*A)*H,e[3]=(d*E-u*_-m*A)*H,e[4]=(l*R-a*V-c*N)*H,e[5]=(t*V-s*R+r*N)*H,e[6]=(f*M-g*_-p*T)*H,e[7]=(h*_-d*M+m*T)*H,e[8]=(a*O-o*R+c*b)*H,e[9]=(n*R-t*O-r*b)*H,e[10]=(g*E-v*M+p*S)*H,e[11]=(u*M-h*E-m*S)*H,e[12]=(o*N-a*D-l*b)*H,e[13]=(t*D-n*N+s*b)*H,e[14]=(v*T-g*A-f*S)*H,e[15]=(h*A-u*T+d*S)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,m=r*h,g=r*u,v=a*h,f=a*u,p=o*u,S=l*c,T=l*h,M=l*u,A=n.x,E=n.y,_=n.z;return s[0]=(1-(v+p))*A,s[1]=(m+M)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(m-M)*E,s[5]=(1-(d+p))*E,s[6]=(f+S)*E,s[7]=0,s[8]=(g+T)*_,s[9]=(f-S)*_,s[10]=(1-(d+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Li.set(s[0],s[1],s[2]).length(),o=Li.set(s[4],s[5],s[6]).length(),l=Li.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xn.copy(this);let c=1/a,h=1/o,u=1/l;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,t.setFromRotationMatrix(xn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=mn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),m=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===mn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===$i)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=mn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),m=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===mn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===$i)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};wa.prototype.isMatrix4=!0;var vt=wa,Li=new U,xn=new vt,yd=new U(0,0,0),vd=new U(1,1,1),jn=new U,mr=new U,an=new U,Ec=new vt,Ac=new Pn,Wn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ec.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ec,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ac.setFromEuler(this),this.setFromQuaternion(Ac,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sd=0,Cc=new U,Di=new Pn,On=new vt,gr=new U,ds=new U,Md=new U,bd=new Pn,Rc=new U(1,0,0),Pc=new U(0,1,0),Ic=new U(0,0,1),Lc={type:"added"},wd={type:"removed"},Ni={type:"childadded",child:null},No={type:"childremoved",child:null},Wt=class i extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Wn,n=new Pn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new Ge}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(Rc,e)}rotateY(e){return this.rotateOnAxis(Pc,e)}rotateZ(e){return this.rotateOnAxis(Ic,e)}translateOnAxis(e,t){return Cc.copy(e).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rc,e)}translateY(e){return this.translateOnAxis(Pc,e)}translateZ(e){return this.translateOnAxis(Ic,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(ds,gr,this.up):On.lookAt(gr,ds,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(On),this.quaternion.premultiply(Di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lc),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wd),No.child=e,this.dispatchEvent(No),No.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lc),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,Md),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,bd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Wt.DEFAULT_UP=new U(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Td={type:"move"},Ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,n),p=this._getHandJoint(c,v);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Td)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},_r={h:0,s:0,l:0};function Uo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=fd(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Uo(a,r,e+1/3),this.g=Uo(a,r,e),this.b=Uo(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=Uh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return it.workingToColorSpace(Vt.copy(this),e),Math.round(et(Vt.r*255,0,255))*65536+Math.round(et(Vt.g*255,0,255))*256+Math.round(et(Vt.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,s=Vt.g,r=Vt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Jt){it.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,s=Vt.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(_r);let n=Ro(ei.h,_r.h,t),s=Ro(ei.s,_r.s,t),r=Ro(ei.l,_r.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new Ze;Ze.NAMES=Uh;var Es=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},As=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yn=new U,Bn=new U,Fo=new U,zn=new U,Ui=new U,Fi=new U,Dc=new U,Oo=new U,Bo=new U,zo=new U,ko=new Mt,Ho=new Mt,Go=new Mt,si=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yn.subVectors(e,t),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yn.subVectors(s,t),Bn.subVectors(n,t),Fo.subVectors(e,t);let a=yn.dot(yn),o=yn.dot(Bn),l=yn.dot(Fo),c=Bn.dot(Bn),h=Bn.dot(Fo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ko.setScalar(0),Ho.setScalar(0),Go.setScalar(0),ko.fromBufferAttribute(e,t),Ho.fromBufferAttribute(e,n),Go.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ko,r.x),a.addScaledVector(Ho,r.y),a.addScaledVector(Go,r.z),a}static isFrontFacing(e,t,n,s){return yn.subVectors(n,t),Bn.subVectors(e,t),yn.cross(Bn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),yn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ui.subVectors(s,n),Fi.subVectors(r,n),Oo.subVectors(e,n);let l=Ui.dot(Oo),c=Fi.dot(Oo);if(l<=0&&c<=0)return t.copy(n);Bo.subVectors(e,s);let h=Ui.dot(Bo),u=Fi.dot(Bo);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ui,a);zo.subVectors(e,r);let m=Ui.dot(zo),g=Fi.dot(zo);if(g>=0&&m<=g)return t.copy(r);let v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Fi,o);let f=h*g-m*u;if(f<=0&&u-h>=0&&m-g>=0)return Dc.subVectors(r,s),o=(u-h)/(u-h+(m-g)),t.copy(s).addScaledVector(Dc,o);let p=1/(f+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(Ui,a).addScaledVector(Fi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ri=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(e.matrixWorld),this.union(xr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fs),yr.subVectors(this.max,fs),Oi.subVectors(e.a,fs),Bi.subVectors(e.b,fs),zi.subVectors(e.c,fs),ti.subVectors(Bi,Oi),ni.subVectors(zi,Bi),gi.subVectors(Oi,zi);let t=[0,-ti.z,ti.y,0,-ni.z,ni.y,0,-gi.z,gi.y,ti.z,0,-ti.x,ni.z,0,-ni.x,gi.z,0,-gi.x,-ti.y,ti.x,0,-ni.y,ni.x,0,-gi.y,gi.x,0];return!Vo(t,Oi,Bi,zi,yr)||(t=[1,0,0,0,1,0,0,0,1],!Vo(t,Oi,Bi,zi,yr))?!1:(vr.crossVectors(ti,ni),t=[vr.x,vr.y,vr.z],Vo(t,Oi,Bi,zi,yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},kn=[new U,new U,new U,new U,new U,new U,new U,new U],vn=new U,xr=new ri,Oi=new U,Bi=new U,zi=new U,ti=new U,ni=new U,gi=new U,fs=new U,yr=new U,vr=new U,_i=new U;function Vo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_i.fromArray(i,r);let o=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),l=e.dot(_i),c=t.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Rt=new U,Sr=new Se,Ed=0,Cn=class extends Rn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ed++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rh,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=e!==void 0?Ol(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXY(t,Sr.x,Sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):md(e,this.array)}};var Cs=class extends Cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Rs=class extends Cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends Cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ad=new ri,ps=new U,Wo=new U,Zi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ad.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);let t=ps.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ps,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(Wo)),this.expandByPoint(ps.copy(e.center).sub(Wo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cd=0,pn=new vt,Xo=new Wt,ki=new U,on=new ri,ms=new ri,Ut=new U,sn=class i extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ud(e)?Rs:Cs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return Xo.lookAt(e),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(on.min,ms.min),on.expandByPoint(Ut),Ut.addVectors(on.max,ms.max),on.expandByPoint(Ut)):(on.expandByPoint(ms.min),on.expandByPoint(ms.max))}on.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ut.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ut));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ut.fromBufferAttribute(o,c),l&&(ki.fromBufferAttribute(e,c),Ut.add(ki)),s=Math.max(s,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new U,l[N]=new U;let h=new U,u=new U,d=new U,m=new Se,g=new Se,v=new Se,f=new U,p=new U;function S(N,R,D){c[N]=c[R]=c[D]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),m.fromBufferAttribute(r,N),g.fromBufferAttribute(r,R),v.fromBufferAttribute(r,D),u.sub(h),d.sub(h),g.sub(m),v.sub(m);let O=1/(g.x*v.y-v.x*g.y);isFinite(O)&&(f.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(O),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(O),o[N].add(f),o[R].add(f),o[D].add(f),l[N].add(p),l[R].add(p),l[D].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let N=0,R=T.length;N<R;++N){let D=T[N],O=D.start,V=D.count;for(let P=O,H=O+V;P<H;P+=3)S(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new U,A=new U,E=new U,_=new U;function b(N){E.fromBufferAttribute(s,N),_.copy(E);let R=o[N];M.copy(R),M.sub(E.multiplyScalar(E.dot(R))).normalize(),A.crossVectors(_,R);let O=A.dot(l[N])<0?-1:1;a.setXYZW(N,M.x,M.y,M.z,O)}for(let N=0,R=n.count;N<R;++N)c[N]&&b(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),m=0,g=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[m++]}return new Cn(d,h,u)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=e(d,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $o=new U,Rd=new U,Pd=new Ge,Sn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$o.subVectors(n,t).cross(Rd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta($o),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pd.getNormalMatrix(e),s=this.coplanarPoint($o).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Id=0,ai=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=as(),this.name="",this.type="Material",this.blending=is,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pl,this.blendDst=ml,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Sn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hn=new U,Yo=new U,Mr=new U,br=new U,jr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Yo.copy(e).add(t).multiplyScalar(.5),Mr.copy(t).sub(e).normalize(),br.copy(this.origin).sub(Yo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Mr),o=br.dot(this.direction),l=-br.dot(Mr),c=br.lengthSq(),h=Math.abs(1-a*a),u,d,m,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Yo).addScaledVector(Mr,d),m}intersectSphere(e,t){if(e.radius<0)return null;Hn.subVectors(e.center,this.origin);let n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,m=e.z-a.z,g=t.x-a.x,v=t.y-a.y,f=t.z-a.z,p=n.x-a.x,S=n.y-a.y,T=n.z-a.z,M=Math.abs(l),A=Math.abs(c),E=Math.abs(h),_,b,N,R,D,O,V,P,H,Z,G,se;if(M>=A&&M>=E?(N=l,O=u,H=g,se=p,l>=0?(_=c,b=h,R=d,D=m,V=v,P=f,Z=S,G=T):(_=h,b=c,R=m,D=d,V=f,P=v,Z=T,G=S)):A>=E?(N=c,O=d,H=v,se=S,c>=0?(_=h,b=l,R=m,D=u,V=f,P=g,Z=T,G=p):(_=l,b=h,R=u,D=m,V=g,P=f,Z=p,G=T)):(N=h,O=m,H=f,se=T,h>=0?(_=l,b=c,R=u,D=d,V=g,P=v,Z=p,G=S):(_=c,b=l,R=d,D=u,V=v,P=g,Z=S,G=p)),N===0)return null;let $=_/N,j=b/N,te=1/N,we=R-$*O,Ne=D-j*O,K=V-$*H,fe=P-j*H,Ee=Z-$*se,De=G-j*se,_e=Ee*fe-De*K,Ue=we*De-Ne*Ee,pt=K*Ne-fe*we;if(s){if(_e<0||Ue<0||pt<0)return null}else if((_e<0||Ue<0||pt<0)&&(_e>0||Ue>0||pt>0))return null;let Oe=_e+Ue+pt;if(Oe===0)return null;let Ve=te*(_e*O+Ue*H+pt*se);return(Oe>0?Ve<0:Ve>0)?null:this.at(Ve/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ea=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nc=new vt,xi=new jr,wr=new Zi,Uc=new U,Tr=new U,Er=new U,Ar=new U,qo=new U,Cr=new U,Fc=new U,Rr=new U,je=class extends Wt{constructor(e=new sn,t=new ea){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Cr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(qo.fromBufferAttribute(u,e),a?Cr.addScaledVector(qo,h):Cr.addScaledVector(qo.sub(t),h))}t.add(Cr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(wr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(wr,Uc)===null||xi.origin.distanceToSquared(Uc)>(e.far-e.near)**2))&&(Nc.copy(r).invert(),xi.copy(e.ray).applyMatrix4(Nc),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let f=d[g],p=a[f.materialIndex],S=Math.max(f.start,m.start),T=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let M=S,A=T;M<A;M+=3){let E=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);s=Pr(this,p,e,n,c,h,u,E,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let f=g,p=v;f<p;f+=3){let S=o.getX(f),T=o.getX(f+1),M=o.getX(f+2);s=Pr(this,a,e,n,c,h,u,S,T,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let f=d[g],p=a[f.materialIndex],S=Math.max(f.start,m.start),T=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let M=S,A=T;M<A;M+=3){let E=M,_=M+1,b=M+2;s=Pr(this,p,e,n,c,h,u,E,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let f=g,p=v;f<p;f+=3){let S=f,T=f+1,M=f+2;s=Pr(this,a,e,n,c,h,u,S,T,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Ld(i,e,t,n,s,r,a,o){let l;if(e.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ui,o),l===null)return null;Rr.copy(o),Rr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Rr);return c<t.near||c>t.far?null:{distance:c,point:Rr.clone(),object:i}}function Pr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Tr),i.getVertexPosition(l,Er),i.getVertexPosition(c,Ar);let h=Ld(i,e,t,n,Tr,Er,Ar,Fc);if(h){let u=new U;si.getBarycoord(Fc,Tr,Er,Ar,u),s&&(h.uv=si.getInterpolatedAttribute(s,o,l,c,u,new Se)),r&&(h.uv1=si.getInterpolatedAttribute(r,o,l,c,u,new Se)),a&&(h.normal=si.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};si.getNormal(Tr,Er,Ar,d.normal),h.face=d,h.barycoord=u}return h}var ta=class extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ft,h=Ft,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=new Zi,Dd=new Se(.5,.5),Ir=new U,oi=class{constructor(e=new Sn,t=new Sn,n=new Sn,s=new Sn,r=new Sn,a=new Sn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],m=r[7],g=r[8],v=r[9],f=r[10],p=r[11],S=r[12],T=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,m-h,p-g,A-S).normalize(),s[1].setComponents(c+a,m+h,p+g,A+S).normalize(),s[2].setComponents(c+o,m+u,p+v,A+T).normalize(),s[3].setComponents(c-o,m-u,p-v,A-T).normalize(),n)s[4].setComponents(l,d,f,M).normalize(),s[5].setComponents(c-l,m-d,p-f,A-M).normalize();else if(s[4].setComponents(c-l,m-d,p-f,A-M).normalize(),t===mn)s[5].setComponents(c+l,m+d,p+f,A+M).normalize();else if(t===$i)s[5].setComponents(l,d,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){yi.center.set(0,0,0);let t=Dd.distanceTo(e.center);return yi.radius=.7071067811865476+t,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ir.x=s.normal.x>0?e.max.x:e.min.x,Ir.y=s.normal.y>0?e.max.y:e.min.y,Ir.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Oc=new vt,na=class i{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Oc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new oi),n[s].setFromProjectionMatrix(Oc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new oi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ps=class extends Qt{constructor(e=[],t=Ai,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Is=class extends Qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xn=class extends Qt{constructor(e,t,n=Mn,s,r,a,o=Ft,l=Ft,c,h=Vn,u=1){if(h!==Vn&&h!==qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ls=class extends Xn{constructor(e,t=Mn,n=Ai,s,r,a=Ft,o=Ft,l,c=Vn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ds=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gn=class i extends sn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(u,2));function g(v,f,p,S,T,M,A,E,_,b,N){let R=M/_,D=A/b,O=M/2,V=A/2,P=E/2,H=_+1,Z=b+1,G=0,se=0,$=new U;for(let j=0;j<Z;j++){let te=j*D-V;for(let we=0;we<H;we++){let Ne=we*R-O;$[v]=Ne*S,$[f]=te*T,$[p]=P,c.push($.x,$.y,$.z),$[v]=0,$[f]=0,$[p]=E>0?1:-1,h.push($.x,$.y,$.z),u.push(we/_),u.push(1-j/b),G+=1}}for(let j=0;j<b;j++)for(let te=0;te<_;te++){let we=d+te+H*j,Ne=d+te+H*(j+1),K=d+(te+1)+H*(j+1),fe=d+(te+1)+H*j;l.push(we,Ne,fe),l.push(Ne,K,fe),se+=6}o.addGroup(m,se,N),m+=se,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},$n=class i extends sn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,m=2*u+d,g=n*2+r,v=s+1,f=new U,p=new U;for(let S=0;S<=g;S++){let T=0,M=0,A=0,E=0;if(S<=n){let N=S/n,R=N*Math.PI/2;M=-h-e*Math.cos(R),A=e*Math.sin(R),E=-e*Math.cos(R),T=N*u}else if(S<=n+r){let N=(S-n)/r;M=-h+N*t,A=e,E=0,T=u+N*d}else{let N=(S-n-r)/n,R=N*Math.PI/2;M=h+e*Math.sin(R),A=e*Math.cos(R),E=e*Math.sin(R),T=u+d+N*u}let _=Math.max(0,Math.min(1,T/m)),b=0;S===0?b=.5/s:S===g&&(b=-.5/s);for(let N=0;N<=s;N++){let R=N/s,D=R*Math.PI*2,O=Math.sin(D),V=Math.cos(D);p.x=-A*V,p.y=M,p.z=A*O,o.push(p.x,p.y,p.z),f.set(-A*V,E,A*O),f.normalize(),l.push(f.x,f.y,f.z),c.push(R+b,_)}if(S>0){let N=(S-1)*v;for(let R=0;R<s;R++){let D=N+R,O=N+R+1,V=S*v+R,P=S*v+R+1;a.push(D,O,V),a.push(O,P,V)}}}this.setIndex(a),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Si=class i extends sn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new Se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let m=n+u/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(o,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hn=class i extends sn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],g=0,v=[],f=n/2,p=0;S(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(m,2));function S(){let M=new U,A=new U,E=0,_=(t-e)/n;for(let b=0;b<=r;b++){let N=[],R=b/r,D=R*(t-e)+e;for(let O=0;O<=s;O++){let V=O/s,P=V*l+o,H=Math.sin(P),Z=Math.cos(P);A.x=D*H,A.y=-R*n+f,A.z=D*Z,u.push(A.x,A.y,A.z),M.set(H,_,Z).normalize(),d.push(M.x,M.y,M.z),m.push(V,1-R),N.push(g++)}v.push(N)}for(let b=0;b<s;b++)for(let N=0;N<r;N++){let R=v[N][b],D=v[N+1][b],O=v[N+1][b+1],V=v[N][b+1];(e>0||N!==0)&&(h.push(R,D,V),E+=3),(t>0||N!==r-1)&&(h.push(D,O,V),E+=3)}c.addGroup(p,E,0),p+=E}function T(M){let A=g,E=new Se,_=new U,b=0,N=M===!0?e:t,R=M===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,f*R,0),d.push(0,R,0),m.push(.5,.5),g++;let D=g;for(let O=0;O<=s;O++){let P=O/s*l+o,H=Math.cos(P),Z=Math.sin(P);_.x=N*Z,_.y=f*R,_.z=N*H,u.push(_.x,_.y,_.z),d.push(0,R,0),E.x=H*.5+.5,E.y=Z*.5*R+.5,m.push(E.x,E.y),g++}for(let O=0;O<s;O++){let V=A+O,P=D+O;M===!0?h.push(P,P+1,V):h.push(P+1,P,V),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ns=class i extends hn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,m=(a-h)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Se:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new vt;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(et(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(et(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ki=class extends un{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*u+this.aX,c=d*u+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ia=class extends Ki{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,m*=h,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Bc=new U,zc=new U,Jo=new Bl,Zo=new Bl,Ko=new Bl,sa=class extends un{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(zc.subVectors(s[0],s[1]).add(s[0]),c=zc);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Bc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),m),v=Math.pow(u.distanceToSquared(d),m),f=Math.pow(d.distanceToSquared(h),m);v<1e-4&&(v=1),g<1e-4&&(g=v),f<1e-4&&(f=v),Jo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,f),Zo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,f),Ko.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,f)}else this.curveType==="catmullrom"&&(Jo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Zo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ko.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Jo.calc(l),Zo.calc(l),Ko.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function kc(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Nd(i,e){let t=1-i;return t*t*e}function Ud(i,e){return 2*(1-i)*i*e}function Fd(i,e){return i*i*e}function xs(i,e,t,n){return Nd(i,e)+Ud(i,t)+Fd(i,n)}function Od(i,e){let t=1-i;return t*t*t*e}function Bd(i,e){let t=1-i;return 3*t*t*i*e}function zd(i,e){return 3*(1-i)*i*i*e}function kd(i,e){return i*i*i*e}function ys(i,e,t,n,s){return Od(i,e)+Bd(i,t)+zd(i,n)+kd(i,s)}var Us=class extends un{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ys(e,s.x,r.x,a.x,o.x),ys(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ra=class extends un{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ys(e,s.x,r.x,a.x,o.x),ys(e,s.y,r.y,a.y,o.y),ys(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fs=class extends un{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends un{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Os=class extends un{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xs(e,s.x,r.x,a.x),xs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oa=class extends un{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xs(e,s.x,r.x,a.x),xs(e,s.y,r.y,a.y),xs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bs=class extends un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(kc(o,l.x,c.x,h.x,u.x),kc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},il=Object.freeze({__proto__:null,ArcCurve:ia,CatmullRomCurve3:sa,CubicBezierCurve:Us,CubicBezierCurve3:ra,EllipseCurve:Ki,LineCurve:Fs,LineCurve3:aa,QuadraticBezierCurve:Os,QuadraticBezierCurve3:oa,SplineCurve:Bs}),la=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new il[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new il[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},zs=class extends la{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Fs(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Os(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Us(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Bs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ki(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qi=class extends zs{constructor(e){super(e),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new zs().fromJSON(s))}return this}};function Hd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Fh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=$d(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let m=i[d],g=i[d+1];m<o&&(o=m),g<l&&(l=g),m>h&&(h=m),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ks(r,a,t,o,l,c,0),a}function Fh(i,e,t,n,s){let r;if(s===sf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Hc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Hc(a/n|0,i[a],i[a+1],r);return r&&ji(r,r.next)&&(Gs(r),r=r.next),r}function Mi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ji(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Gs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ks(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Kd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Vd(i,n,s,r):Gd(i)){e.push(l.i,i.i,c.i),Gs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Wd(Mi(i),e),ks(i,e,t,n,s,r,2)):a===2&&Xd(i,e,t,n,s,r):ks(Mi(i),e,t,n,s,r,1);break}}}function Gd(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),m=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=m&&gs(s,o,r,l,a,c,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Tt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,m=Math.min(o,l,c),g=Math.min(h,u,d),v=Math.max(o,l,c),f=Math.max(h,u,d),p=sl(m,g,e,t,n),S=sl(v,f,e,t,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=p&&M&&M.z<=S;){if(T.x>=m&&T.x<=v&&T.y>=g&&T.y<=f&&T!==s&&T!==a&&gs(o,h,l,u,c,d,T.x,T.y)&&Tt(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=m&&M.x<=v&&M.y>=g&&M.y<=f&&M!==s&&M!==a&&gs(o,h,l,u,c,d,M.x,M.y)&&Tt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=p;){if(T.x>=m&&T.x<=v&&T.y>=g&&T.y<=f&&T!==s&&T!==a&&gs(o,h,l,u,c,d,T.x,T.y)&&Tt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=S;){if(M.x>=m&&M.x<=v&&M.y>=g&&M.y<=f&&M!==s&&M!==a&&gs(o,h,l,u,c,d,M.x,M.y)&&Tt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Wd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ji(n,s)&&Bh(n,t,t.next,s)&&Hs(n,s)&&Hs(s,n)&&(e.push(n.i,t.i,s.i),Gs(t),Gs(t.next),t=i=s),t=t.next}while(t!==i);return Mi(t)}function Xd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ef(a,o)){let l=zh(a,o);a=Mi(a,a.next),l=Mi(l,l.next),ks(a,e,t,n,s,r,0),ks(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function $d(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Fh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(jd(c))}s.sort(Yd);for(let r=0;r<s.length;r++)t=qd(s[r],t);return t}function Yd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function qd(i,e){let t=Jd(i,e);if(!t)return e;let n=zh(t,i);return Mi(n,n.next),Mi(t,t.next)}function Jd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ji(i,t))return t;do{if(ji(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Oh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Hs(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Zd(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Zd(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function Kd(i,e,t,n){let s=i;do s.z===0&&(s.z=sl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qd(s)}function Qd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function sl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function jd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Oh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function gs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Oh(i,e,t,n,s,r,a,o)}function ef(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!tf(i,e)&&(Hs(i,e)&&Hs(e,i)&&nf(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||ji(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ji(i,e){return i.x===e.x&&i.y===e.y}function Bh(i,e,t,n){let s=Dr(Tt(i,e,t)),r=Dr(Tt(i,e,n)),a=Dr(Tt(t,n,i)),o=Dr(Tt(t,n,e));return!!(s!==r&&a!==o||s===0&&Lr(i,t,e)||r===0&&Lr(i,n,e)||a===0&&Lr(t,i,n)||o===0&&Lr(t,e,n))}function Lr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Dr(i){return i>0?1:i<0?-1:0}function tf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Hs(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function nf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zh(i,e){let t=rl(i.i,i.x,i.y),n=rl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hc(i,e,t,n){let s=rl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Gs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var al=class{static triangulate(e,t,n=2){return Hd(e,t,n)}},vi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Gc(e),Vc(n,e);let a=e.length;t.forEach(Gc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Vc(n,t[l]);let o=al.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Gc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Vs=class i extends sn{constructor(e=new Qi([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:rf,T,M=!1,A,E,_,b;if(p){T=p.getSpacedPoints(h),M=!0,d=!1;let ee=p.isCatmullRomCurve3?p.closed:!1;A=p.computeFrenetFrames(h,ee),E=new U,_=new U,b=new U}d||(f=0,m=0,g=0,v=0);let N=o.extractPoints(c),R=N.shape,D=N.holes;if(!vi.isClockWise(R)){R=R.reverse();for(let ee=0,he=D.length;ee<he;ee++){let ue=D[ee];vi.isClockWise(ue)&&(D[ee]=ue.reverse())}}function V(ee){let ue=10000000000000001e-36,ve=ee[0];for(let pe=1;pe<=ee.length;pe++){let He=pe%ee.length,Ie=ee[He],$e=Ie.x-ve.x,Qe=Ie.y-ve.y,st=$e*$e+Qe*Qe,I=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(ve.x),Math.abs(ve.y)),Et=ue*I*I;if(st<=Et){ee.splice(He,1),pe--;continue}ve=Ie}}V(R),D.forEach(V);let P=D.length,H=R;for(let ee=0;ee<P;ee++){let he=D[ee];R=R.concat(he)}function Z(ee,he,ue){return he||ke("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(he,ue)}let G=R.length;function se(ee,he,ue){let ve,pe,He,Ie=ee.x-he.x,$e=ee.y-he.y,Qe=ue.x-ee.x,st=ue.y-ee.y,I=Ie*Ie+$e*$e,Et=Ie*st-$e*Qe;if(Math.abs(Et)>Number.EPSILON){let Ye=Math.sqrt(I),ot=Math.sqrt(Qe*Qe+st*st),me=he.x-$e/Ye,xt=he.y+Ie/Ye,q=ue.x-st/ot,re=ue.y+Qe/ot,w=((q-me)*st-(re-xt)*Qe)/(Ie*st-$e*Qe);ve=me+Ie*w-ee.x,pe=xt+$e*w-ee.y;let x=ve*ve+pe*pe;if(x<=2)return new Se(ve,pe);He=Math.sqrt(x/2)}else{let Ye=!1;Ie>Number.EPSILON?Qe>Number.EPSILON&&(Ye=!0):Ie<-Number.EPSILON?Qe<-Number.EPSILON&&(Ye=!0):Math.sign($e)===Math.sign(st)&&(Ye=!0),Ye?(ve=-$e,pe=Ie,He=Math.sqrt(I)):(ve=Ie,pe=$e,He=Math.sqrt(I/2))}return new Se(ve/He,pe/He)}let $=[];for(let ee=0,he=H.length,ue=he-1,ve=ee+1;ee<he;ee++,ue++,ve++)ue===he&&(ue=0),ve===he&&(ve=0),$[ee]=se(H[ee],H[ue],H[ve]);let j=[],te,we=$.concat();for(let ee=0,he=P;ee<he;ee++){let ue=D[ee];te=[];for(let ve=0,pe=ue.length,He=pe-1,Ie=ve+1;ve<pe;ve++,He++,Ie++)He===pe&&(He=0),Ie===pe&&(Ie=0),te[ve]=se(ue[ve],ue[He],ue[Ie]);j.push(te),we=we.concat(te)}let Ne;if(f===0)Ne=vi.triangulateShape(H,D);else{let ee=[],he=[];for(let ue=0;ue<f;ue++){let ve=ue/f,pe=m*Math.cos(ve*Math.PI/2),He=g*Math.sin(ve*Math.PI/2)+v;for(let Ie=0,$e=H.length;Ie<$e;Ie++){let Qe=Z(H[Ie],$[Ie],He);Ue(Qe.x,Qe.y,-pe),ve===0&&ee.push(Qe)}for(let Ie=0,$e=P;Ie<$e;Ie++){let Qe=D[Ie];te=j[Ie];let st=[];for(let I=0,Et=Qe.length;I<Et;I++){let Ye=Z(Qe[I],te[I],He);Ue(Ye.x,Ye.y,-pe),ve===0&&st.push(Ye)}ve===0&&he.push(st)}}Ne=vi.triangulateShape(ee,he)}let K=Ne.length,fe=g+v;for(let ee=0;ee<G;ee++){let he=d?Z(R[ee],we[ee],fe):R[ee];M?(_.copy(A.normals[0]).multiplyScalar(he.x),E.copy(A.binormals[0]).multiplyScalar(he.y),b.copy(T[0]).add(_).add(E),Ue(b.x,b.y,b.z)):Ue(he.x,he.y,0)}for(let ee=1;ee<=h;ee++)for(let he=0;he<G;he++){let ue=d?Z(R[he],we[he],fe):R[he];M?(_.copy(A.normals[ee]).multiplyScalar(ue.x),E.copy(A.binormals[ee]).multiplyScalar(ue.y),b.copy(T[ee]).add(_).add(E),Ue(b.x,b.y,b.z)):Ue(ue.x,ue.y,u/h*ee)}for(let ee=f-1;ee>=0;ee--){let he=ee/f,ue=m*Math.cos(he*Math.PI/2),ve=g*Math.sin(he*Math.PI/2)+v;for(let pe=0,He=H.length;pe<He;pe++){let Ie=Z(H[pe],$[pe],ve);Ue(Ie.x,Ie.y,u+ue)}for(let pe=0,He=D.length;pe<He;pe++){let Ie=D[pe];te=j[pe];for(let $e=0,Qe=Ie.length;$e<Qe;$e++){let st=Z(Ie[$e],te[$e],ve);M?Ue(st.x,st.y+T[h-1].y,T[h-1].x+ue):Ue(st.x,st.y,u+ue)}}}Ee(),De();function Ee(){let ee=s.length/3;if(d){let he=0,ue=G*he;for(let ve=0;ve<K;ve++){let pe=Ne[ve];pt(pe[2]+ue,pe[1]+ue,pe[0]+ue)}he=h+f*2,ue=G*he;for(let ve=0;ve<K;ve++){let pe=Ne[ve];pt(pe[0]+ue,pe[1]+ue,pe[2]+ue)}}else{for(let he=0;he<K;he++){let ue=Ne[he];pt(ue[2],ue[1],ue[0])}for(let he=0;he<K;he++){let ue=Ne[he];pt(ue[0]+G*h,ue[1]+G*h,ue[2]+G*h)}}n.addGroup(ee,s.length/3-ee,0)}function De(){let ee=s.length/3,he=0;_e(H,he),he+=H.length;for(let ue=0,ve=D.length;ue<ve;ue++){let pe=D[ue];_e(pe,he),he+=pe.length}n.addGroup(ee,s.length/3-ee,1)}function _e(ee,he){let ue=ee.length;for(;--ue>=0;){let ve=ue,pe=ue-1;pe<0&&(pe=ee.length-1);for(let He=0,Ie=h+f*2;He<Ie;He++){let $e=G*He,Qe=G*(He+1),st=he+ve+$e,I=he+pe+$e,Et=he+pe+Qe,Ye=he+ve+Qe;Oe(st,I,Et,Ye)}}}function Ue(ee,he,ue){l.push(ee),l.push(he),l.push(ue)}function pt(ee,he,ue){Ve(ee),Ve(he),Ve(ue);let ve=s.length/3,pe=S.generateTopUV(n,s,ve-3,ve-2,ve-1);We(pe[0]),We(pe[1]),We(pe[2])}function Oe(ee,he,ue,ve){Ve(ee),Ve(he),Ve(ve),Ve(he),Ve(ue),Ve(ve);let pe=s.length/3,He=S.generateSideWallUV(n,s,pe-6,pe-3,pe-2,pe-1);We(He[0]),We(He[1]),We(He[3]),We(He[1]),We(He[2]),We(He[3])}function Ve(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function We(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return af(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new il[s.type]().fromJSON(s)),new i(n,e.options)}},rf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Se(r,a),new Se(o,l),new Se(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],m=e[s*3+1],g=e[s*3+2],v=e[r*3],f=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Se(a,1-l),new Se(c,1-u),new Se(d,1-g),new Se(v,1-p)]:[new Se(o,1-l),new Se(h,1-u),new Se(m,1-g),new Se(f,1-p)]}};function af(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ws=class i extends sn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,m=[],g=[],v=[],f=[];for(let p=0;p<h;p++){let S=p*d-a;for(let T=0;T<c;T++){let M=T*u-r;g.push(M,-S,0),v.push(0,0,1),f.push(T/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let T=S+c*p,M=S+c*(p+1),A=S+1+c*(p+1),E=S+1+c*p;m.push(T,M,E),m.push(M,A,E)}this.setIndex(m),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xs=class i extends sn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,m=[],g=[],v=[],f=[];for(let p=0;p<=n;p++){let S=[],T=p/n,M=a+T*o,A=e*Math.cos(M),E=Math.sqrt(e*e-A*A),_=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let N=b/t,R=s+N*r;u.x=-E*Math.cos(R),u.y=A,u.z=E*Math.sin(R),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(N+_,1-T),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let T=h[p][S+1],M=h[p][S],A=h[p+1][S],E=h[p+1][S+1];(p!==0||a>0)&&m.push(T,M,E),(p!==n-1||l<Math.PI)&&m.push(M,A,E)}this.setIndex(m),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bi=class i extends sn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new U,m=new U,g=new U;for(let v=0;v<=n;v++){let f=a+v/n*o;for(let p=0;p<=s;p++){let S=p/s*r;m.x=(e+t*Math.cos(f))*Math.cos(S),m.y=(e+t*Math.cos(f))*Math.sin(S),m.z=t*Math.sin(f),c.push(m.x,m.y,m.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),g.subVectors(m,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let f=1;f<=s;f++){let p=(s+1)*v+f-1,S=(s+1)*(v-1)+f-1,T=(s+1)*(v-1)+f,M=(s+1)*v+f;l.push(p,S,M),l.push(S,T,M)}this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ri(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Wc(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Wc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let n=Ri(i[t]);for(let s in n)e[s]=n[s]}return e}function Wc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function of(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var kh={clone:Ri,merge:Xt},lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lf,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ri(e.uniforms),this.uniformsGroups=of(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new Se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ca=class extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jt=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ho,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ha=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ua=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Nr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var li=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},da=class extends li{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:el,endingEnd:el}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case tl:r=e,o=2*t-n;break;case nl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tl:a=e,l=2*n-t;break;case nl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),v=g*g,f=v*g,p=-d*f+2*d*v-d*g,S=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*g+1,T=(-1-m)*f+(1.5+m)*v+.5*g,M=m*f-m*v;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+S*a[c+A]+T*a[l+A]+M*a[u+A];return r}},fa=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},pa=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ma=class extends li{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),v=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*v+a[l+f]*g;return r}let d=o*2,m=e-1;for(let g=0;g!==o;++g){let v=a[c+g],f=a[l+g],p=m*d+g*2,S=u[p],T=u[p+1],M=e*d+g*2,A=h[M],E=h[M+1],_=uf(n,t,S,A,s);r[g]=Hh(_,v,T,E,f)}return r}};function Hh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function hf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function uf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Hh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=hf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hi(t,this.TimeBufferType),this.values=Hi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Hi(e.times,Array),values:Hi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Nr(e.settings)&&(n.settings={inTangents:Hi(e.settings.inTangents,Array),outTangents:Hi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ma(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vs:t=this.InterpolantFactoryMethodDiscrete;break;case qr:t=this.InterpolantFactoryMethodLinear;break;case Or:t=this.InterpolantFactoryMethodSmooth;break;case jo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return qr;case this.InterpolantFactoryMethodSmooth:return Or;case this.InterpolantFactoryMethodBezier:return jo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Nr(this.settings)&&(Xc(this.settings.inTangents,e),Xc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Nr(this.settings)&&($c(this.settings.inTangents,e),$c(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&dd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Or,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,m=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[m+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let m=0;m!==n;++m)t[d+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Nr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function $c(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=qr;var ci=class extends dn{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=vs;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};ga.prototype.ValueTypeName="color";var _a=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="number";var xa=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},$s=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends dn{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=vs;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};ya.prototype.ValueTypeName="vector";var va=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gh=new va,Sa=class{constructor(e){this.manager=e!==void 0?e:Gh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=class extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qs=class extends Ys{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qo=new vt,Yc=new U,qc=new U,Ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oi,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yc),qc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qo,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===$i||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Qo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ur=new U,Fr=new Pn,En=new U,Js=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ur,Fr,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ur,Fr,En.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ur,Fr,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ur,Fr,En.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ii=new U,Jc=new Se,Zc=new Se,Zt=class extends Js{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ii.x,ii.y).multiplyScalar(-e/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-e/ii.z)}getViewSize(e,t){return this.getViewBounds(e,Jc,Zc),t.subVectors(Zc,Jc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Co*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Zs=class extends Js{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ol=class extends Ma{constructor(){super(new Zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new ol}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Gi=-90,Vi=1,ts=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Gi,Vi,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Gi,Vi,e,t);r.layers=this.layers,this.add(r);let a=new Zt(Gi,Vi,e,t);a.layers=this.layers,this.add(a);let o=new Zt(Gi,Vi,e,t);o.layers=this.layers,this.add(o);let l=new Zt(Gi,Vi,e,t);l.layers=this.layers,this.add(l);let c=new Zt(Gi,Vi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$i)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ba=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var kl="\\[\\]\\.:\\/",df=new RegExp("["+kl+"]","g"),Hl="[^"+kl+"]",ff="[^"+kl.replace("\\.","")+"]",pf=/((?:WC+[\/:])*)/.source.replace("WC",Hl),mf=/(WCOD+)?/.source.replace("WCOD",ff),gf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),_f=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),xf=new RegExp("^"+pf+mf+gf+_f+"$"),yf=["material","materials","bones","map"],ll=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(df,"")}static parseTrackName(e){let t=xf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=ll;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vx=new Float32Array(1);var Yl=class Yl{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Yl.prototype.isMatrix2=!0;var cl=Yl;function Gl(i,e,t,n){let s=vf(n);switch(t){case Rl:return i*e;case Il:return i*e/s.components*s.byteLength;case Ia:return i*e/s.components*s.byteLength;case di:return i*e*2/s.components*s.byteLength;case La:return i*e*2/s.components*s.byteLength;case Pl:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case Da:return i*e*4/s.components*s.byteLength;case Qs:case js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case er:case tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ua:case Oa:return Math.max(i,16)*Math.max(e,8)/4;case Na:case Fa:return Math.max(i,8)*Math.max(e,8)/2;case Ba:case za:case Ha:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ka:case nr:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case eo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case to:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case no:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case io:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case so:case ro:case ao:return Math.ceil(i/4)*Math.ceil(e/4)*16;case oo:case lo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ir:case co:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vf(i){switch(i){case rn:case Tl:return{byteLength:1,components:1};case rs:case El:case wn:return{byteLength:2,components:1};case Ra:case Pa:return{byteLength:2,components:4};case Mn:case Ca:case bn:return{byteLength:4,components:1};case Al:case Cl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function hu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mf(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){let g=u[d],v=u[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let v=u[m];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wf=`#ifdef USE_ALPHAHASH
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
#endif`,Tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rf=`#ifdef USE_AOMAP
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
#endif`,Pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,If=`#ifdef USE_BATCHING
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
#endif`,Lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ff=`#ifdef USE_IRIDESCENCE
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
#endif`,Of=`#ifdef USE_BUMPMAP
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$f=`#define PI 3.141592653589793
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
} // validated`,Yf=`vec3 transformedNormal = objectNormal;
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
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lp=`#ifdef USE_FOG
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
}`,hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_p=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yp=`PhysicalMaterial material;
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
#endif`,vp=`uniform sampler2D dfgLUT;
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
}`,Sp=`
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lp=`#if defined( USE_POINTS_UV )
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
#endif`,Dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`#ifdef USE_MORPHTARGETS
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
#endif`,zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xp=`#ifdef USE_NORMALMAP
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
#endif`,$p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yp=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,Jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,om=`float getShadowMask() {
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
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform float backgroundBlurriness;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Rm=`#if DEPTH_PACKING == 3200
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
}`,Pm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,Bm=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,km=`#define MATCAP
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
}`,Hm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,$m=`#define STANDARD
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
}`,Ym=`#define STANDARD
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
}`,Jm=`#define TOON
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
}`,Zm=`uniform float size;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,jm=`uniform vec3 color;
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
}`,e0=`uniform float rotation;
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
}`,t0=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:bf,alphahash_pars_fragment:wf,alphamap_fragment:Tf,alphamap_pars_fragment:Ef,alphatest_fragment:Af,alphatest_pars_fragment:Cf,aomap_fragment:Rf,aomap_pars_fragment:Pf,batching_pars_vertex:If,batching_vertex:Lf,begin_vertex:Df,beginnormal_vertex:Nf,bsdfs:Uf,iridescence_fragment:Ff,bumpmap_pars_fragment:Of,clipping_planes_fragment:Bf,clipping_planes_pars_fragment:zf,clipping_planes_pars_vertex:kf,clipping_planes_vertex:Hf,color_fragment:Gf,color_pars_fragment:Vf,color_pars_vertex:Wf,color_vertex:Xf,common:$f,defaultnormal_vertex:Yf,displacementmap_pars_vertex:qf,displacementmap_vertex:Jf,emissivemap_fragment:Zf,emissivemap_pars_fragment:Kf,colorspace_fragment:Qf,colorspace_pars_fragment:jf,envmap_fragment:ep,envmap_common_pars_fragment:tp,envmap_pars_fragment:np,envmap_pars_vertex:ip,envmap_physical_pars_fragment:pp,envmap_vertex:sp,fog_vertex:rp,fog_pars_vertex:ap,fog_fragment:op,fog_pars_fragment:lp,gradientmap_pars_fragment:cp,lightmap_pars_fragment:hp,lights_lambert_fragment:up,lights_lambert_pars_fragment:dp,lights_pars_begin:fp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:_p,lights_phong_pars_fragment:xp,lights_physical_fragment:yp,lights_physical_pars_fragment:vp,lights_fragment_begin:Sp,lights_fragment_maps:Mp,lights_fragment_end:bp,lightprobes_pars_fragment:wp,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Ep,logdepthbuf_pars_vertex:Ap,logdepthbuf_vertex:Cp,map_fragment:Rp,map_pars_fragment:Pp,map_particle_fragment:Ip,map_particle_pars_fragment:Lp,metalnessmap_fragment:Dp,metalnessmap_pars_fragment:Np,morphinstance_vertex:Up,morphcolor_vertex:Fp,morphnormal_vertex:Op,morphtarget_pars_vertex:Bp,morphtarget_vertex:zp,normal_fragment_begin:kp,normal_fragment_maps:Hp,normal_pars_fragment:Gp,normal_pars_vertex:Vp,normal_vertex:Wp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:$p,clearcoat_normal_fragment_maps:Yp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:Jp,opaque_fragment:Zp,packing:Kp,premultiplied_alpha_fragment:Qp,project_vertex:jp,dithering_fragment:em,dithering_pars_fragment:tm,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:rm,shadowmap_vertex:am,shadowmask_pars_fragment:om,skinbase_vertex:lm,skinning_pars_vertex:cm,skinning_vertex:hm,skinnormal_vertex:um,specularmap_fragment:dm,specularmap_pars_fragment:fm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:_m,uv_pars_fragment:xm,uv_pars_vertex:ym,uv_vertex:vm,worldpos_vertex:Sm,background_vert:Mm,background_frag:bm,backgroundCube_vert:wm,backgroundCube_frag:Tm,cube_vert:Em,cube_frag:Am,depth_vert:Cm,depth_frag:Rm,distance_vert:Pm,distance_frag:Im,equirect_vert:Lm,equirect_frag:Dm,linedashed_vert:Nm,linedashed_frag:Um,meshbasic_vert:Fm,meshbasic_frag:Om,meshlambert_vert:Bm,meshlambert_frag:zm,meshmatcap_vert:km,meshmatcap_frag:Hm,meshnormal_vert:Gm,meshnormal_frag:Vm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:$m,meshphysical_frag:Ym,meshtoon_vert:qm,meshtoon_frag:Jm,points_vert:Zm,points_frag:Km,shadow_vert:Qm,shadow_frag:jm,sprite_vert:e0,sprite_frag:t0},be={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Nn={basic:{uniforms:Xt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Xt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Xt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Xt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Xt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Xt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Xt([be.points,be.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Xt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Xt([be.common,be.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Xt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Xt([be.sprite,be.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Xt([be.common,be.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Xt([be.lights,be.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Nn.physical={uniforms:Xt([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var uo={r:0,b:0,g:0},n0=new vt,uu=new Ge;uu.set(-1,0,0,0,1,0,0,0,1);function i0(i,e,t,n,s,r){let a=new Ze(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function m(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){let M=S.backgroundBlurriness>0;T=e.get(T,M)}return T}function g(S){let T=!1,M=m(S);M===null?f(a,o):M&&M.isColor&&(f(M,1),T=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,T){let M=m(T);M&&M.isCubeTexture?(c===void 0&&(c=new je(new gn(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Ri(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(n0.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(uu),c.material.toneMapped=it.getTransfer(M.colorSpace)!==lt,(h!==M||u!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new je(new Ws(2,2),new In({name:"BackgroundMaterial",uniforms:Ri(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=it.getTransfer(M.colorSpace)!==lt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function f(S,T){S.getRGB(uo,zl(i)),t.buffers.color.setClear(uo.r,uo.g,uo.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),o=T,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,f(a,o)},render:g,addToRenderList:v,dispose:p}}function s0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,O,V,P,H){let Z=!1,G=u(D,P,V,O);r!==G&&(r=G,c(r.object)),Z=m(D,P,V,H),Z&&g(D,P,V,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(D,O,V,P),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,O,V,P){let H=P.wireframe===!0,Z=n[O.id];Z===void 0&&(Z={},n[O.id]=Z);let G=D.isInstancedMesh===!0?D.id:0,se=Z[G];se===void 0&&(se={},Z[G]=se);let $=se[V.id];$===void 0&&($={},se[V.id]=$);let j=$[H];return j===void 0&&(j=d(l()),$[H]=j),j}function d(D){let O=[],V=[],P=[];for(let H=0;H<t;H++)O[H]=0,V[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:P,object:D,attributes:{},index:null}}function m(D,O,V,P){let H=r.attributes,Z=O.attributes,G=0,se=V.getAttributes();for(let $ in se)if(se[$].location>=0){let te=H[$],we=Z[$];if(we===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(we=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(we=D.instanceColor)),te===void 0||te.attribute!==we||we&&te.data!==we.data)return!0;G++}return r.attributesNum!==G||r.index!==P}function g(D,O,V,P){let H={},Z=O.attributes,G=0,se=V.getAttributes();for(let $ in se)if(se[$].location>=0){let te=Z[$];te===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(te=D.instanceColor));let we={};we.attribute=te,te&&te.data&&(we.data=te.data),H[$]=we,G++}r.attributes=H,r.attributesNum=G,r.index=P}function v(){let D=r.newAttributes;for(let O=0,V=D.length;O<V;O++)D[O]=0}function f(D){p(D,0)}function p(D,O){let V=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;V[D]=1,P[D]===0&&(i.enableVertexAttribArray(D),P[D]=1),H[D]!==O&&(i.vertexAttribDivisor(D,O),H[D]=O)}function S(){let D=r.newAttributes,O=r.enabledAttributes;for(let V=0,P=O.length;V<P;V++)O[V]!==D[V]&&(i.disableVertexAttribArray(V),O[V]=0)}function T(D,O,V,P,H,Z,G){G===!0?i.vertexAttribIPointer(D,O,V,H,Z):i.vertexAttribPointer(D,O,V,P,H,Z)}function M(D,O,V,P){v();let H=P.attributes,Z=V.getAttributes(),G=O.defaultAttributeValues;for(let se in Z){let $=Z[se];if($.location>=0){let j=H[se];if(j===void 0&&(se==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),se==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let te=j.normalized,we=j.itemSize,Ne=e.get(j);if(Ne===void 0)continue;let K=Ne.buffer,fe=Ne.type,Ee=Ne.bytesPerElement,De=fe===i.INT||fe===i.UNSIGNED_INT||j.gpuType===Ca;if(j.isInterleavedBufferAttribute){let _e=j.data,Ue=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,pt=j.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Oe=0;Oe<$.locationSize;Oe++)p($.location+Oe,_e.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Oe=0;Oe<$.locationSize;Oe++)f($.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Oe=0;Oe<$.locationSize;Oe++)T($.location+Oe,we/$.locationSize,fe,te,Ue*Ee,(pt+we/$.locationSize*Oe)*Ee,De)}else{if(j.isInstancedBufferAttribute){for(let _e=0;_e<$.locationSize;_e++)p($.location+_e,j.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _e=0;_e<$.locationSize;_e++)f($.location+_e);i.bindBuffer(i.ARRAY_BUFFER,K);for(let _e=0;_e<$.locationSize;_e++)T($.location+_e,we/$.locationSize,fe,te,we*Ee,we/$.locationSize*_e*Ee,De)}}else if(G!==void 0){let te=G[se];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv($.location,te);break;case 3:i.vertexAttrib3fv($.location,te);break;case 4:i.vertexAttrib4fv($.location,te);break;default:i.vertexAttrib1fv($.location,te)}}}}S()}function A(){N();for(let D in n){let O=n[D];for(let V in O){let P=O[V];for(let H in P){let Z=P[H];for(let G in Z)h(Z[G].object),delete Z[G];delete P[H]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let V in O){let P=O[V];for(let H in P){let Z=P[H];for(let G in Z)h(Z[G].object),delete Z[G];delete P[H]}}delete n[D.id]}function _(D){for(let O in n){let V=n[O];for(let P in V){let H=V[P];if(H[D.id]===void 0)continue;let Z=H[D.id];for(let G in Z)h(Z[G].object),delete Z[G];delete H[D.id]}}}function b(D){for(let O in n){let V=n[O],P=D.isInstancedMesh===!0?D.id:0,H=V[P];if(H!==void 0){for(let Z in H){let G=H[Z];for(let se in G)h(G[se].object),delete G[se];delete H[Z]}delete V[P],Object.keys(V).length===0&&delete n[O]}}}function N(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:f,disableUnusedAttributes:S}}function r0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function a0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Tn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==rn&&_!==bn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:M,maxSamples:A,samples:E}}function o0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Sn,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let S=r?0:n,T=S*4,M=p.clippingState||null;l.value=M,M=h(g,d,T,m);for(let A=0;A!==T;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,m,g){let v=u!==null?u.length:0,f=null;if(v!==0){if(f=l.value,g!==!0||f===null){let p=m+v*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(f===null||f.length<p)&&(f=new Float32Array(p));for(let T=0,M=m;T!==v;++T,M+=4)a.copy(u[T]).applyMatrix4(S,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}var ar=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ps(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Ri(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ti});r.uniforms.tEquirect.value=t;let a=new je(s,r),o=t.minFilter;return t.minFilter===Yn&&(t.minFilter=Kt),new ts(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Vh=256,l0=3,c0=20,du=256,fu=16,h0=3,u0=new U,d0=new Ze,po=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ts(1,10,null),this._boxMesh=new je(new gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=u0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(d0));let f=new ts(n,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vh,Nh(e))}_fromTexture(e,t){e.mapping===Ai||e.mapping===ss?this._setSize(e.image.length===0?Vh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Wh(e,!1,!1),n=Math.log2(e)-l0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ai||e.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=$h()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=f0(),this._integrationMaterial=p0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/fu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-h0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(du*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=m0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Wh(i,e,t){return new ar(i,{minFilter:Yn,generateMipmaps:e,type:wn,colorSpace:Ss,depthBuffer:t})}function or(i,e,t){return new In({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:en,blending:Ti,depthTest:!1,depthWrite:!1})}function f0(){return or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${du}u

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
	`)}function p0(){return or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fu}},`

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
	`)}function m0(){return or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c0}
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
	`)}function Xh(){return or("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $h(){return or("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function g0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Ta||m===Ea)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new ar(g.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,g=m===Ta||m===Ea,v=m===Ai||m===ss;if(g||v){let f=t.get(d),p=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new po(i)),f=g?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let S=d.image;return g&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new po(i)),f=g?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,m){return m===Ta?d.mapping=Ai:m===Ea&&(d.mapping=ss),d}function l(d){let m=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&m++;return m===g}function c(d){let m=d.target;m.removeEventListener("dispose",c);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function _0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_s("WebGLRenderer: "+n+" extension not supported."),s}}}function x0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let f in v)e.update(v[f],i.ARRAY_BUFFER)}function u(g){let v=g.index,f=g.attributes.position,p=0;if(f===void 0)return;let S=v!==null?v.array.length:f.array.length/3-1,T=f.count>=65535?Rs:Cs,M=new T(Math.ceil(S/3)*6,1),A=M.array;if(v!==null){let _=v.array;p=v.version;for(let b=0,N=0;b<S;b+=3){let R=_[b+0],D=_[b+1],O=_[b+2];A[N++]=R,A[N++]=D,A[N++]=D,A[N++]=O,A[N++]=O,A[N++]=R}}else{p=f.version;for(let _=0,b=0;_<S;_+=3){let N=_+0,R=_+1,D=_+2;A[b++]=N,A[b++]=R,A[b++]=R,A[b++]=D,A[b++]=D,A[b++]=N}}M.version=p;let E=r.get(g);E&&e.remove(E),r.set(g,M)}function d(g){let v=r.get(g);if(v){let f=g.index;f!==null&&v.version<f.version&&u(g)}else u(g);return r.get(g)}function m(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function y0(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*a,m),t.update(d,n,m))}function h(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let v=0;for(let f=0;f<m;f++)v+=d[f];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function v0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function S0(i,e,t){let n=new WeakMap,s=new Mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let N=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;m===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let M=o.attributes.position.count*T,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*A*4*u),_=new ws(E,M,A,u);_.type=bn,_.needsUpdate=!0;let b=T*4;for(let R=0;R<u;R++){let D=f[R],O=p[R],V=S[R],P=M*A*4*R;for(let H=0;H<D.count;H++){let Z=H*b;m===!0&&(s.fromBufferAttribute(D,H),E[P+Z+0]=s.x,E[P+Z+1]=s.y,E[P+Z+2]=s.z,E[P+Z+3]=0),g===!0&&(s.fromBufferAttribute(O,H),E[P+Z+4]=s.x,E[P+Z+5]=s.y,E[P+Z+6]=s.z,E[P+Z+7]=0),v===!0&&(s.fromBufferAttribute(V,H),E[P+Z+8]=s.x,E[P+Z+9]=s.y,E[P+Z+10]=s.z,E[P+Z+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Se(M,A)},n.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function M0(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var b0={[_l]:"LINEAR_TONE_MAPPING",[xl]:"REINHARD_TONE_MAPPING",[yl]:"CINEON_TONE_MAPPING",[vl]:"ACES_FILMIC_TONE_MAPPING",[Ml]:"AGX_TONE_MAPPING",[bl]:"NEUTRAL_TONE_MAPPING",[Sl]:"CUSTOM_TONE_MAPPING"};function w0(i,e,t,n,s,r){let a=new cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new sn;h.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new dt([0,2,0,0,2,0],2));let u=new ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new je(h,u),m=new Zs(-1,1,1,-1,0,1),g=null,v=null,f=!1,p,S=null,T=[],M=!1;this.setSize=function(A,E){a.setSize(A,E),o!==null&&o.setSize(A,E),l!==null&&l.setSize(A,E);for(let _=0;_<T.length;_++){let b=T[_];b.setSize&&b.setSize(A,E)}},this.setEffects=function(A){T=A,M=T.length>0&&T[0].isRenderPass===!0;let E=a.width,_=a.height;T.length>0&&o===null&&(o=new cn(E,_,{type:wn,depthBuffer:!1,stencilBuffer:!1}),l=new cn(E,_,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&T.some(N=>N.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Xn(E,_),r===!0&&(c.format=qn,c.type=Ci)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let N=0;N<T.length;N++){let R=T[N];R.setSize&&R.setSize(E,_),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(A,E){if(f||A.toneMapping===Ln&&T.length===0)return!1;if(S=E,E!==null){let _=E.width,b=E.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return M===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=Ln,!0},this.hasRenderPass=function(){return M},this.end=function(A,E){A.toneMapping=p,f=!0;let _=a,b=o;for(let N=0;N<T.length;N++){let R=T[N];R.enabled!==!1&&(R.render(A,b,_,E),R.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(g!==A.outputColorSpace||v!==A.toneMapping){g=A.outputColorSpace,v=A.toneMapping,u.defines={},it.getTransfer(g)===lt&&(u.defines.SRGB_TRANSFER="");let N=b0[v];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(S),A.render(d,m),S=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var pu=new Qt,mu=new Xn(1,1),gu=new Ls(1),_u=new ws,xu=new Qr,yu=new Ps,Yh=[],qh=[],Jh=new Float32Array(16),Zh=new Float32Array(9),Kh=new Float32Array(4);function ls(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yh[s];if(r===void 0&&(r=new Float32Array(s),Yh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function It(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function go(i,e){let t=qh[e];t===void 0&&(t=new Int32Array(e),qh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function T0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function E0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function A0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function C0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function R0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;Kh.set(n),i.uniformMatrix2fv(this.addr,!1,Kh),Lt(t,n)}}function P0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;Zh.set(n),i.uniformMatrix3fv(this.addr,!1,Zh),Lt(t,n)}}function I0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;Jh.set(n),i.uniformMatrix4fv(this.addr,!1,Jh),Lt(t,n)}}function L0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function D0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function N0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function U0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function F0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function O0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function B0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function _o(i){return i.version===0&&(i.compareFunction=Nl,i.needsUpdate=!0),i}function k0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_o(mu):r=pu,t.setTexture2D(e||r,s)}function H0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xu,s)}function G0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_o(gu):r=yu,t.setTextureCube(e||r,s)}function V0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_u,s)}function W0(i){switch(i){case 5126:return T0;case 35664:return E0;case 35665:return A0;case 35666:return C0;case 35674:return R0;case 35675:return P0;case 35676:return I0;case 5124:case 35670:return L0;case 35667:case 35671:return D0;case 35668:case 35672:return N0;case 35669:case 35673:return U0;case 5125:return F0;case 36294:return O0;case 36295:return B0;case 36296:return z0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return V0}}function X0(i,e){i.uniform1fv(this.addr,e)}function $0(i,e){let t=ls(e,this.size,2);i.uniform2fv(this.addr,t)}function Y0(i,e){let t=ls(e,this.size,3);i.uniform3fv(this.addr,t)}function q0(i,e){let t=ls(e,this.size,4);i.uniform4fv(this.addr,t)}function J0(i,e){let t=ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Z0(i,e){let t=ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function K0(i,e){let t=ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Q0(i,e){i.uniform1iv(this.addr,e)}function j0(i,e){i.uniform2iv(this.addr,e)}function eg(i,e){i.uniform3iv(this.addr,e)}function tg(i,e){i.uniform4iv(this.addr,e)}function ng(i,e){i.uniform1uiv(this.addr,e)}function ig(i,e){i.uniform2uiv(this.addr,e)}function sg(i,e){i.uniform3uiv(this.addr,e)}function rg(i,e){i.uniform4uiv(this.addr,e)}function ag(i,e,t){let n=this.cache,s=e.length,r=go(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_o(mu):a=pu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function og(i,e,t){let n=this.cache,s=e.length,r=go(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||xu,r[a])}function lg(i,e,t){let n=this.cache,s=e.length,r=go(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_o(gu):a=yu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function cg(i,e,t){let n=this.cache,s=e.length,r=go(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||_u,r[a])}function hg(i){switch(i){case 5126:return X0;case 35664:return $0;case 35665:return Y0;case 35666:return q0;case 35674:return J0;case 35675:return Z0;case 35676:return K0;case 5124:case 35670:return Q0;case 35667:case 35671:return j0;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}var Zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=W0(t.type)}},Kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hg(t.type)}},Ql=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ql=/(\w+)(\])?(\[|\.)?/g;function Qh(i,e){i.seq.push(e),i.map[e.id]=e}function ug(i,e,t){let n=i.name,s=n.length;for(ql.lastIndex=0;;){let r=ql.exec(n),a=ql.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Qh(t,c===void 0?new Zl(o,i,e):new Kl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ql(o),Qh(t,u)),t=u}}}var os=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ug(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function jh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dg=37297,fg=0;function pg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var eu=new Ge;function mg(i){it._getMatrix(eu,it.workingColorSpace,i);let e=`mat3( ${eu.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Ms:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function tu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+pg(i.getShaderSource(e),o)}else return r}function gg(i,e){let t=mg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _g={[_l]:"Linear",[xl]:"Reinhard",[yl]:"Cineon",[vl]:"ACESFilmic",[Ml]:"AgX",[bl]:"Neutral",[Sl]:"Custom"};function xg(i,e){let t=_g[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fo=new U;function yg(){it.getLuminanceCoefficients(fo);let i=fo.x.toFixed(4),e=fo.y.toFixed(4),t=fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function Sg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function rr(i){return i!==""}function nu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function iu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(i){return i.replace(bg,wg)}function wg(i,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jl(t)}var Tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function su(i){return i.replace(Tg,Eg)}function Eg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ru(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ag={[wi]:"SHADOWMAP_TYPE_PCF",[ns]:"SHADOWMAP_TYPE_VSM"};function Cg(i){return Ag[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rg={[ss]:"ENVMAP_MODE_REFRACTION"};function Pg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Rg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ig={[gl]:"ENVMAP_BLENDING_MULTIPLY",[xh]:"ENVMAP_BLENDING_MIX",[yh]:"ENVMAP_BLENDING_ADD"};function Lg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ig[i.combine]||"ENVMAP_BLENDING_NONE"}function Dg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Cg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Pg(t),u=Lg(t),d=vg(t),m=Sg(r),g=s.createProgram(),v,f,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(rr).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(rr).join(`
`),f.length>0&&(f+=`
`)):(v=[ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),f=[ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Ln?xg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,gg("linearToOutputTexel",t.outputColorSpace),yg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rr).join(`
`)),a=jl(a),a=nu(a,t),a=iu(a,t),o=jl(o),o=nu(o,t),o=iu(o,t),a=su(a),o=su(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",t.glslVersion===Ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=p+v+a,T=p+f+o,M=jh(s,s.VERTEX_SHADER,S),A=jh(s,s.FRAGMENT_SHADER,T);s.attachShader(g,M),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(M)||"",V=s.getShaderInfoLog(A)||"",P=D.trim(),H=O.trim(),Z=V.trim(),G=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,A);else{let $=tu(s,M,"vertex"),j=tu(s,A,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+$+`
`+j)}else P!==""?ze("WebGLProgram: Program Info Log:",P):(H===""||Z==="")&&(se=!1);se&&(R.diagnostics={runnable:G,programLog:P,vertexShader:{log:H,prefix:v},fragmentShader:{log:Z,prefix:f}})}s.deleteShader(M),s.deleteShader(A),_=new os(s,g),b=Mg(s,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,dg)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var Ng=0,ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tc(e),t.set(e,n)),n}},tc=class{constructor(e){this.id=Ng++,this.code=e,this.usedTimes=0}};function Ug(i){return i===di||i===nr||i===ir}function Fg(i,e,t,n,s,r){let a=new Ts,o=new ec,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,N,R,D,O){let V=R.fog,P=D.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||H,Z),se=d[_.type],$=n.precision;_.precision!==null&&($=n.getMaxPrecision(_.precision),$!==_.precision&&ze("WebGLProgram.getParameters:",_.precision,"not supported, using",$,"instead."));let j=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,te=j!==void 0?j.length:0,we=0;P.morphAttributes.position!==void 0&&(we=1),P.morphAttributes.normal!==void 0&&(we=2),P.morphAttributes.color!==void 0&&(we=3);let Ne,K,fe,Ee;if(se){let Me=Nn[se];Ne=Me.vertexShader,K=Me.fragmentShader}else{Ne=_.vertexShader,K=_.fragmentShader;let Me=o.getVertexShaderStage(_),ut=o.getFragmentShaderStage(_);o.update(_,Me,ut),fe=Me.id,Ee=ut.id}let De=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ue=D.isInstancedMesh===!0,pt=D.isBatchedMesh===!0,Oe=!!_.map,Ve=!!_.matcap,We=!!G,ee=We&&G.isPMREMTexture===!0,he=!!_.aoMap,ue=!!_.lightMap,ve=!!_.bumpMap&&_.wireframe===!1,pe=!!_.normalMap,He=!!_.displacementMap,Ie=!!_.emissiveMap,$e=!!_.metalnessMap,Qe=!!_.roughnessMap,st=_.anisotropy>0,I=_.clearcoat>0,Et=_.diffuseRoughness>0,Ye=_.dispersion>0,ot=_.retroreflectivity>0,me=_.iridescence>0,xt=_.sheen>0,q=_.transmission>0,re=st&&!!_.anisotropyMap,w=I&&!!_.clearcoatMap,x=I&&!!_.clearcoatNormalMap,B=I&&!!_.clearcoatRoughnessMap,ie=Et&&!!_.diffuseRoughnessMap,Q=me&&!!_.iridescenceMap,de=me&&!!_.iridescenceThicknessMap,ne=xt&&!!_.sheenColorMap,Y=xt&&!!_.sheenRoughnessMap,F=!!_.specularMap,le=!!_.specularColorMap,C=!!_.specularIntensityMap,W=q&&!!_.transmissionMap,J=q&&!!_.thicknessMap,ce=!!_.gradientMap,oe=!!_.alphaMap,ge=_.alphaTest>0,Fe=!!_.alphaHash,Je=!!_.extensions,ae=Ln;_.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Be=ee?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,qe={shaderID:se,shaderType:_.type,shaderName:_.name,vertexShader:Ne,fragmentShader:K,defines:_.defines,customVertexShaderID:fe,customFragmentShaderID:Ee,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:$,batching:pt,batchingColor:pt&&D._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&D.instanceColor!==null,instancingMorph:Ue&&D.morphTexture!==null,outputColorSpace:De===null?i.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Oe,matcap:Ve,envMap:We,envMapMode:We&&G.mapping,envMapPMREM:ee,envMapMaxLod:ee?Be.length-1:null,envMapSize:ee?Be[0].width:null,aoMap:he,lightMap:ue,bumpMap:ve,normalMap:pe,displacementMap:He,emissiveMap:Ie,normalMapObjectSpace:pe&&_.normalMapType===Mh,normalMapTangentSpace:pe&&_.normalMapType===ho,packedNormalMap:pe&&_.normalMapType===ho&&Ug(_.normalMap.format),metalnessMap:$e,roughnessMap:Qe,anisotropy:st,anisotropyMap:re,clearcoat:I,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:B,diffuseRoughness:Et,diffuseRoughnessMap:ie,dispersion:Ye,retroreflection:ot,iridescence:me,iridescenceMap:Q,iridescenceThicknessMap:de,sheen:xt,sheenColorMap:ne,sheenRoughnessMap:Y,specularMap:F,specularColorMap:le,specularIntensityMap:C,transmission:q,transmissionMap:W,thicknessMap:J,gradientMap:ce,opaque:_.transparent===!1&&_.blending===is&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:ge,alphaHash:Fe,combine:_.combine,mapUv:Oe&&m(_.map.channel),aoMapUv:he&&m(_.aoMap.channel),lightMapUv:ue&&m(_.lightMap.channel),bumpMapUv:ve&&m(_.bumpMap.channel),normalMapUv:pe&&m(_.normalMap.channel),displacementMapUv:He&&m(_.displacementMap.channel),emissiveMapUv:Ie&&m(_.emissiveMap.channel),metalnessMapUv:$e&&m(_.metalnessMap.channel),roughnessMapUv:Qe&&m(_.roughnessMap.channel),anisotropyMapUv:re&&m(_.anisotropyMap.channel),clearcoatMapUv:w&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:de&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Y&&m(_.sheenRoughnessMap.channel),specularMapUv:F&&m(_.specularMap.channel),specularColorMapUv:le&&m(_.specularColorMap.channel),specularIntensityMapUv:C&&m(_.specularIntensityMap.channel),transmissionMapUv:W&&m(_.transmissionMap.channel),thicknessMapUv:J&&m(_.thicknessMap.channel),alphaMapUv:oe&&m(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(pe||st),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Oe||oe),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:we,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:O.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:Oe&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===lt,decodeVideoTextureEmissive:Ie&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===lt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===tn,flipSided:_.side===en,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Je&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&_.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function v(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)b.push(N),b.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(f(b,_),p(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function f(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){let b=d[_.type],N;if(b){let R=Nn[b];N=kh.clone(R.uniforms)}else N=_.uniforms;return N}function T(_,b){let N=h.get(b);return N!==void 0?++N.usedTimes:(N=new Dg(i,b,_,s),c.push(N),h.set(b,N)),N}function M(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:S,acquireProgram:T,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:E}}function Og(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Bg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function au(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ou(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,g,v,f,p){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:m,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:f,group:p},i[e]=S):(S.id=d.id,S.object=d,S.geometry=m,S.material=g,S.materialVariant=a(d),S.groupOrder=v,S.renderOrder=d.renderOrder,S.z=f,S.group=p),e++,S}function l(d,m,g,v,f,p,S){S.reversedDepth===!0&&(f=-f);let T=o(d,m,g,v,f,p);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(d,m,g,v,f,p){let S=o(d,m,g,v,f,p);g.transmission>0?n.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function h(d,m){t.length>1&&t.sort(d||Bg),n.length>1&&n.sort(m||au),s.length>1&&s.sort(m||au)}function u(){for(let d=e,m=i.length;d<m;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function zg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ou,i.set(n,[a])):s>=r.length?(a=new ou,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function kg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ze};break;case"SpotLight":t={position:new U,direction:new U,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Hg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Gg=0;function Vg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Wg(i){let e=new kg,t=Hg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new vt,a=new vt;function o(c){let h=0,u=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let m=0,g=0,v=0,f=0,p=0,S=0,T=0,M=0,A=0,E=0,_=0,b=0,N=0,R=0;c.sort(Vg);for(let O=0,V=c.length;O<V;O++){let P=c[O],H=P.color,Z=P.intensity,G=P.distance,se=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===di?se=P.shadow.map.texture:se=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=H.r*Z,u+=H.g*Z,d+=H.b*Z;else if(P.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(P.sh.coefficients[$],Z);R++}else if(P.isSunLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,te=t.get(P);te.shadowIntensity=j.intensity,te.shadowBias=j.bias,te.shadowNormalBias=j.normalBias,te.shadowRadius=j.radius,te.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[g]=te,n.sunShadowMap[g]=se;let we=j.getViewportCount();for(let Ne=0;Ne<we;Ne++)n.sunShadowMatrix[v+Ne]=j.getMatrix(Ne),n.sunShadowCascade[v+Ne]=j._cascadeData[Ne];v+=we,g++}n.sun[m]=$,m++}else if(P.isDirectionalLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,te=t.get(P);te.shadowIntensity=j.intensity,te.shadowBias=j.bias,te.shadowNormalBias=j.normalBias,te.shadowRadius=j.radius,te.shadowMapSize=j.mapSize,n.directionalShadow[f]=te,n.directionalShadowMap[f]=se,n.directionalShadowMatrix[f]=P.shadow.matrix,A++}n.directional[f]=$,f++}else if(P.isSpotLight){let $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(H).multiplyScalar(Z),$.distance=G,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[S]=$;let j=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,j.updateMatrices(P),P.castShadow&&N++),n.spotLightMatrix[S]=j.matrix,P.castShadow){let te=t.get(P);te.shadowIntensity=j.intensity,te.shadowBias=j.bias,te.shadowNormalBias=j.normalBias,te.shadowRadius=j.radius,te.shadowMapSize=j.mapSize,n.spotShadow[S]=te,n.spotShadowMap[S]=se,_++}S++}else if(P.isRectAreaLight){let $=e.get(P);$.color.copy(H).multiplyScalar(Z),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=$,T++}else if(P.isPointLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let j=P.shadow,te=t.get(P);te.shadowIntensity=j.intensity,te.shadowBias=j.bias,te.shadowNormalBias=j.normalBias,te.shadowRadius=j.radius,te.shadowMapSize=j.mapSize,te.shadowCameraNear=j.camera.near,te.shadowCameraFar=j.camera.far,n.pointShadow[p]=te,n.pointShadowMap[p]=se,n.pointShadowMatrix[p]=P.shadow.matrix,E++}n.point[p]=$,p++}else if(P.isHemisphereLight){let $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(Z),$.groundColor.copy(P.groundColor).multiplyScalar(Z),n.hemi[M]=$,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==m||D.directionalLength!==f||D.pointLength!==p||D.spotLength!==S||D.rectAreaLength!==T||D.hemiLength!==M||D.numSunShadows!==g||D.numDirectionalShadows!==A||D.numPointShadows!==E||D.numSpotShadows!==_||D.numSpotMaps!==b||D.numLightProbes!==R)&&(n.sun.length=m,n.directional.length=f,n.spot.length=S,n.rectArea.length=T,n.point.length=p,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-N,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=R,D.sunLength=m,D.directionalLength=f,D.pointLength=p,D.spotLength=S,D.rectAreaLength=T,D.hemiLength=M,D.numSunShadows=g,D.numDirectionalShadows=A,D.numPointShadows=E,D.numSpotShadows=_,D.numSpotMaps=b,D.numLightProbes=R,n.version=Gg++)}function l(c,h){let u=0,d=0,m=0,g=0,v=0,f=0,p=h.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let M=c[S];if(M.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),d++}else if(M.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),m++}else if(M.isHemisphereLight){let A=n.hemi[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),f++}}}return{setup:o,setupView:l,state:n}}function lu(i){let e=new Wg(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Xg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new lu(i),e.set(s,[o])):r>=a.length?(o=new lu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var $g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yg=`uniform sampler2D shadow_pass;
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
}`,qg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Jg=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],cu=new vt,sr=new U,Jl=new U;function Zg(i,e,t){let n=new oi,s=new Se,r=new Se,a=new Mt,o=new ha,l=new ua,c={},h=t.maxTextureSize,u={[ui]:en,[en]:ui,[tn]:tn},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:$g,fragmentShader:Yg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new sn;g.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new je(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wi;let p=this.type;this.render=function(E,_,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===jc&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wi);let N=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ti),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=p!==this.type;V&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=E.length;P<H;P++){let Z=E[P],G=Z.shadow;if(G===void 0){ze("WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let se=G.getFrameExtents();s.multiply(se),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,G.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=$,G.map===null||V===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ns){if(Z.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new cn(s.x,s.y,{format:di,type:wn,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),G.map.texture.name=Z.name+".shadowMap",G.map.depthTexture=new Xn(s.x,s.y,bn),G.map.depthTexture.name=Z.name+".shadowMapDepth",G.map.depthTexture.format=Vn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ft,G.map.depthTexture.magFilter=Ft}else Z.isPointLight?(G.map=new ar(s.x),G.map.depthTexture=new Ls(s.x,Mn)):(G.map=new cn(s.x,s.y),G.map.depthTexture=new Xn(s.x,s.y,Mn)),G.map.depthTexture.name=Z.name+".shadowMap",G.map.depthTexture.format=Vn,this.type===wi?(G.map.depthTexture.compareFunction=$?Dl:Ll,G.map.depthTexture.minFilter=Kt,G.map.depthTexture.magFilter=Kt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ft,G.map.depthTexture.magFilter=Ft);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Z.isPointLight!==!0&&G.updateMatrices(Z,b);let te=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let we=0;we<j;we++){let Ne=G.getCamera(we);if(Z.isPointLight){let K=G.camera,fe=G.matrix,Ee=Z.distance||K.far;Ee!==K.far&&(K.far=Ee,K.updateProjectionMatrix()),sr.setFromMatrixPosition(Z.matrixWorld),K.position.copy(sr),Jl.copy(K.position),Jl.add(qg[we]),K.up.copy(Jg[we]),K.lookAt(Jl),K.updateMatrixWorld(),fe.makeTranslation(-sr.x,-sr.y,-sr.z),cu.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G._frustum.setFromProjectionMatrix(cu,K.coordinateSystem,K.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,we),i.clear();else{we===0&&(i.setRenderTarget(G.map),i.clear());let K=G.getViewport(we);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),O.viewport(a)}n=G.getFrustum(we),M(_,b,Ne,Z,te,this.type)}G.isPointLightShadow!==!0&&this.type===ns&&S(G,b),G.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(N,R,D)};function S(E,_){let b=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new cn(s.x,s.y,{format:di,type:wn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,v,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,b,m,v,null)}function T(E,_,b,N){let R=null,D=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)R=D;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=R.uuid,V=_.uuid,P=c[O];P===void 0&&(P={},c[O]=P);let H=P[V];H===void 0&&(H=R.clone(),P[V]=H,_.addEventListener("dispose",A)),R=H}if(R.visible=_.visible,R.wireframe=_.wireframe,N===ns?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=b}return R}function M(E,_,b,N,R,D){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===ns)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let P=e.update(E),H=E.material;if(Array.isArray(H)){let Z=P.groups;for(let G=0,se=Z.length;G<se;G++){let $=Z[G],j=H[$.materialIndex];if(j&&j.visible){let te=T(E,j,N,D);E.onBeforeShadow(i,E,_,b,P,te,$),i.renderBufferDirect(b,null,P,te,E,$),E.onAfterShadow(i,E,_,b,P,te,$)}}}else if(H.visible){let Z=T(E,H,N,D);E.onBeforeShadow(i,E,_,b,P,Z,null),i.renderBufferDirect(b,null,P,Z,E,null),E.onAfterShadow(i,E,_,b,P,Z,null)}}let V=E.children;for(let P=0,H=V.length;P<H;P++)M(V[P],_,b,N,R,D)}function A(E){E.target.removeEventListener("dispose",A);for(let b in c){let N=c[b],R=E.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function Kg(i,e){function t(){let C=!1,W=new Mt,J=null,ce=new Mt(0,0,0,0);return{setMask:function(oe){J!==oe&&!C&&(i.colorMask(oe,oe,oe,oe),J=oe)},setLocked:function(oe){C=oe},setClear:function(oe,ge,Fe,Je,ae){ae===!0&&(oe*=Je,ge*=Je,Fe*=Je),W.set(oe,ge,Fe,Je),ce.equals(W)===!1&&(i.clearColor(oe,ge,Fe,Je),ce.copy(W))},reset:function(){C=!1,J=null,ce.set(-1,0,0,0)}}}function n(){let C=!1,W=!1,J=null,ce=null,oe=null;return{setReversed:function(ge){if(W!==ge){let Fe=e.get("EXT_clip_control");ge?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),W=ge;let Je=oe;oe=null,this.setClear(Je)}},getReversed:function(){return W},setTest:function(ge){ge?_e(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(ge){J!==ge&&!C&&(i.depthMask(ge),J=ge)},setFunc:function(ge){if(W&&(ge=Dh[ge]),ce!==ge){switch(ge){case zr:i.depthFunc(i.NEVER);break;case kr:i.depthFunc(i.ALWAYS);break;case Hr:i.depthFunc(i.LESS);break;case Xi:i.depthFunc(i.LEQUAL);break;case Gr:i.depthFunc(i.EQUAL);break;case Vr:i.depthFunc(i.GEQUAL);break;case Wr:i.depthFunc(i.GREATER);break;case Xr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=ge}},setLocked:function(ge){C=ge},setClear:function(ge){oe!==ge&&(oe=ge,W&&(ge=1-ge),i.clearDepth(ge))},reset:function(){C=!1,J=null,ce=null,oe=null,W=!1}}}function s(){let C=!1,W=null,J=null,ce=null,oe=null,ge=null,Fe=null,Je=null,ae=null;return{setTest:function(Be){C||(Be?_e(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(Be){W!==Be&&!C&&(i.stencilMask(Be),W=Be)},setFunc:function(Be,qe,Me){(J!==Be||ce!==qe||oe!==Me)&&(i.stencilFunc(Be,qe,Me),J=Be,ce=qe,oe=Me)},setOp:function(Be,qe,Me){(ge!==Be||Fe!==qe||Je!==Me)&&(i.stencilOp(Be,qe,Me),ge=Be,Fe=qe,Je=Me)},setLocked:function(Be){C=Be},setClear:function(Be){ae!==Be&&(i.clearStencil(Be),ae=Be)},reset:function(){C=!1,W=null,J=null,ce=null,oe=null,ge=null,Fe=null,Je=null,ae=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},m=new WeakMap,g=[],v=null,f=!1,p=null,S=null,T=null,M=null,A=null,E=null,_=null,b=new Ze(0,0,0),N=0,R=!1,D=null,O=null,V=null,P=null,H=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,se=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec($)[1]),G=se>=1):$.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=se>=2);let j=null,te={},we=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),K=new Mt().fromArray(we),fe=new Mt().fromArray(Ne);function Ee(C,W,J,ce){let oe=new Uint8Array(4),ge=i.createTexture();i.bindTexture(C,ge),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<J;Fe++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(W,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(W+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return ge}let De={};De[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),De[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),De[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(Xi),ve(!1),pe(hl),_e(i.CULL_FACE),he(Ti);function _e(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Ue(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function pt(C,W){return d[C]!==W?(i.bindFramebuffer(C,W),d[C]=W,C===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=W),C===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=W),!0):!1}function Oe(C,W){let J=g,ce=!1;if(C){J=m.get(W),J===void 0&&(J=[],m.set(W,J));let oe=C.textures;if(J.length!==oe.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Fe=oe.length;ge<Fe;ge++)J[ge]=i.COLOR_ATTACHMENT0+ge;J.length=oe.length,ce=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,ce=!0);ce&&i.drawBuffers(J)}function Ve(C){return v!==C?(i.useProgram(C),v=C,!0):!1}let We={[Ei]:i.FUNC_ADD,[th]:i.FUNC_SUBTRACT,[nh]:i.FUNC_REVERSE_SUBTRACT};We[ih]=i.MIN,We[sh]=i.MAX;let ee={[rh]:i.ZERO,[ah]:i.ONE,[oh]:i.SRC_COLOR,[pl]:i.SRC_ALPHA,[fh]:i.SRC_ALPHA_SATURATE,[uh]:i.DST_COLOR,[ch]:i.DST_ALPHA,[lh]:i.ONE_MINUS_SRC_COLOR,[ml]:i.ONE_MINUS_SRC_ALPHA,[dh]:i.ONE_MINUS_DST_COLOR,[hh]:i.ONE_MINUS_DST_ALPHA,[ph]:i.CONSTANT_COLOR,[mh]:i.ONE_MINUS_CONSTANT_COLOR,[gh]:i.CONSTANT_ALPHA,[_h]:i.ONE_MINUS_CONSTANT_ALPHA};function he(C,W,J,ce,oe,ge,Fe,Je,ae,Be){if(C===Ti){f===!0&&(Ue(i.BLEND),f=!1);return}if(f===!1&&(_e(i.BLEND),f=!0),C!==eh){if(C!==p||Be!==R){if((S!==Ei||A!==Ei)&&(i.blendEquation(i.FUNC_ADD),S=Ei,A=Ei),Be)switch(C){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ul:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ke("WebGLState: Invalid blending: ",C);break}else switch(C){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ul:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dl:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fl:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",C);break}T=null,M=null,E=null,_=null,b.set(0,0,0),N=0,p=C,R=Be}return}oe=oe||W,ge=ge||J,Fe=Fe||ce,(W!==S||oe!==A)&&(i.blendEquationSeparate(We[W],We[oe]),S=W,A=oe),(J!==T||ce!==M||ge!==E||Fe!==_)&&(i.blendFuncSeparate(ee[J],ee[ce],ee[ge],ee[Fe]),T=J,M=ce,E=ge,_=Fe),(Je.equals(b)===!1||ae!==N)&&(i.blendColor(Je.r,Je.g,Je.b,ae),b.copy(Je),N=ae),p=C,R=!1}function ue(C,W){C.side===tn?Ue(i.CULL_FACE):_e(i.CULL_FACE);let J=C.side===en;W&&(J=!J),ve(J),C.blending===is&&C.transparent===!1?he(Ti):he(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ce=C.stencilWrite;o.setTest(ce),ce&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ie(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(C){D!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),D=C)}function pe(C){C!==Kc?(_e(i.CULL_FACE),C!==O&&(C===hl?i.cullFace(i.BACK):C===Qc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),O=C}function He(C){C!==V&&(G&&i.lineWidth(C),V=C)}function Ie(C,W,J){C?(_e(i.POLYGON_OFFSET_FILL),(P!==W||H!==J)&&(P=W,H=J,a.getReversed()&&(W=-W,J=-J),i.polygonOffset(W,J))):Ue(i.POLYGON_OFFSET_FILL)}function $e(C){C?_e(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function Qe(C){C===void 0&&(C=i.TEXTURE0+Z-1),j!==C&&(i.activeTexture(C),j=C)}function st(C,W,J){J===void 0&&(j===null?J=i.TEXTURE0+Z-1:J=j);let ce=te[J];ce===void 0&&(ce={type:void 0,texture:void 0},te[J]=ce),(ce.type!==C||ce.texture!==W)&&(j!==J&&(i.activeTexture(J),j=J),i.bindTexture(C,W||De[C]),ce.type=C,ce.texture=W)}function I(){let C=te[j];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Et(){try{i.compressedTexImage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function Ye(){try{i.compressedTexImage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function ot(){try{i.texSubImage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function me(){try{i.texSubImage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function xt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function q(){try{i.compressedTexSubImage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function re(){try{i.texStorage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function w(){try{i.texStorage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function x(){try{i.texImage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function B(){try{i.texImage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function ie(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function Q(C,W){u[C]!==W&&(i.pixelStorei(C,W),u[C]=W)}function de(C){K.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),K.copy(C))}function ne(C){fe.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),fe.copy(C))}function Y(C,W){let J=c.get(W);J===void 0&&(J=new WeakMap,c.set(W,J));let ce=J.get(C);ce===void 0&&(ce=i.getUniformBlockIndex(W,C.name),i.uniformBlockBinding(W,ce,ce),J.set(C,ce))}function F(C,W,J){let oe=c.get(W).get(C);l[oe]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,oe,J),l[oe]=J)}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,te={},d={},l={},m=new WeakMap,g=[],v=null,f=!1,p=null,S=null,T=null,M=null,A=null,E=null,_=null,b=new Ze(0,0,0),N=0,R=!1,D=null,O=null,V=null,P=null,H=null,K.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:Ue,bindFramebuffer:pt,drawBuffers:Oe,useProgram:Ve,setBlending:he,setMaterial:ue,setFlipSided:ve,setCullFace:pe,setLineWidth:He,setPolygonOffset:Ie,setScissorTest:$e,activeTexture:Qe,bindTexture:st,unbindTexture:I,compressedTexImage2D:Et,compressedTexImage3D:Ye,texImage2D:x,texImage3D:B,pixelStorei:Q,getParameter:ie,updateUBOMapping:Y,uniformBlockBinding:F,texStorage2D:re,texStorage3D:w,texSubImage2D:ot,texSubImage3D:me,compressedTexSubImage2D:xt,compressedTexSubImage3D:q,scissor:de,viewport:ne,reset:le}}function Qg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,u=new Set,d,m=new WeakMap,g=new Set,v=new FinalizationRegistry(w=>g.delete(w)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,x){return f?new OffscreenCanvas(w,x):bs("canvas")}function S(w,x,B){let ie=1,Q=re(w);if((Q.width>B||Q.height>B)&&(ie=B/Math.max(Q.width,Q.height)),ie<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let de=Math.floor(ie*Q.width),ne=Math.floor(ie*Q.height);d===void 0&&(d=p(de,ne));let Y=x?p(de,ne):d;return Y.width=de,Y.height=ne,Y.getContext("2d").drawImage(w,0,0,de,ne),ze("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+de+"x"+ne+")."),Y}else return"data"in w&&ze("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function T(w){return w.generateMipmaps}function M(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(w,x,B,ie,Q,de=!1){if(w!==null){if(i[w]!==void 0)return i[w];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ne;ie&&(ne=e.get("EXT_texture_norm16"),ne||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8),B===i.UNSIGNED_SHORT&&ne&&(Y=ne.R16_EXT),B===i.SHORT&&ne&&(Y=ne.R16_SNORM_EXT)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),x===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8),B===i.UNSIGNED_SHORT&&ne&&(Y=ne.RG16_EXT),B===i.SHORT&&ne&&(Y=ne.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&(B===i.UNSIGNED_SHORT&&ne&&(Y=ne.RGB16_EXT),B===i.SHORT&&ne&&(Y=ne.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),x===i.RGBA){let F=de?Ms:it.getTransfer(Q);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=F===lt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ne&&(Y=ne.RGBA16_EXT),B===i.SHORT&&ne&&(Y=ne.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(w,x){let B;return w?x===null||x===Mn||x===Ci?B=i.DEPTH24_STENCIL8:x===bn?B=i.DEPTH32F_STENCIL8:x===rs&&(B=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Mn||x===Ci?B=i.DEPTH_COMPONENT24:x===bn?B=i.DEPTH_COMPONENT32F:x===rs&&(B=i.DEPTH_COMPONENT16),B}function b(w,x){return T(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ft&&w.minFilter!==Kt?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function N(w){let x=new WeakRef(w);n.get(w).__ref=x,g.add(x),v.register(w,x,x)}function R(w){let x=n.get(w).__ref;x!==void 0&&(g.delete(x),v.unregister(x))}function D(w){V(w.target)}function O(w){P(w.target)}function V(w){w.removeEventListener("dispose",D),R(w),Z(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function P(w){w.removeEventListener("dispose",O),R(w),se(w)}function H(){for(let w of g){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?P(x):V(x))}g.clear(),u.clear()}function Z(w){let x=n.get(w);if(x.__webglInit===void 0)return;let B=w.source,ie=m.get(B);if(ie){let Q=ie[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(w),Object.keys(ie).length===0&&m.delete(B)}n.remove(w)}function G(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let B=w.source,ie=m.get(B);delete ie[x.__cacheKey],a.memory.textures--}function se(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let B=w.depthTexture;if(B&&B.renderTarget===w&&V(B),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let de=0;de<x.__webglFramebuffer[Q].length;de++)i.deleteFramebuffer(x.__webglFramebuffer[Q][de]);else i.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[Q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ie=w.textures;for(let Q=0,de=ie.length;Q<de;Q++){let ne=n.get(ie[Q]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove(ie[Q])}n.remove(w)}let $=0;function j(){$=0}function te(){return $}function we(w){$=w}function Ne(){let w=$;return w>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,w}function K(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function fe(w,x){let B=n.get(w);if(w.isVideoTexture&&xt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){let ie=w.image;if(ie===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(B,w,x);return}}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function Ee(w,x){let B=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){ue(B,w,x);return}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function De(w,x){let B=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){ue(B,w,x);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function _e(w,x){let B=n.get(w);if(w.version>0&&B.__version!==w.version){ve(B,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let Ue={[$r]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[Yr]:i.MIRRORED_REPEAT},pt={[Ft]:i.NEAREST,[vh]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[Aa]:i.LINEAR_MIPMAP_NEAREST,[Yn]:i.LINEAR_MIPMAP_LINEAR},Oe={[wh]:i.NEVER,[Nl]:i.ALWAYS,[Th]:i.LESS,[Ll]:i.LEQUAL,[Eh]:i.EQUAL,[Dl]:i.GEQUAL,[Ah]:i.GREATER,[Ch]:i.NOTEQUAL};function Ve(w,x){if(x.type===bn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Kt||x.magFilter===Aa||x.magFilter===Ks||x.magFilter===Yn||x.minFilter===Kt||x.minFilter===Aa||x.minFilter===Ks||x.minFilter===Yn)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Ue[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Ue[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Ue[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,pt[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,pt[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Oe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ft||x.minFilter!==Ks&&x.minFilter!==Yn||x.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function We(w,x){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",D),N(x));let ie=x.source,Q=m.get(ie);Q===void 0&&(Q={},m.set(ie,Q));let de=K(x);if(de!==w.__cacheKey){Q[de]===void 0&&(Q[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[de].usedTimes++;let ne=Q[w.__cacheKey];ne!==void 0&&(Q[w.__cacheKey].usedTimes--,ne.usedTimes===0&&G(x)),w.__cacheKey=de,w.__webglTexture=Q[de].texture}return B}function ee(w,x,B){return Math.floor(Math.floor(w/B)/x)}function he(w,x,B,ie){let de=w.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,B,ie,x.data);else{de.sort((C,W)=>C.start-W.start);let ne=0;for(let C=1;C<de.length;C++){let W=de[ne],J=de[C],ce=W.start+W.count,oe=ee(J.start,x.width,4),ge=ee(W.start,x.width,4);J.start<=ce+1&&oe===ge&&ee(J.start+J.count-1,x.width,4)===oe?W.count=Math.max(W.count,J.start+J.count-W.start):(++ne,de[ne]=J)}de.length=ne+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),F=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let C=0,W=de.length;C<W;C++){let J=de[C],ce=Math.floor(J.start/4),oe=Math.ceil(J.count/4),ge=ce%x.width,Fe=Math.floor(ce/x.width),Je=oe,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(i.TEXTURE_2D,0,ge,Fe,Je,ae,B,ie,x.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,F),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function ue(w,x,B){let ie=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ie=i.TEXTURE_3D);let Q=We(w,x),de=x.source;t.bindTexture(ie,w.__webglTexture,i.TEXTURE0+B);let ne=n.get(de);if(de.version!==ne.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ae=it.getPrimaries(it.workingColorSpace),Be=x.colorSpace===Jn?null:it.getPrimaries(x.colorSpace),qe=x.colorSpace===Jn||ae===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let F=S(x.image,!1,s.maxTextureSize);F=q(x,F);let le=r.convert(x.format,x.colorSpace),C=r.convert(x.type),W=E(x.internalFormat,le,C,x.normalized,x.colorSpace,x.isVideoTexture);Ve(ie,x);let J,ce=x.mipmaps,oe=x.isVideoTexture!==!0,ge=ne.__version===void 0||Q===!0,Fe=de.dataReady,Je=b(x,F);if(x.isDepthTexture)W=_(x.format===qn,x.type),ge&&(oe?t.texStorage2D(i.TEXTURE_2D,1,W,F.width,F.height):t.texImage2D(i.TEXTURE_2D,0,W,F.width,F.height,0,le,C,null));else if(x.isDataTexture)if(ce.length>0){oe&&ge&&t.texStorage2D(i.TEXTURE_2D,Je,W,ce[0].width,ce[0].height);for(let ae=0,Be=ce.length;ae<Be;ae++)J=ce[ae],oe?Fe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,J.width,J.height,le,C,J.data):t.texImage2D(i.TEXTURE_2D,ae,W,J.width,J.height,0,le,C,J.data);x.generateMipmaps=!1}else oe?(ge&&t.texStorage2D(i.TEXTURE_2D,Je,W,F.width,F.height),Fe&&he(x,F,le,C)):t.texImage2D(i.TEXTURE_2D,0,W,F.width,F.height,0,le,C,F.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){oe&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,W,ce[0].width,ce[0].height,F.depth);for(let ae=0,Be=ce.length;ae<Be;ae++)if(J=ce[ae],x.format!==Tn)if(le!==null)if(oe){if(Fe)if(x.layerUpdates.size>0){let qe=Gl(J.width,J.height,x.format,x.type);for(let Me of x.layerUpdates){let ut=J.data.subarray(Me*qe/J.data.BYTES_PER_ELEMENT,(Me+1)*qe/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Me,J.width,J.height,1,le,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,F.depth,le,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,W,J.width,J.height,F.depth,0,J.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,F.depth,le,C,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,W,J.width,J.height,F.depth,0,le,C,J.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{oe&&ge&&t.texStorage2D(i.TEXTURE_2D,Je,W,ce[0].width,ce[0].height);for(let ae=0,Be=ce.length;ae<Be;ae++)J=ce[ae],x.format!==Tn?le!==null?oe?Fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,J.width,J.height,le,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,W,J.width,J.height,0,J.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Fe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,J.width,J.height,le,C,J.data):t.texImage2D(i.TEXTURE_2D,ae,W,J.width,J.height,0,le,C,J.data)}else if(x.isDataArrayTexture)if(oe){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,W,F.width,F.height,F.depth),Fe)if(x.layerUpdates.size>0){let ae=Gl(F.width,F.height,x.format,x.type);for(let Be of x.layerUpdates){let qe=F.data.subarray(Be*ae/F.data.BYTES_PER_ELEMENT,(Be+1)*ae/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,F.width,F.height,1,le,C,qe)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,le,C,F.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,W,F.width,F.height,F.depth,0,le,C,F.data);else if(x.isData3DTexture)oe?(ge&&t.texStorage3D(i.TEXTURE_3D,Je,W,F.width,F.height,F.depth),Fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,le,C,F.data)):t.texImage3D(i.TEXTURE_3D,0,W,F.width,F.height,F.depth,0,le,C,F.data);else if(x.isFramebufferTexture){if(ge)if(oe)t.texStorage2D(i.TEXTURE_2D,Je,W,F.width,F.height);else{let ae=F.width,Be=F.height;for(let qe=0;qe<Je;qe++)t.texImage2D(i.TEXTURE_2D,qe,W,ae,Be,0,le,C,null),ae>>=1,Be>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let ae=i.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),F.parentNode!==ae){ae.appendChild(F),u.add(x),ae.onpaint=Be=>{let qe=Be.changedElements;for(let Me of u)qe.includes(Me.image)&&(Me.needsUpdate=!0)},ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,F);else{let qe=i.RGBA,Me=i.RGBA,ut=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qe,Me,ut,F)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(oe&&ge){let ae=re(ce[0]);t.texStorage2D(i.TEXTURE_2D,Je,W,ae.width,ae.height)}for(let ae=0,Be=ce.length;ae<Be;ae++)J=ce[ae],oe?Fe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,le,C,J):t.texImage2D(i.TEXTURE_2D,ae,W,le,C,J);x.generateMipmaps=!1}else if(oe){if(ge){let ae=re(F);t.texStorage2D(i.TEXTURE_2D,Je,W,ae.width,ae.height)}Fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,C,F)}else t.texImage2D(i.TEXTURE_2D,0,W,le,C,F);T(x)&&x.mipmapsAutoUpdate===!0&&M(ie),ne.__version=de.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function ve(w,x,B){if(x.image.length!==6)return;let ie=We(w,x),Q=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);let de=n.get(Q);if(Q.version!==de.__version||ie===!0){t.activeTexture(i.TEXTURE0+B);let ne=it.getPrimaries(it.workingColorSpace),Y=x.colorSpace===Jn?null:it.getPrimaries(x.colorSpace),F=x.colorSpace===Jn||ne===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let le=x.isCompressedTexture||x.image[0].isCompressedTexture,C=x.image[0]&&x.image[0].isDataTexture,W=[];for(let Me=0;Me<6;Me++)!le&&!C?W[Me]=S(x.image[Me],!0,s.maxCubemapSize):W[Me]=C?x.image[Me].image:x.image[Me],W[Me]=q(x,W[Me]);let J=W[0],ce=r.convert(x.format,x.colorSpace),oe=r.convert(x.type),ge=E(x.internalFormat,ce,oe,x.normalized,x.colorSpace),Fe=x.isVideoTexture!==!0,Je=de.__version===void 0||ie===!0,ae=Q.dataReady,Be=b(x,J);Ve(i.TEXTURE_CUBE_MAP,x);let qe;if(x.isDepthTexture){if(ge=_(x.format===qn,x.type),Je)if(Fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,J.width,J.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ge,J.width,J.height,0,ce,oe,null)}else if(le){Fe&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,ge,J.width,J.height);for(let Me=0;Me<6;Me++){qe=W[Me].mipmaps;for(let ut=0;ut<qe.length;ut++){let Dt=qe[ut];x.format!==Tn?ce!==null?Fe?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ut,0,0,Dt.width,Dt.height,ce,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ut,ge,Dt.width,Dt.height,0,Dt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ut,0,0,Dt.width,Dt.height,ce,oe,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ut,ge,Dt.width,Dt.height,0,ce,oe,Dt.data)}}}else{if(qe=x.mipmaps,Fe&&Je){qe.length>0&&Be++;let Me=re(W[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,ge,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(C){Fe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,W[Me].width,W[Me].height,ce,oe,W[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ge,W[Me].width,W[Me].height,0,ce,oe,W[Me].data);for(let ut=0;ut<qe.length;ut++){let Kn=qe[ut].image[Me].image;Fe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ut+1,0,0,Kn.width,Kn.height,ce,oe,Kn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ut+1,ge,Kn.width,Kn.height,0,ce,oe,Kn.data)}}else{Fe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ce,oe,W[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ge,ce,oe,W[Me]);for(let ut=0;ut<qe.length;ut++){let Dt=qe[ut];Fe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ut+1,0,0,ce,oe,Dt.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ut+1,ge,ce,oe,Dt.image[Me])}}}T(x)&&x.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),de.__version=Q.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function pe(w,x,B,ie,Q,de){let ne=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),F=E(B.internalFormat,ne,Y,B.normalized,B.colorSpace),le=n.get(x),C=n.get(B);if(C.__renderTarget=x,!le.__hasExternalTextures){let W=Math.max(1,x.width>>de),J=Math.max(1,x.height>>de);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,de,F,W,J,x.depth,0,ne,Y,null):t.texImage2D(Q,de,F,W,J,0,ne,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),me(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,Q,C.__webglTexture,0,ot(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,Q,C.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(w,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let ie=x.depthTexture,Q=ie&&ie.isDepthTexture?ie.type:null,de=_(x.stencilBuffer,Q),ne=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(x),de,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(x),de,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,de,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,w)}else{let ie=x.textures;for(let Q=0;Q<ie.length;Q++){let de=ie[Q],ne=r.convert(de.format,de.colorSpace),Y=r.convert(de.type),F=E(de.internalFormat,ne,Y,de.normalized,de.colorSpace);me(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(x),F,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(x),F,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,F,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(w,x,B){let ie=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(x.depthTexture);Q.__renderTarget=x;let de=ie?x.depthTexture.image[0]:x.depthTexture.image;(!Q.__webglTexture||de.width!==x.width||de.height!==x.height)&&(de.width=x.width,de.height=x.height,x.depthTexture.needsUpdate=!0),ie?_e(x.depthTexture,0):fe(x.depthTexture,0);let ne=Q.__webglTexture,Y=ot(x),F=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,le=x.depthTexture.format===qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Vn)me(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,F,ne,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,le,F,ne,0);else if(x.depthTexture.format===qn)me(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,F,ne,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,le,F,ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(w){let x=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let ie=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ie){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ie.removeEventListener("dispose",Q)};ie.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=ie}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let ie=0;ie<6;ie++)Ie(x.__webglFramebuffer[ie],w,ie);else w.texture.mipmaps.length>0?Ie(x.__webglFramebuffer[0],w,0):Ie(x.__webglFramebuffer,w,0);else if(B){x.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ie]),x.__webglDepthbuffer[ie]===void 0)x.__webglDepthbuffer[ie]=i.createRenderbuffer(),He(x.__webglDepthbuffer[ie],w,!1);else{let Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=x.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,de)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),He(x.__webglDepthbuffer,w,!1);else{let Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(w,x,B){let ie=n.get(w);x!==void 0&&pe(ie.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&$e(w)}function st(w){let x=w.texture,B=n.get(w),ie=n.get(x);w.addEventListener("dispose",O),N(w);let Q=w.textures,de=w.isWebGLCubeRenderTarget===!0,ne=Q.length>1;if(ne||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=x.version,a.memory.textures++),de){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let F=0;F<x.mipmaps.length;F++)B.__webglFramebuffer[Y][F]=i.createFramebuffer()}else B.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(x.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)B.__webglFramebuffer[Y]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ne)for(let Y=0,F=Q.length;Y<F;Y++){let le=n.get(Q[Y]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&me(w)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){let F=Q[Y];B.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let le=r.convert(F.format,F.colorSpace),C=r.convert(F.type),W=E(F.internalFormat,le,C,F.normalized,F.colorSpace,w.isXRRenderTarget===!0),J=ot(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,W,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),He(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let F=0;F<x.mipmaps.length;F++)pe(B.__webglFramebuffer[Y][F],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,F);else pe(B.__webglFramebuffer[Y],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);T(x)?M(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let Y=0,F=Q.length;Y<F;Y++){let le=Q[Y],C=n.get(le),W=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(W=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,C.__webglTexture),Ve(W,le),pe(B.__webglFramebuffer,w,le,i.COLOR_ATTACHMENT0+Y,W,0),T(le)&&M(W)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Y=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,ie.__webglTexture),Ve(Y,x),x.mipmaps.length>0)for(let F=0;F<x.mipmaps.length;F++)pe(B.__webglFramebuffer[F],w,x,i.COLOR_ATTACHMENT0,Y,F);else pe(B.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,Y,0);T(x)?M(Y):x.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&$e(w)}function I(w){let x=w.textures;for(let B=0,ie=x.length;B<ie;B++){let Q=x[B];if(T(Q)&&Q.mipmapsAutoUpdate===!0){let de=A(w),ne=n.get(Q).__webglTexture;t.bindTexture(de,ne),M(de),t.unbindTexture()}}}let Et=[];function Ye(w){if(w.samples>0){if(me(w)===!1){let x=w.textures,B=w.width,ie=w.height,Q=i.COLOR_BUFFER_BIT,de=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(w),Y=x.length>1;if(Y)for(let le=0;le<x.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let le=0;le<x.length;le++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[le]);let C=n.get(x[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,B,ie,0,0,B,ie,Q,i.NEAREST),l===!0&&(Et.length=0,Et.push(i.COLOR_ATTACHMENT0+le),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Et.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let le=0;le<x.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,ne.__webglColorRenderbuffer[le]);let C=n.get(x[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ot(w){return Math.min(s.maxSamples,w.samples)}function me(w){let x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function xt(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function q(w,x){let B=w.colorSpace,ie=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==Ss&&B!==Jn&&(it.getTransfer(B)===lt?(ie!==Tn||Q!==rn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",B)),x}function re(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=j,this.getTextureUnits=te,this.setTextureUnits=we,this.setTexture2D=fe,this.setTexture2DArray=Ee,this.setTexture3D=De,this.setTextureCube=_e,this.rebindTextures=Qe,this.setupRenderTarget=st,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=me,this.dispose=H}function jg(i,e){function t(n,s=Jn){let r,a=it.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===Ra)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Al)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tl)return i.BYTE;if(n===El)return i.SHORT;if(n===rs)return i.UNSIGNED_SHORT;if(n===Ca)return i.INT;if(n===Mn)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===Rl)return i.ALPHA;if(n===Pl)return i.RGB;if(n===Tn)return i.RGBA;if(n===Vn)return i.DEPTH_COMPONENT;if(n===qn)return i.DEPTH_STENCIL;if(n===Il)return i.RED;if(n===Ia)return i.RED_INTEGER;if(n===di)return i.RG;if(n===La)return i.RG_INTEGER;if(n===Da)return i.RGBA_INTEGER;if(n===Qs||n===js||n===er||n===tr)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Na||n===Ua||n===Fa||n===Oa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===za||n===ka||n===Ha||n===Ga||n===nr||n===Va)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ba||n===za)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ka)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ha)return r.COMPRESSED_R11_EAC;if(n===Ga)return r.COMPRESSED_SIGNED_R11_EAC;if(n===nr)return r.COMPRESSED_RG11_EAC;if(n===Va)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wa||n===Xa||n===$a||n===Ya||n===qa||n===Ja||n===Za||n===Ka||n===Qa||n===ja||n===eo||n===to||n===no||n===io)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ya)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ja)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Za)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ka)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ja)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===to)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===no)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===io)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===so||n===ro||n===ao)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===so)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ro)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oo||n===lo||n===ir||n===co)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ir)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ci?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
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

}`,nc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ds(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:e_,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ic=class extends Rn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null,v=typeof XRWebGLBinding<"u",f=new nc,p={},S=t.getContextAttributes(),T=null,M=null,A=[],E=[],_=new Se,b=null,N=null,R=new Zt;R.viewport=new Mt;let D=new Zt;D.viewport=new Mt;let O=[R,D],V=new ba,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let fe=A[K];return fe===void 0&&(fe=new Ji,A[K]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(K){let fe=A[K];return fe===void 0&&(fe=new Ji,A[K]=fe),fe.getGripSpace()},this.getHand=function(K){let fe=A[K];return fe===void 0&&(fe=new Ji,A[K]=fe),fe.getHandSpace()};function Z(K){let fe=E.indexOf(K.inputSource);if(fe===-1)return;let Ee=A[fe];Ee!==void 0&&(Ee.update(K.inputSource,K.frame,c||a),Ee.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",se);for(let K=0;K<A.length;K++){let fe=E[K];fe!==null&&(E[K]=null,A[K].disconnect(fe))}P=null,H=null,f.reset();for(let K in p)delete p[K];if(e.setRenderTarget(T),m=null,d=null,u=null,s=null,M=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),N!==null){let K=N.camera;K.fov=N.fov,K.zoom=N.zoom,K.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",se),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,De=null,_e=null;S.depth&&(_e=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=S.stencil?qn:Vn,De=S.stencil?Ci:Mn);let Ue={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ue),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new cn(d.textureWidth,d.textureHeight,{format:Tn,type:rn,depthTexture:new Xn(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ee={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new cn(m.framebufferWidth,m.framebufferHeight,{format:Tn,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function se(K){for(let fe=0;fe<K.removed.length;fe++){let Ee=K.removed[fe],De=E.indexOf(Ee);De>=0&&(E[De]=null,A[De].disconnect(Ee))}for(let fe=0;fe<K.added.length;fe++){let Ee=K.added[fe],De=E.indexOf(Ee);if(De===-1){for(let Ue=0;Ue<A.length;Ue++)if(Ue>=E.length){E.push(Ee),De=Ue;break}else if(E[Ue]===null){E[Ue]=Ee,De=Ue;break}if(De===-1)break}let _e=A[De];_e&&_e.connect(Ee)}}function $(K,fe){fe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(fe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let fe=K.near,Ee=K.far;f.texture!==null&&(f.depthNear>0&&(fe=f.depthNear),f.depthFar>0&&(Ee=f.depthFar)),V.near=D.near=R.near=fe,V.far=D.far=R.far=Ee,(P!==V.near||H!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),P=V.near,H=V.far),V.layers.mask=K.layers.mask|6,R.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;let De=K.parent,_e=V.cameras;$(V,De);for(let Ue=0;Ue<_e.length;Ue++)$(_e[Ue],De);V.projectionMatrix.copy(R.projectionMatrix),V.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&K.isPerspectiveCamera&&(N={camera:K,fov:K.fov,zoom:K.zoom}),j(K,V,De)};function j(K,fe,Ee){Ee===null?K.matrix.copy(fe.matrixWorld):(K.matrix.copy(Ee.matrixWorld),K.matrix.invert(),K.matrix.multiply(fe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(fe.projectionMatrix),K.projectionMatrixInverse.copy(fe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Jr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(V)},this.getCameraTexture=function(K){return p[K]};let te=null;function we(K,fe){if(h=fe.getViewerPose(c||a),g=fe,h!==null){let Ee=h.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let De=!1;Ee.length!==V.cameras.length&&(V.cameras.length=0,De=!0);for(let Oe=0;Oe<Ee.length;Oe++){let Ve=Ee[Oe],We=null;if(m!==null)We=m.getViewport(Ve);else{let he=u.getViewSubImage(d,Ve);We=he.viewport,Oe===0&&(e.setRenderTargetTextures(M,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(M))}let ee=O[Oe];ee===void 0&&(ee=new Zt,ee.layers.enable(Oe),ee.viewport=new Mt,O[Oe]=ee),ee.matrix.fromArray(Ve.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ve.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(We.x,We.y,We.width,We.height),Oe===0&&(V.matrix.copy(ee.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),De===!0&&V.cameras.push(ee)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Oe=u.getDepthInformation(Ee[0]);Oe&&Oe.isValid&&Oe.texture&&f.init(Oe,s.renderState)}if(_e&&_e.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Oe=0;Oe<Ee.length;Oe++){let Ve=Ee[Oe].camera;if(Ve){let We=p[Ve];We||(We=new Ds,p[Ve]=We);let ee=u.getCameraImage(Ve);We.sourceTexture=ee}}}}for(let Ee=0;Ee<A.length;Ee++){let De=E[Ee],_e=A[Ee];De!==null&&_e!==void 0&&_e.update(De,fe,c||a)}te&&te(K,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),g=null}let Ne=new hu;Ne.setAnimationLoop(we),this.setAnimationLoop=function(K){te=K},this.dispose=function(){}}},n_=new vt,vu=new Ge;vu.set(-1,0,0,0,1,0,0,0,1);function i_(i,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,zl(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,S,T,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),u(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,M)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),v(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,S,T):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===en&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===en&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let S=e.get(p),T=S.envMap,M=S.envMapRotation;T&&(f.envMap.value=T,f.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(vu),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,S,T){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*S,f.scale.value=T*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,S){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function v(f,p){let S=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s_(i,e,t,n){let s={},r={};function a(S,T){let M=T.program;n.uniformBlockBinding(S,M,s[S.id])}function o(S,T){let M=s[S.id];M===void 0&&(g(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",f));let A=T.program;n.updateUBOMapping(S,A);let E=e.render.frame;r[S.id]!==E&&(c(S),r[S.id]=E)}function l(S){let T=i.createBuffer(),M=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],M=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,_=M.length;E<_;E++){let b=M[E];if(Array.isArray(b))for(let N=0,R=b.length;N<R;N++)h(b[N],E,N,A);else h(b,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,T,M,A){if(d(S,T,M,A)===!0){let E=S.__offset,_=S.value;if(Array.isArray(_)){let b=0;for(let N=0;N<_.length;N++){let R=_[N],D=v(R,!0);u(R,S.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function u(S,T,M){typeof S=="number"||typeof S=="boolean"?T[M]=S:S.isMatrix3?(T[M]=S.elements[0],T[M+1]=S.elements[1],T[M+2]=S.elements[2],T[M+3]=0,T[M+4]=S.elements[3],T[M+5]=S.elements[4],T[M+6]=S.elements[5],T[M+7]=0,T[M+8]=S.elements[6],T[M+9]=S.elements[7],T[M+10]=S.elements[8],T[M+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-M),M):S.toArray(T,M)}function d(S,T,M,A){let E=S.value,_=T+"_"+M;if(Array.isArray(E)){A[_]===void 0&&(A[_]=[]);let b=A[_],N=!1;for(let R=0;R<E.length;R++)m(E[R],b,R)===!0&&(N=!0);return N}return m(E,A,_)}function m(S,T,M){if(T[M]===void 0)return typeof S=="number"||typeof S=="boolean"?T[M]=S:ArrayBuffer.isView(S)?T[M]=S.slice():T[M]=S.clone(),!0;{let A=T[M];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function g(S){let T=S.uniforms,M=0,A=16;for(let _=0,b=T.length;_<b;_++){let N=Array.isArray(T[_])?T[_]:[T[_]];for(let R=0,D=N.length;R<D;R++){let O=N[R],V=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(T[_])||Array.isArray(O.value),H=M;for(let G=0,se=V.length;G<se;G++){let $=V[G],j=v($,P),te=M%A,we=te%j.boundary,Ne=te+we;M+=we,Ne!==0&&A-Ne<j.storage&&(M+=A-Ne),G===0&&(H=M),M+=j.storage}let Z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Z((M-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let E=M%A;return E>0&&(M+=A-E),S.__size=M,S.__cache={},this}function v(S,T){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(S){let T=S.target;T.removeEventListener("dispose",f),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}var r_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Dn=null;function a_(){return Dn===null&&(Dn=new ta(r_,16,16,di,wn),Dn.name="DFG_LUT",Dn.minFilter=Kt,Dn.magFilter=Kt,Dn.wrapS=An,Dn.wrapT=An,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}var mo=class{constructor(e={}){let{canvas:t=Ph(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=rn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=m,f=new Set([Da,La,Ia]),p=new Set([rn,Mn,rs,Ci,Ra,Pa]),S=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,E=null,_=[],b=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,V=null,P=null,H=null;this._outputColorSpace=Jt;let Z=0,G=0,se=null,$=-1,j=null,te=new Mt,we=new Mt,Ne=null,K=new Ze(0),fe=0,Ee=t.width,De=t.height,_e=1,Ue=null,pt=null,Oe=new Mt(0,0,Ee,De),Ve=new Mt(0,0,Ee,De),We=!1,ee=new oi,he=new na,ue=!1,ve=!1,pe=new vt,He=new U,Ie=new Mt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function st(){return se===null?_e:1}let I=n;function Et(y,L){return t.getContext(y,L)}let Ye,ot,me,xt,q,re,w,x,B,ie,Q,de,ne,Y,F,le,C,W,J,ce,oe,ge,Fe;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Me,!1),I===null){let L="webgl2";if(I=Et(L,y),I===null)throw Et(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(y){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),ke("WebGLRenderer: "+y.message),y}function Je(){Ye=new _0(I),Ye.init(),oe=new jg(I,Ye),ot=new a0(I,Ye,e,oe),me=new Kg(I,Ye),ot.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),V=I.createFramebuffer(),P=I.createFramebuffer(),H=I.createFramebuffer(),xt=new v0(I),q=new Og,re=new Qg(I,Ye,me,q,ot,oe,xt),w=new g0(R),x=new Mf(I),ge=new s0(I,x),B=new x0(I,x,xt,ge),ie=new M0(I,B,x,ge,xt),W=new S0(I,ot,re),F=new o0(q),Q=new Fg(R,w,Ye,ot,ge,F),de=new i_(R,q),ne=new zg,Y=new Xg(Ye),C=new i0(R,w,me,ie,g,l),le=new Zg(R,ie,ot),Fe=new s_(I,xt,ot,me),J=new r0(I,Ye,xt),ce=new y0(I,Ye,xt),xt.programs=Q.programs,R.capabilities=ot,R.extensions=Ye,R.properties=q,R.renderLists=ne,R.shadowMap=le,R.state=me,R.info=xt}v!==rn&&(N=new w0(v,t.width,t.height,o,s,r));let ae=new ic(R,I);this.xr=ae,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let y=Ye.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ye.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(y){y!==void 0&&(_e=y,this.setSize(Ee,De,!1))},this.getSize=function(y){return y.set(Ee,De)},this.setSize=function(y,L,X=!0){if(ae.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=y,De=L,t.width=Math.floor(y*_e),t.height=Math.floor(L*_e),X===!0&&(t.style.width=y+"px",t.style.height=L+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(Ee*_e,De*_e).floor()},this.setDrawingBufferSize=function(y,L,X){Ee=y,De=L,_e=X,t.width=Math.floor(y*X),t.height=Math.floor(L*X),this.setViewport(0,0,y,L)},this.setEffects=function(y){if(v===rn){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let L=0;L<y.length;L++)if(y[L].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(te)},this.getViewport=function(y){return y.copy(Oe)},this.setViewport=function(y,L,X,z){y.isVector4?Oe.set(y.x,y.y,y.z,y.w):Oe.set(y,L,X,z),me.viewport(te.copy(Oe).multiplyScalar(st()).round())},this.getScissor=function(y){return y.copy(Ve)},this.setScissor=function(y,L,X,z){y.isVector4?Ve.set(y.x,y.y,y.z,y.w):Ve.set(y,L,X,z),me.scissor(we.copy(Ve).multiplyScalar(st()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(y){me.setScissorTest(We=y)},this.setOpaqueSort=function(y){Ue=y},this.setTransparentSort=function(y){pt=y},this.getClearColor=function(y){return y.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,X=!0){let z=0;if(y){let k=!1;if(se!==null){let ye=se.texture.format;k=f.has(ye)}if(k){let ye=se.texture.type,Ce=p.has(ye),xe=C.getClearColor(),Te=C.getClearAlpha(),Le=xe.r,Xe=xe.g,tt=xe.b;Ce?(S[0]=Le,S[1]=Xe,S[2]=tt,S[3]=Te,I.clearBufferuiv(I.COLOR,0,S)):(T[0]=Le,T[1]=Xe,T[2]=tt,T[3]=Te,I.clearBufferiv(I.COLOR,0,T))}else z|=I.COLOR_BUFFER_BIT}L&&(z|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&I.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),C.dispose(),ne.dispose(),Y.dispose(),re.dispose(),q.dispose(),w.dispose(),ie.dispose(),B.dispose(),ge.dispose(),Fe.dispose(),Q.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",dc),ae.removeEventListener("sessionend",fc),fi.stop()};function Be(y){y.preventDefault(),Fl("WebGLRenderer: Context Lost."),D=!0}function qe(){Fl("WebGLRenderer: Context Restored."),D=!1;let y=xt.autoReset,L=le.enabled,X=le.autoUpdate,z=le.needsUpdate,k=le.type;Je(),xt.autoReset=y,le.enabled=L,le.autoUpdate=X,le.needsUpdate=z,le.type=k}function Me(y){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ut(y){let L=y.target;L.removeEventListener("dispose",ut),Dt(L)}function Dt(y){Kn(y),q.remove(y)}function Kn(y){let L=q.get(y).programs;L!==void 0&&(L.forEach(function(X){Q.releaseProgram(X)}),y.isShaderMaterial&&Q.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,X,z,k,ye){L===null&&(L=$e);let Ce=k.isMesh&&k.matrixWorld.determinantAffine()<0,xe=ld(y,L,X,z,k);me.setMaterial(z,Ce);let Te=X.index,Le=1;if(z.wireframe===!0){if(Te=B.getWireframeAttribute(X),Te===void 0)return;Le=2}let Xe=X.drawRange,tt=X.attributes.position,Re=Xe.start*Le,nt=(Xe.start+Xe.count)*Le;ye!==null&&(Re=Math.max(Re,ye.start*Le),nt=Math.min(nt,(ye.start+ye.count)*Le)),Te!==null?(Re=Math.max(Re,0),nt=Math.min(nt,Te.count)):tt!=null&&(Re=Math.max(Re,0),nt=Math.min(nt,tt.count));let Ct=nt-Re;if(Ct<0||Ct===1/0)return;ge.setup(k,z,xe,X,Te);let gt,mt=J;if(Te!==null&&(gt=x.get(Te),mt=ce,mt.setIndex(gt)),k.isMesh)z.wireframe===!0?(me.setLineWidth(z.wireframeLinewidth*st()),mt.setMode(I.LINES)):mt.setMode(I.TRIANGLES);else if(k.isLine){let kt=z.linewidth;kt===void 0&&(kt=1),me.setLineWidth(kt*st()),k.isLineSegments?mt.setMode(I.LINES):k.isLineLoop?mt.setMode(I.LINE_LOOP):mt.setMode(I.LINE_STRIP)}else k.isPoints?mt.setMode(I.POINTS):k.isSprite&&mt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))mt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let kt=k._multiDrawStarts,Pe=k._multiDrawCounts,qt=k._multiDrawCount,at=Te?x.get(Te).bytesPerElement:1,pi=q.get(z).currentProgram.getUniforms();for(let Ht=0;Ht<qt;Ht++)pi.setValue(I,"_gl_DrawID",Ht),mt.render(kt[Ht]/at,Pe[Ht])}else if(k.isInstancedMesh)mt.renderInstances(Re,Ct,k.count);else if(X.isInstancedBufferGeometry){let kt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Pe=Math.min(X.instanceCount,kt);mt.renderInstances(Re,Ct,Pe)}else mt.render(Re,Ct)};function uc(y,L,X,z){O!==null&&y.isNodeMaterial&&O.setObject(z,y),ue===!0&&F.setState(y,X,!1),y.transparent===!0&&y.side===tn&&y.forceSinglePass===!1?(y.side=en,y.needsUpdate=!0,us(y,L,z),y.side=ui,y.needsUpdate=!0,us(y,L,z),y.side=tn):us(y,L,z)}this.compile=function(y,L,X=null){X===null&&(X=y),O!==null&&O.renderStart(y,L,X),E=Y.get(X),E.init(L),b.push(E),X.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(E.pushLight(k),k.castShadow&&E.pushShadow(k))}),y!==X&&y.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(E.pushLight(k),k.castShadow&&E.pushShadow(k))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),ve=this.localClippingEnabled,ue=F.init(this.clippingPlanes,ve),ue===!0&&F.setGlobalState(this.clippingPlanes,L),O!==null&&le.render(E.state.shadowsArray,X,L);let z=new Set;return y.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ye=k.material;if(ye)if(Array.isArray(ye))for(let Ce=0;Ce<ye.length;Ce++){let xe=ye[Ce];uc(xe,X,L,k),z.add(xe)}else uc(ye,X,L,k),z.add(ye)}),E=b.pop(),O!==null&&O.renderEnd(),z},this.compileAsync=function(y,L,X=null){let z=this.compile(y,L,X);return new Promise(k=>{function ye(){if(z.forEach(function(Ce){let Te=q.get(Ce).currentProgram;(Te===void 0||Te.isReady())&&z.delete(Ce)}),z.size===0){k(y);return}setTimeout(ye,10)}Ye.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Eo=null;function ad(y){Eo&&Eo(y)}function dc(){fi.stop()}function fc(){fi.start()}let fi=new hu;fi.setAnimationLoop(ad),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(y){Eo=y,ae.setAnimationLoop(y),y===null?fi.stop():fi.start()},ae.addEventListener("sessionstart",dc),ae.addEventListener("sessionend",fc),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(y,L);let X=ae.enabled===!0&&ae.isPresenting===!0,z=N!==null&&(se===null||X)&&N.begin(R,se);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(L),L=ae.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,L,se),E=Y.get(y,b.length),E.init(L),E.state.textureUnits=re.getTextureUnits(),b.push(E),pe.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?he.setFromArrayCamera(L):ee.setFromProjectionMatrix(pe,mn,L.reversedDepth),ve=this.localClippingEnabled,ue=F.init(this.clippingPlanes,ve),A=ne.get(y,_.length),A.init(),_.push(A),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ce=R.xr.getDepthSensingMesh();Ce!==null&&Ao(Ce,L,-1/0,R.sortObjects)}Ao(y,L,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(E.state.lightsArray),R.sortObjects===!0&&A.sort(Ue,pt),Qe=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Qe&&C.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),ue===!0&&F.beginShadows();let k=E.state.shadowsArray;if(le.render(k,y,L),ue===!0&&F.endShadows(),(z&&N.hasRenderPass())===!1){let Ce=A.opaque,xe=A.transmissive;if(E.setupLights(),L.isArrayCamera){let Te=L.cameras;if(xe.length>0)for(let Le=0,Xe=Te.length;Le<Xe;Le++){let tt=Te[Le];mc(Ce,xe,y,tt)}Qe&&C.render(y);for(let Le=0,Xe=Te.length;Le<Xe;Le++){let tt=Te[Le];pc(A,y,tt,tt.viewport)}}else xe.length>0&&mc(Ce,xe,y,L),Qe&&C.render(y),pc(A,y,L)}se!==null&&G===0&&(re.updateMultisampleRenderTarget(se),re.updateRenderTargetMipmap(se)),z&&N.end(R),y.isScene===!0&&y.onAfterRender(R,y,L),ge.resetDefaultState(),$=-1,j=null,b.pop(),b.length>0?(E=b[b.length-1],re.setTextureUnits(E.state.textureUnits),ue===!0&&F.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,O!==null&&O.renderEnd()};function Ao(y,L,X,z){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){let Ce=L.isArrayCamera?he:ee;if(!y.frustumCulled||y.intersectsFrustum(Ce)){z&&Ie.setFromMatrixPosition(y.matrixWorld).applyMatrix4(pe);let xe=ie.update(y),Te=y.material;Te.visible&&A.push(y,xe,Te,X,Ie.z,null,L)}}else if(y.isMesh||y.isLine||y.isPoints){let Ce=L.isArrayCamera?he:ee;if(!y.frustumCulled||y.intersectsFrustum(Ce)){let xe=ie.update(y),Te=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ie.copy(y.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ie.copy(xe.boundingSphere.center)),Ie.applyMatrix4(y.matrixWorld).applyMatrix4(pe)),Array.isArray(Te)){let Le=xe.groups;for(let Xe=0,tt=Le.length;Xe<tt;Xe++){let Re=Le[Xe],nt=Te[Re.materialIndex];nt&&nt.visible&&A.push(y,xe,nt,X,Ie.z,Re,L)}}else Te.visible&&A.push(y,xe,Te,X,Ie.z,null,L)}}}let ye=y.children;for(let Ce=0,xe=ye.length;Ce<xe;Ce++)Ao(ye[Ce],L,X,z)}function pc(y,L,X,z){let{opaque:k,transmissive:ye,transparent:Ce}=y;E.setupLightsView(X),ue===!0&&F.setGlobalState(R.clippingPlanes,X),z&&me.viewport(te.copy(z)),k.length>0&&fr(k,L,X),ye.length>0&&fr(ye,L,X),Ce.length>0&&fr(Ce,L,X),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function mc(y,L,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let Re=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new cn(1,1,{generateMipmaps:!0,type:Re?wn:rn,minFilter:Yn,samples:Math.max(4,ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let ye=E.state.transmissionRenderTarget[z.id],Ce=z.viewport||te;ye.setSize(Ce.z*R.transmissionResolutionScale,Ce.w*R.transmissionResolutionScale);let xe=R.getRenderTarget(),Te=R.getActiveCubeFace(),Le=R.getActiveMipmapLevel();R.setRenderTarget(ye),R.getClearColor(K),fe=R.getClearAlpha(),fe<1&&R.setClearColor(16777215,.5),R.clear(),Qe&&C.render(X);let Xe=R.toneMapping;R.toneMapping=Ln;let tt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),ue===!0&&F.setGlobalState(R.clippingPlanes,z),fr(y,X,z),re.updateMultisampleRenderTarget(ye),re.updateRenderTargetMipmap(ye),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let nt=0,Ct=L.length;nt<Ct;nt++){let gt=L[nt],{object:mt,geometry:kt,material:Pe,group:qt}=gt;if(Pe.side===tn&&mt.layers.test(z.layers)){let at=Pe.side;Pe.side=en,Pe.needsUpdate=!0,gc(mt,X,z,kt,Pe,qt),Pe.side=at,Pe.needsUpdate=!0,Re=!0}}Re===!0&&(re.updateMultisampleRenderTarget(ye),re.updateRenderTargetMipmap(ye))}R.setRenderTarget(xe,Te,Le),R.setClearColor(K,fe),tt!==void 0&&(z.viewport=tt),R.toneMapping=Xe}function fr(y,L,X){let z=L.isScene===!0?L.overrideMaterial:null;for(let k=0,ye=y.length;k<ye;k++){let Ce=y[k],{object:xe,geometry:Te,group:Le}=Ce,Xe=Ce.material;Xe.allowOverride===!0&&z!==null&&(Xe=z),xe.layers.test(X.layers)&&gc(xe,L,X,Te,Xe,Le)}}function gc(y,L,X,z,k,ye){O!==null&&k.isNodeMaterial&&O.setObject(y,k),y.onBeforeRender(R,L,X,z,k,ye),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),k.onBeforeRender(R,L,X,z,y,ye),k.transparent===!0&&k.side===tn&&k.forceSinglePass===!1?(k.side=en,k.needsUpdate=!0,R.renderBufferDirect(X,L,z,k,y,ye),k.side=ui,k.needsUpdate=!0,R.renderBufferDirect(X,L,z,k,y,ye),k.side=tn):R.renderBufferDirect(X,L,z,k,y,ye),y.onAfterRender(R,L,X,z,k,ye)}function _c(y){let L=0;for(let X of y)X.texture!==null&&L++;return L}function us(y,L,X){L.isScene!==!0&&(L=$e);let z=q.get(y),k=E.state.lights,ye=E.state.shadowsArray,Ce=k.state.version,xe=Q.getParameters(y,k.state,ye,L,X,E.state.lightProbeGridArray),Te=Q.getProgramCacheKey(xe),Le=z.programs;z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let Xe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;z.envMap=w.get(y.envMap||z.environment,Xe),z.envMapRotation=z.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Le===void 0&&(y.addEventListener("dispose",ut),Le=new Map,z.programs=Le,z.programVariants=new Map);let tt=Le.get(Te);if(tt!==void 0){if(z.currentProgram===tt&&z.lightsStateVersion===Ce)return yc(y,xe),tt}else xe.uniforms=Q.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,X,xe),y.onBeforeCompile(xe,R),tt=Q.acquireProgram(xe,Te),Le.set(Te,tt),z.uniforms=xe.uniforms;let Re=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Re.clippingPlanes=F.uniform),yc(y,xe),z.needsLights=hd(y),z.lightsStateVersion=Ce,z.needsLights&&(Re.ambientLightColor.value=k.state.ambient,Re.lightProbe.value=k.state.probe,Re.sunLights.value=k.state.sun,Re.sunLightShadows.value=k.state.sunShadow,Re.directionalLights.value=k.state.directional,Re.directionalLightShadows.value=k.state.directionalShadow,Re.spotLights.value=k.state.spot,Re.spotLightShadows.value=k.state.spotShadow,Re.rectAreaLights.value=k.state.rectArea,Re.ltc_1.value=k.state.rectAreaLTC1,Re.ltc_2.value=k.state.rectAreaLTC2,Re.pointLights.value=k.state.point,Re.pointLightShadows.value=k.state.pointShadow,Re.hemisphereLights.value=k.state.hemi,Re.sunShadowMatrix.value=k.state.sunShadowMatrix,Re.sunShadowCascade.value=k.state.sunShadowCascade,Re.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Re.spotLightMatrix.value=k.state.spotLightMatrix,Re.spotLightMap.value=k.state.spotLightMap,Re.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=_c(E.state.lightProbeGridArray),z.currentProgram=tt,z.uniformsList=null,tt}function od(y,L,X,z,k){let ye=q.get(y),Ce=ye.currentProgram.id+","+z+","+k,xe=ye.programVariants.get(Ce);return xe===void 0?(xe=us(y,L,X),ye.programVariants.set(Ce,xe)):(ye.currentProgram=xe,ye.uniformsList=null,ye.outputColorSpace=z,ye.toneMapping=k),xe}function xc(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=os.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function yc(y,L){let X=q.get(y);X.outputColorSpace=L.outputColorSpace,X.batching=L.batching,X.batchingColor=L.batchingColor,X.instancing=L.instancing,X.instancingColor=L.instancingColor,X.instancingMorph=L.instancingMorph,X.skinning=L.skinning,X.morphTargets=L.morphTargets,X.morphNormals=L.morphNormals,X.morphColors=L.morphColors,X.morphTargetsCount=L.morphTargetsCount,X.numClippingPlanes=L.numClippingPlanes,X.numIntersection=L.numClipIntersection,X.vertexAlphas=L.vertexAlphas,X.vertexTangents=L.vertexTangents,X.toneMapping=L.toneMapping}function ld(y,L,X,z,k){L.isScene!==!0&&(L=$e),re.resetTextureUnits();let ye=L.fog,Ce=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,xe=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:it.workingColorSpace,Te=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Le=w.get(z.envMap||Ce,Te),Xe=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,tt=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Re=!!X.morphAttributes.position,nt=!!X.morphAttributes.normal,Ct=!!X.morphAttributes.color,gt=Ln;z.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(gt=R.toneMapping);let mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,kt=mt!==void 0?mt.length:0,Pe=q.get(z),qt=E.state.lights;if(ue===!0&&(ve===!0||y!==j)){let wt=y===j&&z.id===$;F.setState(z,y,wt)}let at=!1,pi=!1;z.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==qt.state.version||k.isBatchedMesh&&Pe.batching===!1||!k.isBatchedMesh&&Pe.batching===!0||k.isBatchedMesh&&Pe.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Pe.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Pe.instancing===!1||!k.isInstancedMesh&&Pe.instancing===!0||k.isSkinnedMesh&&Pe.skinning===!1||!k.isSkinnedMesh&&Pe.skinning===!0||k.isInstancedMesh&&Pe.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Pe.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Pe.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Pe.instancingMorph===!1&&k.morphTexture!==null||Pe.envMap!==Le||z.fog===!0&&Pe.fog!==ye||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==F.numPlanes||Pe.numIntersection!==F.numIntersection)||Pe.vertexAlphas!==Xe||Pe.vertexTangents!==tt||Pe.morphTargets!==Re||Pe.morphNormals!==nt||Pe.morphColors!==Ct||Pe.morphTargetsCount!==kt||Pe.numLightProbeGrids!==_c(E.state.lightProbeGridArray)?at=!0:(Pe.outputColorSpace!==xe||Pe.toneMapping!==gt)&&(pi=!0):(at=!0,Pe.__version=z.version);let Ht=Pe.currentProgram;(at===!0||pi===!0)&&(Ht=pi===!0?od(z,L,k,xe,gt):us(z,L,k),O&&z.isNodeMaterial&&O.onUpdateProgram(z,Ht,Pe));let pr=!1,Qn=!1,mi=!1,rt=Ht.getUniforms(),zt=Pe.uniforms;if(me.useProgram(Ht.program)&&(pr=!0,Qn=!0,mi=!0),z.id!==$&&($=z.id,Qn=!0),pr||j!==y){me.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),rt.setValue(I,"projectionMatrix",y.projectionMatrix),rt.setValue(I,"viewMatrix",y.matrixWorldInverse);let Nt=rt.map.cameraPosition;Nt!==void 0&&Nt.setValue(I,He.setFromMatrixPosition(y.matrixWorld)),ot.logarithmicDepthBuffer&&rt.setValue(I,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&rt.setValue(I,"isOrthographic",y.isOrthographicCamera===!0),j!==y&&(j=y,Qn=!0,mi=!0)}if(Pe.needsLights&&(qt.state.sunShadowMap.length>0&&rt.setValue(I,"sunShadowMap",qt.state.sunShadowMap,re),qt.state.directionalShadowMap.length>0&&rt.setValue(I,"directionalShadowMap",qt.state.directionalShadowMap,re),qt.state.spotShadowMap.length>0&&rt.setValue(I,"spotShadowMap",qt.state.spotShadowMap,re),qt.state.pointShadowMap.length>0&&rt.setValue(I,"pointShadowMap",qt.state.pointShadowMap,re)),k.isSkinnedMesh){rt.setOptional(I,k,"bindMatrix"),rt.setOptional(I,k,"bindMatrixInverse");let wt=k.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),rt.setValue(I,"boneTexture",wt.boneTexture,re))}k.isBatchedMesh&&(rt.setOptional(I,k,"batchingTexture"),rt.setValue(I,"batchingTexture",k._matricesTexture,re),rt.setOptional(I,k,"batchingIdTexture"),rt.setValue(I,"batchingIdTexture",k._indirectTexture,re),rt.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&rt.setValue(I,"batchingColorTexture",k._colorsTexture,re));let _n=X.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&W.update(k,X,Ht),(Qn||Pe.receiveShadow!==k.receiveShadow)&&(Pe.receiveShadow=k.receiveShadow,rt.setValue(I,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(zt.envMapIntensity.value=L.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=a_()),Qn){if(rt.setValue(I,"toneMappingExposure",R.toneMappingExposure),Pe.needsLights&&cd(zt,mi),ye&&z.fog===!0&&de.refreshFogUniforms(zt,ye),de.refreshMaterialUniforms(zt,z,_e,De,E.state.transmissionRenderTarget[y.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let wt=M,Nt=0;for(let Fn of E.state.lightProbeGridArray)Fn.texture!==null&&(wt.textures[Nt]=Fn.texture,wt.min[Nt]=Fn.boundingBox.min,wt.max[Nt]=Fn.boundingBox.max,wt.resolution[Nt]=Fn.resolution,Nt++);for(let Fn in wt)wt[Fn].length=Nt;zt.probesSH.value=wt.textures,zt.probesMin.value=wt.min,zt.probesMax.value=wt.max,zt.probesResolution.value=wt.resolution}os.upload(I,xc(Pe),zt,re)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(os.upload(I,xc(Pe),zt,re),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&rt.setValue(I,"center",k.center),rt.setValue(I,"modelViewMatrix",k.modelViewMatrix),rt.setValue(I,"normalMatrix",k.normalMatrix),rt.setValue(I,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let wt=z.uniformsGroups;for(let Nt=0,Fn=wt.length;Nt<Fn;Nt++){let Sc=wt[Nt];Fe.update(Sc,Ht),Fe.bind(Sc,Ht)}}return Ht}function cd(y,L){y.ambientLightColor.needsUpdate=L,y.lightProbe.needsUpdate=L,y.sunLights.needsUpdate=L,y.sunLightShadows.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function hd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(y,L,X){let z=q.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),q.get(y.texture).__webglTexture=L,q.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){let X=q.get(y);X.__webglFramebuffer=L,X.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(y,L=0,X=0){se=y,Z=L,G=X;let z=null,k=!1,ye=!1;if(y){let xe=q.get(y);if(xe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(I.FRAMEBUFFER,xe.__webglFramebuffer),te.copy(y.viewport),we.copy(y.scissor),Ne=y.scissorTest,me.viewport(te),me.scissor(we),me.setScissorTest(Ne),$=-1;return}else if(xe.__webglFramebuffer===void 0)re.setupRenderTarget(y);else if(xe.__hasExternalTextures)re.rebindTextures(y,q.get(y.texture).__webglTexture,q.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Xe=y.depthTexture;if(xe.__boundDepthTexture!==Xe){if(Xe!==null&&q.has(Xe)&&(y.width!==Xe.image.width||y.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(y)}}let Te=y.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ye=!0);let Le=q.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Le[L])?z=Le[L][X]:z=Le[L],k=!0):y.samples>0&&re.useMultisampledRTT(y)===!1?z=q.get(y).__webglMultisampledFramebuffer:Array.isArray(Le)?z=Le[X]:z=Le,te.copy(y.viewport),we.copy(y.scissor),Ne=y.scissorTest}else te.copy(Oe).multiplyScalar(_e).floor(),we.copy(Ve).multiplyScalar(_e).floor(),Ne=We;if(X!==0&&(z=V),me.bindFramebuffer(I.FRAMEBUFFER,z)&&me.drawBuffers(y,z),me.viewport(te),me.scissor(we),me.setScissorTest(Ne),k){let xe=q.get(y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+L,xe.__webglTexture,X)}else if(ye){let xe=L;for(let Te=0;Te<y.textures.length;Te++){let Le=q.get(y.textures[Te]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Te,Le.__webglTexture,X,xe)}}else if(y!==null&&X!==0){let xe=q.get(y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,xe.__webglTexture,X)}$=-1};function vc(y){let L=q.get(y);return(L.__readFormat!==y.format||L.__readType!==y.type)&&(L.__readFormat=y.format,L.__readType=y.type,L.__formatReadable=ot.textureFormatReadable(y.format),L.__typeReadable=ot.textureTypeReadable(y.type)),L}this.readRenderTargetPixels=function(y,L,X,z,k,ye,Ce,xe=0){if(!(y&&y.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=q.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0&&(Te=Te[Ce],Array.isArray(Te)&&(Te=Te[0])),Te){me.bindFramebuffer(I.FRAMEBUFFER,Te);try{let Le=y.textures[xe],Xe=Le.format,tt=Le.type;y.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+xe);let Re=vc(Le);if(Re.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-z&&X>=0&&X<=y.height-k&&I.readPixels(L,X,z,k,oe.convert(Xe),oe.convert(tt),ye)}finally{let Le=se!==null?q.get(se).__webglFramebuffer:null;me.bindFramebuffer(I.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(y,L,X,z,k,ye,Ce,xe=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=q.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0&&(Te=Te[Ce],Array.isArray(Te)&&(Te=Te[0])),Te)if(L>=0&&L<=y.width-z&&X>=0&&X<=y.height-k){me.bindFramebuffer(I.FRAMEBUFFER,Te);let Le=y.textures[xe],Xe=Le.format,tt=Le.type;y.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+xe);let Re=vc(Le);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.bufferData(I.PIXEL_PACK_BUFFER,ye.byteLength,I.STREAM_READ),I.readPixels(L,X,z,k,oe.convert(Xe),oe.convert(tt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let Ct=se!==null?q.get(se).__webglFramebuffer:null;me.bindFramebuffer(I.FRAMEBUFFER,Ct);let gt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Lh(I,gt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ye),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(nt),I.deleteSync(gt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,X=0){let z=Math.pow(2,-X),k=Math.floor(y.image.width*z),ye=Math.floor(y.image.height*z),Ce=L!==null?L.x:0,xe=L!==null?L.y:0;re.setTexture2D(y,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,Ce,xe,k,ye),me.unbindTexture()},this.copyTextureToTexture=function(y,L,X=null,z=null,k=0,ye=0){let Ce,xe,Te,Le,Xe,tt,Re,nt,Ct,gt=y.isCompressedTexture?y.mipmaps[ye]:y.image;if(X!==null)Ce=X.max.x-X.min.x,xe=X.max.y-X.min.y,Te=X.isBox3?X.max.z-X.min.z:1,Le=X.min.x,Xe=X.min.y,tt=X.isBox3?X.min.z:0;else{let rt=Math.pow(2,-k);Ce=Math.floor(gt.width*rt),xe=Math.floor(gt.height*rt),y.isDataArrayTexture?Te=gt.depth:y.isData3DTexture?Te=Math.floor(gt.depth*rt):Te=1,Le=0,Xe=0,tt=0}z!==null?(Re=z.x,nt=z.y,Ct=z.z):(Re=0,nt=0,Ct=0);let mt=oe.convert(L.format),kt=oe.convert(L.type),Pe;L.isData3DTexture?(re.setTexture3D(L,0),Pe=I.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(re.setTexture2DArray(L,0),Pe=I.TEXTURE_2D_ARRAY):(re.setTexture2D(L,0),Pe=I.TEXTURE_2D),me.activeTexture(I.TEXTURE0),me.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,L.flipY),me.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),me.pixelStorei(I.UNPACK_ALIGNMENT,L.unpackAlignment);let qt=me.getParameter(I.UNPACK_ROW_LENGTH),at=me.getParameter(I.UNPACK_IMAGE_HEIGHT),pi=me.getParameter(I.UNPACK_SKIP_PIXELS),Ht=me.getParameter(I.UNPACK_SKIP_ROWS),pr=me.getParameter(I.UNPACK_SKIP_IMAGES);me.pixelStorei(I.UNPACK_ROW_LENGTH,gt.width),me.pixelStorei(I.UNPACK_IMAGE_HEIGHT,gt.height),me.pixelStorei(I.UNPACK_SKIP_PIXELS,Le),me.pixelStorei(I.UNPACK_SKIP_ROWS,Xe),me.pixelStorei(I.UNPACK_SKIP_IMAGES,tt);let Qn=y.isDataArrayTexture||y.isData3DTexture,mi=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){let rt=q.get(y),zt=q.get(L),_n=q.get(rt.__renderTarget),wt=q.get(zt.__renderTarget);me.bindFramebuffer(I.READ_FRAMEBUFFER,_n.__webglFramebuffer),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Nt=0;Nt<Te;Nt++)Qn&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,q.get(y).__webglTexture,k,tt+Nt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,q.get(L).__webglTexture,ye,Ct+Nt)),I.blitFramebuffer(Le,Xe,Le+Ce,Xe+xe,Re,nt,Re+Ce,nt+xe,I.DEPTH_BUFFER_BIT,I.NEAREST);me.bindFramebuffer(I.READ_FRAMEBUFFER,null),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||y.isRenderTargetTexture||q.has(y)){let rt=q.get(y),zt=q.get(L);me.bindFramebuffer(I.READ_FRAMEBUFFER,P),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,H);for(let _n=0;_n<Te;_n++)Qn?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,rt.__webglTexture,k,tt+_n):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,rt.__webglTexture,k),mi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zt.__webglTexture,ye,Ct+_n):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,zt.__webglTexture,ye),k!==0?I.blitFramebuffer(Le,Xe,Le+Ce,Xe+xe,Re,nt,Re+Ce,nt+xe,I.COLOR_BUFFER_BIT,I.NEAREST):mi?I.copyTexSubImage3D(Pe,ye,Re,nt,Ct+_n,Le,Xe,Ce,xe):I.copyTexSubImage2D(Pe,ye,Re,nt,Le,Xe,Ce,xe);me.bindFramebuffer(I.READ_FRAMEBUFFER,null),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else mi?y.isDataTexture||y.isData3DTexture?I.texSubImage3D(Pe,ye,Re,nt,Ct,Ce,xe,Te,mt,kt,gt.data):L.isCompressedArrayTexture?I.compressedTexSubImage3D(Pe,ye,Re,nt,Ct,Ce,xe,Te,mt,gt.data):I.texSubImage3D(Pe,ye,Re,nt,Ct,Ce,xe,Te,mt,kt,gt):y.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ye,Re,nt,Ce,xe,mt,kt,gt.data):y.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ye,Re,nt,gt.width,gt.height,mt,gt.data):I.texSubImage2D(I.TEXTURE_2D,ye,Re,nt,Ce,xe,mt,kt,gt);me.pixelStorei(I.UNPACK_ROW_LENGTH,qt),me.pixelStorei(I.UNPACK_IMAGE_HEIGHT,at),me.pixelStorei(I.UNPACK_SKIP_PIXELS,pi),me.pixelStorei(I.UNPACK_SKIP_ROWS,Ht),me.pixelStorei(I.UNPACK_SKIP_IMAGES,pr),ye===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&I.generateMipmap(Pe),me.unbindTexture()},this.initRenderTarget=function(y){q.get(y).__webglFramebuffer===void 0&&re.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?re.setTextureCube(y,0):y.isData3DTexture?re.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?re.setTexture2DArray(y,0):re.setTexture2D(y,0),me.unbindTexture()},this.resetState=function(){Z=0,G=0,se=null,me.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var ct=()=>globalThis.Logic,$t=i=>/^H\d+[GYTPQR]$/.test(i),xo=i=>!$t(i)&&/[HD](~\d)?$/.test(i),o_={S:"\uC2A4\uD398\uC774\uB4DC",H:"\uD558\uD2B8",D:"\uB2E4\uC774\uC544",C:"\uD074\uB7FD"},l_={S:"\u2660",H:"\u2665",D:"\u2666",C:"\u2663"},Su=i=>i.split("~")[0],ht=i=>{if($t(i))return`${ct().monthOf(i)}\uC6D4`;let e=Su(i);return`${o_[e.slice(-1)]} ${e.slice(0,-1)}`},Ae=i=>{if($t(i))return`${ct().monthOf(i)}\uC6D4`;let e=Su(i);return`${e.slice(0,-1)}${l_[e.slice(-1)]}`};function Yt(i,e=[],t=7,n=""){let s=ct();return s.shuffle(s.fullDeck().filter(r=>!e.includes(r)),s.seeded(t)).slice(0,i).map(r=>r+n)}function Ot(i,e=[],t=7){let n=ct();return n.shuffle(n.hwatuDeck().filter(s=>!e.includes(s)),n.seeded(t)).slice(0,i)}function yo(i){let e=i.start(),t={};Object.keys(i.piles).forEach(s=>{e[s]||(e[s]=[]),t[s]=0});let n={};return Object.entries(i.props?i.props():{}).forEach(([s,r])=>{n[s]={...c_,...r}}),{piles:e,tilt:t,face:{...i.startFace?i.startFace():{}},yaw:{},offset:{},free:i.startFree?i.startFree():{},props:n}}var c_={x:0,y:0,z:0,rx:0,ry:0,rz:0,s:1,vis:1},Zn=i=>({1:{rx:0,rz:0},6:{rx:Math.PI,rz:0},2:{rx:-Math.PI/2,rz:0},5:{rx:Math.PI/2,rz:0},3:{rx:0,rz:Math.PI/2},4:{rx:0,rz:-Math.PI/2}})[i];function lr(i){let e=(t,n)=>Math.abs(((t-n)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI)<1e-6;return[1,2,3,4,5,6].find(t=>e(i.rx,Zn(t).rx)&&e(i.rz,Zn(t).rz))}var ac=(i,e)=>Object.keys(i.piles).find(t=>i.piles[t].includes(e));function sc(i,e){let t=ac(i,e);return t&&i.piles[t].splice(i.piles[t].indexOf(e),1),delete i.free[e],t}var rc=i=>{let e=new Set;return i.filter(t=>e.has(t.id)?!1:e.add(t.id))};function vo(i,e){switch(e.type){case"move":{let t=i.piles[e.from].splice(0,e.n);return t.forEach(n=>{i.yaw[n]=e.yaw||0,e.face!==void 0&&(i.face[n]=e.face)}),i.piles[e.to].unshift(...t),{dur:e.fast?600:e.n===1?950:1100,cards:t.map((n,s)=>({id:n,lift:e.fast?.2:.3,tiltZ:.2,delay:s*30}))}}case"pile":{let t=i.piles[e.from];return t.forEach(n=>{i.yaw[n]=e.yaw||0}),i.piles[e.to]=[...t,...i.piles[e.to]],i.piles[e.from]=[],{dur:1300,cards:t.map(n=>({id:n,lift:.4}))}}case"flip":{let t=i.piles[e.pile].splice(0,e.n);t.forEach(s=>{i.face[s]=!i.face[s]});let n=t.slice();return i.piles[e.pile].unshift(...t.reverse()),{dur:1300,pivot:"cards",delta:Math.PI,cards:n.map(s=>({id:s,lift:.36}))}}case"flipCard":return e.ids.forEach(t=>{i.face[t]=!i.face[t]}),{dur:1e3,cards:e.ids.map((t,n)=>({id:t,lift:.3,delay:n*(e.stagger??140)}))};case"insert":{let t=i.piles[e.pile],n=t.shift();return e.at==="bottom"?t.push(n):t.splice(e.at,0,n),{dur:e.fast?650:1600,cards:rc([{id:n,zArc:e.fast?.55:.75},...t.map(s=>({id:s}))])}}case"toBottom":{let t=i.piles[e.pile],n=t.splice(0,e.n);return t.push(...n),{dur:e.fast?650:1200,cards:rc([...n.map((s,r)=>({id:s,zArc:.9,delay:r*30})),...t.map(s=>({id:s}))])}}case"shift":return e.ids.forEach(t=>{let n=i.offset[t]||(i.offset[t]={dy:0,dz:0});n.dz+=e.dz||0,n.dy+=e.dy||0}),{dur:900,cards:e.ids.map(t=>({id:t}))};case"take":{let t=sc(i,e.id);i.yaw[e.id]=0;let n=i.piles[e.to];n.splice(e.at??0,0,e.id);let s=[...t?i.piles[t]:[],...n].map(r=>({id:r}));return{dur:1700,cards:rc([{id:e.id,lift:.3,slideOut:e.slideOut??.95},...s])}}case"collect":{let t=e.ids.slice();return t.forEach(n=>{sc(i,n),i.yaw[n]=0,e.face!==void 0&&(i.face[n]=e.face)}),i.piles[e.to].unshift(...t),{dur:900,cards:t.slice().reverse().map((n,s)=>({id:n,lift:.25,delay:s*(e.stagger??60)}))}}case"tilt":{let t=e.angle-i.tilt[e.pile];return i.tilt[e.pile]=e.angle,{dur:1400,pivot:e.pile,delta:t,cards:i.piles[e.pile].map(n=>({id:n}))}}case"riffle":{e.from.forEach(n=>{i.piles[n]=[]}),i.piles[e.to]=e.order.slice();let t=e.order.length;return{dur:520,cards:e.order.map((n,s)=>({id:n,lift:.14,delay:(t-1-s)*110}))}}case"place":return e.cards.forEach(t=>{sc(i,t.id),i.free[t.id]={x:t.x,y:t.y??.016/2,z:t.z,rotY:t.rotY||0},t.face!==void 0&&(i.face[t.id]=!!t.face)}),{dur:e.dur||900,cards:e.cards.map((t,n)=>({id:t.id,lift:e.lift??.25,delay:n*(e.stagger??120)}))};case"prop":{let t=Object.keys(e.set);return t.forEach(n=>{if(!i.props[n])throw new Error(`\uC5C6\uB294 \uC18C\uD488 ${n}`);Object.assign(i.props[n],e.set[n])}),{dur:e.dur||900,view:e.view,cards:[],props:t.map((n,s)=>({id:n,lift:e.lift??0,delay:s*(e.stagger??0)}))}}case"view":return{dur:1e3,view:e.name,cards:[]};default:return{dur:e.ms||1e3,cards:[]}}}function ft(i){let e=yo(i),t=[];return{s:e,events:t,add(n){return vo(e,n),t.push(n),n}}}var Un=(i,{x0:e,dx:t,z:n=0,face:s,y0:r=.016/2})=>i.map((a,o)=>({id:a,x:e+o*t,z:n,y:r+o*.016*.7,face:s})),Mu=(i,e,t=0)=>{let n=i/12*Math.PI*2-Math.PI/2;return{x:Math.cos(n)*e,z:t+Math.sin(n)*e}};var cr=(i,e)=>Object.assign(document.createElement("canvas"),{width:i,height:e}),St={coin:.011,die:.085,cup:.16,ball:.055,band:.012,note:.004,hand:.035,pencil:.018,clip:.003,bill:.002,rope:.014,cloth:.003,glass:.16};function bu(i,e){let t=cr(256,256),n=t.getContext("2d"),s=e?"#d8b25a":"#d6d2c8",r=e?"#8f6d22":"#7f7a70";return n.fillStyle=s,n.fillRect(0,0,256,256),n.strokeStyle=r,n.lineWidth=6,n.setLineDash([6,6]),n.beginPath(),n.arc(128,128,104,0,Math.PI*2),n.stroke(),n.setLineDash([]),n.fillStyle=r,i==="t"?(n.font='700 84px "Gowun Batang", serif',n.textAlign="center",n.textBaseline="middle",n.fillText(e?"500":"100",128,134)):(n.beginPath(),n.arc(128,96,32,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(66,196),n.quadraticCurveTo(128,112,190,196),n.closePath(),n.fill()),t}var h_={1:[[64,64]],2:[[34,34],[94,94]],3:[[34,34],[64,64],[94,94]],4:[[34,34],[94,34],[34,94],[94,94]],5:[[34,34],[94,34],[64,64],[34,94],[94,94]],6:[[34,30],[94,30],[34,64],[94,64],[34,98],[94,98]]};function u_(i){let e=cr(128,128),t=e.getContext("2d");return t.fillStyle="#fbf8f1",t.fillRect(0,0,128,128),t.fillStyle=i===1?"#c8263a":"#2b2320",h_[i].forEach(([n,s])=>{t.beginPath(),t.arc(n,s,i===1?17:12,0,Math.PI*2),t.fill()}),e}function d_(i,e,t){let n=cr(Math.round(512*e/t),512),s=n.getContext("2d");s.fillStyle="#fbf5e4",s.fillRect(0,0,n.width,n.height),s.strokeStyle="#e4d8b8",s.lineWidth=8,s.strokeRect(4,4,n.width-8,n.height-8);let r=String(i).split(`
`);s.fillStyle="#2b2320",s.textAlign="center",s.textBaseline="middle";let a=Math.min(300,420/r.length);s.font=`700 ${a}px "Gowun Batang", serif`;let o=Math.max(...r.map(l=>s.measureText(l).width));return o>n.width*.85&&(a*=n.width*.85/o),s.font=`700 ${a}px "Gowun Batang", serif`,r.forEach((l,c)=>s.fillText(l,n.width/2,n.height/2+(c-(r.length-1)/2)*a*1.15)),n}function f_(i="1000",e="#9fc3d8"){let t=cr(512,240),n=t.getContext("2d");return n.fillStyle=e,n.fillRect(0,0,512,240),n.strokeStyle="#5f8aa3",n.lineWidth=8,n.strokeRect(8,8,496,224),n.fillStyle="rgba(255,255,255,0.4)",n.beginPath(),n.arc(370,120,64,0,Math.PI*2),n.fill(),n.fillStyle="#2b2f3a",n.font='700 72px "Gowun Batang", serif',n.fillText(i,60,146),t}function p_(i,e,t){let n=new ln,s=new ln;t==="L"&&(s.scale.x=-1),n.add(s);let r=new je(new gn(.3,.07,.3),i);r.position.z=.02,s.add(r);let a=new je(new $n(.075,.12,6,12),i);a.rotation.x=Math.PI/2,a.position.z=.24,s.add(a);let o=new ln;[[-.105,.15],[-.035,.18],[.035,.17],[.1,.13]].forEach(([d,m])=>{let g=new je(new $n(.028,m,6,10),i);g.rotation.x=Math.PI/2,g.position.set(d,0,-.13-m/2),o.add(g)});let l=new je(new $n(.032,.12,6,10),e);l.rotation.set(Math.PI/2,0,-.9),l.position.set(-.2,0,-.02),o.add(l);let c=new ln,h=new je(new $n(.06,.2,6,12),i);h.rotation.z=Math.PI/2,h.position.set(0,.04,-.15),c.add(h);let u=new je(new $n(.032,.1,6,10),e);return u.rotation.set(Math.PI/2,0,.5),u.position.set(-.12,.08,-.09),c.add(u),s.add(o,c),n.userData.open=o,n.userData.closed=c,n}function wu(i,e,t){let n=a=>e(new jt({roughness:.55,...a})),s=new ln,r=a=>(a.castShadow=!0,a.receiveShadow=!0,s.add(a),a);switch(i.kind){case"coin":{let a=n({color:i.gold?"#b8913a":"#a9a49a",metalness:.6,roughness:.35});r(new je(e(new hn(.13,.13,.022,40)),[a,n({map:t(bu("h",i.gold)),metalness:.4,roughness:.4}),n({map:t(bu("t",i.gold)),metalness:.4,roughness:.4})]));break}case"die":{let a=[3,4,1,6,2,5].map(o=>n({map:t(u_(o)),roughness:.4}));r(new je(e(new gn(.17,.17,.17)),a));break}case"cup":{let a=n({color:i.color||"#b8322a",side:tn,roughness:.45});r(new je(e(new hn(.12,.17,.32,32,1,!0)),a));let o=r(new je(e(new Si(.12,32)),n({color:"#8e221b",side:tn})));o.rotation.x=-Math.PI/2,o.position.y=.16;let l=r(new je(e(new bi(.152,.006,6,40)),n({color:"#e0a81c",metalness:.4})));l.rotation.x=Math.PI/2,l.position.y=-.05;break}case"ball":r(new je(e(new Xs(.055,24,16)),n({color:i.color||"#d23a2e",roughness:.8})));break;case"band":r(new je(e(new bi(i.r||.11,.012,10,48)),n({color:i.color||"#e8892b",roughness:.7})));break;case"note":{let a=i.w||.46,o=i.h||.28,l=n({color:"#efe6cf"});r(new je(e(new gn(a,.008,o)),[l,l,n({map:t(d_(i.txt||"",a,o)),roughness:.8}),l,l,l]));break}case"hand":{let a=p_(n({color:"#e5b48a",roughness:.75}),n({color:"#d9a77c",roughness:.75}),i.side);a.traverse(o=>{o.isMesh&&(o.castShadow=!0,e(o.geometry))}),s.add(a),s.userData=a.userData;break}case"pencil":{let a=r(new je(e(new hn(.018,.018,.5,6)),n({color:"#f2c230"})));a.rotation.z=Math.PI/2;let o=r(new je(e(new Ns(.018,.07,6)),n({color:"#e9cfa3"})));o.rotation.z=Math.PI/2,o.position.x=-.285;let l=r(new je(e(new hn(.019,.019,.05,12)),n({color:"#e58a9a"})));l.rotation.z=Math.PI/2,l.position.x=.275;break}case"clip":{let a=r(new je(e(new bi(.035,.005,8,28)),n({color:"#c9ccd2",metalness:.8,roughness:.3})));a.scale.set(1,2.3,1),a.rotation.x=-Math.PI/2;break}case"glass":{let a=n({color:"#dcebf5",transparent:!0,opacity:.28,roughness:.05,metalness:.1,side:tn,depthWrite:!1}),o=r(new je(e(new hn(.15,.12,.32,32,1,!0)),a));o.castShadow=!1;let l=r(new je(e(new hn(.12,.12,.012,32)),a));if(l.position.y=-.154,i.water){let c=r(new je(e(new hn(.14,.12,.24,32)),n({color:"#5aa0dc",transparent:!0,opacity:.35,roughness:.1,depthWrite:!1})));c.position.y=-.03,c.castShadow=!1}break}case"rope":{let a=i.len||.8,o=r(new je(e(new hn(.014,.014,a,10)),n({color:"#d9c49a",roughness:.9})));o.rotation.z=Math.PI/2,s.userData.rope=o,s.userData.ropeBase=a,s.userData.curLen=a;break}case"cloth":{let a=i.w||.55,o=cr(256,256),l=o.getContext("2d");l.fillStyle=i.color||"#2f6fa8",l.fillRect(0,0,256,256),l.strokeStyle="rgba(255,255,255,0.35)",l.lineWidth=8,[85,171].forEach(h=>{l.beginPath(),l.moveTo(h,0),l.lineTo(h,256),l.moveTo(0,h),l.lineTo(256,h),l.stroke()});let c=n({map:t(o),roughness:.95,side:tn});r(new je(e(new gn(a,.006,a)),c));break}case"bill":{let a=n({color:i.color||"#9fc3d8"});r(new je(e(new gn(.7,.004,.33)),[a,a,n({map:t(f_(i.txt,i.color))}),a,a,a]));break}default:throw new Error(`\uBAA8\uB974\uB294 \uC18C\uD488 ${i.kind}`)}return i.mark&&s.traverse(a=>{if(!a.isMesh)return;let o=l=>{let c=e(l.clone());return c.emissive.set("#6a4a12"),c.emissiveIntensity=.55,c};a.material=Array.isArray(a.material)?a.material.map(o):o(a.material)}),s}var bt=Math.PI,Pt=()=>ct(),nn=({props:i,plan:e,...t})=>({piles:{},start:()=>({}),props:i,minR:1.3,marks:[],labels:[],plan:()=>{let n=[];return e({set:(r,a,o={})=>n.push({type:"prop",set:a,say:r,...o}),hold:(r,a=2e3)=>n.push({type:"hold",ms:a,say:r}),view:(r,a)=>n.push({type:"view",name:r,say:a})}),n},...t}),Bt=(i,e,t,n={})=>({kind:"note",txt:i,x:e,y:St.note,z:t,vis:0,...n}),m_=(i,e={})=>Object.fromEntries(i.map(t=>[t,{vis:1,...e}]));function g_(){let i=Pt().kruskalDeck(Pt().seeded(20261102),28,5),e=Pt().kruskalPath(i,1),t=Pt().kruskalPath(i,4),n=i[e[e.length-1]],s=(r,a)=>({id:i[r],x:-.99+r%7*.33,z:-.95+Math.floor(r/7)*.58,y:.016*(.5+r*.6)+(a?.1:0),face:!0});return{piles:{deck:{x:0,z:1.7}},start:()=>({deck:i.slice()}),views:["top","diag","side"],fit:1.6,fitV:1.9,lookAt:[0,0,-.1],marks:[n],labels:[{id:n,text:`\uB3C4\uCC29 ${Ae(n)}`}],intro:"\uCE74\uB4DC 28\uC7A5\uC744 \uC55E\uBA74\uC73C\uB85C \uC77C\uACF1 \uC7A5\uC529 \uB124 \uC904 \uD3BC\uCE69\uB2C8\uB2E4",plan:r=>{let a=ft(r);return a.add({type:"place",cards:i.map((o,l)=>s(l)),stagger:50,dur:600,say:"\uCE74\uB4DC 28\uC7A5\uC744 \uC55E\uBA74\uC73C\uB85C \uC77C\uACF1 \uC7A5\uC529 \uB124 \uC904 \uD3BC\uCE69\uB2C8\uB2E4"}),a.add({type:"hold",ms:2200,say:"A\uB294 1, \uC22B\uC790\uB294 \uADF8\uB300\uB85C, J\xB7Q\xB7K\uB294 5\uB85C \uC149\uB2C8\uB2E4"}),e.forEach((o,l)=>a.add({type:"place",cards:[s(o,!0)],dur:600,gap:300,say:l===0?"\uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC740 1\uBC88\uC9F8 \uCE74\uB4DC\uC5D0\uC11C \uCD9C\uBC1C\uD574 \uAC12\uB9CC\uD07C \uC55E\uC73C\uB85C \uC149\uB2C8\uB2E4":`\uAC12\uB9CC\uD07C \uC55E\uC73C\uB85C: ${o+1}\uBC88\uC9F8 \uCE74\uB4DC (${Ae(i[o])})`})),a.add({type:"hold",ms:2e3,say:`\uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC740 ${Ae(n)}\uC5D0 \uB3C4\uCC29\uD588\uC2B5\uB2C8\uB2E4`}),a.add({type:"place",cards:e.map(o=>s(o)),stagger:40,dur:500,say:"\uB4E4\uC5B4 \uC62C\uB9B0 \uCE74\uB4DC\uB97C \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),t.forEach((o,l)=>a.add({type:"place",cards:[s(o,!0)],dur:600,gap:300,say:l===0?"\uB450 \uBC88\uC9F8 \uC0AC\uB78C\uC740 4\uBC88\uC9F8 \uCE74\uB4DC\uC5D0\uC11C \uCD9C\uBC1C\uD569\uB2C8\uB2E4":`\uAC12\uB9CC\uD07C \uC55E\uC73C\uB85C: ${o+1}\uBC88\uC9F8 \uCE74\uB4DC (${Ae(i[o])})`})),a.add({type:"hold",ms:3e3,say:`\uB2E4\uB978 \uACF3\uC5D0\uC11C \uCD9C\uBC1C\uD574\uB3C4 \uAC19\uC740 ${Ae(n)}\uC5D0 \uB3C4\uCC29\uD569\uB2C8\uB2E4`}),a.events},check:r=>r.free[n]&&r.free[n].y>.05&&Object.keys(r.free).length===28}}function __(){let i=["6C","QH","KS"],e=(t,n={})=>({id:i[t],x:-.7+t*.7,z:.1,face:!1,...n});return{piles:{deck:{x:0,z:1.6},out:{x:1.4,z:-.9}},start:()=>({deck:i.slice()}),props:()=>({pred:Bt("\uC608\uC5B8: \u2665Q",0,-.85,{w:.6,h:.3,vis:1})}),fit:1.4,marks:["QH"],labels:[{id:"QH",text:"\uC608\uC5B8\uD55C \u2665Q"}],intro:"\uC608\uC5B8\uC740 \uD558\uD2B8 \uD038\uC785\uB2C8\uB2E4. \uCE74\uB4DC \uC138 \uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4",plan:t=>{let n=ft(t);return n.add({type:"place",cards:[0,1,2].map(s=>e(s)),stagger:200,say:"\uC608\uC5B8\uC740 \uD558\uD2B8 \uD038\uC785\uB2C8\uB2E4. \uCE74\uB4DC \uC138 \uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"}),n.add({type:"place",cards:[e(0,{z:.35}),e(1,{z:.35})],stagger:150,say:'"\uB450 \uC7A5\uC744 \uACE0\uB974\uC138\uC694." \uAD00\uAC1D\uC774 6\u2663\uC640 \u2665Q\uB97C \uACE0\uB985\uB2C8\uB2E4'}),n.add({type:"take",id:"KS",to:"out",say:"\uACE0\uB978 \uB450 \uC7A5\uC5D0 \uC608\uC5B8 \uCE74\uB4DC\uAC00 \uC788\uC73C\uB2C8, \uACE0\uB974\uC9C0 \uC54A\uC740 K\u2660\uB97C \uCE58\uC6C1\uB2C8\uB2E4"}),n.add({type:"hold",ms:1800,say:'"\uC774\uBC88\uC5D0\uB294 \uD55C \uC7A5\uC744 \uACE0\uB974\uC138\uC694." \uAD00\uAC1D\uC774 6\u2663\uB97C \uACE0\uB985\uB2C8\uB2E4'}),n.add({type:"take",id:"6C",to:"out",say:"\uACE0\uB978 \uCE74\uB4DC\uAC00 \uC608\uC5B8\uC774 \uC544\uB2C8\uB2C8 \uADF8 \uCE74\uB4DC\uB97C \uCE58\uC6C1\uB2C8\uB2E4"}),n.add({type:"flipCard",ids:["QH"],say:"\uB0A8\uC740 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),n.add({type:"hold",ms:2800,say:"\uC608\uC5B8\uD55C \uD558\uD2B8 \uD038\uC785\uB2C8\uB2E4. \uC5B4\uB5A4 \uC120\uD0DD\uC744 \uD574\uB3C4 \uC5EC\uAE30\uC5D0 \uB3C4\uCC29\uD569\uB2C8\uB2E4"}),n.events},check:t=>t.face.QH===!0&&t.piles.out.length===2}}function x_(){let i=["3S","10H","KD","7S","6C"],e=Pt().cheneyEncode(i);return{piles:{deck:{x:0,z:1.6},hide:{x:0,z:-.85}},start:()=>({deck:i.slice()}),fit:1.55,marks:[e.hidden],labels:[{id:e.hidden,text:`\uC228\uAE34 \uCE74\uB4DC ${Ae(e.hidden)}`},{id:e.shown[0],text:"\uCCAB \uCE74\uB4DC",plain:!0}],intro:"\uAD00\uAC1D\uC774 \uACE0\uB978 \uB2E4\uC12F \uC7A5\uC785\uB2C8\uB2E4. \uC870\uC218\uAC00 \uD55C \uC7A5\uC744 \uC228\uAE30\uACE0 \uB124 \uC7A5\uC744 \uB298\uC5B4\uB193\uC2B5\uB2C8\uB2E4",plan:t=>{let n=ft(t);return n.add({type:"place",cards:i.map((s,r)=>({id:s,x:-1+r*.5,z:.2,face:!0})),stagger:150,say:"\uAD00\uAC1D\uC774 \uACE0\uB978 \uB2E4\uC12F \uC7A5\uC785\uB2C8\uB2E4"}),n.add({type:"hold",ms:2200,say:`\uAC19\uC740 \uBB34\uB2AC \uB450 \uC7A5(${Ae(e.shown[0])}, ${Ae(e.hidden)}) \uC911 \uD558\uB098\uB97C \uC228\uAE30\uACE0, \uD558\uB098\uB97C \uCCAB \uCE74\uB4DC\uB85C \uC501\uB2C8\uB2E4`}),n.add({type:"take",id:e.hidden,to:"hide",say:`\uC870\uC218\uB294 ${Ae(e.hidden)}\uB97C \uB4B7\uBA74\uC73C\uB85C \uC228\uAE41\uB2C8\uB2E4`}),n.add({type:"flipCard",ids:[e.hidden],say:`\uC870\uC218\uB294 ${Ae(e.hidden)}\uB97C \uB4B7\uBA74\uC73C\uB85C \uC228\uAE41\uB2C8\uB2E4`}),n.add({type:"place",cards:e.shown.map((s,r)=>({id:s,x:-.75+r*.5,z:.35,face:!0})),stagger:220,say:"\uB098\uBA38\uC9C0 \uB124 \uC7A5\uC744 \uC815\uD574\uC9C4 \uC21C\uC11C\uB85C \uB298\uC5B4\uB193\uC2B5\uB2C8\uB2E4"}),n.add({type:"hold",ms:2600,say:`\uCCAB \uCE74\uB4DC ${Ae(e.shown[0])}: \uC228\uAE34 \uCE74\uB4DC\uC758 \uBB34\uB2AC\uC774\uC790 \uAE30\uC900 \uC22B\uC790\uC785\uB2C8\uB2E4`}),n.add({type:"hold",ms:2800,say:`\uB098\uBA38\uC9C0 \uC138 \uC7A5\uC758 \uD06C\uAE30 \uC21C\uC11C\uAC00 ${e.distance}\uC744 \uB73B\uD569\uB2C8\uB2E4. \uAE30\uC900\uC5D0\uC11C ${e.distance}\uB9CC\uD07C \uC138\uBA74\u2026`}),n.add({type:"flipCard",ids:[e.hidden],say:"\uC228\uAE34 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),n.add({type:"hold",ms:2800,say:`${ht(e.hidden)}\uC785\uB2C8\uB2E4`}),n.events},check:t=>t.face[e.hidden]===!0&&Pt().cheneyDecode(e.shown)===e.hidden}}function y_(){let i=Pt().RANKS.map(s=>`${s}S`),e=i.map((s,r)=>[s,r+1]),t=Pt().spellStack(e),n=s=>({x:-1.05+s%7*.35,z:s<7?.3:1.15,y:.016*(.5+s*.6),face:!0});return{piles:{hand:{x:0,y:.3,z:-.75}},start:()=>({hand:t.slice()}),fit:1.45,fitV:1.6,lookAt:[0,.05,.2],marks:[],labels:[],intro:"\uC2A4\uD398\uC774\uB4DC 13\uC7A5\uC744 \uBBF8\uB9AC \uC815\uD55C \uC21C\uC11C\uB85C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4",plan:s=>{let r=ft(s);return r.add({type:"hold",ms:1800,say:"\uC2A4\uD398\uC774\uB4DC 13\uC7A5\uC744 \uBBF8\uB9AC \uC815\uD55C \uC21C\uC11C\uB85C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4"}),e.forEach(([,a],o)=>{let l=r.s.piles.hand.length;if(a<=3)for(let h=0;h<a;h++)r.add({type:"insert",pile:"hand",at:"bottom",fast:!0,gap:90,say:`"${["\uD558\uB098","\uB458","\uC14B"][h]}" \uD55C \uC7A5\uC529 \uC544\uB798\uB85C`});else a%l&&r.add({type:"toBottom",pile:"hand",n:a%l,fast:!0,say:`${a}\uAE4C\uC9C0 \uC138\uBA70 \uD55C \uC7A5\uC529 \uC544\uB798\uB85C (\uB0A8\uC740 ${l}\uC7A5\uC744 \uB3CC\uB824 \uC149\uB2C8\uB2E4)`});let c=r.s.piles.hand[0];r.add({type:"place",cards:[{id:c,...n(o)}],dur:700,gap:250,say:`\uB2E4\uC74C \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74 ${Ae(c)}`})}),r.add({type:"hold",ms:3e3,say:"A\uBD80\uD130 K\uAE4C\uC9C0 \uC21C\uC11C\uB300\uB85C \uB098\uC654\uC2B5\uB2C8\uB2E4"}),r.events},check:s=>i.every((r,a)=>s.free[r]&&s.free[r].x===n(a).x&&s.free[r].z===n(a).z&&s.face[r])}}function Tu({first:i,second:e,unit:t}){let n=(s,r)=>s.map((a,o)=>{let l=o-(s.length-1)/2;return{id:a,x:l*.32,z:r+Math.abs(l)*.04,y:.016*(.5+o),rotY:-l*.12,face:!0}});return{piles:{hand:{x:0,z:1.5},pocket:{x:1.25,y:.05,z:.85},away:{x:-1.25,y:.05,z:.85}},start:()=>({hand:i.slice(),pocket:e.slice()}),fit:1.75,marks:[],labels:[],intro:`${t} \uB2E4\uC12F \uC7A5\uC744 \uBCF4\uC5EC \uC8FC\uACE0, \uB098\uC911\uC5D0 \uBCF4\uC5EC \uC904 \uB124 \uC7A5\uC740 \uC624\uB978\uCABD \uC8FC\uBA38\uB2C8\uC5D0 \uC228\uACA8 \uB461\uB2C8\uB2E4`,plan:s=>{let r=ft(s);return r.add({type:"hold",ms:2e3,say:"\uB098\uC911\uC5D0 \uBCF4\uC5EC \uC904 \uB124 \uC7A5\uC740 \uC624\uB978\uCABD \uC8FC\uBA38\uB2C8\uC5D0 \uC228\uACA8 \uB461\uB2C8\uB2E4"}),r.add({type:"place",cards:n(i,0),stagger:120,say:`${t} \uB2E4\uC12F \uC7A5\uC744 \uD3BC\uCCD0 \uBCF4\uC5EC \uC8FC\uACE0, \uAD00\uAC1D\uC774 \uD55C \uC7A5\uC744 \uB9C8\uC74C\uC18D\uC73C\uB85C \uACE0\uB985\uB2C8\uB2E4`}),r.add({type:"hold",ms:2600,say:"\uAD00\uAC1D\uC740 \uC790\uAE30\uAC00 \uACE0\uB978 \uD55C \uC7A5\uB9CC \uAE30\uC5B5\uD569\uB2C8\uB2E4"}),r.add({type:"collect",ids:i.slice(),to:"away",face:!1,say:'"\uD55C \uC7A5\uC744 \uBE7C\uACA0\uC2B5\uB2C8\uB2E4." \uB2E4\uC12F \uC7A5\uC744 \uBAA8\uB450 \uC8FC\uBA38\uB2C8\uC5D0 \uB123\uC2B5\uB2C8\uB2E4'}),r.add({type:"place",cards:n(e,0),stagger:140,say:"\uAEBC\uB0B4\uB294 \uAC83\uC740 \uC228\uACA8 \uB454 \uB2E4\uB978 \uB124 \uC7A5\uC785\uB2C8\uB2E4"}),r.add({type:"hold",ms:3e3,say:"\uAD00\uAC1D\uC758 \uAC83\uB9CC \uC0AC\uB77C\uC9C4 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC9C0\uB9CC, \uB2E4\uC12F \uC7A5\uC774 \uBAA8\uB450 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4"}),r.events},check:s=>e.every(r=>s.free[r]&&s.face[r])&&i.every(r=>s.piles.away.includes(r))}}function v_(){let i=Pt().BINARY_BITS,e=i.map((o,l)=>Pt().monthsWithBit(o).map(c=>`H${c}${Pt().HWATU_KINDS[c][l]}`)),t=7,n=`H${t}${Pt().HWATU_KINDS[t][3]}`,s=e.flat(),r=e.map((o,l)=>Pt().monthsWithBit(i[l]).includes(t)?l:-1).filter(o=>o>=0),a=(o,l,c)=>({id:e[o][l],x:-.85+l*.34,z:-.9+o*.55,y:.016*(.5+l*.6)+(c?.1:0),face:!0});return{piles:{deck:{x:0,z:1.7},ans:{x:1.35,z:1}},start:()=>({deck:s.slice(),ans:[n]}),views:["top","diag","side"],fit:1.65,fitV:1.95,lookAt:[.15,0,-.1],marks:r.map(o=>e[o][0]),labels:[],intro:"\uCCAB \uD328\uAC00 1, 2, 4, 8\uC6D4\uC778 \uBB36\uC74C \uB124 \uAC1C\uC785\uB2C8\uB2E4",plan:o=>{let l=ft(o);return e.forEach((c,h)=>l.add({type:"place",cards:c.map((u,d)=>a(h,d)),stagger:80,dur:600,say:`${i[h]}\uC6D4 \uBB36\uC74C: \uCCAB \uD328\uAC00 ${i[h]}\uC6D4\uC785\uB2C8\uB2E4`})),l.add({type:"hold",ms:2200,say:`\uAD00\uAC1D\uC774 \uC0DD\uAC01\uD55C \uB2EC(\uC608: ${t}\uC6D4)\uC774 \uC788\uB294 \uBB36\uC74C\uC744 \uCC28\uB840\uB85C \uBB3B\uC2B5\uB2C8\uB2E4`}),r.forEach(c=>l.add({type:"place",cards:[a(c,0,!0)],dur:700,say:`${i[c]}\uC6D4 \uBB36\uC74C\uC5D0 \uC788\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uCCAB \uD328 ${i[c]}\uC744 \uB354\uD569\uB2C8\uB2E4`})),l.add({type:"hold",ms:2400,say:`${r.map(c=>i[c]).join(" + ")} = ${t}`}),l.add({type:"flipCard",ids:[n],say:`\uC0DD\uAC01\uD55C \uB2EC\uC740 ${t}\uC6D4\uC785\uB2C8\uB2E4`}),l.add({type:"hold",ms:2600,say:`\uC0DD\uAC01\uD55C \uB2EC\uC740 ${t}\uC6D4\uC785\uB2C8\uB2E4`}),l.events},check:o=>o.face[n]===!0&&r.reduce((l,c)=>l+i[c],0)===t}}function S_(){let i=["H1G","H3G","H12G","H8G","H11G"],e=n=>({id:i[n],x:-1+n*.5,z:.2,face:!1}),t=(n,s)=>({id:n,x:-.9+s*.6,z:-.85,face:!0});return{piles:{deck:{x:0,z:1.6}},start:()=>({deck:i.slice()}),props:()=>({pred:Bt("\uC608\uC5B8: \uBE44\uAD11",1,-.85,{w:.6,h:.3,vis:1})}),fit:1.5,marks:["H12G"],labels:[{id:"H12G",text:"\uBE44\uAD11"}],intro:"\uAD11 \uB2E4\uC12F \uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uBE44\uAD11\uC758 \uC790\uB9AC\uB9CC \uC555\uB2C8\uB2E4",plan:n=>{let s=ft(n);return s.add({type:"place",cards:i.map((r,a)=>e(a)),stagger:150,say:"\uAD11 \uB2E4\uC12F \uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uBE44\uAD11\uC758 \uC790\uB9AC\uB9CC \uC555\uB2C8\uB2E4"}),["H1G","H8G","H3G"].forEach((r,a)=>s.add({type:"place",cards:[t(r,a)],say:`"\uD55C \uC7A5\uC744 \uACE0\uB974\uC138\uC694." ${ht(r)} \uAD11\uC744 \uACE0\uB974\uBA74 "\uADF8 \uD328\uB294 \uCE58\uC6C1\uB2C8\uB2E4"`})),s.add({type:"hold",ms:2200,say:'"\uC774\uBC88\uC5D0\uB3C4 \uACE0\uB974\uC138\uC694." \uAD00\uAC1D\uC774 \uBE44\uAD11\uC744 \uACE0\uB974\uBA74 "\uC774 \uD328\uB97C \uB0A8\uAE30\uACA0\uC2B5\uB2C8\uB2E4"'}),s.add({type:"place",cards:[t("H11G",3)],say:"\uB0A8\uAE30\uAE30\uB85C \uD55C \uBE44\uAD11\uB9CC \uB450\uACE0 \uB098\uBA38\uC9C0\uB97C \uCE58\uC6C1\uB2C8\uB2E4"}),s.add({type:"flipCard",ids:["H12G"],say:"\uB0A8\uC740 \uD328\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),s.add({type:"hold",ms:2800,say:"\uC608\uC5B8\uACFC \uAC19\uC740 \uBE44\uAD11\uC785\uB2C8\uB2E4. \uACE0\uB978 \uD328\uB97C \uC4F8\uC9C0 \uCE58\uC6B8\uC9C0\uB294 \uB9C8\uC220\uC0AC\uAC00 \uC815\uD569\uB2C8\uB2E4"}),s.events},check:n=>n.face.H12G===!0&&["H1G","H8G","H3G","H11G"].every(s=>n.free[s].z===-.85)}}var hs=(i,e,t,n,s={})=>({kind:"hand",side:i,x:e,y:t,z:n,...s}),Eu=(i,e,t=!0,n={})=>({kind:"coin",x:i,y:St.coin,z:e,rx:t?0:bt,...n}),M_=()=>nn({props:()=>({L:hs("L",-.45,.3,.15),R:hs("R",.6,.48,.1,{rz:bt}),coin:{kind:"coin",x:-.45,y:.44,z:-.2,rx:bt/2}}),fit:.82,lookAt:[.07,.32,0],views:["diag","side","top"],marks:["coin"],labels:[{id:"coin",text:"\uB3D9\uC804"}],intro:"\uC67C\uC190 \uC190\uB05D\uC5D0 \uB3D9\uC804\uC744 \uC138\uC6CC \uB4ED\uB2C8\uB2E4",plan:i=>{i.hold("\uC67C\uC190 \uC190\uB05D\uC5D0 \uB3D9\uC804\uC744 \uC138\uC6CC \uB4ED\uB2C8\uB2E4",1800),i.set("\uC624\uB978\uC190\uC774 \uB2E4\uAC00\uC640 \uB3D9\uC804\uC744 \uB36E\uC2B5\uB2C8\uB2E4",{R:{x:-.43,y:.56,z:-.08}},{dur:1100}),i.set("\uB36E\uB294 \uC21C\uAC04 \uC67C\uC190\uC774 \uB3D9\uC804\uC744 \uB193\uC544 \uC190\uBC14\uB2E5 \uC548\uC73C\uB85C \uB5A8\uC5B4\uB728\uB9BD\uB2C8\uB2E4",{coin:{y:.35,z:.1,rx:0},R:{closed:1}},{dur:700}),i.set("\uC624\uB978\uC190\uC740 \uB3D9\uC804\uC744 \uC954 \uCC99 \uB5A0\uB098\uACE0, \uB9C8\uC220\uC0AC\uC758 \uB208\uB3C4 \uC624\uB978\uC190\uC744 \uB530\uB77C\uAC11\uB2C8\uB2E4",{R:{x:.55,y:.5,z:.05}},{dur:1200}),i.set("\uC67C\uC190\uC740 \uB3D9\uC804\uC744 \uC954 \uCC44 \uD798\uC744 \uBE7C\uACE0 \uB0B4\uB9BD\uB2C8\uB2E4",{L:{y:.22,closed:1},coin:{y:.27}},{dur:900}),i.hold("\uAD00\uAC1D\uC740 \uC624\uB978\uC190\uC5D0 \uB3D9\uC804\uC774 \uC788\uB2E4\uACE0 \uBBFF\uC2B5\uB2C8\uB2E4",2200),i.set("\uC624\uB978\uC190\uC744 \uD3B4\uBA74 \uBE44\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",{R:{closed:0,rz:0}},{dur:1e3}),i.hold("\uC624\uB978\uC190\uC744 \uD3B4\uBA74 \uBE44\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",1600),i.set("\uB3D9\uC804\uC740 \uCC98\uC74C\uBD80\uD130 \uC67C\uC190\uC5D0 \uC788\uC5C8\uC2B5\uB2C8\uB2E4",{L:{closed:0,y:.3},coin:{y:.35}},{dur:900}),i.hold("\uB3D9\uC804\uC740 \uCC98\uC74C\uBD80\uD130 \uC67C\uC190\uC5D0 \uC788\uC5C8\uC2B5\uB2C8\uB2E4",2400)},check:i=>i.props.coin.x===i.props.L.x&&i.props.R.closed===0&&i.props.L.closed===0}),b_=()=>nn({props:()=>({R:hs("R",0,.3,0),coin:{kind:"coin",x:0,y:.35,z:-.12,gold:!0}}),fit:.55,lookAt:[0,.27,0],views:["diag","below","side"],marks:["coin"],labels:[{id:"coin",text:"500\uC6D0"}],intro:"\uC190\uBC14\uB2E5 \uC704\uC5D0 \uB3D9\uC804\uC744 \uC62C\uB9BD\uB2C8\uB2E4",plan:i=>{i.hold("\uC190\uBC14\uB2E5 \uC704\uC5D0 \uB3D9\uC804\uC744 \uC62C\uB9BD\uB2C8\uB2E4",1800),i.set("\uAC00\uC6B4\uB370 \uC190\uAC00\uB77D\uC73C\uB85C \uB3D9\uC804\uC744 \uC190\uBC14\uB2E5 \uAC00\uC6B4\uB370\uB85C \uBC00\uC5B4 \uB123\uC2B5\uB2C8\uB2E4",{coin:{z:.03}},{dur:1e3}),i.set("\uC190\uC744 \uC0B4\uC9DD \uC624\uBBC0\uB824 \uC5C4\uC9C0 \uCABD\uACFC \uC0C8\uB07C \uCABD \uB450\uB369 \uC0AC\uC774\uC5D0 \uB07C\uC6CC \uC7A1\uC2B5\uB2C8\uB2E4",{R:{closed:1}},{dur:900}),i.set("\uC190\uC744 \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4",{R:{rz:bt,closed:0},coin:{y:.25,rz:bt}},{dur:1300}),i.view("below","\uC544\uB798\uC5D0\uC11C \uBCF4\uBA74 \uB3D9\uC804\uC774 \uC190\uBC14\uB2E5\uC5D0 \uBD99\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"),i.hold("\uC544\uB798\uC5D0\uC11C \uBCF4\uBA74 \uB3D9\uC804\uC774 \uC190\uBC14\uB2E5\uC5D0 \uBD99\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",2400),i.view("diag","\uAD00\uAC1D \uCABD\uC5D0\uC11C\uB294 \uC190\uB4F1\uB9CC \uBCF4\uC785\uB2C8\uB2E4. \uC190\uAC00\uB77D\uC740 \uC0B4\uC9DD \uAD7D\uD799\uB2C8\uB2E4"),i.hold("\uAD00\uAC1D \uCABD\uC5D0\uC11C\uB294 \uC190\uB4F1\uB9CC \uBCF4\uC785\uB2C8\uB2E4. \uC190\uAC00\uB77D\uC740 \uC0B4\uC9DD \uAD7D\uD799\uB2C8\uB2E4",2200),i.set("\uB450\uB369\uC758 \uD798\uC744 \uBE7C\uBA74 \uB3D9\uC804\uC774 \uB5A8\uC5B4\uC838 \uB098\uC635\uB2C8\uB2E4",{coin:{y:St.coin,x:.08,z:.1,rz:0}},{dur:800}),i.hold("\uB450\uB369\uC758 \uD798\uC744 \uBE7C\uBA74 \uB3D9\uC804\uC774 \uB5A8\uC5B4\uC838 \uB098\uC635\uB2C8\uB2E4",2200)},check:i=>i.props.coin.y===St.coin&&i.props.R.rz===bt});function w_(){let i=[!0,!1,!1,!0,!1,!0,!1],e=[1,4,4,6,2],t=3,n=i.filter(Boolean).length,s=i.slice();e.forEach(l=>{s[l]=!s[l]});let r=s.filter((l,c)=>l&&c!==t).length,a=Pt().coveredIsHeads(n,e.length,r),o={H:hs("R",1.5,.35,.3,{rz:bt})};return i.forEach((l,c)=>{o[`c${c}`]=Eu(-.84+c*.28,0,l)}),nn({props:()=>JSON.parse(JSON.stringify(o)),fit:.98,views:["top","diag","side"],marks:[`c${t}`],intro:`\uB3D9\uC804 7\uAC1C, \uC55E\uBA74\uC740 ${n}\uAC1C(${n%2?"\uD640\uC218":"\uC9DD\uC218"})\uC785\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uB3CC\uC544\uC12D\uB2C8\uB2E4`,plan:l=>{l.hold(`\uB3D9\uC804 7\uAC1C, \uC55E\uBA74\uC740 ${n}\uAC1C(${n%2?"\uD640\uC218":"\uC9DD\uC218"})\uC785\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uB3CC\uC544\uC12D\uB2C8\uB2E4`,2400);let c=i.map(h=>h?0:bt);e.forEach((h,u)=>{c[h]+=bt,l.set(`"\uB4A4\uC9D1\uC5C8\uC5B4\uC694" ${u+1}\uBC88: \uB9C8\uC220\uC0AC\uB294 \uD640\uC9DD\uB9CC \uBC14\uAFD4 \uAE30\uC5B5\uD569\uB2C8\uB2E4 (${(n+u+1)%2?"\uD640":"\uC9DD"})`,{[`c${h}`]:{rx:c[h]}},{dur:700,lift:.18,gap:500})}),l.set("\uAD00\uAC1D\uC774 \uB3D9\uC804 \uD558\uB098\uB97C \uC190\uC73C\uB85C \uB36E\uC2B5\uB2C8\uB2E4",{H:{x:-.84+t*.28,y:.09,z:.05}},{dur:1100}),l.hold(`\uBCF4\uC774\uB294 \uC55E\uBA74\uC740 ${r}\uAC1C(${r%2?"\uD640":"\uC9DD"}). \uAE30\uB300\uD55C \uD640\uC9DD\uC740 ${(n+e.length)%2?"\uD640":"\uC9DD"}`,2800),l.hold(`\uADF8\uB798\uC11C \uB36E\uC778 \uB3D9\uC804\uC740 ${a?"\uC55E\uBA74":"\uB4B7\uBA74"}\uC785\uB2C8\uB2E4`,2200),l.set("\uC190\uC744 \uCE58\uC6B0\uBA74\u2026",{H:{x:1.5,y:.35,z:.3}},{dur:1e3}),l.hold(`${a?"\uC55E\uBA74":"\uB4B7\uBA74"}\uC785\uB2C8\uB2E4`,2400)},check:l=>(h=>Math.round(h.rx/bt)%2===0)(l.props[`c${t}`])===a})}function T_(){let i=[!1,!0,!1,!1,!0,!1,!1,!0,!1,!1],e=[0,4,6],t={};return i.forEach((n,s)=>{t[`c${s}`]=Eu(-.4+s%5*.3,-.25+Math.floor(s/5)*.32,n)}),nn({props:()=>JSON.parse(JSON.stringify(t)),fit:1.2,lookAt:[-.05,0,0],views:["top","diag","side"],marks:e.map(n=>`c${n}`),intro:"\uB3D9\uC804 10\uAC1C, \uC55E\uBA74\uC740 3\uAC1C\uC785\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uB208\uC744 \uAC10\uC2B5\uB2C8\uB2E4",plan:n=>{n.hold("\uB3D9\uC804 10\uAC1C, \uC55E\uBA74\uC740 3\uAC1C\uC785\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uB208\uC744 \uAC10\uC2B5\uB2C8\uB2E4",2400),e.forEach((a,o)=>n.set("\uC55E\uBA74 \uC218\uC640 \uAC19\uC740 3\uAC1C\uB97C \uC544\uBB34\uAC70\uB098 \uC67C\uCABD\uC73C\uB85C \uC62E\uAE41\uB2C8\uB2E4",{[`c${a}`]:{x:-.95,z:-.3+o*.3}},{dur:800,lift:.1})),n.set("\uC62E\uAE34 3\uAC1C\uB97C \uBAA8\uB450 \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4",Object.fromEntries(e.map(a=>[`c${a}`,{rx:i[a]?bt:0}])),{dur:900,lift:.18,stagger:200});let s=e.filter(a=>!i[a]).length,r=i.filter((a,o)=>a&&!e.includes(o)).length;n.hold(`\uB208\uC744 \uB728\uBA74 \uC67C\uCABD \uC55E\uBA74 ${s}\uAC1C, \uC624\uB978\uCABD \uC55E\uBA74 ${r}\uAC1C\uB85C \uAC19\uC2B5\uB2C8\uB2E4`,3200)},check:n=>{let s=l=>Math.round(l.rx/bt)%2===0,r=Object.keys(n.props),a=r.filter(l=>n.props[l].x<-.7),o=r.filter(l=>n.props[l].x>=-.7);return a.length===3&&a.filter(l=>s(n.props[l])).length===o.filter(l=>s(n.props[l])).length}})}function So({lines:i,intro:e,env:t,final:n,fit:s=1.15}){let r={};return i.forEach(([a],o)=>{r[`n${o}`]=Bt(a,0,-.75+o*.32,{w:1.1,h:.26})}),t&&(r.env=Bt("\uC608\uC5B8",1,-.75,{w:.42,h:.28,vis:1}),r.pred=Bt(t,1,-.75,{w:.42,h:.28})),nn({props:()=>JSON.parse(JSON.stringify(r)),fit:t?1.45:s,fitV:.25+i.length*.2,lookAt:[t?.25:0,0,-.75+(i.length-1)*.16],views:["top","diag"],marks:n?[`n${i.length-1}`,...t?["pred"]:[]]:[],intro:e,plan:a=>{a.hold(e,2e3),i.forEach(([,o],l)=>a.set(o,{[`n${l}`]:{vis:1}},{dur:700,lift:.08,gap:900})),t&&a.set("\uC608\uC5B8\uC744 \uD3BC\uCE58\uBA74\u2026",{env:{vis:0},pred:{vis:1}},{dur:900,lift:.1}),a.hold(n||"\uB05D",2800)},check:a=>i.every((o,l)=>a.props[`n${l}`].vis===1)&&(!t||a.props.pred.vis===1)})}function E_(){let i=Pt().trick1089(732);return So({intro:"\uC608\uC5B8\uC744 \uC801\uC5B4 \uB450\uACE0, \uAD00\uAC1D\uC774 \uC138 \uC790\uB9AC \uC218\uB97C \uC815\uD569\uB2C8\uB2E4",env:"1089",lines:[["732","\uCCAB \uC790\uB9AC\uC640 \uB05D \uC790\uB9AC\uAC00 \uB2E4\uB978 \uC138 \uC790\uB9AC \uC218: 732"],[`${i.a} \u2212 ${i.b} = ${i.diff}`,"\uB4A4\uC9D1\uC740 \uC218\uC640 \uBE44\uAD50\uD574 \uD070 \uC218\uC5D0\uC11C \uC791\uC740 \uC218\uB97C \uBE8D\uB2C8\uB2E4"],[`${i.diff} + ${i.diffRev} = ${i.sum}`,"\uADF8 \uB2F5\uC744 \uB4A4\uC9D1\uC5B4 \uB354\uD569\uB2C8\uB2E4"]],final:"\uC608\uC5B8\uACFC \uAC19\uC740 1089\uC785\uB2C8\uB2E4"})}function A_(){let r=Pt().birthdayCode(8,15);return So({intro:"\uAD00\uAC1D\uC774 \uACC4\uC0B0\uAE30\uB85C \uC0DD\uC77C\uC744 \uACC4\uC0B0\uD569\uB2C8\uB2E4. \uC608: 8\uC6D4 15\uC77C",lines:[["8 \xD7 5 = 40","\uD0DC\uC5B4\uB09C \uB2EC \xD7 5"],["(40 + 6) \xD7 4 = 184","6\uC744 \uB354\uD558\uACE0 4\uB97C \uACF1\uD569\uB2C8\uB2E4"],["(184 + 9) \xD7 5 = 965","9\uB97C \uB354\uD558\uACE0 5\uB97C \uACF1\uD569\uB2C8\uB2E4"],[`965 + 15 = ${r}`,`\uD0DC\uC5B4\uB09C \uB0A0\uC744 \uB354\uD574 ${r}\uB9CC \uC54C\uB824 \uC90D\uB2C8\uB2E4`],[`${r} \u2212 165 = ${r-165}`,"\uB9C8\uC220\uC0AC\uB294 165\uB97C \uBE8D\uB2C8\uB2E4"],["8\uC6D4 15\uC77C","\uC55E\uC790\uB9AC\uB294 \uB2EC, \uB4A4 \uB450 \uC790\uB9AC\uB294 \uB0A0\uC785\uB2C8\uB2E4"]],final:"\uC0DD\uC77C\uC740 8\uC6D4 15\uC77C\uC785\uB2C8\uB2E4"})}function C_(){return So({intro:"\uAD00\uAC1D\uC774 \uB9C8\uC74C\uC18D\uC73C\uB85C \uC22B\uC790 \uD558\uB098\uB97C \uC0DD\uAC01\uD569\uB2C8\uB2E4. \uC608: 7",env:"5",lines:[["7 \xD7 2 = 14","2\uB97C \uACF1\uD558\uC138\uC694"],["14 + 10 = 24","10\uC744 \uB354\uD558\uC138\uC694"],[`24 \xF7 2 = ${24/2}`,"2\uB85C \uB098\uB204\uC138\uC694"],[`${24/2} \u2212 7 = 5`,"\uCC98\uC74C \uC0DD\uAC01\uD55C \uC218\uB97C \uBE7C\uC138\uC694"]],final:"\uCC98\uC74C \uC218\uAC00 \uC0AC\uB77C\uC838\uC11C \uB2F5\uC740 \uC5B8\uC81C\uB098 10\uC758 \uC808\uBC18, 5\uC785\uB2C8\uB2E4"})}function R_(){return So({intro:"\uAD00\uAC1D\uC774 \uC218\uB97C \uC801\uACE0, \uAC19\uC740 \uC22B\uC790\uB97C \uC11E\uC740 \uC218\uC640\uC758 \uCC28\uB97C \uAD6C\uD569\uB2C8\uB2E4",lines:[["5284 \u2212 4825 = 459","\uC11E\uC740 \uC218\uC640\uC758 \uCC28\uB294 \uC5B8\uC81C\uB098 9\uC758 \uBC30\uC218\uC785\uB2C8\uB2E4"],["4 \xB7 \u25CB \xB7 9","0\uC774 \uC544\uB2CC \uC22B\uC790 \uD558\uB098(5)\uB97C \uC228\uAE30\uACE0 \uB098\uBA38\uC9C0\uB97C \uBD88\uB7EC \uC90D\uB2C8\uB2E4"],["4 + 9 = 13 \u2192 1 + 3 = 4","\uBD88\uB7EC \uC900 \uC22B\uC790\uB97C \uB354\uD574 \uD55C \uC790\uB9AC\uB85C \uC904\uC785\uB2C8\uB2E4"],["9 \u2212 4 = 5","9\uC5D0\uC11C \uBE7C\uBA74 \uC228\uAE34 \uC22B\uC790\uC785\uB2C8\uB2E4"]],final:"\uC228\uAE34 \uC22B\uC790\uB294 5\uC785\uB2C8\uB2E4"})}function P_(){let t=[0,1,2,7,8,9,14,15,16].map(s=>9+s),n={};for(let s=0;s<28;s++){let r=3+s;n[`d${r}`]={kind:"note",txt:String(r),w:.24,h:.2,x:-.84+s%7*.28,y:St.note,z:-.5+Math.floor(s/7)*.24}}return n.sum=Bt("17 \xD7 9 = 153",0,.62,{w:.9,h:.24}),nn({props:()=>JSON.parse(JSON.stringify(n)),fit:1.05,fitV:.85,lookAt:[0,0,.05],views:["top","diag"],marks:["d17","sum"],intro:"\uB2EC\uB825\uC5D0\uC11C \uAD00\uAC1D\uC774 3\xD73 \uB124\uBAA8\uB97C \uACE0\uB985\uB2C8\uB2E4",plan:s=>{s.hold("\uB2EC\uB825\uC5D0\uC11C \uAD00\uAC1D\uC774 3\xD73 \uB124\uBAA8\uB97C \uACE0\uB985\uB2C8\uB2E4",2e3),s.set("\uC774 \uC544\uD649 \uB0A0\uC9DC\uC785\uB2C8\uB2E4",Object.fromEntries(t.map(r=>[`d${r}`,{y:.05}])),{dur:800,stagger:60}),s.hold("\uB9C8\uC220\uC0AC\uB294 \uAC00\uC6B4\uB370 \uB0A0\uC9DC(17\uC77C)\uB9CC \uBD05\uB2C8\uB2E4",2400),s.set("\uAC00\uC6B4\uB370 \xD7 9\uAC00 \uC544\uD649 \uB0A0\uC9DC\uC758 \uD569\uC785\uB2C8\uB2E4",{sum:{vis:1}},{dur:800,lift:.08}),s.hold("\uD569\uC740 153\uC785\uB2C8\uB2E4. \uACC4\uC0B0\uAE30\uB85C \uB354\uD574\uB3C4 \uAC19\uC2B5\uB2C8\uB2E4",3e3)},check:s=>t.every(r=>s.props[`d${r}`].y===.05)&&s.props.sum.vis===1})}function I_(){let e=Pt().magicSquare(52),t=[[0,0],[1,2],[2,3],[3,1]],n={};e.forEach((r,a)=>r.forEach((o,l)=>{n[`q${a}${l}`]=Bt(String(o),-.48+l*.32,-.48+a*.32,{w:.28,h:.28})})),n.n=Bt("52",.95,-.48,{w:.34,h:.3,vis:1});let s=[...t,...e.flatMap((r,a)=>r.map((o,l)=>[a,l])).filter(([r,a])=>!t.some(([o,l])=>o===r&&l===a))];return nn({props:()=>JSON.parse(JSON.stringify(n)),fit:1.2,fitV:.85,lookAt:[.2,0,0],views:["top","diag"],marks:t.map(([r,a])=>`q${r}${a}`),intro:"\uAD00\uAC1D\uC774 \uBD80\uB978 \uC22B\uC790\uB294 52\uC785\uB2C8\uB2E4",plan:r=>{r.hold("\uAD00\uAC1D\uC774 \uBD80\uB978 \uC22B\uC790\uB294 52\uC785\uB2C8\uB2E4",2e3),s.forEach(([a,o],l)=>r.set(l<4?`\uAE08\uC0C9 \uB124 \uCE78\uB9CC \uACC4\uC0B0\uD569\uB2C8\uB2E4: ${["N\u221220","N\u221221","N\u221218","N\u221219"][l]} = ${e[a][o]}`:"\uB098\uBA38\uC9C0 \uCE78\uC740 \uC678\uC6CC \uB454 1~12\uB97C \uCC44\uC6C1\uB2C8\uB2E4",{[`q${a}${o}`]:{vis:1}},{dur:500,lift:.06,gap:l<4?700:120})),r.hold("\uAC00\uB85C, \uC138\uB85C, \uB300\uAC01\uC120, \uB124 \uADC0\uD241\uC774\uC758 \uD569\uC774 \uBAA8\uB450 52\uC785\uB2C8\uB2E4",3200)},check:r=>Object.keys(r.props).every(a=>r.props[a].vis===1)})}function L_(){let i=Pt().ageCards(),e=[1,2,8,16],t={};return i.forEach((n,s)=>{t[`a${s}`]=Bt(`${n[0]}
${n.slice(1,4).join(" ")} \u2026`,-.6+s%3*.6,-.35+Math.floor(s/3)*.45,{w:.5,h:.36,vis:1})}),t.age=Bt("27",0,.55,{w:.4,h:.3}),nn({props:()=>JSON.parse(JSON.stringify(t)),fit:1,fitV:.85,views:["top","diag"],marks:["age"],intro:"1~63\uC774 \uB098\uB258\uC5B4 \uC801\uD78C \uCE74\uB4DC \uC5EC\uC12F \uC7A5\uC785\uB2C8\uB2E4",plan:n=>{n.hold("1~63\uC774 \uB098\uB258\uC5B4 \uC801\uD78C \uCE74\uB4DC \uC5EC\uC12F \uC7A5\uC785\uB2C8\uB2E4. \uCCAB \uC22B\uC790\uB294 1, 2, 4, 8, 16, 32\uC785\uB2C8\uB2E4",2600),n.set("\uAD00\uAC1D\uC774 \uB098\uC774\uAC00 \uC801\uD78C \uCE74\uB4DC\uB97C \uACE8\uB77C \uC55E\uC73C\uB85C \uB0C5\uB2C8\uB2E4",Object.fromEntries(i.map((s,r)=>[r,s[0]]).filter(([,s])=>e.includes(s)).map(([s])=>[`a${s}`,{y:.06,z:t[`a${s}`].z+.06}])),{dur:900,stagger:150}),n.hold(`\uACE0\uB978 \uCE74\uB4DC\uC758 \uCCAB \uC22B\uC790\uB97C \uB354\uD569\uB2C8\uB2E4: ${e.join(" + ")}`,2600),n.set(`\uB098\uC774\uB294 ${e.reduce((s,r)=>s+r,0)}\uC0B4\uC785\uB2C8\uB2E4`,{age:{vis:1}},{dur:800,lift:.08}),n.hold(`\uB098\uC774\uB294 ${e.reduce((s,r)=>s+r,0)}\uC0B4\uC785\uB2C8\uB2E4`,2600)},check:n=>n.props.age.vis===1&&e.reduce((s,r)=>s+r,0)===27})}var cs=(i,e,t,n={})=>({kind:"die",x:e,y:St.die,z:t,...Zn(i),...n});function D_(){let i=[5,3,2],e=Pt().diceHiddenSum(i[0]);return nn({props:()=>({d0:cs(i[0],-.6,.3),d1:cs(i[1],0,.45),d2:cs(i[2],.6,.25),h0:Bt(`${7-i[0]}`,-.55,.55,{w:.34,h:.22}),h1:Bt(`${i[1]} + ${7-i[1]}`,0,.55,{w:.4,h:.22}),h2:Bt(`${i[2]} + ${7-i[2]}`,.55,.55,{w:.4,h:.22}),total:Bt(`21 \u2212 ${i[0]} = ${e}`,0,-.55,{w:.8,h:.26})}),fit:1.05,lookAt:[0,.15,0],views:["diag","side","top"],marks:["d0","total"],labels:[{id:"d0",text:`\uB9E8 \uC704 ${i[0]}`}],intro:"\uAD00\uAC1D\uC774 \uC8FC\uC0AC\uC704 \uC138 \uAC1C\uB97C \uAD74\uB838\uC2B5\uB2C8\uB2E4",plan:t=>{t.hold("\uAD00\uAC1D\uC774 \uC8FC\uC0AC\uC704 \uC138 \uAC1C\uB97C \uAD74\uB838\uC2B5\uB2C8\uB2E4",1600),t.set("\uD0D1\uC73C\uB85C \uC313\uC2B5\uB2C8\uB2E4",{d2:{x:0,z:0}},{dur:800,lift:.15}),t.set("\uD0D1\uC73C\uB85C \uC313\uC2B5\uB2C8\uB2E4",{d1:{x:0,z:0,y:St.die*3}},{dur:800,lift:.15}),t.set("\uD0D1\uC73C\uB85C \uC313\uC2B5\uB2C8\uB2E4",{d0:{x:0,z:0,y:St.die*5}},{dur:800,lift:.15}),t.hold(`\uBCF4\uC774\uB294 \uAC83\uC740 \uB9E8 \uC704 ${i[0]}\uBFD0\uC785\uB2C8\uB2E4. \uB9DE\uB2FF\uC740 \uB2E4\uC12F \uBA74\uC740 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4`,2400),t.set("\uB9C8\uC8FC \uBCF4\uB294 \uBA74\uC758 \uD569\uC740 7\uC774\uBBC0\uB85C \uC228\uC740 \uD569\uC740 21 \u2212 \uB9E8 \uC704",{total:{vis:1}},{dur:800,lift:.08}),t.hold(`\uC228\uC740 \uB2E4\uC12F \uBA74\uC758 \uD569\uC740 ${e}\uC785\uB2C8\uB2E4`,2400),t.set("\uD0D1\uC744 \uD5C8\uBB3C\uC5B4 \uC228\uC740 \uBA74\uC744 \uB354\uD574 \uBD05\uB2C8\uB2E4",{d0:{x:-.55,y:St.die,z:.25},d1:{x:0,y:St.die,z:.25},d2:{x:.55,z:.25}},{dur:1e3,lift:.15,stagger:150}),t.set(`${7-i[0]} + ${i[1]} + ${7-i[1]} + ${i[2]} + ${7-i[2]} = ${e}`,m_(["h0","h1","h2"]),{dur:800,stagger:150}),t.hold(`${7-i[0]} + ${i[1]} + ${7-i[1]} + ${i[2]} + ${7-i[2]} = ${e}`,3e3)},check:t=>lr(t.props.d0)===i[0]&&t.props.total.vis===1&&7-i[0]+7+7===e})}function N_(){let i=[4,2,6],e=3,t=i.reduce((n,s)=>n+s,0)+(7-i[0])+e;return nn({props:()=>({d0:cs(i[0],-.45,0),d1:cs(i[1],0,0),d2:cs(i[2],.45,0),s1:Bt(`${i.join(" + ")} = ${i.reduce((n,s)=>n+s,0)}`,-.5,-.55,{w:.7,h:.22}),s2:Bt(`+ \uBC14\uB2E5 ${7-i[0]}`,.35,-.55,{w:.55,h:.22}),s3:Bt(`+ \uB2E4\uC2DC \uAD74\uB9B0 ${e} = ${t}`,-.1,-.85,{w:.95,h:.22}),m:Bt(`${e} + ${i[1]} + ${i[2]} + 7 = ${t}`,0,.6,{w:1.1,h:.26})}),fit:1.05,fitV:.95,views:["diag","top","side"],marks:["m"],labels:[{id:"d0",text:"\uAD00\uAC1D\uC774 \uACE0\uB978 \uC8FC\uC0AC\uC704"}],intro:"\uB9C8\uC220\uC0AC\uAC00 \uB3CC\uC544\uC120 \uC0AC\uC774 \uAD00\uAC1D\uC774 \uC8FC\uC0AC\uC704 \uC138 \uAC1C\uB97C \uAD74\uB9BD\uB2C8\uB2E4",plan:n=>{n.set("\uAD00\uAC1D\uC774 \uC138 \uC717\uBA74\uC744 \uB354\uD569\uB2C8\uB2E4",{s1:{vis:1}},{dur:700}),n.set(`\uC544\uBB34 \uC8FC\uC0AC\uC704\uB098 \uB4E4\uC5B4 \uBC14\uB2E5 \uBA74(${7-i[0]})\uB3C4 \uB354\uD569\uB2C8\uB2E4`,{d0:{y:.35,...Zn(7-i[0]),rx:Zn(7-i[0]).rx}},{dur:1100}),n.set(`\uC544\uBB34 \uC8FC\uC0AC\uC704\uB098 \uB4E4\uC5B4 \uBC14\uB2E5 \uBA74(${7-i[0]})\uB3C4 \uB354\uD569\uB2C8\uB2E4`,{s2:{vis:1}},{dur:600});let s=Zn(e);n.set("\uADF8 \uC8FC\uC0AC\uC704\uB97C \uB2E4\uC2DC \uAD74\uB9BD\uB2C8\uB2E4",{d0:{y:St.die,rx:s.rx+4*bt,rz:s.rz+2*bt,x:-.5}},{dur:1300,lift:.3}),n.set("\uC0C8 \uC717\uBA74\uB3C4 \uB354\uD574 \uD569\uACC4\uB9CC \uAE30\uC5B5\uD569\uB2C8\uB2E4",{s3:{vis:1}},{dur:700}),n.hold("\uB9C8\uC220\uC0AC\uB294 \uB3CC\uC544\uC11C\uC11C \uC9C0\uAE08 \uBCF4\uC774\uB294 \uC138 \uC717\uBA74\uC5D0 7\uC744 \uB354\uD569\uB2C8\uB2E4",2400),n.set(`${e} + ${i[1]} + ${i[2]} + 7 = ${t}`,{m:{vis:1}},{dur:800,lift:.08}),n.hold(`\uD569\uACC4\uB294 ${t}\uC785\uB2C8\uB2E4`,2800)},check:n=>lr(n.props.d0)+lr(n.props.d1)+lr(n.props.d2)+7===t})}var U_=()=>nn({props:()=>({H:hs("R",0,.38,0,{rx:bt/2}),B:{kind:"band",r:.075,x:-.07,y:.52,z:0,rx:bt/2}}),fit:.45,lookAt:[0,.48,0],views:["diag","side","top"],marks:["B"],labels:[{id:"B",text:"\uACE0\uBB34\uC904"}],intro:"\uAC80\uC9C0\uC640 \uAC00\uC6B4\uB370 \uC190\uAC00\uB77D \uBC11\uB3D9\uC5D0 \uACE0\uBB34\uC904\uC744 \uAC81\uB2C8\uB2E4",plan:i=>{i.hold("\uAC80\uC9C0\uC640 \uAC00\uC6B4\uB370 \uC190\uAC00\uB77D \uBC11\uB3D9\uC5D0 \uACE0\uBB34\uC904\uC744 \uAC81\uB2C8\uB2E4",2200),i.view("top","\uC8FC\uBA39\uC744 \uC958 \uB54C \uACE0\uBB34\uC904\uC744 \uC190\uBC14\uB2E5 \uCABD\uC73C\uB85C \uB2F9\uACA8 \uB298\uB9BD\uB2C8\uB2E4"),i.set("\uC8FC\uBA39\uC744 \uC958 \uB54C \uACE0\uBB34\uC904\uC744 \uC190\uBC14\uB2E5 \uCABD\uC73C\uB85C \uB2F9\uACA8 \uB298\uB9BD\uB2C8\uB2E4",{B:{x:0,z:.08,s:1.6}},{dur:1e3}),i.set("\uB124 \uC190\uAC00\uB77D \uB05D\uC744 \uBAA8\uB450 \uACE0\uBB34\uC904 \uC548\uC5D0 \uB123\uC73C\uBA70 \uC8FC\uBA39\uC744 \uC961\uB2C8\uB2E4",{H:{closed:1},B:{y:.46}},{dur:1e3}),i.view("diag","\uC190\uB4F1 \uCABD\uC5D0\uC11C\uB294 \uB450 \uC190\uAC00\uB77D\uC5D0\uB9CC \uAC78\uB9B0 \uAC83\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4"),i.hold("\uC190\uB4F1 \uCABD\uC5D0\uC11C\uB294 \uB450 \uC190\uAC00\uB77D\uC5D0\uB9CC \uAC78\uB9B0 \uAC83\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4",2200),i.set("\uC190\uAC00\uB77D\uC744 \uD3B4\uBA74 \uACE0\uBB34\uC904\uC774 \uC57D\uC9C0\uC640 \uC0C8\uB07C\uC190\uAC00\uB77D\uC73C\uB85C \uAC74\uB108\uAC11\uB2C8\uB2E4",{H:{closed:0},B:{x:.07,y:.52,z:0,s:1}},{dur:800,lift:.04}),i.hold("\uC190\uAC00\uB77D\uC744 \uD3B4\uBA74 \uACE0\uBB34\uC904\uC774 \uC57D\uC9C0\uC640 \uC0C8\uB07C\uC190\uAC00\uB77D\uC73C\uB85C \uAC74\uB108\uAC11\uB2C8\uB2E4",2600)},check:i=>i.props.B.x>0&&i.props.H.closed===0}),F_=()=>nn({props:()=>({P:{kind:"pencil",x:0,y:.42,z:0},H:hs("R",.32,.38,.05,{closed:1,ry:-bt/2})}),fit:.6,lookAt:[.05,.4,0],views:["side","diag","top"],intro:"\uC5F0\uD544 \uB05D\uC5D0\uC11C 3\uBD84\uC758 1\uCBE4\uC744 \uC5C4\uC9C0\uC640 \uAC80\uC9C0\uB85C \uB290\uC2A8\uD558\uAC8C \uC7A1\uC2B5\uB2C8\uB2E4",plan:i=>{i.hold("\uC5F0\uD544 \uB05D\uC5D0\uC11C 3\uBD84\uC758 1\uCBE4\uC744 \uC5C4\uC9C0\uC640 \uAC80\uC9C0\uB85C \uB290\uC2A8\uD558\uAC8C \uC7A1\uC2B5\uB2C8\uB2E4",2200);for(let e=0;e<10;e++){let t=e%2===0;i.set("\uC190\uBAA9\uC73C\uB85C \uC704\uC544\uB798\uB85C \uC791\uAC8C \uD754\uB4E4\uBA74 \uC5F0\uD544\uC774 \uC190\uAC00\uB77D \uC0AC\uC774\uC5D0\uC11C \uC2DC\uC18C\uCC98\uB7FC \uD754\uB4E4\uB9BD\uB2C8\uB2E4",{H:{y:t?.42:.34},P:{y:t?.44:.4,rz:t?-.32:.32}},{dur:200,gap:0})}i.set("\uBA48\uCD94\uBA74 \uD3C9\uBC94\uD55C \uC5F0\uD544\uC785\uB2C8\uB2E4",{H:{y:.38},P:{y:.42,rz:0}},{dur:600}),i.hold("\uD754\uB4E4\uB9AC\uB294 \uB05D\uACFC \uC190\uC758 \uC6C0\uC9C1\uC784\uC774 \uACB9\uCCD0 \uB208\uC5D0\uB294 \uC5F0\uD544\uC774 \uD718\uC5B4 \uBCF4\uC785\uB2C8\uB2E4",2800)},check:i=>i.props.P.rz===0});function O_(){let i=[-.45,0,.45],e=St.cup;return nn({props:()=>({c0:{kind:"cup",x:i[0],y:e,z:0},c1:{kind:"cup",x:i[1],y:e,z:0,rx:bt},c2:{kind:"cup",x:i[2],y:e,z:0}}),fit:1,lookAt:[0,.12,0],views:["diag","side","top"],intro:"\uAC00\uC6B4\uB370 \uCEF5\uB9CC \uBC14\uB85C \uC11C \uC788\uACE0 \uC591\uCABD\uC740 \uC5CE\uC5B4\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC5CE\uC5B4\uC9C4 \uCEF5\uC740 2\uAC1C(\uC9DD\uC218)",plan:t=>{let n=[0,bt,0],s=(a,o,l)=>{n[a]+=bt,n[o]+=bt,t.set(l,{[`c${a}`]:{rx:n[a]},[`c${o}`]:{rx:n[o]}},{dur:900,lift:.3,gap:500})};t.hold("\uAC00\uC6B4\uB370 \uCEF5\uB9CC \uBC14\uB85C \uC11C \uC788\uACE0 \uC591\uCABD\uC740 \uC5CE\uC5B4\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC5CE\uC5B4\uC9C4 \uCEF5\uC740 2\uAC1C(\uC9DD\uC218)",2600),Pt().cupsSolution([!1,!0,!1]).forEach(([a,o],l)=>s(a,o,`${l+1}\uBC88\uC9F8: ${a+1}\uBC88\uACFC ${o+1}\uBC88 \uCEF5\uC744 \uD568\uAED8 \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4`)),t.hold("\uC138 \uBC88 \uB9CC\uC5D0 \uBAA8\uB450 \uBC14\uB85C \uC130\uC2B5\uB2C8\uB2E4",2e3),n[1]+=bt,t.set('"\uCC98\uC74C\uCC98\uB7FC \uB193\uACA0\uC2B5\uB2C8\uB2E4" \uD558\uBA70 \uAC00\uC6B4\uB370 \uCEF5\uB9CC \uC5CE\uC2B5\uB2C8\uB2E4. \uC5CE\uC5B4\uC9C4 \uCEF5\uC740 1\uAC1C(\uD640\uC218)',{c1:{rx:n[1]}},{dur:900,lift:.3}),t.hold("\uAD00\uAC1D \uCC28\uB840\uC785\uB2C8\uB2E4. \uCC98\uC74C\uACFC \uAC19\uC544 \uBCF4\uC774\uC9C0\uB9CC \uBC18\uB300\uC785\uB2C8\uB2E4",2400),s(0,1,"\uAD00\uAC1D\uC774 \uB450 \uAC1C\uB97C \uB4A4\uC9D1\uC5B4\uB3C4 \uC5CE\uC5B4\uC9C4 \uCEF5\uC740 \uC5EC\uC804\uD788 \uD640\uC218"),s(1,2,"\uB610 \uB4A4\uC9D1\uC5B4\uB3C4 \uD640\uC218"),s(0,2,"\uC138 \uBC88\uC9F8\uC5D0\uB3C4 \uD640\uC218. \uBAA8\uB450 \uBC14\uB85C \uC138\uC6B8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4"),t.hold("\uB450 \uAC1C\uC529 \uB4A4\uC9D1\uC73C\uBA74 \uC5CE\uC5B4\uC9C4 \uCEF5 \uC218\uC758 \uD640\uC9DD\uC740 \uBC14\uB00C\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4",3e3)},check:t=>["c0","c1","c2"].filter(n=>Math.round(t.props[n].rx/bt)%2===0).length%2===1})}function B_(){let i=[-.5,0,.5],e=St.cup;return nn({props:()=>({c0:{kind:"cup",x:i[0],y:e,z:0},c1:{kind:"cup",x:i[1],y:e,z:0},c2:{kind:"cup",x:i[2],y:e,z:0},b1:{kind:"ball",x:.35,y:St.ball,z:.45},b2:{kind:"ball",x:0,y:St.ball,z:0}}),fit:1.05,lookAt:[0,.25,0],views:["diag","side","below"],marks:["b2"],labels:[{id:"b2",text:"\uC228\uAE34 \uACF5"},{id:"b1",text:"\uBCF4\uC774\uB294 \uACF5",plain:!0}],intro:"\uAC00\uC6B4\uB370 \uCEF5 \uC548\uC5D0\uB294 \uACF5 \uD558\uB098\uAC00 \uBBF8\uB9AC \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",plan:t=>{t.hold("\uAC00\uC6B4\uB370 \uCEF5 \uC548\uC5D0\uB294 \uACF5 \uD558\uB098\uAC00 \uBBF8\uB9AC \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",2400),t.set("\uBCF4\uC774\uB294 \uACF5\uC744 \uAC00\uC6B4\uB370 \uCEF5 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4",{b1:{x:0,y:.32+St.ball,z:0}},{dur:1e3,lift:.2}),t.set("\uC624\uB978\uCABD \uCEF5\uC744 \uADF8 \uC704\uC5D0 \uACB9\uCCD0 \uB36E\uC2B5\uB2C8\uB2E4",{c2:{x:0,y:e+.11}},{dur:1100,lift:.3}),t.view("side","\uC606\uC5D0\uC11C \uBCF4\uBA74 \uACF5\uC740 \uB450 \uCEF5 \uC0AC\uC774\uC5D0 \uAC07\uD600 \uC788\uC2B5\uB2C8\uB2E4"),t.hold("\uC606\uC5D0\uC11C \uBCF4\uBA74 \uACF5\uC740 \uB450 \uCEF5 \uC0AC\uC774\uC5D0 \uAC07\uD600 \uC788\uC2B5\uB2C8\uB2E4",2400),t.view("diag","\uD1A1 \uB450\uB4DC\uB9AC\uACE0 \uB450 \uCEF5\uC744 \uD568\uAED8 \uB4E4\uC5B4 \uC62C\uB9BD\uB2C8\uB2E4"),t.set("\uD1A1 \uB450\uB4DC\uB9AC\uACE0 \uB450 \uCEF5\uC744 \uD568\uAED8 \uB4E4\uC5B4 \uC62C\uB9BD\uB2C8\uB2E4",{c1:{y:e+.5},c2:{y:e+.61},b1:{y:.32+St.ball+.5}},{dur:1300}),t.hold("\uC228\uACA8 \uB454 \uACF5\uC774 \uB4DC\uB7EC\uB098\uC11C, \uACF5\uC774 \uCEF5\uC744 \uB6AB\uACE0 \uB0B4\uB824\uAC04 \uAC83\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4",3e3)},check:t=>t.props.c1.y>.5&&t.props.b2.y===St.ball&&t.props.b1.y>.8})}var z_=()=>nn({props:()=>({bill:{kind:"bill",x:0,y:St.bill,z:0},k1:{kind:"clip",x:-.35,y:St.clip,z:.45,s:1.6},k2:{kind:"clip",x:.35,y:St.clip,z:.45,s:1.6}}),fit:.85,lookAt:[0,.15,0],views:["diag","top","side"],marks:["k1","k2"],intro:"\uC9C0\uD3D0 \uD55C \uC7A5\uACFC \uD074\uB9BD \uB450 \uAC1C\uC785\uB2C8\uB2E4",plan:i=>{i.hold("\uC9C0\uD3D0 \uD55C \uC7A5\uACFC \uD074\uB9BD \uB450 \uAC1C\uC785\uB2C8\uB2E4",1800),i.set("\uC9C0\uD3D0\uB97C \uC138\uC6CC S\uC790\uB85C \uC811\uC2B5\uB2C8\uB2E4",{bill:{y:.2,rx:bt/2,s:.55}},{dur:1100}),i.set("\uAC01 \uD074\uB9BD\uC774 \uC11C\uB85C \uB2E4\uB978 \uB450 \uACB9\uC744 \uBB3C\uB3C4\uB85D \uAF42\uC2B5\uB2C8\uB2E4",{k1:{x:-.08,y:.38,z:.01,rx:0},k2:{x:.08,y:.38,z:-.01,rx:0}},{dur:1e3,stagger:200,lift:.1}),i.hold("\uC704\uC5D0\uC11C \uBCF4\uBA74 S\uC790\uC758 \uBC14\uAE65 \uB450 \uACB9\uC529\uC744 \uAC01\uAC01 \uBB3C\uACE0 \uC788\uC2B5\uB2C8\uB2E4",2200),i.set("\uC591 \uB05D\uC744 \uC7A1\uACE0 \uD671 \uB2F9\uAE41\uB2C8\uB2E4",{bill:{s:1},k1:{x:-.02,y:.7,rz:1.2},k2:{x:.03,y:.75,rz:-1.2}},{dur:600}),i.set("\uD074\uB9BD\uC774 \uB5A8\uC5B4\uC9C0\uBA74 \uC11C\uB85C \uAC78\uB824 \uC788\uC2B5\uB2C8\uB2E4",{bill:{y:St.bill,rx:0,z:-.2},k1:{x:-.04,y:.006,z:.38,rx:0,rz:0,ry:.5},k2:{x:.05,y:.014,z:.4,rx:0,rz:0,ry:-.6}},{dur:900}),i.hold("\uD074\uB9BD\uC774 \uB5A8\uC5B4\uC9C0\uBA74 \uC11C\uB85C \uAC78\uB824 \uC788\uC2B5\uB2C8\uB2E4",2800)},check:i=>Math.abs(i.props.k1.x-i.props.k2.x)<.1&&i.props.bill.s===1}),Au={kruskal3d:g_,magchoice:__,fivecard:x_,countstack:y_,princess:()=>Tu({first:["KS","QH","JC","KD","QC"],second:["KC","QD","JS","QS"],unit:"\uADF8\uB9BC \uCE74\uB4DC"}),hwvanish:()=>Tu({first:["H2Y","H4Y","H6Y","H9Y","H10Y"],second:["H5Y","H7Y","H8Y","H12Y"],unit:"\uC5F4\uB057 \uD328"}),hwthinkmonth:v_,hwfivegwang:S_,frenchdrop:M_,classicpalm:b_,coinparity:w_,coinsplit:T_,num1089:E_,birthday:A_,alwaysfive:C_,missingdigit:R_,calendar:P_,magicsquare:I_,agecards:L_,dicestack:D_,dicesum:N_,bandjump:U_,rubberpencil:F_,threecups:O_,cupsball:B_,linkingclips:z_};var Ru=Math.PI/180,oc=i=>i.k==="card",hr=i=>({x:i.x||0,z:i.z||0,y:i.hide?-.6:i.y??.016/2,rotY:-(i.r||0)*Ru,face:!!i.face});function ur(i){let e={x:i.x||0,y:i.y??St[i.k],z:i.z||0,rx:0,ry:-(i.r||0)*Ru,rz:0,s:i.s||1,vis:i.hide?0:1};return i.k==="coin"&&i.face===!1&&(e.rx=Math.PI),i.k==="coin"&&i.stand&&(e.rx=Math.PI/2),i.k==="die"&&Object.assign(e,Zn(i.v||1)),i.k==="cup"&&i.down===!1&&(e.rx=Math.PI),i.k==="glass"&&i.flip&&(e.rx=Math.PI),i.k==="hand"&&(e.closed=i.closed?1:0,i.palm==="down"&&(e.rz=Math.PI),i.palm==="front"&&(e.rx=Math.PI/2)),(i.k==="band"||i.k==="clip")&&(e.rx=i.k==="band"?Math.PI/2:0),i.k==="rope"&&(e.len=i.len||.8),e}var Cu=(i,e)=>JSON.stringify(i)===JSON.stringify(e);function Pu(i){let{start:e,steps:t}=i,n=Object.keys(e),s=n.filter(f=>oc(e[f])),r=n.filter(f=>!oc(e[f])),a=f=>oc(e[f])?e[f].id:f,o=[e,...t.map(f=>f.state)].flatMap(f=>n.filter(p=>!f[p].hide).map(p=>f[p])),l={card:[.32,.44],note:null,hand:[.2,.3],coin:[.13,.13],die:[.09,.09],cup:[.17,.17],ball:[.06,.06],band:[.12,.12],pencil:[.3,.05],clip:[.05,.08],bill:[.35,.17],cloth:[.3,.3],glass:[.16,.16]},c=f=>f.k==="note"?[(f.w||.46)/2,(f.h||.28)/2]:f.k==="rope"?[(f.len||.8)/2,.05]:f.k==="cloth"?[(f.w||.55)/2,(f.w||.55)/2]:l[f.k]||[.2,.2],h=o.flatMap(f=>[(f.x||0)-c(f)[0],(f.x||0)+c(f)[0]]),u=o.flatMap(f=>[(f.z||0)-c(f)[1],(f.z||0)+c(f)[1]]),d=o.map(f=>f.y||0),m=(Math.min(...h)+Math.max(...h))/2,g=(Math.min(...u)+Math.max(...u))/2,v=f=>e[f];return{piles:{},start:()=>({}),startFree:()=>Object.fromEntries(s.map(f=>{let p=hr(v(f));return[e[f].id,{x:p.x,y:p.y,z:p.z,rotY:p.rotY}]})),startFace:()=>Object.fromEntries(s.map(f=>[e[f].id,!!e[f].face])),props:()=>Object.fromEntries(r.map(f=>{let p=e[f];return[f,{kind:p.k,side:p.side,gold:p.gold,txt:p.txt,w:p.w,h:p.h,len:p.len,color:p.color,water:p.water,r:p.k==="band"?p.ring:void 0,...ur(p)}]})),minR:1.3,fit:(Math.max(...h)-Math.min(...h))/2+.18,fitV:(Math.max(...u)-Math.min(...u))/2+.22,lookAt:[m,Math.min(.3,Math.max(...d)*.45),g],views:i.views||["diag","top","side"],marks:(i.marks||[]).map(a),labels:(i.labels3d||[]).map(f=>({...f,id:a(f.id)})),intro:t[0]?t[0].say:"",plan:()=>{let f=[],p=e;return t.forEach(S=>{let T=S.state,M=s.filter(E=>!Cu(hr(p[E]),hr(T[E]))),A=r.filter(E=>!Cu(ur(p[E]),ur(T[E])));M.length&&f.push({type:"place",cards:M.map(E=>({id:e[E].id,...hr(T[E])})),stagger:M.length>6?50:120,dur:800,say:S.say}),A.length&&f.push({type:"prop",set:Object.fromEntries(A.map(E=>[E,ur(T[E])])),dur:900,say:S.say,lift:0}),f.push({type:"hold",ms:S.ms||Math.max(1500,(S.say||"").length*55),say:S.say}),p=T}),f},check:f=>{let p=t[t.length-1].state,S=s.every(M=>{let A=hr(p[M]),E=f.free[e[M].id];return E&&Math.abs(E.x-A.x)<1e-9&&Math.abs(E.z-A.z)<1e-9&&!!f.face[e[M].id]===A.face}),T=r.every(M=>{let A=ur(p[M]),E=f.props[M];return Math.abs(E.x-A.x)<1e-9&&Math.abs(E.z-A.z)<1e-9&&E.vis===A.vis});return S&&T}}}var Iu=["AS","7D","KC","3H","JS","9C","QD","5H","2S","10D","6C","8H","4D","QS"],k_=["9C","4H","KD","2S","JH","6C","QS","3D","8H","5S","10C","7D","AH","JD"],H_=["5C","JD","8S","3H","KS","6D","10S","4C","AH","7H","2D","QS"],G_=["QD","3C","9H","6S","JC","2H","KD","5S","10H","7C","4S","AD","JH","8S"],$u=["3H","8S","QD","2C","7H","KS","5D","9C","JH","4S","10D","6C"],V_=["2C","9S","KD","4H","JC","7D","AS","3H","QS","5C","10H","8D","6S","KC","2D","9H","JS","4C","QD","7H","10S"],_t=(i,e)=>$t(i)?{\uB294:"\uC740",\uAC00:"\uC774",\uB97C:"\uC744",\uB77C\uACE0:"\uC774\uB77C\uACE0"}[e]:e,fn=i=>$t(i)?"\uD328":"\uCE74\uB4DC";function Yu(i,e=4){let t=ct(),n=[],s=t.overhandPeelTop(i,e),r=Ae(i[0]),a=i.length;s.forEach((c,h)=>{n.push({type:"move",from:"right",to:"left",n:a-c.right.length,say:h===0?`\u2460 \uB9E8 \uC704 \uD55C \uC7A5(${r})\uB9CC \uBA3C\uC800 \uC67C\uCABD\uC5D0 \uB5A8\uC5B4\uB728\uB9BD\uB2C8\uB2E4`:"\u2461 \uB098\uBA38\uC9C0\uB294 \uBA87 \uC7A5\uC529 \uB369\uC5B4\uB9AC\uC9F8 \uADF8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4"}),a=c.right.length}),n.push({type:"hold",ms:1800,say:`${r}\uC740 \uC774\uC81C \uB9E8 \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`}),n.push({type:"pile",from:"left",to:"right",say:"\u2462 \uC774 \uB371\uC744 \uB2E4\uC2DC \uB4E4\uACE0 \uD55C \uBC88 \uB354 \uC11E\uC2B5\uB2C8\uB2E4"});let o=s[s.length-1].left,l=t.overhandRunToLast(o,1,e);return a=o.length,l.forEach((c,h)=>{n.push({type:"move",from:"right",to:"left",n:a-c.right.length,say:h===l.length-1?`\u2464 \uB05D\uC5D0 \uB0A8\uACA8 \uB454 \uD55C \uC7A5(${r})\uC744 \uB9C8\uC9C0\uB9C9\uC73C\uB85C \uC5B9\uC2B5\uB2C8\uB2E4`:"\u2463 \uC774\uBC88\uC5D0\uB3C4 \uB369\uC5B4\uB9AC\uC9F8 \uB0B4\uB9AC\uACE0, \uB9E8 \uB05D \uD55C \uC7A5\uC740 \uB0A8\uACA8 \uB461\uB2C8\uB2E4"}),a=c.right.length}),n.push({type:"flip",pile:"left",n:1,say:"\u2465 \uB9E8 \uC704 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC5B4 \uBCFC\uAE4C\uC694?"}),n.push({type:"hold",ms:2800,say:`${r}\uC774 \uB9E8 \uC704\uB85C \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4`}),n}var W_=i=>({piles:{right:{x:.52},left:{x:-.52}},start:()=>({right:i.slice(),left:[]}),marks:[i[0]],labels:[{id:i[0],text:Ae(i[0])}],intro:`\uB9E8 \uC704 ${Ae(i[0])}(\uAE08\uC0C9 \uD14C\uB450\uB9AC)\uC774 \uC5B4\uB514\uB85C \uAC00\uB294\uC9C0 \uC9C0\uCF1C\uBCF4\uC138\uC694`,plan:()=>Yu(i),check:e=>e.piles.left[0]===i[0]&&e.face[i[0]]===!0}),X_=({deck:i,sel:e,other:t,at:n=7,selName:s=Ae(e)})=>({piles:{deck:{x:0}},start:()=>({deck:i.slice()}),marks:[e],labels:[{id:e,text:Ae(e)},{id:t,text:Ae(t),plain:!0}],intro:`\uAD00\uAC1D\uC774 \uACE0\uB978 ${s}${_t(e,"\uB294")} \uC704\uC5D0\uC11C \uB458\uC9F8\uC785\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0\uB294 \uB2E4\uB978 \uCE74\uB4DC ${Ae(t)}${_t(t,"\uAC00")} \uC788\uC2B5\uB2C8\uB2E4`,plan:()=>[{type:"hold",ms:1800,say:`\uAD00\uAC1D\uC774 \uACE0\uB978 ${s}${_t(e,"\uB294")} \uC704\uC5D0\uC11C \uB458\uC9F8\uC785\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0\uB294 \uB2E4\uB978 \uD328 ${Ae(t)}${_t(t,"\uAC00")} \uC788\uC2B5\uB2C8\uB2E4`},{type:"view",name:"side",say:"\uB9E8 \uC704 \uB450 \uC7A5\uC758 \uB05D\uC744 \uC815\uD655\uD788 \uB9DE\uCDB0 \uD55C \uB369\uC5B4\uB9AC\uB85C \uC7A1\uC2B5\uB2C8\uB2E4"},{type:"flip",pile:"deck",n:2,say:`\uB450 \uC7A5\uC744 \uD55C \uC7A5\uCC98\uB7FC \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4. \uAD00\uAC1D\uC5D0\uAC8C\uB294 ${s}${_t(e,"\uAC00")} \uBCF4\uC785\uB2C8\uB2E4`},{type:"hold",ms:2200,say:"\uC606\uC5D0\uC11C \uBCF4\uBA74 \uB450 \uC7A5\uC774\uC9C0\uB9CC, \uC815\uBA74\uC5D0\uC11C\uB294 \uD55C \uC7A5\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4"},{type:"flip",pile:"deck",n:2,say:`\uB450 \uC7A5\uC744 \uD568\uAED8 \uB2E4\uC2DC \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4. \uC774\uC81C \uB9E8 \uC704\uB294 ${Ae(t)}\uC785\uB2C8\uB2E4`},{type:"view",name:"diag",say:`\uAD00\uAC1D\uC740 \uB9E8 \uC704\uAC00 \uC5EC\uC804\uD788 ${s}${_t(e,"\uB77C\uACE0")} \uBBFF\uC2B5\uB2C8\uB2E4`},{type:"insert",pile:"deck",at:n,say:`\uB9E8 \uC704 \uD55C \uC7A5(\uC0AC\uC2E4\uC740 ${Ae(t)})\uC744 \uAC00\uC6B4\uB370\uC5D0 \uAF42\uC2B5\uB2C8\uB2E4`},{type:"hold",ms:1400,say:"\uC190\uAC00\uB77D\uC744 \uD55C \uBC88 \uD295\uAE30\uBA74\u2026"},{type:"flip",pile:"deck",n:1,say:`\uB9E8 \uC704\uB97C \uB4A4\uC9D1\uC73C\uBA74 ${s}${_t(e,"\uAC00")} \uC62C\uB77C\uC640 \uC788\uC2B5\uB2C8\uB2E4`},{type:"hold",ms:2800,say:`${s}${_t(e,"\uAC00")} \uAC00\uC6B4\uB370\uC5D0\uC11C \uB9E8 \uC704\uB85C \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4`}],check:r=>r.piles.deck[0]===e&&r.face[e]===!0&&r.piles.deck.indexOf(t)===n}),$_=({deck:i,bottom:e,second:t})=>({piles:{hand:{x:-.3,y:.55},table:{x:.58,z:.4}},fit:1.12,start:()=>({hand:i.slice(),table:[]}),lookAt:[.1,.3,0],views:["diag","side","below"],marks:[e],labels:[{id:e,text:Ae(e)},{id:t,text:Ae(t),plain:!0}],intro:"\uB4B7\uBA74\uC774 \uC704\uB85C \uC624\uAC8C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uB9E8 \uC544\uB798\uB97C \uAE30\uC5B5\uD558\uC138\uC694",plan:()=>[{type:"view",name:"below",say:`\uC544\uB798\uC5D0\uC11C \uBCF4\uBA74 \uB9E8 \uC544\uB798\uB294 ${ht(e)}\uC785\uB2C8\uB2E4`},{type:"hold",ms:1800,say:"\uAD00\uAC1D\uC5D0\uAC8C \uC774 \uD328\uB97C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"},{type:"shift",ids:[e],dz:-.18,say:"\uC57D\uC9C0\uB85C \uB9E8 \uC544\uB798 \uD55C \uC7A5\uB9CC \uBAB8 \uCABD\uC73C\uB85C \uC0B4\uC9DD \uB2F9\uAE41\uB2C8\uB2E4"},{type:"hold",ms:1800,say:`\uC55E\uCABD\uC5D0 \uB458\uC9F8 \uC7A5(${Ae(t)})\uC758 \uB05D\uC774 \uB4DC\uB7EC\uB0A9\uB2C8\uB2E4`},{type:"take",id:t,to:"table",say:"\uC624\uB978\uC190\uC740 \uB4DC\uB7EC\uB09C \uB458\uC9F8 \uC7A5\uC744 \uBE7C\uB0B4 \uD14C\uC774\uBE14\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"},{type:"shift",ids:[e],dz:.18,say:"\uB2F9\uACBC\uB358 \uB9E8 \uC544\uB798 \uC7A5\uC740 \uC81C\uC790\uB9AC\uB85C \uBC00\uC5B4 \uB123\uC2B5\uB2C8\uB2E4"},{type:"view",name:"diag",say:`\uAD00\uAC1D\uC740 ${ht(e)}${_t(e,"\uAC00")} \uD14C\uC774\uBE14\uC5D0 \uB193\uC600\uB2E4\uACE0 \uBBFF\uC2B5\uB2C8\uB2E4`},{type:"flip",pile:"table",n:1,say:"\uD14C\uC774\uBE14\uC758 \uD328\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"},{type:"hold",ms:2800,say:`${ht(e)}${_t(e,"\uAC00")} ${ht(t)}\uB85C \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4`}],check:n=>n.piles.table[0]===t&&n.face[t]===!0&&n.piles.hand[n.piles.hand.length-1]===e}),Y_=({deck:i,bottom:e})=>({piles:{right:{x:.42,y:.5},left:{x:-.5,z:.1}},start:()=>({right:i.slice(),left:[]}),lookAt:[0,.25,0],marks:[e],labels:[{id:e,text:`${Ae(e)} \uC608\uC5B8`}],intro:`\uC608\uC5B8\uC740 \uB9E8 \uC544\uB798 \uD328, ${ht(e)}\uC785\uB2C8\uB2E4`,plan:()=>[{type:"hold",ms:1600,say:"\uC624\uB978\uC190\uC740 \uC9E7\uC740 \uCABD\uC744 \uC704\uC5D0\uC11C \uC7A1\uACE0 \uC788\uC2B5\uB2C8\uB2E4"},...[3,2,3,2].map((t,n)=>({type:"move",from:"right",to:"left",n:t,fast:!0,say:n===0?"\uC67C\uC190\uC73C\uB85C \uC704\uCABD \uBA87 \uC7A5\uC744 \uB04C\uC5B4\uB0B4\uB9BD\uB2C8\uB2E4":"\uACC4\uC18D \uB0B4\uB9BD\uB2C8\uB2E4. \uC624\uB978\uC190 \uB369\uC5B4\uB9AC\uC758 \uB9E8 \uC544\uB798\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"})),{type:"hold",ms:1300,say:'\uAD00\uAC1D\uC774 "\uBA48\uCDB0"\uB77C\uACE0 \uB9D0\uD569\uB2C8\uB2E4'},{type:"tilt",pile:"right",angle:-1.25,say:"\uC624\uB978\uC190 \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uBC14\uB2E5 \uD328\uB97C \uAD00\uAC1D\uC5D0\uAC8C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"},{type:"hold",ms:2600,say:`\uC5B8\uC81C \uBA48\uCDB0\uB3C4 \uBCF4\uC774\uB294 \uAC83\uC740 \uCC98\uC74C \uBC14\uB2E5 \uD328, ${ht(e)}\uC785\uB2C8\uB2E4`},{type:"tilt",pile:"right",angle:0,say:"\uB369\uC5B4\uB9AC\uB97C \uB2E4\uC2DC \uB0B4\uB9BD\uB2C8\uB2E4"},{type:"hold",ms:2e3,say:`\uBD09\uD22C \uC18D \uC608\uC5B8\uB3C4 ${ht(e)}\uC785\uB2C8\uB2E4`}],check:t=>t.piles.right[t.piles.right.length-1]===e&&t.tilt.right===0}),q_=({deck:i,n:e=7})=>{let t=i[0];return{piles:{deck:{x:-.5},a:{x:.45}},start:()=>({deck:i.slice()}),fit:1.15,marks:[t],labels:[{id:t,text:`\uC608\uC5B8 ${Ae(t)}`}],intro:`\uB9E8 \uC704 ${Ae(t)}${_t(t,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`,plan:()=>[{type:"hold",ms:1800,say:`\uB9E8 \uC704 ${Ae(t)}${_t(t,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`},{type:"move",from:"deck",to:"a",n:e,say:`\uAD00\uAC1D\uC774 \uC704\uCABD \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. ${Ae(t)}${_t(t,"\uB294")} \uADF8 \uB369\uC5B4\uB9AC \uB9E8 \uC704\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`},{type:"pile",from:"deck",to:"a",yaw:Math.PI/2,say:"\uB0A8\uC740 \uB369\uC5B4\uB9AC\uB97C 90\uB3C4 \uB3CC\uB824 \uADF8 \uC704\uC5D0 \uC2ED\uC790\uB85C \uC62C\uB9BD\uB2C8\uB2E4"},{type:"view",name:"side",say:"\uC7A0\uC2DC \uB2E4\uB978 \uC774\uC57C\uAE30\uB85C \uC2DC\uAC04\uC744 \uB055\uB2C8\uB2E4"},{type:"hold",ms:2400,say:`\uC2ED\uC790 \uC544\uB798\uC5D0\uB294 \uCC98\uC74C\uC758 \uB9E8 \uC704 ${Ae(t)}${_t(t,"\uAC00")} \uADF8\uB300\uB85C \uC788\uC2B5\uB2C8\uB2E4`},{type:"view",name:"diag",say:"\uAD00\uAC1D\uC740 \uC5B4\uB290 \uB369\uC5B4\uB9AC\uAC00 \uC704\uC600\uB294\uC9C0 \uC78A\uC5B4\uBC84\uB9BD\uB2C8\uB2E4"},{type:"move",from:"a",to:"deck",n:i.length-e,say:"\uC2ED\uC790\uB85C \uC62C\uB9B0 \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uCE58\uC6C1\uB2C8\uB2E4"},{type:"flipCard",ids:[t],say:'"\uC798\uB9B0 \uC790\uB9AC"\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026'},{type:"hold",ms:2800,say:`\uC608\uC5B8\uD55C ${ht(t)}\uC785\uB2C8\uB2E4`}],check:n=>n.piles.a[0]===t&&n.face[t]===!0}};function J_(){let i=ct(),e=[];for(let s=0;s<6;s++)e.push({type:"move",from:"deck",to:"right",n:1,fast:!0,say:"\uC704\uC5D0\uC11C 6\uC7A5\uC744 \uD55C \uC7A5\uC529 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. \uADF8\uB7EC\uBA74 \uC774 \uB369\uC5B4\uB9AC\uB294 \uC21C\uC11C\uAC00 \uB4A4\uC9D1\uD799\uB2C8\uB2E4"});e.push({type:"pile",from:"deck",to:"left",say:"\uB0A8\uC740 6\uC7A5\uC744 \uC606\uC5D0 \uB461\uB2C8\uB2E4"});let t=i.gilbreath($u,6,i.seeded(12));e.push({type:"riffle",from:["left","right"],to:"mix",order:t,say:"\uAD00\uAC1D\uC774 \uB450 \uB369\uC5B4\uB9AC\uB97C \uD55C \uBC88 \uB9AC\uD50C \uC154\uD50C\uD569\uB2C8\uB2E4"}),e.push({type:"hold",ms:1400,say:"\uC11E\uC778 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC9C0\uB9CC \uADDC\uCE59\uC740 \uADF8\uB300\uB85C \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4"}),e.push({type:"view",name:"top",say:"\uC704\uC5D0\uC11C\uBD80\uD130 \uB450 \uC7A5\uC529 \uC9D1\uC5B4 \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"});let n=[];for(let s=0;s<6;s++){let r=s%2===0?-.6:.6,a=(Math.floor(s/2)-1)*1;n.push({id:t[2*s],x:r-.16,z:a,face:!0}),n.push({id:t[2*s+1],x:r+.16,z:a,y:.016*1.5,face:!0})}return e.push({type:"place",cards:n,say:"\uC704\uC5D0\uC11C\uBD80\uD130 \uB450 \uC7A5\uC529 \uC9D1\uC5B4 \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"}),e.push({type:"hold",ms:3200,say:"\uC5B4\uB290 \uC30D\uC774\uB098 \uBE68\uAC15 \uD558\uB098, \uAC80\uC815 \uD558\uB098\uC785\uB2C8\uB2E4"}),e}var Z_=[-.85,-.15,.55],K_=["\uB9E8 \uC704","\uAC00\uC6B4\uB370","\uB9E8 \uC544\uB798"];function qu(i,{pick:e,places:t=[1,1,1],rowGap:n=.3,z0:s=-.95}){let r=ft(i),a=r.s.piles.hand.length,o=$t(e)?"\uD328":"\uCE74\uB4DC",l=["\uAD00\uAC1D\uC740 \uB9C8\uC74C\uC18D\uC73C\uB85C \uD55C \uC7A5\uC744 \uACE0\uB974\uACE0, \uC5B4\uB290 \uC5F4\uC5D0 \uC788\uB294\uC9C0\uB9CC \uB9D0\uD569\uB2C8\uB2E4","\uC774\uBC88\uC5D0\uB294 \uC5B4\uB290 \uC5F4\uC778\uC9C0 \uB2E4\uC2DC \uBB3B\uC2B5\uB2C8\uB2E4","\uB9C8\uC9C0\uB9C9\uC73C\uB85C \uD55C \uBC88\uB9CC \uB354 \uBB3B\uC2B5\uB2C8\uB2E4"];r.add({type:"hold",ms:1600,say:`${a}\uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB4E4\uACE0 \uC2DC\uC791\uD569\uB2C8\uB2E4. \uAE08\uC0C9 ${o}\uAC00 \uAD00\uAC1D\uC774 \uACE0\uB97C ${o}\uC785\uB2C8\uB2E4`});for(let h=0;h<3;h++){let u=r.s.piles.hand.slice(),d=u.map((p,S)=>{let T=Math.floor(S/3);return{id:p,x:Z_[S%3],z:s+T*n,y:.016/2+T*.016*1.5,face:!0}});r.add({type:"place",cards:d,stagger:150,lift:.18,dur:700,say:h===0?`\uB9E8 \uC704 ${o}\uBD80\uD130 \uC67C\uCABD, \uAC00\uC6B4\uB370, \uC624\uB978\uCABD \uC21C\uC11C\uB85C \uD55C \uC7A5\uC529 \uB3CC\uC544\uAC00\uBA70 \uB193\uC2B5\uB2C8\uB2E4`:"\uB2E4\uC2DC \uC67C\uCABD, \uAC00\uC6B4\uB370, \uC624\uB978\uCABD \uC21C\uC11C\uB85C \uD55C \uC7A5\uC529 \uB3CC\uC544\uAC00\uBA70 \uB193\uC2B5\uB2C8\uB2E4"});let m=p=>u.filter((S,T)=>T%3===p),g=[0,1,2].find(p=>m(p).includes(e));r.add({type:"hold",ms:1800,say:l[h]});let v=[0,1,2].filter(p=>p!==g);v.splice(t[h],0,g);let f=(p,S)=>p!==g?S===0?"\uB2E4\uB978 \uC5F4 \uD558\uB098\uB97C \uBA3C\uC800 \uBAA8\uC74D\uB2C8\uB2E4":"\uB098\uBA38\uC9C0 \uC5F4\uC744 \uBAA8\uC544 \uC5B9\uC2B5\uB2C8\uB2E4":t[h]===1&&t.every(T=>T===1)?"\uACE0\uB978 \uC5F4\uC744 \uADF8 \uC704\uC5D0 \uC313\uC2B5\uB2C8\uB2E4. \uACE0\uB978 \uC5F4\uC740 \uBC18\uB4DC\uC2DC \uAC00\uC6B4\uB370\uC785\uB2C8\uB2E4":`\uACE0\uB978 \uC5F4\uC744 \uBAA8\uC74D\uB2C8\uB2E4. \uC774\uBC88 \uB77C\uC6B4\uB4DC\uC5D0\uB294 ${K_[t[h]]}\uC5D0 \uC624\uAC8C \uD569\uB2C8\uB2E4`;v.forEach((p,S)=>r.add({type:"collect",ids:m(p).slice().reverse(),to:"hand",say:f(p,S)})),r.add({type:"flip",pile:"hand",n:a,say:"\uBAA8\uC740 \uB354\uBBF8\uB97C \uB4A4\uC9D1\uC5B4 \uB2E4\uC2DC \uB4B7\uBA74\uC774 \uC704\uB85C \uC624\uAC8C \uB4ED\uB2C8\uB2E4"})}let c=r.s.piles.hand.indexOf(e)+1;for(let h=0;h<c-1;h++)r.add({type:"move",from:"hand",to:"count",n:1,fast:!0,gap:110,say:`\uC704\uC5D0\uC11C ${c-1}\uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4`});return r.add({type:"flipCard",ids:[r.s.piles.hand[0]],say:`${c}\uBC88\uC9F8 ${o}\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026`}),r.add({type:"hold",ms:2800,say:`\uAD00\uAC1D\uC774 \uACE0\uB978 ${ht(e)}\uC785\uB2C8\uB2E4`}),r.events}var Q_=i=>qu(i,{pick:"9H"}),Lu=({deck:i,pick:e,places:t=[1,1,1],rowGap:n,z0:s,fit:r=1.65,fitV:a=1.5,hw:o,target:l})=>({piles:{hand:{x:1.25,z:-.15},count:{x:1.25,z:-1.1}},start:()=>({hand:i.slice()}),fit:r,fitV:a,lookAt:[.2,.1,-.05],marks:[e],labels:[{id:e,text:`\uACE0\uB978 ${o?"\uD328":"\uCE74\uB4DC"} ${Ae(e)}`}],intro:`${i.length}\uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB4E4\uACE0 \uC2DC\uC791\uD569\uB2C8\uB2E4`,plan:c=>qu(c,{pick:e,places:t,rowGap:n,z0:s}),check:c=>c.piles.hand[0]===e&&c.face[e]===!0&&c.piles.count.length===(l||11)-1});function bo({deck:i,sel:e,key:t,keyTop:n,intro:s,pickSay:r,cutSay:a,revealSay:o,endSay:l,hw:c}){return{piles:{deck:{x:-.55},spect:{x:.6,z:.55},cut:{x:.6,z:-.45}},start:()=>({deck:i()}),fit:1.45,marks:[e],labels:[{id:e,text:`\uAD00\uAC1D ${Ae(e)}`},{id:t,text:`\uC5F4\uC1E0 ${Ae(t)}`,plain:!0},...n?[{id:n,text:Ae(n),plain:!0}]:[]],intro:s,plan:h=>{let u=ft(h);u.add({type:"hold",ms:1800,say:s}),u.add({type:"take",id:e,to:"spect",say:r}),u.add({type:"flipCard",ids:[e],say:"\uAD00\uAC1D\uC774 \uCE74\uB4DC\uB97C \uBCF4\uACE0 \uAE30\uC5B5\uD569\uB2C8\uB2E4"}),u.add({type:"flipCard",ids:[e],say:"\uB2E4\uC2DC \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4"}),u.add({type:"take",id:e,to:"deck",slideOut:0,say:"\uADF8 \uCE74\uB4DC\uB97C \uB371 \uB9E8 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"}),u.add({type:"move",from:"deck",to:"cut",n:Math.floor(u.s.piles.deck.length/2),say:"\uC704\uCABD \uC808\uBC18\uC744 \uB4E4\uC5B4 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),u.add({type:"pile",from:"deck",to:"cut",say:a}),u.add({type:"hold",ms:1600,say:a});let d=u.s.piles.cut.slice(),m=c?.12:.13;return u.add({type:"place",cards:Un(d,{x0:-(d.length-1)*m/2,dx:m,z:.05,face:!0}),stagger:70,say:o}),u.add({type:"hold",ms:3e3,say:l}),u.events},check:h=>{let u=Object.keys(h.free).sort((m,g)=>h.free[m].x-h.free[g].x),d=u.indexOf(t);return u[d+1]===e&&(!n||u[d+2]===n)}}}function Du({deck:i,known:e,n:t,hw:n,intro:s}){return{views:["top","diag","side"],piles:{deck:{x:-1.8,z:1.5},pocket:{x:1.8,z:1.5},twelve:{x:-1.8,z:-1.5}},start:()=>({deck:i()}),fit:2.5,fitV:2.25,marks:[e],labels:[{id:e,text:`\uC608\uC5B8 ${Ae(e)}`}],intro:s,plan:r=>{let a=ft(r);a.add({type:"hold",ms:2e3,say:s}),a.add({type:"move",from:"deck",to:"pocket",n:t,say:`\uAD00\uAC1D\uC774 1~12 \uC911 \uC22B\uC790(\uC608: ${t})\uB97C \uC815\uD574 \uADF8\uB9CC\uD07C \uC704\uC5D0\uC11C \uBE7C\uC5B4 \uC228\uAE41\uB2C8\uB2E4`});for(let l=0;l<12;l++)a.add({type:"move",from:"deck",to:"twelve",n:1,fast:!0,gap:120,say:"12\uC7A5\uC744 \uD55C \uC7A5\uC529 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. \uC21C\uC11C\uAC00 \uB4A4\uC9D1\uD799\uB2C8\uB2E4"});a.add({type:"pile",from:"twelve",to:"deck",say:"\uC774 \uB354\uBBF8\uB97C \uB2E4\uC2DC \uB371 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"});let o=a.s.piles.deck.slice(0,12).map((l,c)=>({id:l,...Mu(c+1,1.2),face:!1}));return a.add({type:"place",cards:o,stagger:230,say:"\uC704\uC5D0\uC11C\uBD80\uD130 1\uC2DC, 2\uC2DC \u2026 12\uC2DC \uC790\uB9AC\uC5D0 \uCC28\uB840\uB85C \uB193\uC2B5\uB2C8\uB2E4"}),a.add({type:"view",name:"top",say:`\uC228\uAE34 \uC7A5\uC218\uC640 \uAC19\uC740 ${t}\uC2DC \uC790\uB9AC\uB97C \uBD05\uB2C8\uB2E4`}),a.add({type:"flipCard",ids:[o[t-1].id],say:`${t}\uC2DC \uC790\uB9AC \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026`}),a.add({type:"hold",ms:2800,say:`\uC608\uC5B8\uD55C ${ht(e)}\uC785\uB2C8\uB2E4`}),a.events},check:r=>r.face[e]===!0&&!!r.free[e]}}function Nu({deck:i,bases:e,top:t,sub:n,remaining:s,hw:r}){return{t:.008,piles:{deck:{x:0,z:-.95},p1:{x:r?-.65:-.75,z:.35},p2:{x:0,z:.35},p3:{x:r?.65:.75,z:.35}},start:()=>({deck:i()}),fit:1.2,fitV:1.4,lookAt:[0,.1,-.25],marks:e.map(a=>a.id),labels:[],intro:"\uB9E8 \uC704 \uCE74\uB4DC\uC758 \uAC12\uBD80\uD130 \uC138\uC5B4 \uB354\uBBF8\uB97C \uB9CC\uB4ED\uB2C8\uB2E4",plan:a=>{let o=ft(a);o.add({type:"hold",ms:1600,say:r?"\uD328\uB97C \uD55C \uC7A5 \uC55E\uBA74\uC73C\uB85C \uB193\uACE0 \uADF8 \uB2EC\uBD80\uD130 12\uAE4C\uC9C0 \uC138\uBA70 \uC5B9\uC2B5\uB2C8\uB2E4":"A=1, J=11, Q=12, K=13\uC73C\uB85C \uC149\uB2C8\uB2E4"}),e.forEach((c,h)=>{let u=`p${h+1}`;o.add({type:"move",from:"deck",to:u,n:1,face:!0,say:`${Ae(c.id)}\uB97C \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4`}),o.add({type:"move",from:"deck",to:u,n:c.size-1,face:!0,say:`${c.value}\uBD80\uD130 ${t}\uAE4C\uC9C0 \uC138\uBA70 ${c.size-1}\uC7A5\uC744 \uC5B9\uC2B5\uB2C8\uB2E4 (${t+1} \u2212 ${c.value} = ${c.size}\uC7A5)`}),o.add({type:"flip",pile:u,n:c.size,say:"\uB354\uBBF8\uB97C \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC5B4 \uB193\uC2B5\uB2C8\uB2E4. \uCC98\uC74C \uCE74\uB4DC\uB294 \uC774\uC81C \uB9E8 \uC704\uC5D0 \uB4B7\uBA74\uC73C\uB85C \uC788\uC2B5\uB2C8\uB2E4"})}),o.add({type:"hold",ms:2200,say:`\uC138 \uB354\uBBF8\uB97C \uACE0\uB974\uACE0 \uB098\uBA38\uC9C0\uB97C \uBC1B\uC544 \uC149\uB2C8\uB2E4. \uB0A8\uC740 \uCE74\uB4DC\uB294 ${s}\uC7A5\uC785\uB2C8\uB2E4`}),o.add({type:"flipCard",ids:[e[0].id,e[1].id],stagger:400,say:"\uB450 \uB354\uBBF8\uC758 \uB9E8 \uC704(\uCC98\uC74C \uB193\uC740 \uCE74\uB4DC)\uB97C \uB4A4\uC9D1\uC5B4 \uBD05\uB2C8\uB2E4"});let l=s-n-e[0].value-e[1].value;return o.add({type:"hold",ms:2600,say:`${s} \u2212 ${n} \u2212 ${e[0].value} \u2212 ${e[1].value} = ${l}`}),o.add({type:"flipCard",ids:[e[2].id],say:`\uB9C8\uC9C0\uB9C9 \uB354\uBBF8\uC758 \uCC98\uC74C \uCE74\uB4DC\uB294 ${l}${r?"\uC6D4":""}\uC785\uB2C8\uB2E4`}),o.add({type:"hold",ms:2600,say:`\uB9C8\uC9C0\uB9C9 \uB354\uBBF8\uC758 \uCC98\uC74C \uCE74\uB4DC\uB294 ${l}${r?"\uC6D4":""}\uC785\uB2C8\uB2E4`}),o.events},check:a=>a.piles.p3[0]===e[2].id&&a.face[e[2].id]===!0&&a.piles.deck.length===s}}function Uu({deck:i,sel:e,intro:t,endSay:n}){return{piles:{hand:{x:.5,y:.3},table:{x:-.5}},start:()=>({hand:i()}),marks:[e],labels:[{id:e,text:Ae(e)}],intro:t,plan:s=>{let r=ft(s);for(r.add({type:"hold",ms:1800,say:t});r.s.piles.hand.length>1;)r.add({type:"move",from:"hand",to:"table",n:1,fast:!0,gap:120,say:"\uD55C \uC7A5\uC740 \uD14C\uC774\uBE14\uC5D0 \uB0B4\uB9AC\uACE0"}),r.s.piles.hand.length>1&&r.add({type:"insert",pile:"hand",at:"bottom",fast:!0,gap:120,say:"\uB2E4\uC74C \uD55C \uC7A5\uC740 \uB9E8 \uC544\uB798\uB85C \uBCF4\uB0C5\uB2C8\uB2E4"});return r.add({type:"flipCard",ids:[r.s.piles.hand[0]],say:"\uB9C8\uC9C0\uB9C9 \uB0A8\uC740 \uD55C \uC7A5\uC744 \uB4A4\uC9D1\uC73C\uBA74\u2026"}),r.add({type:"hold",ms:2800,say:n}),r.events},check:s=>s.piles.hand.length===1&&s.piles.hand[0]===e&&s.face[e]===!0}}function cc({deck:i,targets:e,xs:t,fit:n,intro:s,hw:r,what:a="\uC5D0\uC774\uC2A4",endSay:o=r?"\uACE0\uB3C4\uB9AC \uC138 \uC7A5\uC785\uB2C8\uB2E4":"\uB124 \uC7A5 \uBAA8\uB450 \uC5D0\uC774\uC2A4\uC785\uB2C8\uB2E4"}){let l=e.length,c={};return t.forEach((h,u)=>{c[`p${u+1}`]={x:h}}),{piles:c,start:()=>({p1:i()}),fit:n,marks:e,labels:[],intro:s,plan:h=>{let u=ft(h),d=u.s.piles.p1.length;u.add({type:"hold",ms:1800,say:s}),l===4?(u.add({type:"move",from:"p1",to:"p3",n:d/2,say:"\uAD00\uAC1D\uC774 \uC704\uCABD \uC808\uBC18\uC744 \uC624\uB978\uCABD\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),u.add({type:"move",from:"p1",to:"p2",n:d/4,say:"\uC67C\uCABD \uB369\uC5B4\uB9AC\uC758 \uC704\uCABD \uC808\uBC18\uC744 \uADF8 \uC606\uC5D0"}),u.add({type:"move",from:"p3",to:"p4",n:d/4,say:`\uC624\uB978\uCABD \uB369\uC5B4\uB9AC\uC758 \uC704\uCABD \uC808\uBC18\uC744 \uB9E8 \uC624\uB978\uCABD\uC5D0. ${a}\uB294 \uB9E8 \uC624\uB978\uCABD \uB354\uBBF8\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`})):(u.add({type:"move",from:"p1",to:"p3",n:d/3,say:"\uAD00\uAC1D\uC774 \uC704\uCABD 3\uBD84\uC758 1\uC744 \uC624\uB978\uCABD \uB05D\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),u.add({type:"move",from:"p1",to:"p2",n:d/3,say:"\uB2E4\uC74C \uB369\uC5B4\uB9AC\uB97C \uAC00\uC6B4\uB370\uC5D0. \uC0C8 \uC138 \uC7A5\uC740 \uC624\uB978\uCABD \uB05D \uB354\uBBF8\uC5D0 \uC788\uC2B5\uB2C8\uB2E4"}));let m=Object.keys(c);return m.forEach((g,v)=>{let f=v===m.length-1?"\uB9C8\uC9C0\uB9C9 \uB354\uBBF8":`${v+1}\uBC88\uC9F8 \uB354\uBBF8`;u.add({type:"toBottom",pile:g,n:l-1,say:`${f}: \uC704 ${l-1}\uC7A5\uC744 \uB369\uC5B4\uB9AC\uC9F8 \uB9E8 \uC544\uB798\uB85C`}),m.filter(p=>p!==g).forEach(p=>u.add({type:"move",from:g,to:p,n:1,fast:!0,gap:150,say:`${f}: \uB2E4\uC74C ${l-1}\uC7A5\uC744 \uB2E4\uB978 \uB354\uBBF8\uC5D0 \uD55C \uC7A5\uC529`}))}),u.add({type:"flipCard",ids:m.map(g=>u.s.piles[g][0]),say:"\uAC01 \uB354\uBBF8\uC758 \uB9E8 \uC704\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),u.add({type:"hold",ms:2800,say:o}),u.events},check:h=>Object.keys(c).map(u=>h.piles[u][0]).sort().join()===e.slice().sort().join()&&e.every(u=>h.face[u])}}function Fu({deck:i,next:e,intro:t,ruleSay:n,hw:s}){return{t:.007,piles:{deck:{x:-.45},cut:{x:.45},spect:{x:.45,z:1.05}},start:()=>({deck:i()}),fit:1.25,fitV:1.45,lookAt:[0,.1,.15],marks:[],labels:[],intro:t,plan:r=>{let a=ft(r),o=a.s.piles.deck.slice(0,6),l=s?.3:.34;a.add({type:"place",cards:Un(o,{x0:-.85,dx:l,z:1.05,face:!0}),stagger:160,say:n}),a.add({type:"hold",ms:2600,say:n}),a.add({type:"collect",ids:o,to:"deck",face:!1,say:"\uB2E4\uC2DC \uB371 \uC704\uC5D0 \uADF8\uB300\uB85C \uBAA8\uC74D\uB2C8\uB2E4"}),a.add({type:"move",from:"deck",to:"cut",n:17,say:"\uAD00\uAC1D\uC774 \uC704\uCABD \uB369\uC5B4\uB9AC\uB97C \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),a.add({type:"pile",from:"deck",to:"cut",say:"\uC544\uB798 \uB369\uC5B4\uB9AC\uB97C \uADF8 \uC704\uC5D0 \uC5B9\uC5B4 \uCEF7\uC744 \uB9C8\uCE69\uB2C8\uB2E4. \uC21C\uC11C\uB294 \uADF8\uB300\uB85C \uB3CC\uAE30\uB9CC \uD569\uB2C8\uB2E4"});let c=a.s.piles.cut[a.s.piles.cut.length-1],h=a.s.piles.cut[0];return a.add({type:"tilt",pile:"cut",angle:-1.2,say:"\uB371\uC744 \uC815\uB9AC\uD558\uB294 \uCC99 \uAE30\uC6B8\uC5EC \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB97C \uC2AC\uCA4D \uBD05\uB2C8\uB2E4"}),a.add({type:"hold",ms:2200,say:`\uB9E8 \uC544\uB798\uB294 ${ht(c)}\uC785\uB2C8\uB2E4`}),a.add({type:"tilt",pile:"cut",angle:0,say:`\uB9E8 \uC544\uB798\uB294 ${ht(c)}\uC785\uB2C8\uB2E4`}),a.add({type:"take",id:h,to:"spect",slideOut:0,say:"\uAD00\uAC1D\uC774 \uB9E8 \uC704 \uCE74\uB4DC\uB97C \uAC00\uC838\uAC11\uB2C8\uB2E4"}),a.add({type:"hold",ms:2600,say:e(c,h)}),a.add({type:"flipCard",ids:[h],say:`\uB9DE\uC2B5\uB2C8\uB2E4. ${ht(h)}\uC785\uB2C8\uB2E4`}),a.add({type:"hold",ms:2400,say:`\uB9DE\uC2B5\uB2C8\uB2E4. ${ht(h)}\uC785\uB2C8\uB2E4`}),a.events},check:r=>{let a=r.piles.spect[0],o=r.piles.cut[r.piles.cut.length-1];return r.face[a]===!0&&(s?ct().nextMonth(ct().monthOf(o))===ct().monthOf(a):ct().stebbinsNext(o)===a)}}}var wo=["2S","9H","KC","6D","4D","JS","7C","QH","5S","8D"];function j_(i){let e=ft(i),t="6D",n=o=>Un(o,{x0:-.765,dx:.17,z:.5});e.add({type:"place",cards:n(e.s.piles.a.slice()),stagger:60,dur:600,say:"\uC55E\uB4A4\uB97C \uBC88\uAC08\uC544 \uB193\uC740 \uCE74\uB4DC 10\uC7A5\uC785\uB2C8\uB2E4. \uAD00\uAC1D\uC774 \uC55E\uBA74 \uCE74\uB4DC \uD558\uB098\uB97C \uAE30\uC5B5\uD558\uACE0 \uB4A4\uC9D1\uC5B4 \uB461\uB2C8\uB2E4"}),e.add({type:"hold",ms:2600,say:"\uAD00\uAC1D \uCE74\uB4DC 6\u2666\uB9CC \uBC88\uAC08\uC544 \uB193\uC778 \uADDC\uCE59\uC5D0\uC11C \uBC97\uC5B4\uB098 \uC788\uC2B5\uB2C8\uB2E4"}),e.add({type:"collect",ids:wo.slice(),to:"a",say:"\uC21C\uC11C\uC640 \uBC29\uD5A5 \uADF8\uB300\uB85C \uD55C \uBB36\uC74C\uC73C\uB85C \uBAA8\uC74D\uB2C8\uB2E4"});let s="a";[3,6,2,7].forEach((o,l)=>{let c=s==="a"?"b":"a";e.add({type:"flip",pile:s,n:2,say:"\uAD00\uAC1D\uC774 \uB9E8 \uC704 \uB450 \uC7A5\uC744 \uD568\uAED8 \uB4A4\uC9D1\uACE0"}),e.add({type:"move",from:s,to:c,n:o,say:"\uC6D0\uD558\uB294 \uACF3\uC5D0\uC11C \uCEF7\uD569\uB2C8\uB2E4"}),e.add({type:"pile",from:s,to:c,say:"\uC6D0\uD558\uB294 \uACF3\uC5D0\uC11C \uCEF7\uD569\uB2C8\uB2E4"}),s=c}),e.add({type:"hold",ms:1600,say:"\uC644\uC804\uD788 \uB4A4\uC11E\uC600\uC2B5\uB2C8\uB2E4. \uD0C1\uC790 \uC544\uB798\uB85C \uAC00\uC838\uAC11\uB2C8\uB2E4"});let a=e.s.piles[s].slice();return e.add({type:"flipCard",ids:a.filter((o,l)=>l%2===1),stagger:120,say:"\uB458\uC9F8, \uB137\uC9F8, \uC5EC\uC12F\uC9F8\u2026 \uCE74\uB4DC\uB9CC \uC81C\uC790\uB9AC\uC5D0\uC11C \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4"}),e.add({type:"place",cards:n(e.s.piles[s].slice()),stagger:60,dur:600,say:"\uD3BC\uCE58\uBA74 \uAD00\uAC1D \uCE74\uB4DC\uB9CC \uBC29\uD5A5\uC774 \uB2E4\uB985\uB2C8\uB2E4"}),e.add({type:"hold",ms:3e3,say:"\uD3BC\uCE58\uBA74 \uAD00\uAC1D \uCE74\uB4DC\uB9CC \uBC29\uD5A5\uC774 \uB2E4\uB985\uB2C8\uB2E4"}),e.events}function ex(i){let e=ft(i),t="JD";e.add({type:"hold",ms:2e3,say:"\uB9E8 \uC544\uB798 \uCE74\uB4DC 2\u2660 \uD55C \uC7A5\uB9CC \uC55E\uB4A4\uB97C \uBC18\uB300\uB85C \uB123\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4"}),e.add({type:"take",id:t,to:"spect",say:"\uAD00\uAC1D\uC774 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:[t],say:"\uAD00\uAC1D\uC774 \uCE74\uB4DC\uB97C \uBCF4\uB294 \uC0AC\uC774\uC5D0"}),e.add({type:"flip",pile:"deck",n:e.s.piles.deck.length,say:"\uB9C8\uC220\uC0AC\uB294 \uB371\uC744 \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0 \uBCF4\uC774\uB294 \uAC83\uC740 2\u2660\uC758 \uB4B7\uBA74\uC785\uB2C8\uB2E4"}),e.add({type:"hold",ms:2200,say:"\uAC89\uBCF4\uAE30\uC5D0\uB294 \uADF8\uB300\uB85C\uC9C0\uB9CC \uADF8 \uC544\uB798\uB294 \uC804\uBD80 \uC55E\uBA74\uC785\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:[t],say:"\uAD00\uAC1D\uC774 \uCE74\uB4DC\uB97C \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4"}),e.add({type:"take",id:t,to:"deck",at:6,slideOut:0,say:"\uB4B7\uBA74 \uADF8\uB300\uB85C \uB371 \uAC00\uC6B4\uB370\uC5D0 \uB123\uC2B5\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:[e.s.piles.deck[0]],say:"\uD0C1\uC790 \uC544\uB798\uC5D0\uC11C \uB9E8 \uC704 \uCE74\uB4DC(2\u2660) \uD55C \uC7A5\uB9CC \uBC14\uB85C\uC7A1\uC2B5\uB2C8\uB2E4"}),e.add({type:"flip",pile:"deck",n:e.s.piles.deck.length,say:"\uB371 \uC804\uCCB4\uB97C \uB2E4\uC2DC \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4"});let n=e.s.piles.deck.slice();return e.add({type:"place",cards:Un(n,{x0:-((n.length-1)*.13)/2,dx:.13,z:.2}),stagger:70,say:"\uD3BC\uCE58\uBA74 \uAD00\uAC1D \uCE74\uB4DC\uB9CC \uC55E\uBA74\uC785\uB2C8\uB2E4"}),e.add({type:"hold",ms:3e3,say:"\uD3BC\uCE58\uBA74 \uAD00\uAC1D \uCE74\uB4DC\uB9CC \uC55E\uBA74\uC785\uB2C8\uB2E4"}),e.events}var Mo=["JS","JH","JD","JC"],dr=["5D","9C","2H"];function tx(i){let e=ft(i),t=[...dr.map((r,a)=>({id:r,x:-.75,z:.15,y:.016*(.5+a),rotY:.24,face:!0})),{id:"JS",x:-.75,z:.15,y:.016*3.5,rotY:.24,face:!0},{id:"JH",x:-.53,z:.08,y:.016*4.5,rotY:.08,face:!0},{id:"JD",x:-.31,z:.08,y:.016*5.5,rotY:-.08,face:!0},{id:"JC",x:-.09,z:.15,y:.016*6.5,rotY:-.24,face:!0}];e.add({type:"place",cards:t,stagger:60,dur:700,say:"\uC7AD \uB124 \uC7A5\uC744 \uD3BC\uCCD0 \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"}),e.add({type:"hold",ms:2e3,say:"\uC55E\uC5D0\uC11C\uB294 \uC7AD \uB124 \uC7A5\uB9CC \uBCF4\uC785\uB2C8\uB2E4"}),e.add({type:"view",name:"side",say:"\uC606\uC5D0\uC11C \uBCF4\uBA74 \uCCAB \uBC88\uC9F8 \uC7AD \uC544\uB798\uC5D0 \uC138 \uC7A5\uC774 \uACB9\uCCD0 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"}),e.add({type:"hold",ms:2200,say:"\uC606\uC5D0\uC11C \uBCF4\uBA74 \uCCAB \uBC88\uC9F8 \uC7AD \uC544\uB798\uC5D0 \uC138 \uC7A5\uC774 \uACB9\uCCD0 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"}),e.add({type:"view",name:"diag",say:"\uBD80\uCC44\uB97C \uC811\uC5B4 \uB4A4\uC9D1\uC5B4 \uB371 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"}),e.add({type:"collect",ids:[...dr,"JS","JH","JD","JC"],to:"deck",face:!1,say:"\uBD80\uCC44\uB97C \uC811\uC5B4 \uB4A4\uC9D1\uC5B4 \uB371 \uC704\uC5D0 \uC62C\uB9AC\uBA74 \uB9E8 \uC704 3\uC7A5\uC740 \uC7AD\uC774 \uC544\uB2CC \uC228\uAE34 \uCE74\uB4DC\uC785\uB2C8\uB2E4"}),[9,5,11].forEach((r,a)=>e.add({type:"insert",pile:"deck",at:r,say:['"\uCCAB \uBC88\uC9F8 \uB3C4\uB451\uC740 3\uCE35\uC73C\uB85C" \uB9E8 \uC704 \uCE74\uB4DC\uB97C \uAC00\uC6B4\uB370\uC5D0 \uB123\uC2B5\uB2C8\uB2E4','"\uB450 \uBC88\uC9F8\uB294 2\uCE35\uC73C\uB85C"','"\uC138 \uBC88\uC9F8\uB294 1\uCE35\uC73C\uB85C"'][a]}));let n=e.s.piles.deck[0];e.add({type:"flipCard",ids:[n],say:"\uB124 \uBC88\uC9F8 \uB3C4\uB451\uC740 \uC9C4\uC9DC \uC7AD\uC774\uB2C8 \uBCF4\uC5EC \uC918\uB3C4 \uB429\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:[n],say:"\uB2E4\uC2DC \uB9E8 \uC704\uC5D0 \uB461\uB2C8\uB2E4"});let s=e.s.piles.deck.slice(0,4);return e.add({type:"place",cards:s.map((r,a)=>({id:r,x:-.68+a*.45,z:.75,face:!0})),stagger:200,say:"\uB371\uC744 \uD1A1 \uB450\uB4DC\uB9AC\uACE0 \uB9E8 \uC704 \uB124 \uC7A5\uC744 \uB4A4\uC9D1\uC73C\uBA74\u2026"}),e.add({type:"hold",ms:2800,say:"\uB124 \uB3C4\uB451\uC774 \uBAA8\uB450 \uC625\uC0C1(\uB9E8 \uC704)\uC73C\uB85C \uB3C4\uB9DD\uCCD0 \uC788\uC2B5\uB2C8\uB2E4"}),e.events}function nx(i){let e=ft(i);e.add({type:"hold",ms:2e3,say:"\uBE68\uAC04 \uB371\uC740 \uB9C8\uC220\uC0AC, \uD30C\uB780 \uB371\uC740 \uAD00\uAC1D\uC758 \uAC83\uC785\uB2C8\uB2E4"}),e.add({type:"hold",ms:2e3,say:"\uB371\uC744 \uBC14\uAFB8\uAE30 \uC804\uC5D0 \uBE68\uAC04 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC 3\u2660\uB97C \uC2AC\uCA4D \uAE30\uC5B5\uD569\uB2C8\uB2E4"}),e.add({type:"pile",from:"L",to:"M",say:"\uB371\uC744 \uC11C\uB85C \uBC14\uAFC9\uB2C8\uB2E4"}),e.add({type:"pile",from:"R",to:"L",say:"\uB371\uC744 \uC11C\uB85C \uBC14\uAFC9\uB2C8\uB2E4"}),e.add({type:"pile",from:"M",to:"R",say:"\uB371\uC744 \uC11C\uB85C \uBC14\uAFC9\uB2C8\uB2E4"}),e.add({type:"take",id:"8H",to:"R",say:"\uAD00\uAC1D\uC740 \uBE68\uAC04 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5(8\u2665)\uC744 \uACE8\uB77C \uAE30\uC5B5\uD558\uACE0 \uB9E8 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"}),e.add({type:"take",id:e.s.piles.L[5],to:"L",say:"\uB9C8\uC220\uC0AC\uB3C4 \uB611\uAC19\uC774 \uD558\uB294 \uCC99\uD569\uB2C8\uB2E4. \uC774 \uCE74\uB4DC\uB294 \uAE30\uC5B5\uD558\uC9C0 \uC54A\uC544\uB3C4 \uB429\uB2C8\uB2E4"}),e.add({type:"move",from:"R",to:"M",n:6,say:"\uAD00\uAC1D\uC774 \uBE68\uAC04 \uB371\uC744 \uCEF7\uD569\uB2C8\uB2E4"}),e.add({type:"pile",from:"R",to:"M",say:"\uC5F4\uC1E0 \uCE74\uB4DC 3\u2660\uAC00 8\u2665 \uBC14\uB85C \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4"}),e.add({type:"pile",from:"L",to:"R",say:"\uB371\uC744 \uB2E4\uC2DC \uBC14\uAFC9\uB2C8\uB2E4"}),e.add({type:"pile",from:"M",to:"L",say:"\uB371\uC744 \uB2E4\uC2DC \uBC14\uAFC9\uB2C8\uB2E4"});let t=e.s.piles.L.slice();return e.add({type:"place",cards:Un(t,{x0:-((t.length-1)*.13)/2,dx:.13,z:-.95,face:!0}),stagger:70,say:"\uB9C8\uC220\uC0AC\uB294 \uBE68\uAC04 \uB371\uC744 \uD6D1\uC5B4 3\u2660 \uB2E4\uC74C \uC7A5(8\u2665)\uC744 \uCC3E\uC2B5\uB2C8\uB2E4"}),e.add({type:"take",id:"8H~2",to:"O",say:"\uAD00\uAC1D\uC740 \uD30C\uB780 \uB371\uC5D0\uC11C \uC790\uAE30 \uCE74\uB4DC\uB97C \uCC3E\uC544 \uB0B4\uB193\uC2B5\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:["8H~2"],say:"\uD568\uAED8 \uB4A4\uC9D1\uC73C\uBA74\u2026"}),e.add({type:"hold",ms:2800,say:"\uB450 \uC0AC\uB78C\uC758 \uCE74\uB4DC\uAC00 \uB611\uAC19\uC774 \uD558\uD2B8 8\uC785\uB2C8\uB2E4"}),e.events}var Ou=({deck:i,n:e,seed:t,kind:n,intro:s,ruleSay:r,endSay:a,hw:o})=>{let l=h=>n==="month"?ct().monthOf(h):ct().suitOf(h),c=o?"\uD328":"\uCE74\uB4DC";return{piles:{deck:{x:0,z:-.25},right:{x:.55,z:.3},left:{x:-.55,z:.3},mix:{x:0,z:-.25}},start:()=>({deck:i.slice()}),fit:1.25,fitV:1.95,marks:[],labels:[],intro:s,plan:()=>{let h=ct().gilbreath(i,e,ct().seeded(t)),u=[{type:"hold",ms:2e3,say:r}];for(let g=0;g<e;g++)u.push({type:"move",from:"deck",to:"right",n:1,fast:!0,say:`\uC704\uC5D0\uC11C ${e}\uC7A5\uC744 \uD55C \uC7A5\uC529 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. \uC774 \uB369\uC5B4\uB9AC\uB294 \uC21C\uC11C\uAC00 \uB4A4\uC9D1\uD799\uB2C8\uB2E4`});u.push({type:"pile",from:"deck",to:"left",say:`\uB0A8\uC740 ${c}\uB97C \uC606\uC5D0 \uB461\uB2C8\uB2E4`}),u.push({type:"riffle",from:["left","right"],to:"mix",order:h,say:"\uAD00\uAC1D\uC774 \uB450 \uB369\uC5B4\uB9AC\uB97C \uD55C \uBC88 \uB9AC\uD50C \uC154\uD50C\uD569\uB2C8\uB2E4"}),u.push({type:"hold",ms:1400,say:"\uC11E\uC778 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC9C0\uB9CC \uADDC\uCE59\uC740 \uADF8\uB300\uB85C \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4"}),u.push({type:"view",name:"top",say:"\uC704\uC5D0\uC11C\uBD80\uD130 \uB124 \uC7A5\uC529 \uC9D1\uC5B4 \uD55C \uC904\uC5D0 \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"});let d=o?.5:.55,m=h.map((g,v)=>({id:g,x:(v%4-1.5)*d,z:(Math.floor(v/4)-1.5)*.72,y:.016*(.5+v*.8),face:!0}));return u.push({type:"place",cards:m,stagger:110,say:"\uC704\uC5D0\uC11C\uBD80\uD130 \uB124 \uC7A5\uC529 \uC9D1\uC5B4 \uD55C \uC904\uC5D0 \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"}),u.push({type:"hold",ms:3200,say:a}),u},check:h=>{let u=Object.keys(h.free);if(u.length!==i.length)return!1;let d={};return u.forEach(m=>{(d[h.free[m].z.toFixed(2)]=d[h.free[m].z.toFixed(2)]||[]).push(m)}),Object.values(d).every(m=>m.length===4&&new Set(m.map(l)).size===4)}}},ix=({deck:i,sel:e,rev:t,at:n=6})=>({piles:{deck:{x:-.4},spect:{x:.6,z:.45}},start:()=>({deck:i.slice()}),startFace:()=>({[t]:!0}),fit:$t(e)?1.5:1.3,marks:[e],labels:[{id:e,text:`\uAD00\uAC1D ${Ae(e)}`},{id:t,text:Ae(t),plain:!0}],intro:`\uB9E8 \uC544\uB798 ${Ae(t)} \uD55C \uC7A5\uB9CC \uC55E\uB4A4\uB97C \uBC18\uB300\uB85C \uB123\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`,plan:s=>{let r=ft(s),a=$t(e)?"\uD328":"\uCE74\uB4DC";r.add({type:"hold",ms:2e3,say:`\uB9E8 \uC544\uB798 ${Ae(t)} \uD55C \uC7A5\uB9CC \uC55E\uB4A4\uB97C \uBC18\uB300\uB85C \uB123\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`}),r.add({type:"take",id:e,to:"spect",say:"\uAD00\uAC1D\uC774 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4"}),r.add({type:"flipCard",ids:[e],say:`\uAD00\uAC1D\uC774 ${a}\uB97C \uBCF4\uB294 \uC0AC\uC774\uC5D0`}),r.add({type:"flip",pile:"deck",n:r.s.piles.deck.length,say:`\uB9C8\uC220\uC0AC\uB294 \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0 \uBCF4\uC774\uB294 \uAC83\uC740 ${Ae(t)}\uC758 \uB4B7\uBA74\uC785\uB2C8\uB2E4`}),r.add({type:"hold",ms:2200,say:"\uAC89\uBCF4\uAE30\uC5D0\uB294 \uADF8\uB300\uB85C\uC9C0\uB9CC \uADF8 \uC544\uB798\uB294 \uC804\uBD80 \uC55E\uBA74\uC785\uB2C8\uB2E4"}),r.add({type:"flipCard",ids:[e],say:`\uAD00\uAC1D\uC774 ${a}\uB97C \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4`}),r.add({type:"take",id:e,to:"deck",at:n,slideOut:0,say:"\uB4B7\uBA74 \uADF8\uB300\uB85C \uAC00\uC6B4\uB370\uC5D0 \uB123\uC2B5\uB2C8\uB2E4"}),r.add({type:"flipCard",ids:[r.s.piles.deck[0]],say:`\uD0C1\uC790 \uC544\uB798\uC5D0\uC11C \uB9E8 \uC704(${Ae(t)}) \uD55C \uC7A5\uB9CC \uBC14\uB85C\uC7A1\uC2B5\uB2C8\uB2E4`}),r.add({type:"flip",pile:"deck",n:r.s.piles.deck.length,say:"\uC804\uCCB4\uB97C \uB2E4\uC2DC \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4"});let o=r.s.piles.deck.slice(),l=$t(e)?.17:.13;return r.add({type:"place",cards:Un(o,{x0:-((o.length-1)*l)/2,dx:l,z:.2}),stagger:70,say:`\uD3BC\uCE58\uBA74 \uAD00\uAC1D\uC758 ${a}\uB9CC \uC55E\uBA74\uC785\uB2C8\uB2E4`}),r.add({type:"hold",ms:3e3,say:`\uD3BC\uCE58\uBA74 \uAD00\uAC1D\uC758 ${a}\uB9CC \uC55E\uBA74\uC785\uB2C8\uB2E4`}),r.events},check:s=>Object.keys(s.free).length===i.length&&Object.keys(s.free).every(r=>s.face[r]===(r===e))}),sx=({thieves:i,hidden:e,rest:t,word:n,endSay:s})=>({piles:{deck:{x:.75,z:-.3}},start:()=>({deck:[...e,...i,...t]}),fit:1.45,marks:i,labels:[],intro:`${n} \uB124 \uC7A5\uC774 \uC624\uB298\uC758 \uB3C4\uB451\uC785\uB2C8\uB2E4`,plan:r=>{let a=ft(r),o=[...e.map((h,u)=>({id:h,x:-.75,z:.15,y:.016*(.5+u),rotY:.24,face:!0})),...i.map((h,u)=>({id:h,x:-.75+u*.22,z:u===0||u===3?.15:.08,y:.016*(3.5+u),rotY:[.24,.08,-.08,-.24][u],face:!0}))];a.add({type:"place",cards:o,stagger:60,dur:700,say:`${n} \uB124 \uC7A5\uC744 \uD3BC\uCCD0 \uBCF4\uC5EC \uC90D\uB2C8\uB2E4`}),a.add({type:"hold",ms:2e3,say:`\uC55E\uC5D0\uC11C\uB294 ${n} \uB124 \uC7A5\uB9CC \uBCF4\uC785\uB2C8\uB2E4`}),a.add({type:"view",name:"side",say:`\uC606\uC5D0\uC11C \uBCF4\uBA74 \uCCAB \uBC88\uC9F8 ${n} \uC544\uB798\uC5D0 \uC138 \uC7A5\uC774 \uACB9\uCCD0 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4`}),a.add({type:"hold",ms:2200,say:`\uC606\uC5D0\uC11C \uBCF4\uBA74 \uCCAB \uBC88\uC9F8 ${n} \uC544\uB798\uC5D0 \uC138 \uC7A5\uC774 \uACB9\uCCD0 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4`}),a.add({type:"view",name:"diag",say:"\uBD80\uCC44\uB97C \uC811\uC5B4 \uB4A4\uC9D1\uC5B4 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"}),a.add({type:"collect",ids:[...e,...i],to:"deck",face:!1,say:`\uBD80\uCC44\uB97C \uC811\uC5B4 \uB4A4\uC9D1\uC5B4 \uC62C\uB9AC\uBA74 \uB9E8 \uC704 3\uC7A5\uC740 ${n}\uC774 \uC544\uB2CC \uC228\uAE34 \uD328\uC785\uB2C8\uB2E4`}),[9,5,11].forEach((h,u)=>a.add({type:"insert",pile:"deck",at:h,say:['"\uCCAB \uBC88\uC9F8 \uB3C4\uB451\uC740 3\uCE35\uC73C\uB85C" \uB9E8 \uC704 \uD55C \uC7A5\uC744 \uAC00\uC6B4\uB370\uC5D0 \uB123\uC2B5\uB2C8\uB2E4','"\uB450 \uBC88\uC9F8\uB294 2\uCE35\uC73C\uB85C"','"\uC138 \uBC88\uC9F8\uB294 1\uCE35\uC73C\uB85C"'][u]}));let l=a.s.piles.deck[0];a.add({type:"flipCard",ids:[l],say:`\uB124 \uBC88\uC9F8 \uB3C4\uB451\uC740 \uC9C4\uC9DC ${n}\uC774\uB2C8 \uBCF4\uC5EC \uC918\uB3C4 \uB429\uB2C8\uB2E4`}),a.add({type:"flipCard",ids:[l],say:"\uB2E4\uC2DC \uB9E8 \uC704\uC5D0 \uB461\uB2C8\uB2E4"});let c=a.s.piles.deck.slice(0,4);return a.add({type:"place",cards:c.map((h,u)=>({id:h,x:-.68+u*.45,z:.75,face:!0})),stagger:200,say:"\uD1A1 \uB450\uB4DC\uB9AC\uACE0 \uB9E8 \uC704 \uB124 \uC7A5\uC744 \uB4A4\uC9D1\uC73C\uBA74\u2026"}),a.add({type:"hold",ms:2800,say:s}),a.events},check:r=>i.every(a=>r.free[a]&&r.face[a])&&e.every(a=>r.piles.deck.includes(a))}),rx=({items:i})=>{let e=()=>ct().spellStack(i.map(([n,s])=>[n,s.length])),t=n=>({x:-1.25+n%6*.5,z:n<6?.2:1.2});return{piles:{hand:{x:0,y:.25,z:-.9}},start:()=>({hand:e()}),fit:2,fitV:1.7,lookAt:[0,.05,.25],marks:[],labels:[],intro:"\uC5F4\uB450 \uB2EC\uC758 \uD654\uD22C 12\uC7A5\uC744 \uBBF8\uB9AC \uC815\uD55C \uC21C\uC11C\uB85C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4",plan:n=>{let s=ft(n);return s.add({type:"hold",ms:2e3,say:"\uC5F4\uB450 \uB2EC\uC758 \uD654\uD22C 12\uC7A5\uC744 \uBBF8\uB9AC \uC815\uD55C \uC21C\uC11C\uB85C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4"}),i.forEach(([,r],a)=>{r.split("").forEach((l,c)=>s.add({type:"insert",pile:"hand",at:"bottom",fast:!0,gap:90,say:`"${r.slice(0,c+1)}" \uD55C \uAE00\uC790\uC5D0 \uD55C \uC7A5\uC529 \uB9E8 \uC544\uB798\uB85C`}));let o=s.s.piles.hand[0];s.add({type:"place",cards:[{id:o,...t(a),face:!0}],dur:800,gap:300,say:`\uB2E4\uC74C \uD328\uB97C \uB4A4\uC9D1\uC73C\uBA74 ${ht(o)} ${r}`})}),s.add({type:"hold",ms:3e3,say:"\uC774\uB984\uC744 \uBD80\uB97C \uB54C\uB9C8\uB2E4 \uADF8 \uB2EC\uC758 \uD328\uAC00 \uB098\uC654\uC2B5\uB2C8\uB2E4"}),s.events},check:n=>i.every(([s],r)=>n.free[s]&&n.face[s]&&n.free[s].x===t(r).x&&n.free[s].z===t(r).z)}},Bu=({deck:i,n:e})=>{let t=i[9],n=Math.floor(e/10)+e%10;return{piles:{deck:{x:-.8},dealt:{x:.1},counted:{x:.95}},start:()=>({deck:i.slice()}),fit:1.5,marks:[t],labels:[{id:t,text:`\uC608\uC5B8 ${Ae(t)}`}],intro:`\uC704\uC5D0\uC11C 10\uBC88\uC9F8 ${fn(t)} ${Ae(t)}${_t(t,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`,plan:s=>{let r=ft(s);r.add({type:"hold",ms:2e3,say:`\uC704\uC5D0\uC11C 10\uBC88\uC9F8 ${fn(t)} ${Ae(t)}${_t(t,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`}),r.add({type:"hold",ms:1600,say:`\uAD00\uAC1D\uC774 10~19 \uC911\uC5D0\uC11C \uACE0\uB978 \uC22B\uC790\uB294 ${e}\uC785\uB2C8\uB2E4`});for(let a=0;a<e;a++)r.add({type:"move",from:"deck",to:"dealt",n:1,fast:!0,gap:90,say:`${e}\uC7A5\uC744 \uD55C \uC7A5\uC529 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. \uC21C\uC11C\uAC00 \uB4A4\uC9D1\uD799\uB2C8\uB2E4`});r.add({type:"hold",ms:2200,say:`${e}\uC758 \uB450 \uC790\uB9AC\uB97C \uB354\uD558\uBA74 ${Math.floor(e/10)} + ${e%10} = ${n}\uC785\uB2C8\uB2E4`});for(let a=0;a<n-1;a++)r.add({type:"move",from:"dealt",to:"counted",n:1,fast:!0,gap:200,say:`\uB0B4\uB824\uB193\uC740 \uB354\uBBF8\uC5D0\uC11C ${n}\uC7A5\uC744 \uC149\uB2C8\uB2E4`});return r.add({type:"flipCard",ids:[t],say:`${n}\uBC88\uC9F8 ${fn(t)}\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026`}),r.add({type:"hold",ms:2800,say:`\uC608\uC5B8\uD55C ${ht(t)}\uC785\uB2C8\uB2E4`}),r.events},check:s=>s.piles.dealt[0]===t&&s.face[t]===!0&&s.piles.counted.length===n-1}},zu=({deck:i,a:e,b:t})=>{let n=i[0];return{piles:{deck:{x:-.35},aside:{x:.7,z:.25}},start:()=>({deck:i.slice()}),fit:1.2,marks:[n],labels:[{id:n,text:`\uC608\uC5B8 ${Ae(n)}`}],intro:`\uB9E8 \uC704 ${fn(n)} ${Ae(n)}${_t(n,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`,plan:()=>[{type:"hold",ms:2e3,say:`\uB9E8 \uC704 ${fn(n)} ${Ae(n)}${_t(n,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`},{type:"flip",pile:"deck",n:e,say:"\uAD00\uAC1D\uC774 \uC704\uCABD\uC744 \uC870\uAE08 \uC798\uB77C \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC5B4 \uC5B9\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:2e3,say:`${Ae(n)}${_t(n,"\uB294")} \uC55E\uBA74 \uB369\uC5B4\uB9AC\uC758 \uB9E8 \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`},{type:"flip",pile:"deck",n:t,say:"\uC774\uBC88\uC5D0\uB294 \uB354 \uAE4A\uC774 \uC798\uB77C \uB2E4\uC2DC \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC5B4 \uC5B9\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:2400,say:`\uCC98\uC74C \uB369\uC5B4\uB9AC\uB294 \uC6D0\uB798 \uBC29\uD5A5\uC73C\uB85C \uB3CC\uC544\uAC00\uACE0, ${Ae(n)}${_t(n,"\uB294")} \uC55E\uBA74 ${fn(n)}\uB4E4 \uBC14\uB85C \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`},{type:"move",from:"deck",to:"aside",n:t-e,say:`\uC55E\uBA74\uC774 \uBCF4\uC774\uB294 ${fn(n)}\uB97C \uBAA8\uB450 \uAC77\uC5B4 \uB0C5\uB2C8\uB2E4`},{type:"flipCard",ids:[n],say:`\uCC98\uC74C \uB098\uC624\uB294 \uB4B7\uBA74 ${fn(n)}\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026`},{type:"hold",ms:2800,say:`\uC608\uC5B8\uD55C ${ht(n)}\uC785\uB2C8\uB2E4`}],check:s=>s.piles.deck[0]===n&&s.face[n]===!0&&s.piles.aside.length===t-e&&s.piles.aside.every(r=>s.face[r])}},ax=({deck:i,a:e=5,b:t=5})=>{let n=i[0];return{piles:{deck:{x:0,z:.75,y:.2},R:{x:.85,z:-.25},L:{x:-.85,z:-.25},M:{x:0,z:-.25}},start:()=>({deck:i.slice()}),fit:1.45,marks:[n],labels:[{id:n,text:Ae(n)}],intro:`\uB9E8 \uC704 ${Ae(n)}\uB97C \uAE30\uC5B5\uD574 \uB450\uC138\uC694`,plan:()=>[{type:"hold",ms:1800,say:`\uB9E8 \uC704 ${Ae(n)}\uB97C \uAE30\uC5B5\uD574 \uB450\uC138\uC694`},{type:"move",from:"deck",to:"R",n:e,say:"\u2460 \uB9E8 \uC704 \uB369\uC5B4\uB9AC\uB97C \uC624\uB978\uCABD\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"},{type:"move",from:"deck",to:"L",n:t,say:"\u2461 \uB2E4\uC74C \uB369\uC5B4\uB9AC\uB97C \uC67C\uCABD\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"},{type:"pile",from:"deck",to:"M",say:"\u2462 \uC190\uC5D0 \uB0A8\uC740 \uBC14\uB2E5 \uB369\uC5B4\uB9AC\uB97C \uAC00\uC6B4\uB370\uC5D0 \uB193\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:1400,say:"\uB369\uC5B4\uB9AC \uC138 \uAC1C\uAC00 \uC5EC\uAE30\uC800\uAE30 \uB193\uC600\uC2B5\uB2C8\uB2E4"},{type:"pile",from:"L",to:"M",say:"\uC67C\uCABD \uB354\uBBF8\uB97C \uAC00\uC6B4\uB370 \uB354\uBBF8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4"},{type:"pile",from:"R",to:"M",say:"\uC624\uB978\uCABD \uB354\uBBF8\uB97C \uB9E8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:1600,say:"\uC11E\uC778 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC9C0\uB9CC \uC21C\uC11C\uB294 \uCC98\uC74C \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"},{type:"flipCard",ids:[n],say:"\uB9E8 \uC704\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"},{type:"hold",ms:2600,say:`\uCC98\uC74C \uB9E8 \uC704\uC758 ${ht(n)} \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4`}],check:s=>s.piles.M.join()===i.join()&&s.face[n]===!0}},ku=({deck:i,sel:e,at:t=6})=>({piles:{deck:{x:-.3},spect:{x:.7,z:.5}},start:()=>({deck:i.slice()}),fit:1.25,marks:[e],labels:[{id:e,text:`\uAD00\uAC1D ${Ae(e)}`}],intro:"\uAD00\uAC1D\uC774 \uD55C \uC7A5\uC744 \uACE0\uB985\uB2C8\uB2E4",plan:n=>{let s=ft(n),r=$t(e),a=fn(e),o=r?"\uD654\uD22C":"\uB371";s.add({type:"take",id:e,to:"spect",say:`\uAD00\uAC1D\uC774 ${o} \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4`}),s.add({type:"flipCard",ids:[e],say:`\uAD00\uAC1D\uC774 ${a}\uB97C \uBCF4\uACE0 \uAE30\uC5B5\uD569\uB2C8\uB2E4`}),s.add({type:"flipCard",ids:[e],say:"\uB2E4\uC2DC \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4"}),s.add({type:"take",id:e,to:"deck",at:t,slideOut:0,say:`\uAD00\uAC1D ${a}\uB97C ${o} \uAC00\uC6B4\uB370\uC5D0 \uB3CC\uB824\uB193\uC2B5\uB2C8\uB2E4`});let l=s.s.piles.deck.slice(0,t);return s.add({type:"view",name:"side",say:`${a}\uB97C \uBC00\uC5B4 \uB123\uB294 \uC21C\uAC04 \uADF8 \uC704 \uB369\uC5B4\uB9AC \uC544\uB798\uC5D0 \uC0C8\uB07C\uC190\uAC00\uB77D \uC0B4\uC744 \uB07C\uC6C1\uB2C8\uB2E4`}),s.add({type:"shift",ids:l,dy:.05,say:"\uB4A4\uCABD\uC5D0\uB9CC \uC791\uC740 \uD2C8(\uBE0C\uB808\uC774\uD06C)\uC774 \uC0DD\uAE41\uB2C8\uB2E4"}),s.add({type:"hold",ms:2200,say:`\uC55E\uC5D0\uC11C \uBCF4\uBA74 ${r?"\uD654\uD22C\uB294":"\uB371\uC740"} \uAC00\uC9C0\uB7F0\uD569\uB2C8\uB2E4`}),s.add({type:"shift",ids:l,dy:-.05,say:"\uD2C8 \uC704 \uB369\uC5B4\uB9AC\uB9CC \uC624\uB978\uC190\uC73C\uB85C \uC9D1\uC2B5\uB2C8\uB2E4"}),s.add({type:"view",name:"diag",say:"\uD2C8 \uC704 \uB369\uC5B4\uB9AC\uB9CC \uC624\uB978\uC190\uC73C\uB85C \uC9D1\uC2B5\uB2C8\uB2E4"}),s.add({type:"toBottom",pile:"deck",n:t,say:"\uADF8 \uB369\uC5B4\uB9AC\uB97C \uC544\uB798\uB85C \uC62E\uAE41\uB2C8\uB2E4. \uD3C9\uBC94\uD55C \uCEF7\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4"}),s.add({type:"flipCard",ids:[e],say:"\uB9E8 \uC704\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),s.add({type:"hold",ms:2800,say:`\uAD00\uAC1D\uC774 \uACE0\uB978 ${ht(e)}\uC785\uB2C8\uB2E4`}),s.events},check:n=>n.piles.deck[0]===e&&n.face[e]===!0}),Hu=({deck:i,isA:e=xo,aName:t="\uBE68\uAC15",bName:n="\uAC80\uC815",unit:s="\uCE74\uB4DC"})=>{let r=i.filter((c,h)=>h%2===0),a=i.filter((c,h)=>h%2===1),o=r.filter(e).length,l=`${t} 10\uC7A5, ${n} 10\uC7A5\uC744 \uC11E\uC5C8\uC2B5\uB2C8\uB2E4. \uAE08\uC0C9 \uD14C\uB450\uB9AC\uB294 \uB098\uC911\uC5D0 \uC140 ${s}\uC785\uB2C8\uB2E4`;return{piles:{deck:{x:0,z:-.9},A:{x:-.6,z:.2},B:{x:.6,z:.2}},start:()=>({deck:i.slice()}),views:["diag","top","side"],fit:1.45,fitV:1.6,lookAt:[0,0,.2],marks:[...r.filter(e),...a.filter(c=>!e(c))],labels:[],intro:l,plan:c=>{let h=ft(c);return h.add({type:"hold",ms:2200,say:l}),i.forEach((u,d)=>h.add({type:"move",from:"deck",to:d%2===0?"A":"B",n:1,fast:!0,gap:80,say:"\uD55C \uC7A5\uC529 \uBC88\uAC08\uC544 \uB450 \uB354\uBBF8\uB85C \uB098\uB215\uB2C8\uB2E4"})),h.add({type:"hold",ms:2400,say:`\uC608\uC5B8: \uC67C\uCABD \uB354\uBBF8\uC758 ${t} \uC218\uC640 \uC624\uB978\uCABD \uB354\uBBF8\uC758 ${n} \uC218\uAC00 \uAC19\uC2B5\uB2C8\uB2E4`}),h.add({type:"view",name:"top",say:"\uB450 \uB354\uBBF8\uB97C \uD3BC\uCCD0 \uC149\uB2C8\uB2E4"}),h.add({type:"place",cards:Un(h.s.piles.A.slice(),{x0:-.9,dx:.2,z:-.35,face:!0}),stagger:70,say:"\uC67C\uCABD \uB354\uBBF8\uB97C \uC704 \uC904\uC5D0 \uD3BC\uCE69\uB2C8\uB2E4"}),h.add({type:"place",cards:Un(h.s.piles.B.slice(),{x0:-.9,dx:.2,z:.75,face:!0}),stagger:70,say:"\uC624\uB978\uCABD \uB354\uBBF8\uB97C \uC544\uB798 \uC904\uC5D0 \uD3BC\uCE69\uB2C8\uB2E4"}),h.add({type:"hold",ms:3200,say:`\uC704 \uC904\uC758 ${t} ${o}\uC7A5, \uC544\uB798 \uC904\uC758 ${n} ${o}\uC7A5. \uC5B8\uC81C\uB098 \uAC19\uC2B5\uB2C8\uB2E4`}),h.events},check:c=>{let h=Object.keys(c.free).filter(d=>c.free[d].z===-.35),u=Object.keys(c.free).filter(d=>c.free[d].z===.75);return h.length===10&&u.length===10&&h.filter(e).length===u.filter(d=>!e(d)).length}}},ox=({ids:i,sel:e,dx:t=.17})=>{let n=fn(e);return{piles:{a:{x:-.45,y:.25},b:{x:.45,y:.25}},start:()=>({a:i.slice()}),startFace:()=>Object.fromEntries(i.map((s,r)=>[s,r%2===1!=(s===e)])),fit:1.45,marks:[e],labels:[{id:e,text:`\uAD00\uAC1D ${Ae(e)}`}],intro:`\uC55E\uB4A4\uB97C \uBC88\uAC08\uC544 \uB193\uC740 ${n} 10\uC7A5\uC785\uB2C8\uB2E4`,plan:s=>{let r=ft(s),a=c=>Un(c,{x0:-t*4.5,dx:t,z:.5});r.add({type:"place",cards:a(r.s.piles.a.slice()),stagger:60,dur:600,say:`\uC55E\uB4A4\uB97C \uBC88\uAC08\uC544 \uB193\uC740 ${n} 10\uC7A5\uC785\uB2C8\uB2E4. \uAD00\uAC1D\uC774 \uC55E\uBA74 ${n} \uD558\uB098\uB97C \uAE30\uC5B5\uD558\uACE0 \uB4A4\uC9D1\uC5B4 \uB461\uB2C8\uB2E4`}),r.add({type:"hold",ms:2600,say:`\uAD00\uAC1D\uC758 ${Ae(e)}\uB9CC \uBC88\uAC08\uC544 \uB193\uC778 \uADDC\uCE59\uC5D0\uC11C \uBC97\uC5B4\uB098 \uC788\uC2B5\uB2C8\uB2E4`}),r.add({type:"collect",ids:i.slice(),to:"a",say:"\uC21C\uC11C\uC640 \uBC29\uD5A5 \uADF8\uB300\uB85C \uD55C \uBB36\uC74C\uC73C\uB85C \uBAA8\uC74D\uB2C8\uB2E4"});let o="a";[3,6,2,7].forEach(c=>{let h=o==="a"?"b":"a";r.add({type:"flip",pile:o,n:2,say:"\uAD00\uAC1D\uC774 \uB9E8 \uC704 \uB450 \uC7A5\uC744 \uD568\uAED8 \uB4A4\uC9D1\uACE0"}),r.add({type:"move",from:o,to:h,n:c,say:"\uC6D0\uD558\uB294 \uACF3\uC5D0\uC11C \uCEF7\uD569\uB2C8\uB2E4"}),r.add({type:"pile",from:o,to:h,say:"\uC6D0\uD558\uB294 \uACF3\uC5D0\uC11C \uCEF7\uD569\uB2C8\uB2E4"}),o=h}),r.add({type:"hold",ms:1600,say:"\uC644\uC804\uD788 \uB4A4\uC11E\uC600\uC2B5\uB2C8\uB2E4. \uD0C1\uC790 \uC544\uB798\uB85C \uAC00\uC838\uAC11\uB2C8\uB2E4"});let l=r.s.piles[o].slice();return r.add({type:"flipCard",ids:l.filter((c,h)=>h%2===1),stagger:120,say:`\uB458\uC9F8, \uB137\uC9F8, \uC5EC\uC12F\uC9F8\u2026 ${n}\uB9CC \uC81C\uC790\uB9AC\uC5D0\uC11C \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4`}),r.add({type:"place",cards:a(r.s.piles[o].slice()),stagger:60,dur:600,say:`\uD3BC\uCE58\uBA74 \uAD00\uAC1D\uC758 ${n}\uB9CC \uBC29\uD5A5\uC774 \uB2E4\uB985\uB2C8\uB2E4`}),r.add({type:"hold",ms:3e3,say:`\uD3BC\uCE58\uBA74 \uAD00\uAC1D\uC758 ${n}\uB9CC \uBC29\uD5A5\uC774 \uB2E4\uB985\uB2C8\uB2E4`}),r.events},check:s=>{let r=i.filter(a=>a!==e).map(a=>!!s.face[a]);return r.every(a=>a===r[0])&&!!s.face[e]!==r[0]&&Object.keys(s.free).length===10}}},Gu=({pairs:i,chosen:e,rows:t,rowIdx:n})=>{let s=()=>ct(),r=$t(i[0][0]),a=r?.62:.72,o=r?.86:.98,l=(c,h)=>({x:(h-2)*a,z:(c-1.5)*o});return{piles:{deck:{x:0,z:2}},start:()=>({deck:i.flat()}),views:["top","diag","side"],fit:1.75,fitV:2.05,marks:i[e],labels:[],intro:`\uAC19\uC740 ${r?"\uB2EC":"\uC22B\uC790"} \uB450 \uC7A5\uC529 10\uC30D\uC744 \uCC28\uB840\uB85C \uC313\uC558\uC2B5\uB2C8\uB2E4. \uAE08\uC0C9\uC740 \uAD00\uAC1D\uC774 \uAE30\uC5B5\uD55C \uC9DD\uC785\uB2C8\uB2E4`,plan:c=>{let h=ft(c),u=s().mutusLayout(i);h.add({type:"hold",ms:2400,say:`\uAC19\uC740 ${r?"\uB2EC":"\uC22B\uC790"} \uB450 \uC7A5\uC529 10\uC30D\uC744 \uCC28\uB840\uB85C \uC313\uC558\uC2B5\uB2C8\uB2E4. \uAE08\uC0C9\uC740 \uAD00\uAC1D\uC774 \uAE30\uC5B5\uD55C \uC9DD\uC785\uB2C8\uB2E4`});let d=h.s.piles.deck.slice(),m={};u.forEach((v,f)=>v.forEach((p,S)=>{m[p]=l(f,S)})),h.add({type:"place",cards:d.map(v=>({id:v,...m[v],face:!0})),stagger:200,dur:700,say:"\uC8FC\uBB38 MUTUS \xB7 DEDIT \xB7 NOMEN \xB7 COCIS\uC758 \uAC19\uC740 \uAE00\uC790 \uC790\uB9AC\uC5D0 \uC9DD\uC744 \uB193\uC2B5\uB2C8\uB2E4"}),h.add({type:"hold",ms:2600,say:`\uAD00\uAC1D: "${t}"`});let g=s().mutusFind(u,...n);return h.add({type:"place",cards:g.map(v=>({id:v,...m[v],y:.18,face:!0})),stagger:300,say:`\uB450 \uC904\uC5D0 \uD568\uAED8 \uC788\uB294 \uAE00\uC790 \uC790\uB9AC\uC758 ${r?"\uD328":"\uCE74\uB4DC"}\uAC00 \uC9DD\uC785\uB2C8\uB2E4`}),h.add({type:"flipCard",ids:d.filter(v=>!g.includes(v)),stagger:40,say:"\uB098\uBA38\uC9C0\uB97C \uB4A4\uC9D1\uC73C\uBA74 \uC9DD\uB9CC \uB0A8\uC2B5\uB2C8\uB2E4"}),h.add({type:"hold",ms:3e3,say:`\uAD00\uAC1D\uC774 \uAE30\uC5B5\uD55C \uC9DD\uC740 ${ht(g[0])} \uB450 \uC7A5\uC785\uB2C8\uB2E4`}),h.events},check:c=>i[e].every(h=>c.free[h]&&c.free[h].y===.18&&c.face[h])&&Object.keys(c.free).length===20&&Object.keys(c.free).filter(h=>c.face[h]).length===2}},Vu=({t:i,a:e,b:t})=>({piles:{hand:{x:0,y:.45,z:.35},table:{x:.85,z:-.2}},start:()=>({hand:[e,i],table:[t]}),startFace:()=>({}),fit:1.3,views:["diag","side","below"],marks:[i],labels:[{id:i,text:Ae(i)}],intro:`\uC624\uB978\uC190\uC5D0 \uB450 \uC7A5\uC744 \uACB9\uCCD0 \uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC544\uB798\uAC00 ${Ae(i)}\uC785\uB2C8\uB2E4`,plan:n=>{let s=ft(n);return s.add({type:"hold",ms:1600,say:`\uC624\uB978\uC190\uC5D0 \uB450 \uC7A5\uC744 \uACB9\uCCD0 \uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC544\uB798\uAC00 ${Ae(i)}\uC785\uB2C8\uB2E4`}),s.add({type:"tilt",pile:"hand",angle:-1.15,say:`\uC190\uC744 \uAE30\uC6B8\uC5EC \uC544\uB798 ${fn(i)}, ${ht(i)}${_t(i,"\uB97C")} \uBCF4\uC5EC \uC90D\uB2C8\uB2E4`}),s.add({type:"hold",ms:1800,say:`\uAD00\uAC1D\uC740 ${ht(i)}${_t(i,"\uB97C")} \uB208\uC73C\uB85C \uB530\uB77C\uAC11\uB2C8\uB2E4`}),s.add({type:"tilt",pile:"hand",angle:0,say:"\uC190\uC744 \uB0B4\uB9BD\uB2C8\uB2E4"}),s.add({type:"place",cards:[{id:e,x:0,z:-.2,face:!1}],dur:700,say:`\uC544\uB798 ${fn(i)}\uAC00 \uC544\uB2C8\uB77C \uC704 ${fn(i)}\uB97C \uBA3C\uC800 \uAC00\uC6B4\uB370\uC5D0 \uB5A8\uC5B4\uB728\uB9BD\uB2C8\uB2E4`}),s.add({type:"place",cards:[{id:i,x:-.85,z:-.2,face:!1}],dur:700,say:`\uB0A8\uC740 ${ht(i)}${_t(i,"\uB294")} \uC67C\uCABD\uC5D0 \uB193\uC2B5\uB2C8\uB2E4`}),s.add({type:"hold",ms:1800,say:`\uAD00\uAC1D\uC740 \uCC98\uC74C \uB5A8\uC5B4\uC9C4 \uAC00\uC6B4\uB370\uAC00 ${ht(i)}${_t(i,"\uB77C\uACE0")} \uBBFF\uC2B5\uB2C8\uB2E4`}),s.add({type:"flipCard",ids:[e],say:"\uAC00\uC6B4\uB370\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),s.add({type:"flipCard",ids:[i],stagger:0,say:`${ht(i)}${_t(i,"\uB294")} \uC67C\uCABD\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`}),s.add({type:"hold",ms:2600,say:`${ht(i)}${_t(i,"\uB294")} \uC67C\uCABD\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`}),s.events},check:n=>n.free[e]&&n.free[e].x===0&&n.face[e]&&n.free[i].x===-.85&&n.face[i]}),lx=["H2T","H5P","H9Y","H12T","H1P","H8G","H4T","H7P","H10Y","H3Q","H6T","H11P","H2P","H9T","H5Y","H12Y","H7T","H1T","H10P","H4P","H6P"],cx=[0,1,2,3].flatMap(i=>[3,6,9,12].map(e=>`H${e}${{3:"GTPQ",6:"YTPQ",9:"YTPQ",12:"GYTP"}[e][i]}`)),hx=["AS","5H","9C","KD","3S","JH","6C","2D","8S","QH","4C","10D","7S","2H","JC","5D"],ux=[["H1G","\uC1A1\uD559"],["H2Y","\uB9E4\uC870"],["H3G","\uBC9A\uAF43"],["H4Y","\uD751\uC2F8\uB9AC"],["H5Y","\uB09C\uCD08"],["H6Y","\uBAA8\uB780"],["H7Y","\uD64D\uC2F8\uB9AC"],["H8G","\uACF5\uC0B0"],["H9Y","\uAD6D\uD654"],["H10Y","\uB2E8\uD48D"],["H11G","\uC624\uB3D9"],["H12G","\uBE44"]],lc=["H12G","H12Y","H12T","H12P"],dx=[["H1G","H1T"],["H2Y","H2T"],["H3G","H3T"],["H4Y","H4T"],["H5Y","H5T"],["H6Y","H6T"],["H7Y","H7T"],["H8G","H8Y"],["H9Y","H9T"],["H10Y","H10T"]],fx=[["AS","AH"],["2C","2D"],["3S","3H"],["4C","4D"],["5S","5H"],["6C","6D"],["7S","7H"],["8C","8D"],["9S","9H"],["10C","10D"]],Wu=["H1G","H3G","H8G","H11G"],hc=i=>{let e;return()=>e||(e=i())},Xu=hc(()=>ct().shuffle(ct().fullDeck(),ct().seeded(51)).slice(0,27)),px={hwsandwich:()=>bo({deck:()=>{let i=Ot(12,["H6Y","H1G","H3G"],41);return["H1G",...i.slice(0,6),"H6Y",...i.slice(6),"H3G"]},sel:"H6Y",key:"H3G",keyTop:"H1G",hw:!0,intro:"\uC1A1\uD559 \uAD11\uC740 \uB9E8 \uC704, \uBC9A\uAF43 \uAD11\uC740 \uB9E8 \uC544\uB798\uC5D0 \uB450\uC5C8\uC2B5\uB2C8\uB2E4",pickSay:"\uAD00\uAC1D\uC774 \uD654\uD22C \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4",cutSay:"\uC544\uB798\uCABD \uC808\uBC18\uC744 \uC5B9\uC73C\uBA74 \uBC9A\uAF43 \uAD11\uC774 \uAD00\uAC1D \uD328 \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4",revealSay:"\uD3BC\uCE58\uBA74 \uB450 \uAD11\uC774 \uAD00\uAC1D\uC758 \uD328\uB97C \uB04C\uC5B4\uC548\uACE0 \uC788\uC2B5\uB2C8\uB2E4",endSay:"\uBC9A\uAF43 \uAD11, 6\uC6D4 \uBAA8\uB780, \uC1A1\uD559 \uAD11\uC774 \uB098\uB780\uD788 \uBD99\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"}),hwcrosscut:()=>q_({deck:["H11G",...Ot(13,["H11G"],42)]}),hwfour:()=>cc({deck:()=>[...lc,...Ot(20,lc,43)],targets:lc,xs:[-.9,-.3,.3,.9],fit:1.45,hw:!0,what:"\uBE44",intro:"\uD654\uD22C \uB9E8 \uC704 4\uC7A5\uC774 12\uC6D4 \uBE44\uC785\uB2C8\uB2E4",endSay:"\uB124 \uB354\uBBF8 \uB9E8 \uC704\uAC00 \uBAA8\uB450 12\uC6D4 \uBE44\uC785\uB2C8\uB2E4"}),hwdeal21:()=>Lu({deck:lx,pick:"H8G",hw:!0}),hwseasons:()=>Ou({deck:cx,n:7,seed:44,kind:"month",hw:!0,intro:"3\uC6D4, 6\uC6D4, 9\uC6D4, 12\uC6D4\uC774 \uCC28\uB840\uB85C \uB124 \uBC88 \uBC18\uBCF5\uB429\uB2C8\uB2E4",ruleSay:"\uBC9A\uAF43(3\uC6D4), \uBAA8\uB780(6\uC6D4), \uAD6D\uD654(9\uC6D4), \uBE44(12\uC6D4) \uC21C\uC11C\uAC00 \uB124 \uBC88 \uBC18\uBCF5\uB429\uB2C8\uB2E4",endSay:"\uC5B4\uB290 \uC904\uC5D0\uB098 3\uC6D4, 6\uC6D4, 9\uC6D4, 12\uC6D4\uC774 \uD55C \uC7A5\uC529 \uC788\uC2B5\uB2C8\uB2E4"}),hwspell:()=>rx({items:ux}),hwrise:()=>X_({deck:["H7P","H2Y",...Ot(12,["H7P","H2Y"],45)],sel:"H2Y",other:"H7P"}),hwglide:()=>$_({deck:[...Ot(10,["H5Y","H12G"],46),"H5Y","H12G"],bottom:"H12G",second:"H5Y"}),hwreturn:()=>W_(["H1G",...Ot(13,["H1G"],47)]),hwhindu:()=>Y_({deck:[...Ot(13,["H8G"],48),"H8G"],bottom:"H8G"}),hwreversed:()=>{let i=Ot(12,["H9Y","H4P"],49);return ix({deck:[...i.slice(0,6),"H9Y",...i.slice(6),"H4P"],sel:"H9Y",rev:"H4P"})},hwthieves:()=>sx({thieves:Wu,hidden:["H5P","H9P","H10P"],rest:Ot(12,[...Wu,"H5P","H9P","H10P"],50),word:"\uAD11",endSay:"\uAD11 \uB124 \uC7A5\uC774 \uBAA8\uB450 \uB9E8 \uC704\uB85C \uBAA8\uC600\uC2B5\uB2C8\uB2E4"}),deal27:()=>Lu({deck:Xu(),pick:Xu()[4],places:ct().gergonnePlaces(20),rowGap:.24,z0:-1,fit:1.95,fitV:1.75,target:20}),tennineteen:()=>{let i=Yt(19,["7S"],53);return Bu({deck:[...i.slice(0,9),"7S",...i.slice(9)],n:15})},cutdeeper:()=>zu({deck:["QD",...Yt(13,["QD"],55)],a:3,b:7}),foursuits:()=>Ou({deck:hx,n:6,seed:45,kind:"suit",intro:"\uC2A4\uD398\uC774\uB4DC, \uD558\uD2B8, \uD074\uB7FD, \uB2E4\uC774\uC544\uAC00 \uCC28\uB840\uB85C \uB124 \uBC88 \uBC18\uBCF5\uB429\uB2C8\uB2E4",ruleSay:"\u2660 \u2665 \u2663 \u2666 \uC21C\uC11C\uAC00 \uB124 \uBC88 \uBC18\uBCF5\uB429\uB2C8\uB2E4",endSay:"\uC5B4\uB290 \uC904\uC5D0\uB098 \uB124 \uBB34\uB2AC\uAC00 \uD55C \uC7A5\uC529 \uC788\uC2B5\uB2C8\uB2E4"}),falsecut:()=>ax({deck:["AS",...Yt(14,["AS"],56)]}),breakcontrol:()=>{let i=Yt(13,["6H"],57);return ku({deck:[...i.slice(0,8),"6H",...i.slice(8)],sel:"6H"})},hwpairs:()=>Gu({pairs:dx,chosen:8,rows:"\uC14B\uC9F8 \uC904\uACFC \uB137\uC9F8 \uC904\uC5D0 \uC788\uC5B4\uC694",rowIdx:[2,3]}),pairs:()=>Gu({pairs:fx,chosen:2,rows:"\uCCAB\uC9F8 \uC904\uACFC \uB458\uC9F8 \uC904\uC5D0 \uC788\uC5B4\uC694",rowIdx:[0,1]}),hwhummer:()=>ox({ids:["H1P","H5T","H8Y","H3P","H11G","H6P","H9T","H2P","H12Y","H7P"],sel:"H11G",dx:.15}),hwcutdeeper:()=>zu({deck:["H7Y",...Ot(13,["H7Y"],63)],a:3,b:7}),hwtennineteen:()=>{let i=Ot(19,["H3G"],64);return Bu({deck:[...i.slice(0,9),"H3G",...i.slice(9)],n:13})},hwbalance:()=>{let i=["H1P","H2P","H3P","H4P","H5P","H6P","H7P","H8P","H9P","H10P"],e=["H1G","H2Y","H3T","H4Y","H5T","H6Y","H7T","H8G","H9Y","H10Y"];return Hu({deck:ct().shuffle([...i,...e],ct().seeded(62)),isA:t=>ct().isPi(t),aName:"\uD53C",bName:"\uB057",unit:"\uD328"})},hwbreak:()=>{let i=Ot(13,["H10Y"],65);return ku({deck:[...i.slice(0,8),"H10Y",...i.slice(8)],sel:"H10Y"})},hwmonte:()=>Vu({t:"H12G",a:"H3P",b:"H5P"}),monte:()=>Vu({t:"QH",a:"2S",b:"7C"}),balance:()=>{let i=["AH","3H","5H","7H","9H","2D","4D","6D","8D","10D"],e=["AS","3S","5S","7S","9S","2C","4C","6C","8C","10C"];return Hu({deck:ct().shuffle([...i,...e],ct().seeded(52))})}},Pi={overhand:{piles:{right:{x:.52},left:{x:-.52}},start:()=>({right:Iu.slice(),left:[]}),marks:["AS"],labels:[{id:"AS",text:"A\u2660"}],intro:"\uB9E8 \uC704 \uCE74\uB4DC A\u2660(\uAE08\uC0C9 \uD14C\uB450\uB9AC)\uC774 \uC5B4\uB514\uB85C \uAC00\uB294\uC9C0 \uC9C0\uCF1C\uBCF4\uC138\uC694",plan:()=>Yu(Iu),check:i=>i.piles.left[0]==="AS"&&i.face.AS===!0},ambitious:{piles:{deck:{x:0}},start:()=>({deck:k_.slice()}),marks:["4H"],labels:[{id:"4H",text:"4\u2665"},{id:"9C",text:"9\u2663",plain:!0}],intro:"\uAD00\uAC1D\uC774 \uACE0\uB978 4\u2665\uB294 \uC704\uC5D0\uC11C \uB458\uC9F8\uC785\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0\uB294 \uB2E4\uB978 \uCE74\uB4DC 9\u2663\uAC00 \uC788\uC2B5\uB2C8\uB2E4",plan:()=>[{type:"hold",ms:1800,say:"\uAD00\uAC1D\uC774 \uACE0\uB978 4\u2665\uB294 \uC704\uC5D0\uC11C \uB458\uC9F8\uC785\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0\uB294 \uB2E4\uB978 \uCE74\uB4DC 9\u2663\uAC00 \uC788\uC2B5\uB2C8\uB2E4"},{type:"view",name:"side",say:"\uB9E8 \uC704 \uB450 \uC7A5\uC758 \uB05D\uC744 \uC815\uD655\uD788 \uB9DE\uCDB0 \uD55C \uB369\uC5B4\uB9AC\uB85C \uC7A1\uC2B5\uB2C8\uB2E4"},{type:"flip",pile:"deck",n:2,say:"\uB450 \uC7A5\uC744 \uD55C \uC7A5\uCC98\uB7FC \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4. \uAD00\uAC1D\uC5D0\uAC8C\uB294 4\u2665\uAC00 \uBCF4\uC785\uB2C8\uB2E4"},{type:"hold",ms:2200,say:"\uC606\uC5D0\uC11C \uBCF4\uBA74 \uB450 \uC7A5\uC774\uC9C0\uB9CC, \uC815\uBA74\uC5D0\uC11C\uB294 \uD55C \uC7A5\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4"},{type:"flip",pile:"deck",n:2,say:"\uB450 \uC7A5\uC744 \uD568\uAED8 \uB2E4\uC2DC \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4. \uC774\uC81C \uB9E8 \uC704\uB294 9\u2663\uC785\uB2C8\uB2E4"},{type:"view",name:"diag",say:"\uAD00\uAC1D\uC740 \uB9E8 \uC704 \uCE74\uB4DC\uAC00 \uC5EC\uC804\uD788 4\u2665\uB77C\uACE0 \uBBFF\uC2B5\uB2C8\uB2E4"},{type:"insert",pile:"deck",at:7,say:"\uB9E8 \uC704 \uCE74\uB4DC(\uC0AC\uC2E4\uC740 9\u2663)\uB97C \uB371 \uAC00\uC6B4\uB370\uC5D0 \uAF42\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:1400,say:"\uC190\uAC00\uB77D\uC744 \uD55C \uBC88 \uD295\uAE30\uBA74\u2026"},{type:"flip",pile:"deck",n:1,say:"\uB9E8 \uC704 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74 4\u2665\uAC00 \uC62C\uB77C\uC640 \uC788\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:2800,say:"4\u2665\uAC00 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uB9E8 \uC704\uB85C \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4"}],check:i=>i.piles.deck[0]==="4H"&&i.face["4H"]===!0&&i.piles.deck.indexOf("9C")===7},glide:{piles:{hand:{x:-.3,y:.55},table:{x:.58,z:.4}},fit:1.12,start:()=>({hand:H_.slice(),table:[]}),lookAt:[.1,.3,0],views:["diag","side","below"],marks:["QS"],labels:[{id:"QS",text:"Q\u2660"},{id:"2D",text:"2\u2666",plain:!0}],intro:"\uB371\uC744 \uB4B7\uBA74\uC774 \uC704\uB85C \uC624\uAC8C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB97C \uAE30\uC5B5\uD558\uC138\uC694",plan:()=>[{type:"view",name:"below",say:"\uC544\uB798\uC5D0\uC11C \uBCF4\uBA74 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uC2A4\uD398\uC774\uB4DC \uD038\uC785\uB2C8\uB2E4"},{type:"hold",ms:1800,say:"\uAD00\uAC1D\uC5D0\uAC8C \uC774 \uCE74\uB4DC\uB97C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"},{type:"shift",ids:["QS"],dz:-.18,say:"\uC57D\uC9C0\uB85C \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB9CC \uBAB8 \uCABD\uC73C\uB85C \uC0B4\uC9DD \uB2F9\uAE41\uB2C8\uB2E4"},{type:"hold",ms:1800,say:"\uC55E\uCABD\uC5D0 \uB458\uC9F8 \uC7A5(2\u2666)\uC758 \uB05D\uC774 \uB4DC\uB7EC\uB0A9\uB2C8\uB2E4"},{type:"take",id:"2D",to:"table",say:"\uC624\uB978\uC190\uC740 \uB4DC\uB7EC\uB09C \uB458\uC9F8 \uC7A5\uC744 \uBE7C\uB0B4 \uD14C\uC774\uBE14\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"},{type:"shift",ids:["QS"],dz:.18,say:"\uB2F9\uACBC\uB358 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uC81C\uC790\uB9AC\uB85C \uBC00\uC5B4 \uB123\uC2B5\uB2C8\uB2E4"},{type:"view",name:"diag",say:"\uAD00\uAC1D\uC740 \uC2A4\uD398\uC774\uB4DC \uD038\uC774 \uD14C\uC774\uBE14\uC5D0 \uB193\uC600\uB2E4\uACE0 \uBBFF\uC2B5\uB2C8\uB2E4"},{type:"flip",pile:"table",n:1,say:"\uD14C\uC774\uBE14\uC758 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"},{type:"hold",ms:2800,say:"\uC2A4\uD398\uC774\uB4DC \uD038\uC774 \uB2E4\uC774\uC544 2\uB85C \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4"}],check:i=>i.piles.table[0]==="2D"&&i.face["2D"]===!0&&i.piles.hand[i.piles.hand.length-1]==="QS"},hindu:{piles:{right:{x:.42,y:.5},left:{x:-.5,z:.1}},start:()=>({right:G_.slice(),left:[]}),lookAt:[0,.25,0],marks:["8S"],labels:[{id:"8S",text:"8\u2660 \uC608\uC5B8"}],intro:"\uC608\uC5B8\uC740 \uC774 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC, \uC2A4\uD398\uC774\uB4DC 8\uC785\uB2C8\uB2E4",plan:()=>[{type:"hold",ms:1600,say:"\uC624\uB978\uC190\uC740 \uB371\uC758 \uC9E7\uC740 \uCABD\uC744 \uC704\uC5D0\uC11C \uC7A1\uACE0 \uC788\uC2B5\uB2C8\uB2E4"},{type:"move",from:"right",to:"left",n:3,fast:!0,say:"\uC67C\uC190\uC73C\uB85C \uC704\uCABD \uBA87 \uC7A5\uC744 \uB04C\uC5B4\uB0B4\uB9BD\uB2C8\uB2E4"},{type:"move",from:"right",to:"left",n:2,fast:!0,say:"\uACC4\uC18D \uB0B4\uB9BD\uB2C8\uB2E4. \uC624\uB978\uC190 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"},{type:"move",from:"right",to:"left",n:3,fast:!0,say:"\uACC4\uC18D \uB0B4\uB9BD\uB2C8\uB2E4. \uC624\uB978\uC190 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"},{type:"move",from:"right",to:"left",n:2,fast:!0,say:"\uACC4\uC18D \uB0B4\uB9BD\uB2C8\uB2E4. \uC624\uB978\uC190 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"},{type:"hold",ms:1300,say:'\uAD00\uAC1D\uC774 "\uBA48\uCDB0"\uB77C\uACE0 \uB9D0\uD569\uB2C8\uB2E4'},{type:"tilt",pile:"right",angle:-1.25,say:"\uC624\uB978\uC190 \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uBC14\uB2E5 \uCE74\uB4DC\uB97C \uAD00\uAC1D\uC5D0\uAC8C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"},{type:"hold",ms:2600,say:"\uC5B8\uC81C \uBA48\uCDB0\uB3C4 \uBCF4\uC774\uB294 \uCE74\uB4DC\uB294 \uCC98\uC74C \uBC14\uB2E5 \uCE74\uB4DC, \uC2A4\uD398\uC774\uB4DC 8\uC785\uB2C8\uB2E4"},{type:"tilt",pile:"right",angle:0,say:"\uB369\uC5B4\uB9AC\uB97C \uB2E4\uC2DC \uB0B4\uB9BD\uB2C8\uB2E4"},{type:"hold",ms:2e3,say:"\uBD09\uD22C \uC18D \uC608\uC5B8\uB3C4 \uC2A4\uD398\uC774\uB4DC 8\uC785\uB2C8\uB2E4"}],check:i=>i.piles.right[i.piles.right.length-1]==="8S"&&i.tilt.right===0},riffle:{piles:{deck:{x:0,z:-.25},right:{x:.55,z:.3},left:{x:-.55,z:.3},mix:{x:0,z:-.25}},start:()=>({deck:$u.slice()}),fit:1.15,fitV:1.5,marks:[],labels:[],intro:"\uBE68\uAC15\uACFC \uAC80\uC815\uC774 \uBC88\uAC08\uC544 \uB193\uC778 \uCE74\uB4DC 12\uC7A5\uC785\uB2C8\uB2E4",plan:J_,check:i=>{let e=Object.keys(i.free);if(e.length!==12)return!1;let t=e.sort((n,s)=>i.free[n].z-i.free[s].z||i.free[n].x-i.free[s].x);for(let n=0;n<12;n+=2)if(xo(t[n])===xo(t[n+1]))return!1;return!0}},deal21:{piles:{hand:{x:1.25,z:-.15},count:{x:1.25,z:-1.1}},start:()=>({hand:V_.slice()}),fit:1.65,fitV:1.5,lookAt:[.2,.1,-.05],marks:["9H"],labels:[{id:"9H",text:"\uACE0\uB978 \uCE74\uB4DC 9\u2665"}],intro:"21\uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB4E4\uACE0 \uC2DC\uC791\uD569\uB2C8\uB2E4",plan:Q_,check:i=>i.piles.hand[0]==="9H"&&i.face["9H"]===!0&&i.piles.count.length===10},keycard:bo({deck:()=>{let i=Yt(12,["QH","7C"],21);return[...i.slice(0,6),"QH",...i.slice(6),"7C"]},sel:"QH",key:"7C",intro:"\uB9E8 \uC544\uB798 \uCE74\uB4DC 7\u2663\uB97C \uC5F4\uC1E0 \uCE74\uB4DC\uB85C \uAE30\uC5B5\uD569\uB2C8\uB2E4",pickSay:"\uAD00\uAC1D\uC774 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4",cutSay:"\uC544\uB798\uCABD \uC808\uBC18\uC744 \uADF8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4. \uC5F4\uC1E0 \uCE74\uB4DC 7\u2663\uAC00 \uAD00\uAC1D \uCE74\uB4DC \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4",revealSay:"\uC55E\uBA74\uC774 \uBCF4\uC774\uAC8C \uD3BC\uCE58\uBA74 \uC5F4\uC1E0 \uCE74\uB4DC \uBC14\uB85C \uB2E4\uC74C\uC774 \uAD00\uAC1D \uCE74\uB4DC\uC785\uB2C8\uB2E4",endSay:"7\u2663 \uB2E4\uC74C \uC7A5, \uD558\uD2B8 \uD038\uC774 \uAD00\uAC1D\uC758 \uCE74\uB4DC\uC785\uB2C8\uB2E4"}),sandwich:bo({deck:()=>{let i=Yt(11,["10H","JC","JS"],22);return["JC",...i.slice(0,6),"10H",...i.slice(6),"JS"]},sel:"10H",key:"JS",keyTop:"JC",intro:"\uAC80\uC740 \uC7AD J\u2663\uB294 \uB9E8 \uC704, J\u2660\uB294 \uB9E8 \uC544\uB798\uC5D0 \uB450\uC5C8\uC2B5\uB2C8\uB2E4",pickSay:"\uAD00\uAC1D\uC774 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4",cutSay:"\uC544\uB798\uCABD \uC808\uBC18\uC744 \uC5B9\uC73C\uBA74 J\u2660\uAC00 \uAD00\uAC1D \uCE74\uB4DC \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4",revealSay:"\uD3BC\uCE58\uBA74 \uB450 \uC7AD\uC774 \uAD00\uAC1D \uCE74\uB4DC\uB97C \uB04C\uC5B4\uC548\uACE0 \uC788\uC2B5\uB2C8\uB2E4",endSay:"J\u2660, \uD558\uD2B8 10, J\u2663\uAC00 \uB098\uB780\uD788 \uBD99\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"}),hwkey:bo({deck:()=>{let i=Ot(12,["H9Y","H1G"],23);return[...i.slice(0,6),"H9Y",...i.slice(6),"H1G"]},sel:"H9Y",key:"H1G",hw:!0,intro:"\uB9E8 \uC544\uB798 \uD328, 1\uC6D4 \uC1A1\uD559 \uAD11\uC744 \uC9DD\uAFCD \uD328\uB85C \uAE30\uC5B5\uD569\uB2C8\uB2E4",pickSay:"\uAD00\uAC1D\uC774 \uD654\uD22C \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4",cutSay:"\uC544\uB798\uCABD \uC808\uBC18\uC744 \uADF8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4. \uC9DD\uAFCD \uD328\uAC00 \uAD00\uAC1D \uD328 \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4",revealSay:"\uC55E\uBA74\uC774 \uBCF4\uC774\uAC8C \uD3BC\uCE58\uBA74 \uC9DD\uAFCD \uD328 \uBC14\uB85C \uB2E4\uC74C\uC774 \uAD00\uAC1D\uC758 \uD328\uC785\uB2C8\uB2E4",endSay:"1\uC6D4 \uAD11 \uB2E4\uC74C \uC7A5, 9\uC6D4 \uAD6D\uD654\uAC00 \uAD00\uAC1D\uC758 \uD328\uC785\uB2C8\uB2E4"}),crosscut:{piles:{deck:{x:-.5},a:{x:.45}},start:()=>({deck:["7D",...Yt(13,["7D"],24)]}),fit:1.15,marks:["7D"],labels:[{id:"7D",text:"\uC608\uC5B8 7\u2666"}],intro:"\uB9E8 \uC704 \uCE74\uB4DC 7\u2666\uB97C \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4",plan:()=>[{type:"hold",ms:1800,say:"\uB9E8 \uC704 \uCE74\uB4DC 7\u2666\uB97C \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4"},{type:"move",from:"deck",to:"a",n:7,say:"\uAD00\uAC1D\uC774 \uC704\uCABD \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. 7\u2666\uB294 \uADF8 \uB369\uC5B4\uB9AC \uB9E8 \uC704\uC5D0 \uC788\uC2B5\uB2C8\uB2E4"},{type:"pile",from:"deck",to:"a",yaw:Math.PI/2,say:"\uB0A8\uC740 \uB369\uC5B4\uB9AC\uB97C 90\uB3C4 \uB3CC\uB824 \uADF8 \uC704\uC5D0 \uC2ED\uC790\uB85C \uC62C\uB9BD\uB2C8\uB2E4"},{type:"view",name:"side",say:"\uC7A0\uC2DC \uB2E4\uB978 \uC774\uC57C\uAE30\uB85C \uC2DC\uAC04\uC744 \uB055\uB2C8\uB2E4"},{type:"hold",ms:2400,say:"\uC2ED\uC790 \uC544\uB798\uC5D0\uB294 \uCC98\uC74C\uC758 \uB9E8 \uC704 \uCE74\uB4DC 7\u2666\uAC00 \uADF8\uB300\uB85C \uC788\uC2B5\uB2C8\uB2E4"},{type:"view",name:"diag",say:"\uAD00\uAC1D\uC740 \uC5B4\uB290 \uB369\uC5B4\uB9AC\uAC00 \uC704\uC600\uB294\uC9C0 \uC78A\uC5B4\uBC84\uB9BD\uB2C8\uB2E4"},{type:"move",from:"a",to:"deck",n:7,say:"\uC2ED\uC790\uB85C \uC62C\uB9B0 \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uCE58\uC6C1\uB2C8\uB2E4"},{type:"flipCard",ids:["7D"],say:'"\uC798\uB9B0 \uC790\uB9AC"\uC758 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026'},{type:"hold",ms:2800,say:"\uC608\uC5B8\uD55C \uB2E4\uC774\uC544 7\uC785\uB2C8\uB2E4"}],check:i=>i.piles.a[0]==="7D"&&i.face["7D"]===!0},fouraces:cc({deck:()=>["AS","AH","AD","AC",...Yt(20,["AS","AH","AD","AC"],25)],targets:["AS","AH","AD","AC"],xs:[-1.05,-.35,.35,1.05],fit:1.7,intro:"\uB371 \uB9E8 \uC704 4\uC7A5\uC774 \uC5D0\uC774\uC2A4\uC785\uB2C8\uB2E4"}),godori:cc({deck:()=>["H2Y","H4Y","H8Y",...Ot(15,["H2Y","H4Y","H8Y"],26)],targets:["H2Y","H4Y","H8Y"],xs:[-.7,0,.7],fit:1.1,intro:"\uD654\uD22C \uB9E8 \uC704 3\uC7A5\uC774 \uACE0\uB3C4\uB9AC \uC0C8 \uC138 \uB9C8\uB9AC\uC785\uB2C8\uB2E4",hw:!0}),reversed:{piles:{deck:{x:-.4},spect:{x:.6,z:.45}},start:()=>{let i=Yt(12,["JD","2S"],27);return{deck:[...i.slice(0,6),"JD",...i.slice(6),"2S"]}},startFace:()=>({"2S":!0}),fit:1.3,marks:["JD"],labels:[{id:"JD",text:"\uAD00\uAC1D J\u2666"},{id:"2S",text:"2\u2660",plain:!0}],intro:"\uB9E8 \uC544\uB798 \uCE74\uB4DC 2\u2660 \uD55C \uC7A5\uB9CC \uC55E\uB4A4\uB97C \uBC18\uB300\uB85C \uB123\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4",plan:ex,check:i=>Object.keys(i.free).length===14&&Object.keys(i.free).every(e=>i.face[e]===(e==="JD"))},clock:Du({deck:()=>{let i=Yt(17,["JS"],28);return[...i.slice(0,12),"JS",...i.slice(12)]},known:"JS",n:5,intro:"\uC704\uC5D0\uC11C 13\uBC88\uC9F8 \uCE74\uB4DC J\u2660\uB97C \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB461\uB2C8\uB2E4"}),hwclock:Du({deck:()=>{let i=Ot(20,["H8G"],29);return[...i.slice(0,12),"H8G",...i.slice(12)]},known:"H8G",n:9,hw:!0,intro:"\uC704\uC5D0\uC11C 13\uBC88\uC9F8 \uD328, 8\uC6D4 \uACF5\uC0B0 \uAD11\uC744 \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB461\uB2C8\uB2E4"}),thirteen:Nu({deck:()=>{let e=Yt(49,["5H","9D","8C"],30);return["5H",...e.slice(0,8),"9D",...e.slice(8,12),"8C",...e.slice(12,17),...e.slice(17)]},bases:[{id:"5H",value:5,size:9},{id:"9D",value:9,size:5},{id:"8C",value:8,size:6}],top:13,sub:10,remaining:32}),monthpiles:Nu({deck:()=>{let e=Ot(45,["H3T","H8Y","H6T"],31);return["H3T",...e.slice(0,9),"H8Y",...e.slice(9,13),"H6T",...e.slice(13,19),...e.slice(19)]},bases:[{id:"H3T",value:3,size:10},{id:"H8Y",value:8,size:5},{id:"H6T",value:6,size:7}],top:12,sub:9,remaining:26,hw:!0}),lastcard:Uu({deck:()=>[...Yt(15,["10C"],32),"10C"],sel:"10C",intro:"\uAD00\uAC1D \uCE74\uB4DC 10\u2663\uB294 16\uC7A5 \uBB36\uC74C\uC758 \uB9E8 \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4",endSay:"\uB05D\uAE4C\uC9C0 \uB0A8\uC740 \uCE74\uB4DC\uB294 \uAD00\uAC1D\uC758 \uD074\uB7FD 10\uC785\uB2C8\uB2E4"}),lastgwang:Uu({deck:()=>[...Ot(15,["H12G"],33),"H12G"],sel:"H12G",intro:"\uBE44\uAD11\uC740 16\uC7A5 \uBB36\uC74C\uC758 \uB9E8 \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4",endSay:"\uB05D\uAE4C\uC9C0 \uC0B4\uC544\uB0A8\uC740 \uD328\uB294 \uBE44\uAD11\uC785\uB2C8\uB2E4"}),doasido:{piles:{L:{x:-.65},R:{x:.65},M:{x:0,z:.6},O:{x:0,z:.75}},start:()=>{let i=Yt(10,["8H","3S"],34),e=Yt(11,["8H"],35,"~2");return{L:[...i.slice(0,5),"8H",...i.slice(5),"3S"],R:[...e.slice(0,6),"8H~2",...e.slice(6)]}},blue:i=>i.endsWith("~2"),fit:1.5,fitV:1.5,marks:["8H","8H~2"],labels:[{id:"8H",text:"\uAD00\uAC1D 8\u2665"},{id:"3S",text:"\uC5F4\uC1E0 3\u2660",plain:!0}],intro:"\uBE68\uAC04 \uB371\uC740 \uB9C8\uC220\uC0AC, \uD30C\uB780 \uB371\uC740 \uAD00\uAC1D\uC758 \uAC83\uC785\uB2C8\uB2E4",plan:nx,check:i=>{let e=Object.keys(i.free).sort((t,n)=>i.free[t].x-i.free[n].x);return e[e.indexOf("3S")+1]==="8H"&&i.face["8H~2"]===!0}},stebbins:Fu({deck:()=>ct().stebbinsDeck(),next:(i,e)=>`\uBC14\uB2E5 ${Ae(i)}\uC5D0 3\uC744 \uB354\uD558\uACE0 \uB2E4\uC74C \uBB34\uB2AC\uB85C: \uB9E8 \uC704\uB294 ${Ae(e)}`,intro:"\uB371\uC740 \uC22B\uC790 +3, \uBB34\uB2AC \uD074\xB7\uD558\xB7\uC2A4\xB7\uB2E4 \uC21C\uC11C\uB85C \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4",ruleSay:"\uC22B\uC790\uB294 3\uC529 \uCEE4\uC9C0\uACE0 \uBB34\uB2AC\uB294 \uD074\uB7FD, \uD558\uD2B8, \uC2A4\uD398\uC774\uB4DC, \uB2E4\uC774\uC544 \uC21C\uC11C\uB85C \uB3D5\uB2C8\uB2E4"}),monthcycle:Fu({deck:()=>ct().cycleDeck(),next:(i,e)=>`\uBC14\uB2E5\uC774 ${Ae(i)}\uC774\uB2C8 \uB9E8 \uC704\uB294 \uADF8\uB2E4\uC74C \uB2EC, ${Ae(e)}`,intro:"\uD654\uD22C\uB294 1\uC6D4\uBD80\uD130 12\uC6D4\uAE4C\uC9C0 \uB124 \uBC14\uD034 \uC21C\uC11C\uB85C \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4",ruleSay:"1\uC6D4, 2\uC6D4, 3\uC6D4 \u2026 \uC21C\uC11C\uB85C \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4",hw:!0}),hummer:{piles:{a:{x:-.45,y:.25},b:{x:.45,y:.25}},start:()=>({a:wo.slice()}),startFace:()=>Object.fromEntries(wo.map((i,e)=>[i,e%2===1&&i!=="6D"])),fit:1.45,marks:["6D"],labels:[{id:"6D",text:"\uAD00\uAC1D 6\u2666"}],intro:"\uC55E\uB4A4\uB97C \uBC88\uAC08\uC544 \uB193\uC740 \uCE74\uB4DC 10\uC7A5\uC785\uB2C8\uB2E4",plan:j_,check:i=>{let e=wo.filter(t=>t!=="6D").map(t=>!!i.face[t]);return e.every(t=>t===e[0])&&!!i.face["6D"]!==e[0]&&Object.keys(i.free).length===10}},burglars:{piles:{deck:{x:.75,z:-.3}},start:()=>({deck:[...dr,...Mo,...Yt(12,[...Mo,...dr],36)]}),fit:1.45,marks:Mo,labels:[],intro:"\uC7AD \uB124 \uC7A5\uC774 \uC624\uB298\uC758 \uB3C4\uB451\uC785\uB2C8\uB2E4",plan:tx,check:i=>Mo.every(e=>i.free[e]&&i.face[e])&&dr.every(e=>i.piles.deck.includes(e))}};Object.entries({...px,...Au}).forEach(([i,e])=>{Object.defineProperty(Pi,i,{get:hc(e),enumerable:!0})});(globalThis.TRICKS||[]).filter(i=>i.kf).forEach(i=>{Object.defineProperty(Pi,i.proto3d,{get:hc(()=>Pu(i.kf)),enumerable:!0})});var Ju=i=>[...Object.values(i.start()).flat(),...Object.keys(i.startFree?i.startFree():{})];var Zu=.63,Ku=.54,Qu=.88,To={diag:{az:0,el:.62},side:{az:0,el:.2},top:{az:0,el:1.45},below:{az:0,el:-.5}},mx={diag:"\uBE44\uC2A4\uB4EC\uD788",side:"\uC606\uC5D0\uC11C",top:"\uC704\uC5D0\uC11C",below:"\uC544\uB798\uC5D0\uC11C"},jS=i=>(Pi[i].views||["diag","side","top"]).map(e=>[e,mx[e]]);function*gx(i){let e=Pi[i],t=yo(e);for(let n of e.plan(e))vo(t,n),yield{ev:n,state:t}}function eM(i){let e=null;for(let t of gx(i))e=t.state;return{state:e,ok:Pi[i].check(e)}}function id(i,e,t){let n=i.y-e.y,s=i.z-e.z;return i.y=e.y+n*Math.cos(t)-s*Math.sin(t),i.z=e.z+n*Math.sin(t)+s*Math.cos(t),i}function sd(i,e,t){let n=i.piles[t],s=i.t||.016;return new U(n.x??0,(n.y??0)+e.piles[t].length*s/2,n.z??0)}function ju(i,e,t){let n=e.face[t]?Math.PI:0;if(e.free[t]){let d=e.free[t];return{pos:new U(d.x,d.y,d.z),rotX:n,rotY:d.rotY||0}}let s=ac(e,t),r=i.piles[s],a=e.piles[s],o=i.t||.016,l=a.length-1-a.indexOf(t),c=e.offset[t]||{dy:0,dz:0},h=new U(r.x??0,(r.y??0)+o/2+l*o+c.dy,(r.z??0)+c.dz),u=e.tilt[s];return u&&id(h,sd(i,e,s),u),{pos:h,rotX:n+u,rotY:e.yaw[t]||0}}var rd=(i,e)=>Object.assign(document.createElement("canvas"),{width:i,height:e});function _x(i){return new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(i.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '))}`})}async function xx(i){let[,e,t]=/^H(\d+)([A-Z])$/.exec(i),n=rd(200,326),s=n.getContext("2d");s.fillStyle="#fbf6ea",s.fillRect(0,0,200,326);let r=await _x(globalThis.CardUI.hwatuArt(Number(e),t));return r&&s.drawImage(r,0,3,200,320),s.fillStyle="rgba(251,246,234,0.92)",s.fillRect(8,8,e.length>1?50:34,40),s.fillStyle="#1d1a24",s.font='700 32px "Gowun Batang", serif',s.textBaseline="top",s.fillText(e,14,12),n}function yx(){let i=rd(200,326),e=i.getContext("2d"),t=e.createLinearGradient(0,0,200,326);return t.addColorStop(0,"#b3202f"),t.addColorStop(1,"#7c1320"),e.fillStyle=t,e.fillRect(0,0,200,326),e.strokeStyle="rgba(255,255,255,0.18)",e.lineWidth=3,e.strokeRect(10,10,180,306),i}function ed(i,e,t){let n=i/2,s=Qu/2,r=t,a=new Qi;a.moveTo(-n+r,-s),a.lineTo(n-r,-s),a.quadraticCurveTo(n,-s,n,-s+r),a.lineTo(n,s-r),a.quadraticCurveTo(n,s,n-r,s),a.lineTo(-n+r,s),a.quadraticCurveTo(-n,s,-n,s-r),a.lineTo(-n,-s+r),a.quadraticCurveTo(-n,-s,-n+r,-s);let o=new Vs(a,{depth:e,bevelEnabled:!1,curveSegments:4}),{position:l,uv:c,normal:h}=o.attributes,u=o.groups[0].count;for(let d=0;d<u;d++)c.setXY(d,.5+l.getX(d)/i,.5+h.getZ(d)*l.getY(d)/Qu);return o.clearGroups(),o.addGroup(0,u/2,0),o.addGroup(u/2,u/2,1),o.addGroup(u,l.count-u,2),o.translate(0,0,-e/2).rotateX(-Math.PI/2)}var td=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,nd=i=>Math.min(1,Math.max(0,i));async function tM(i,e,{onSay:t=()=>{},onView:n=()=>{},slow:s=!1}={}){let r=Pi[e],a=r.t||.016;try{await document.fonts.load('700 40px "Gowun Batang"')}catch{}let o=Ju(r),l={};await Promise.all(o.filter($t).map(async q=>{l[q]=await xx(q)}));let c=new mo({antialias:!0});c.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),c.shadowMap.enabled=!0,c.shadowMap.type=wi,i.appendChild(c.domElement);let h=new As;h.background=new Ze("#041b14"),h.fog=new Es("#041b14",5,11);let u=new Zt(36,1,.05,40);h.add(new qs("#fff6e6","#6e7a72",1.6));let d=new es("#fff6e3",2.45);d.position.set(-1.6,3.4,1.4),d.castShadow=!0,d.shadow.mapSize.set(1024,1024),Object.assign(d.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:.5,far:10}),d.shadow.bias=-4e-4,d.shadow.normalBias=.02,h.add(d);let m=new es("#fff6e6",1.3);m.position.set(.6,-3,2.2),h.add(m);let g=[],v=q=>(g.push(q),q),f=q=>{let re=v(new Is(q));return re.colorSpace=Jt,re.anisotropy=Math.min(8,c.capabilities.getMaxAnisotropy()),re},p=globalThis.DeckArt,S=f(p.velvet());S.repeat.set(6,6),S.offset.set(-2.5,-2.5);let T=new je(v(new Si(20,96)),v(new jt({map:S,roughness:.97})));T.rotation.x=-Math.PI/2,T.receiveShadow=!0,h.add(T);let M=v(ed(Zu,a,.045)),A=v(ed(Ku,a,.018)),E={red:v(new jt({map:f(p.back(r.blue?"ruby":"emerald")),roughness:.55})),blue:v(new jt({map:f(p.back("blue")),roughness:.55})),hwatu:v(new jt({map:f(yx()),roughness:.5}))},_=v(new jt({color:"#ead6ab",roughness:.8})),b=v(new jt({color:"#baa077",roughness:.8})),N=v(new jt({color:"#5a0f18",roughness:.7})),R=v(new jt({color:"#dcb76f",emissive:"#5a3f10",emissiveIntensity:.5,roughness:.4})),D={};o.forEach((q,re)=>{let w=$t(q),x=v(new jt({map:f(w?l[q]:p.face(q)),roughness:.55})),B=r.marks.includes(q)?R:w?N:re%2?b:_,ie=w?E.hwatu:r.blue&&r.blue(q)?E.blue:E.red,Q=new je(w?A:M,[x,ie,B]);Q.castShadow=!0,Q.receiveShadow=!0,h.add(Q),D[q]=Q});let O=r.props?r.props():{},V=Object.keys(O),P={};V.forEach(q=>{let re=wu({...O[q],mark:(r.marks||[]).includes(q)},v,f);h.add(re),P[q]=re});let H=(q,re)=>{q.position.set(re.x,re.y,re.z),q.rotation.set(re.rx,re.ry,re.rz),q.scale.setScalar(Math.max(1e-4,re.s*re.vis)),q.visible=re.vis>.001,q.userData.rope&&re.len&&(q.userData.rope.scale.y=re.len/q.userData.ropeBase,q.userData.curLen=re.len),q.userData.open&&(q.userData.open.visible=!re.closed,q.userData.closed.visible=!!re.closed)},Z=q=>D[q]||P[q],G=r.labels.map(q=>{let re=document.createElement("span");return re.className=`gl-label${q.plain?" plain":""}`,i.appendChild(re),{...q,el:re}}),se=(r.views||["diag"])[0],$={...To[se]},j={...To[se]},te=q=>{Object.assign($,To[q]||To.diag),n(q)},we,Ne,K,fe,Ee,De=!0,_e=s?1.8:1;function Ue(){we=yo(r),Ne=r.plan(r),o.forEach(q=>{let re=ju(r,we,q);D[q].position.copy(re.pos),D[q].rotation.set(re.rotX,re.rotY,0)}),V.forEach(q=>H(P[q],we.props[q])),K=0,fe=null,Ee=1400*_e,te(se),t(r.intro)}function pt(q){t(q.say);let re={};o.forEach(ne=>{re[ne]={pos:D[ne].position.clone(),rotX:D[ne].rotation.x,rotY:D[ne].rotation.y}});let w=null,x=vo(we,q);x.view&&te(x.view),x.pivot==="cards"?(w=new U,x.cards.forEach(ne=>w.add(re[ne.id].pos)),w.multiplyScalar(1/x.cards.length)):x.pivot&&(w=sd(r,we,x.pivot));let B=x.dur*_e,ie=x.cards.map(ne=>({...ne,m:D[ne.id],from:re[ne.id],to:ju(r,we,ne.id),delay:(ne.delay||0)*_e})),Q=(x.props||[]).map(ne=>{let Y=P[ne.id],F=Y.visible?1:0;return{...ne,g:Y,delay:(ne.delay||0)*_e,to:{...we.props[ne.id]},from:{x:Y.position.x,y:Y.position.y,z:Y.position.z,rx:Y.rotation.x,ry:Y.rotation.y,rz:Y.rotation.z,sv:Y.scale.x*F,closed:Y.userData.closed?Y.userData.closed.visible:0,len:Y.userData.curLen}}}),de=new U;return{t:0,update(ne){let Y=ne>=B;return Q.forEach(F=>{let le=nd((ne-F.delay)/B);le<1&&(Y=!1);let C=td(le),W=(ce,oe)=>ce+(oe-ce)*C,J=W(F.from.sv,F.to.s*F.to.vis);H(F.g,{x:W(F.from.x,F.to.x),y:W(F.from.y,F.to.y)+Math.sin(Math.PI*C)*(F.lift||0),z:W(F.from.z,F.to.z),rx:W(F.from.rx,F.to.rx),ry:W(F.from.ry,F.to.ry),rz:W(F.from.rz,F.to.rz),s:1,vis:J,closed:C<.5?F.from.closed:F.to.closed,len:F.to.len?W(F.from.len,F.to.len):void 0})}),ie.forEach(F=>{let le=nd((ne-F.delay)/B);le<1&&(Y=!1);let C=td(le),W=F.m;if(w){let J=C*x.delta;W.position.copy(id(de.copy(F.from.pos),w,J)),W.position.y+=Math.sin(Math.PI*C)*(F.lift||0),W.rotation.x=F.from.rotX+J}else if(F.slideOut){let J=de.copy(F.from.pos);if(J.z+=F.slideOut,C<.4)W.position.lerpVectors(F.from.pos,J,C/.4);else{let ce=(C-.4)/.6;W.position.lerpVectors(J,F.to.pos,ce),W.position.y+=Math.sin(Math.PI*ce)*(F.lift||0)}W.rotation.x=F.from.rotX+(F.to.rotX-F.from.rotX)*C,W.rotation.y=F.from.rotY+(F.to.rotY-F.from.rotY)*C}else W.position.lerpVectors(F.from.pos,F.to.pos,C),W.position.y+=Math.sin(Math.PI*C)*(F.lift||0),W.position.z+=Math.sin(Math.PI*C)*(F.zArc||0),W.rotation.x=F.from.rotX+(F.to.rotX-F.from.rotX)*C,W.rotation.y=F.from.rotY+(F.to.rotY-F.from.rotY)*C,W.rotation.z=Math.sin(Math.PI*C)*(F.tiltZ||0)}),Y},finish(){Q.forEach(ne=>H(ne.g,ne.to)),ie.forEach(ne=>{ne.m.position.copy(ne.to.pos),ne.m.rotation.set(ne.to.rotX,ne.to.rotY,0)})}}}function Oe(q){if(De){if(Ee>0){Ee-=q;return}fe||(fe=pt(Ne[K])),fe.t+=q,fe.update(fe.t)&&(fe.finish(),fe=null,Ee=(Ne[K].gap??450)*_e,K+=1,K>=Ne.length&&Ue())}}let Ve=new U(...r.lookAt||[0,.12,0]),We=3.2,ee=1,he=1;function ue(q){let re=Math.min(1,q*.005);j.az+=($.az-j.az)*re,j.el+=($.el-j.el)*re,u.position.set(Ve.x+We*Math.cos(j.el)*Math.sin(j.az),Ve.y+We*Math.sin(j.el),Ve.z+We*Math.cos(j.el)*Math.cos(j.az)),u.lookAt(Ve)}let ve=c.domElement,pe=null,He=q=>{pe={x:q.clientX,y:q.clientY},ve.setPointerCapture(q.pointerId)},Ie=q=>{pe&&($.az-=(q.clientX-pe.x)*.009,$.el=Math.min(1.5,Math.max(-.9,$.el+(q.clientY-pe.y)*.007)),pe={x:q.clientX,y:q.clientY})},$e=()=>{pe=null};ve.addEventListener("pointerdown",He),ve.addEventListener("pointermove",Ie),ve.addEventListener("pointerup",$e),ve.addEventListener("pointercancel",$e);function Qe(){ee=i.clientWidth||1,he=i.clientHeight||1,c.setSize(ee,he,!1),u.aspect=ee/he;let q=Math.tan(u.fov*Math.PI/360);We=Math.max(r.minR||2.4,(r.fit||1.02)/(q*u.aspect),(r.fitV||0)/q),h.fog.near=We+1.5,h.fog.far=We+9,u.updateProjectionMatrix()}let st=new ResizeObserver(Qe);st.observe(i),Qe();let I=new U;function Et(){G.forEach(q=>{let re=Z(q.id),w=(re.position.x<Ve.x?1:-1)*(q.plain?-1:1);I.copy(re.position),I.x+=w*(P[q.id]?.16:($t(q.id)?Ku:Zu)/2+.03),I.project(u);let x=(I.x*.5+.5)*ee,B=(-I.y*.5+.5)*he,ie=w>0?`\u25C2 ${q.text}`:`${q.text} \u25B8`;q.el.textContent!==ie&&(q.el.textContent=ie),q.el.style.transform=`translate(${x.toFixed(1)}px, ${B.toFixed(1)}px) translate(${w>0?"0":"-100%"}, -50%)`})}function Ye(){c.render(h,u),Et()}let ot=performance.now(),me=0;function xt(q){let re=Math.min(64,q-ot);ot=q,Oe(re),ue(re),Ye(),me=requestAnimationFrame(xt)}return Ue(),ue(1e3),me=requestAnimationFrame(xt),{advance(q){for(let re=q;re>0;re-=32)Oe(Math.min(32,re));ue(1e3),Ye()},get position(){return{index:K,total:Ne.length}},get canvas(){return ve},setView:te,setSlow(q){_e=q?1.8:1},toggle(){return De=!De,De},restart(){Ue(),De=!0},destroy(){cancelAnimationFrame(me),st.disconnect(),ve.removeEventListener("pointerdown",He),ve.removeEventListener("pointermove",Ie),ve.removeEventListener("pointerup",$e),ve.removeEventListener("pointercancel",$e),g.forEach(q=>q.dispose()),c.dispose(),G.forEach(q=>q.el.remove()),ve.remove()}}}export{Pi as SCENARIOS,tM as mount,gx as run,eM as simulate,jS as viewsOf};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
