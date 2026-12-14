var ch=0,Sl=1,hh=2;var Qn=1,uh=2,fs=3,mi=0,nn=1,sn=2,Di=0,ps=1,Ml=2,bl=3,wl=4,dh=5;var Ni=100,fh=101,ph=102,mh=103,gh=104,_h=200,xh=201,yh=202,vh=203,Tl=204,Al=205,Sh=206,Mh=207,bh=208,wh=209,Th=210,Ah=211,Eh=212,Ch=213,Rh=214,Qr=0,jr=1,ea=2,ns=3,ta=4,na=5,ia=6,sa=7,El=0,Ph=1,Ih=2,Un=0,Cl=1,Rl=2,Pl=3,Il=4,Ll=5,Dl=6,Nl=7;var Ul=300,Ui=301,ms=302,Oa=303,Ba=304,ra=1e3,Rn=1001,aa=1002,Ot=1003,Lh=1004;var lr=1005;var jt=1006,za=1007;var jn=1008;var on=1009,Fl=1010,Ol=1011,gs=1012,ka=1013,bn=1014,wn=1015,Tn=1016,Ha=1017,Ga=1018,Fi=1020,Bl=35902,zl=35899,kl=1021,Hl=1022,An=1023,$n=1026,ei=1027,Gl=1028,Va=1029,gi=1030,Wa=1031;var Xa=1033,cr=33776,hr=33777,ur=33778,dr=33779,$a=35840,Ya=35841,qa=35842,Ja=35843,Za=36196,Ka=37492,Qa=37496,ja=37488,eo=37489,fr=37490,to=37491,no=37808,io=37809,so=37810,ro=37811,ao=37812,oo=37813,lo=37814,co=37815,ho=37816,uo=37817,fo=37818,po=37819,mo=37820,go=37821,_o=36492,xo=36494,yo=36495,vo=36283,So=36284,pr=36285,Mo=36286;var Ns=2300,oa=2301,Zr=2302,ul=2303,dl=2400,fl=2401,pl=2402;var Dh=3200;var bo=0,Nh=1,ti="",Gt="srgb",Us="srgb-linear",Fs="linear",ht="srgb";var Kr=7680;var Uh=519,Fh=512,Oh=513,Bh=514,Vl=515,zh=516,kh=517,Wl=518,Xl=519,Hh=35044;var $l="300 es",mn=2e3,is=2001;function vd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Sd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gh(){let i=Os("canvas");return i.style.display="block",i}var Nc={},ss=null;function Yl(...i){let e="THREE."+i.shift();ss?ss("log",e,...i):console.log(e,...i)}function Vh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ve(...i){i=Vh(i);let e="THREE."+i.shift();if(ss)ss("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=Vh(i);let e="THREE."+i.shift();if(ss)ss("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Is(...i){let e=i.join(" ");e in Nc||(Nc[e]=!0,Ve(...i))}function Wh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Xh={[Qr]:Qr,[ea]:ia,[ta]:ta,[ns]:na,[jr]:jr,[ia]:ea,[sa]:sa,[na]:ns},In=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ko=Math.PI/180,la=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Md(i,e){return(i%e+e)%e}function Ho(i,e,t){return(1-t)*i+t*e}function $h(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ql(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bd(i,e){if(e.constructor===Float32Array)return i;let t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function wd(i,e){if(e.constructor===Float32Array)return i;let t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ec=class ec{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ec.prototype.isVector2=!0;var Se=ec,Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*x;m<0&&(d=-d,f=-f,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);p=Math.sin(p*v)/w,o=Math.sin(o*v)/w,l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+x*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tc=class tc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Go.copy(this).projectOnVector(e),this.sub(Go)}reflect(e){return this.sub(Go.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tc.prototype.isVector3=!0;var F=tc,Go=new F,Uc=new Ln,nc=class nc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],w=s[4],M=s[7],E=s[2],T=s[5],_=s[8];return r[0]=a*x+o*v+l*E,r[3]=a*m+o*w+l*T,r[6]=a*p+o*M+l*_,r[1]=c*x+h*v+u*E,r[4]=c*m+h*w+u*T,r[7]=c*p+h*M+u*_,r[2]=d*x+f*v+g*E,r[5]=d*m+f*w+g*T,r[8]=d*p+f*M+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vo.makeScale(e,t)),this}rotate(e){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vo.makeRotation(-e)),this}translate(e,t){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};nc.prototype.isMatrix3=!0;var qe=nc,Vo=new qe,Fc=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){let i={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?Fs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Us]:{primaries:e,whitePoint:n,transfer:Fs,toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var rt=Td();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gi,ca=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gi===void 0&&(Gi=Os("canvas")),Gi.width=e.width,Gi.height=e.height;let s=Gi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Os("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ad=0,rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wo(s[a].image)):r.push(Wo(s[a]))}else r=Wo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Ed=0,Xo=new F,en=class i extends In{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Rn,s=Rn,r=jt,a=jn,o=An,l=on,c=i.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=_s(),this.name="",this.source=new rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xo).x}get height(){return this.source.getSize(Xo).y}get depth(){return this.source.getSize(Xo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ul)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ra:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case aa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ra:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case aa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Ul;en.DEFAULT_ANISOTROPY=1;var ic=class ic{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(f+1)/2,E=(p+1)/2,T=(h+d)/4,_=(u+x)/4,b=(g+m)/4;return w>M&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=_/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ic.prototype.isVector4=!0;var bt=ic,ha=class extends In{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends ha{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bs=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ua=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Fa=class Fa{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,x,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vi.setFromMatrixColumn(e,0).length(),r=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cd,e,Rd)}lookAt(e,t,n){let s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),si.crossVectors(n,ln),si.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),si.crossVectors(n,ln)),si.normalize(),Cr.crossVectors(ln,si),s[0]=si.x,s[4]=Cr.x,s[8]=ln.x,s[1]=si.y,s[5]=Cr.y,s[9]=ln.y,s[2]=si.z,s[6]=Cr.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],w=n[7],M=n[11],E=n[15],T=s[0],_=s[4],b=s[8],D=s[12],C=s[1],U=s[5],O=s[9],X=s[13],R=s[2],k=s[6],Y=s[10],V=s[14],ie=s[3],q=s[7],B=s[11],ee=s[15];return r[0]=a*T+o*C+l*R+c*ie,r[4]=a*_+o*U+l*k+c*q,r[8]=a*b+o*O+l*Y+c*B,r[12]=a*D+o*X+l*V+c*ee,r[1]=h*T+u*C+d*R+f*ie,r[5]=h*_+u*U+d*k+f*q,r[9]=h*b+u*O+d*Y+f*B,r[13]=h*D+u*X+d*V+f*ee,r[2]=g*T+x*C+m*R+p*ie,r[6]=g*_+x*U+m*k+p*q,r[10]=g*b+x*O+m*Y+p*B,r[14]=g*D+x*X+m*V+p*ee,r[3]=v*T+w*C+M*R+E*ie,r[7]=v*_+w*U+M*k+E*q,r[11]=v*b+w*O+M*Y+E*B,r[15]=v*D+w*X+M*V+E*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15],v=l*f-c*d,w=o*f-c*u,M=o*d-l*u,E=a*f-c*h,T=a*d-l*h,_=a*u-o*h;return t*(x*v-m*w+p*M)-n*(g*v-m*E+p*T)+s*(g*w-x*E+p*_)-r*(g*M-x*T+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=t*o-n*a,w=t*l-s*a,M=t*c-r*a,E=n*l-s*o,T=n*c-r*o,_=s*c-r*l,b=h*x-u*g,D=h*m-d*g,C=h*p-f*g,U=u*m-d*x,O=u*p-f*x,X=d*p-f*m,R=v*X-w*O+M*U+E*C-T*D+_*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/R;return e[0]=(o*X-l*O+c*U)*k,e[1]=(s*O-n*X-r*U)*k,e[2]=(x*_-m*T+p*E)*k,e[3]=(d*T-u*_-f*E)*k,e[4]=(l*C-a*X-c*D)*k,e[5]=(t*X-s*C+r*D)*k,e[6]=(m*M-g*_-p*w)*k,e[7]=(h*_-d*M+f*w)*k,e[8]=(a*O-o*C+c*b)*k,e[9]=(n*C-t*O-r*b)*k,e[10]=(g*T-x*M+p*v)*k,e[11]=(u*M-h*T-f*v)*k,e[12]=(o*D-a*U-l*b)*k,e[13]=(t*U-n*D+s*b)*k,e[14]=(x*w-g*E-m*v)*k,e[15]=(h*E-u*w+d*v)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,v=l*c,w=l*h,M=l*u,E=n.x,T=n.y,_=n.z;return s[0]=(1-(x+p))*E,s[1]=(f+M)*E,s[2]=(g-w)*E,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(d+p))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+w)*_,s[9]=(m-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vi.set(s[0],s[1],s[2]).length(),o=Vi.set(s[4],s[5],s[6]).length(),l=Vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xn.copy(this);let c=1/a,h=1/o,u=1/l;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,t.setFromRotationMatrix(xn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=mn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===mn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===is)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=mn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===mn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===is)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Fa.prototype.isMatrix4=!0;var vt=Fa,Vi=new F,xn=new vt,Cd=new F(0,0,0),Rd=new F(1,1,1),si=new F,Cr=new F,ln=new F,Bc=new vt,zc=new Ln,Yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zc.setFromEuler(this),this.setFromQuaternion(zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pd=0,kc=new F,Wi=new Ln,kn=new vt,Rr=new F,As=new F,Id=new F,Ld=new Ln,Hc=new F(1,0,0),Gc=new F(0,1,0),Vc=new F(0,0,1),Wc={type:"added"},Dd={type:"removed"},Xi={type:"childadded",child:null},$o={type:"childremoved",child:null},Yt=class i extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Yn,n=new Ln,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new qe}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(Hc,e)}rotateY(e){return this.rotateOnAxis(Gc,e)}rotateZ(e){return this.rotateOnAxis(Vc,e)}translateOnAxis(e,t){return kc.copy(e).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hc,e)}translateY(e){return this.translateOnAxis(Gc,e)}translateZ(e){return this.translateOnAxis(Vc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rr.copy(e):Rr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(As,Rr,this.up):kn.lookAt(Rr,As,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(kn),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dd),$o.child=e,this.dispatchEvent($o),$o.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,e,Id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,Ld,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new F(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nd={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function Yo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=Md(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Yo(a,r,e+1/3),this.g=Yo(a,r,e),this.b=Yo(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=Yh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return rt.workingToColorSpace($t.copy(this),e),Math.round(nt($t.r*255,0,255))*65536+Math.round(nt($t.g*255,0,255))*256+Math.round(nt($t.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace($t.copy(this),t);let n=$t.r,s=$t.g,r=$t.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Gt){rt.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,s=$t.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(Pr);let n=Ho(ri.h,Pr.h,t),s=Ho(ri.s,Pr.s,t),r=Ho(ri.l,Pr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new et;et.NAMES=Yh;var ks=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new et(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ti=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yn=new F,Hn=new F,qo=new F,Gn=new F,$i=new F,Yi=new F,Xc=new F,Jo=new F,Zo=new F,Ko=new F,Qo=new bt,jo=new bt,el=new bt,ci=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yn.subVectors(e,t),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yn.subVectors(s,t),Hn.subVectors(n,t),qo.subVectors(e,t);let a=yn.dot(yn),o=yn.dot(Hn),l=yn.dot(qo),c=Hn.dot(Hn),h=Hn.dot(qo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Qo.setScalar(0),jo.setScalar(0),el.setScalar(0),Qo.fromBufferAttribute(e,t),jo.fromBufferAttribute(e,n),el.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Qo,r.x),a.addScaledVector(jo,r.y),a.addScaledVector(el,r.z),a}static isFrontFacing(e,t,n,s){return yn.subVectors(n,t),Hn.subVectors(e,t),yn.cross(Hn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),yn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;$i.subVectors(s,n),Yi.subVectors(r,n),Jo.subVectors(e,n);let l=$i.dot(Jo),c=Yi.dot(Jo);if(l<=0&&c<=0)return t.copy(n);Zo.subVectors(e,s);let h=$i.dot(Zo),u=Yi.dot(Zo);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector($i,a);Ko.subVectors(e,r);let f=$i.dot(Ko),g=Yi.dot(Ko);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Yi,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Xc.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Xc,o);let p=1/(m+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector($i,a).addScaledVector(Yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ir.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ir.copy(n.boundingBox)),Ir.applyMatrix4(e.matrixWorld),this.union(Ir)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),Lr.subVectors(this.max,Es),qi.subVectors(e.a,Es),Ji.subVectors(e.b,Es),Zi.subVectors(e.c,Es),ai.subVectors(Ji,qi),oi.subVectors(Zi,Ji),vi.subVectors(qi,Zi);let t=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-vi.z,vi.y,ai.z,0,-ai.x,oi.z,0,-oi.x,vi.z,0,-vi.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-vi.y,vi.x,0];return!tl(t,qi,Ji,Zi,Lr)||(t=[1,0,0,0,1,0,0,0,1],!tl(t,qi,Ji,Zi,Lr))?!1:(Dr.crossVectors(ai,oi),t=[Dr.x,Dr.y,Dr.z],tl(t,qi,Ji,Zi,Lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vn=[new F,new F,new F,new F,new F,new F,new F,new F],vn=new F,Ir=new hi,qi=new F,Ji=new F,Zi=new F,ai=new F,oi=new F,vi=new F,Es=new F,Lr=new F,Dr=new F,Si=new F;function tl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);let o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=e.dot(Si),c=t.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Rt=new F,Nr=new Se,Ud=0,Pn=class extends In{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ud++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hh,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=e!==void 0?ql(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wd(e,this.array)}};var Hs=class extends Pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Gs=class extends Pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fd=new hi,Cs=new F,nl=new F,os=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cs.subVectors(e,this.center);let t=Cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Cs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cs.copy(e.center).add(nl)),this.expandByPoint(Cs.copy(e.center).sub(nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Od=0,pn=new vt,il=new Yt,Ki=new F,cn=new hi,Rs=new hi,Ft=new F,tn=class i extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vd(e)?Gs:Hs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return il.lookAt(e),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(cn.min,Rs.min),cn.expandByPoint(Ft),Ft.addVectors(cn.max,Rs.max),cn.expandByPoint(Ft)):(cn.expandByPoint(Rs.min),cn.expandByPoint(Rs.max))}cn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ft.fromBufferAttribute(o,c),l&&(Ki.fromBufferAttribute(e,c),Ft.add(Ki)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new F,l[D]=new F;let h=new F,u=new F,d=new F,f=new Se,g=new Se,x=new Se,m=new F,p=new F;function v(D,C,U){c[D]=c[C]=c[U]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,U),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,C),x.fromBufferAttribute(r,U),u.sub(h),d.sub(h),g.sub(f),x.sub(f);let O=1/(g.x*x.y-x.x*g.y);isFinite(O)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(O),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(O),o[D].add(m),o[C].add(m),o[U].add(m),l[D].add(p),l[C].add(p),l[U].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,C=w.length;D<C;++D){let U=w[D],O=U.start,X=U.count;for(let R=O,k=O+X;R<k;R+=3)v(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let M=new F,E=new F,T=new F,_=new F;function b(D){T.fromBufferAttribute(s,D),_.copy(T);let C=o[D];M.copy(C),M.sub(T.multiplyScalar(T.dot(C))).normalize(),E.crossVectors(_,C);let O=E.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,O)}for(let D=0,C=n.count;D<C;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Pn(d,h,u)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sl=new F,Bd=new F,zd=new qe,Sn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sl.subVectors(n,t).cross(Bd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(sl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zd.getNormalMatrix(e),s=this.coplanarPoint(sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kd=0,qn=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=ps,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tl,this.blendDst=Al,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Sn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wn=new F,rl=new F,Ur=new F,Fr=new F,da=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){rl.copy(e).add(t).multiplyScalar(.5),Ur.copy(t).sub(e).normalize(),Fr.copy(this.origin).sub(rl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ur),o=Fr.dot(this.direction),l=-Fr.dot(Ur),c=Fr.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rl).addScaledVector(Ur,d),f}intersectSphere(e,t){if(e.radius<0)return null;Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,x=t.y-a.y,m=t.z-a.z,p=n.x-a.x,v=n.y-a.y,w=n.z-a.z,M=Math.abs(l),E=Math.abs(c),T=Math.abs(h),_,b,D,C,U,O,X,R,k,Y,V,ie;if(M>=E&&M>=T?(D=l,O=u,k=g,ie=p,l>=0?(_=c,b=h,C=d,U=f,X=x,R=m,Y=v,V=w):(_=h,b=c,C=f,U=d,X=m,R=x,Y=w,V=v)):E>=T?(D=c,O=d,k=x,ie=v,c>=0?(_=h,b=l,C=f,U=u,X=m,R=g,Y=w,V=p):(_=l,b=h,C=u,U=f,X=g,R=m,Y=p,V=w)):(D=h,O=f,k=m,ie=w,h>=0?(_=l,b=c,C=u,U=d,X=g,R=x,Y=p,V=v):(_=c,b=l,C=d,U=u,X=x,R=g,Y=v,V=p)),D===0)return null;let q=_/D,B=b/D,ee=1/D,me=C-q*O,Me=U-B*O,K=X-q*k,ce=R-B*k,xe=Y-q*ie,Ce=V-B*ie,de=xe*ce-Ce*K,Ee=me*Ce-Me*xe,Je=K*Me-ce*me;if(s){if(de<0||Ee<0||Je<0)return null}else if((de<0||Ee<0||Je<0)&&(de>0||Ee>0||Je>0))return null;let Re=de+Ee+Je;if(Re===0)return null;let He=ee*(de*O+Ee*k+Je*ie);return(Re>0?He<0:He>0)?null:this.at(He/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fa=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$c=new vt,Mi=new da,Or=new os,Yc=new F,Br=new F,zr=new F,kr=new F,al=new F,Hr=new F,qc=new F,Gr=new F,$e=class extends Yt{constructor(e=new tn,t=new fa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Hr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(al.fromBufferAttribute(u,e),a?Hr.addScaledVector(al,h):Hr.addScaledVector(al.sub(t),h))}t.add(Hr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Mi.copy(e.ray).recast(e.near),!(Or.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(Or,Yc)===null||Mi.origin.distanceToSquared(Yc)>(e.far-e.near)**2))&&($c.copy(r).invert(),Mi.copy(e.ray).applyMatrix4($c),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=w;M<E;M+=3){let T=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);s=Vr(this,p,e,n,c,h,u,T,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);s=Vr(this,a,e,n,c,h,u,v,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=w;M<E;M+=3){let T=M,_=M+1,b=M+2;s=Vr(this,p,e,n,c,h,u,T,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,w=m+1,M=m+2;s=Vr(this,a,e,n,c,h,u,v,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Hd(i,e,t,n,s,r,a,o){let l;if(e.side===nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===mi,o),l===null)return null;Gr.copy(o),Gr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Gr);return c<t.near||c>t.far?null:{distance:c,point:Gr.clone(),object:i}}function Vr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Br),i.getVertexPosition(l,zr),i.getVertexPosition(c,kr);let h=Hd(i,e,t,n,Br,zr,kr,qc);if(h){let u=new F;ci.getBarycoord(qc,Br,zr,kr,u),s&&(h.uv=ci.getInterpolatedAttribute(s,o,l,c,u,new Se)),r&&(h.uv1=ci.getInterpolatedAttribute(r,o,l,c,u,new Se)),a&&(h.normal=ci.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};ci.getNormal(Br,zr,kr,d.normal),h.face=d,h.barycoord=u}return h}var pa=class extends en{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ot,h=Ot,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bi=new os,Gd=new Se(.5,.5),Wr=new F,ui=class{constructor(e=new Sn,t=new Sn,n=new Sn,s=new Sn,r=new Sn,a=new Sn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],w=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,p-g,E-v).normalize(),s[1].setComponents(c+a,f+h,p+g,E+v).normalize(),s[2].setComponents(c+o,f+u,p+x,E+w).normalize(),s[3].setComponents(c-o,f-u,p-x,E-w).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,p-m,E-M).normalize();else if(s[4].setComponents(c-l,f-d,p-m,E-M).normalize(),t===mn)s[5].setComponents(c+l,f+d,p+m,E+M).normalize();else if(t===is)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){bi.center.set(0,0,0);let t=Gd.distanceTo(e.center);return bi.radius=.7071067811865476+t,bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wr.x=s.normal.x>0?e.max.x:e.min.x,Wr.y=s.normal.y>0?e.max.y:e.min.y,Wr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jc=new vt,ma=class i{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Jc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ui),n[s].setFromProjectionMatrix(Jc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ui),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Vs=class extends en{constructor(e=[],t=Ui,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ai=class extends en{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jn=class extends en{constructor(e,t,n=bn,s,r,a,o=Ot,l=Ot,c,h=$n,u=1){if(h!==$n&&h!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ws=class extends Jn{constructor(e,t=bn,n=Ui,s,r,a=Ot,o=Ot,l,c=$n){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xs=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mn=class i extends tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function g(x,m,p,v,w,M,E,T,_,b,D){let C=M/_,U=E/b,O=M/2,X=E/2,R=T/2,k=_+1,Y=b+1,V=0,ie=0,q=new F;for(let B=0;B<Y;B++){let ee=B*U-X;for(let me=0;me<k;me++){let Me=me*C-O;q[x]=Me*v,q[m]=ee*w,q[p]=R,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[p]=T>0?1:-1,h.push(q.x,q.y,q.z),u.push(me/_),u.push(1-B/b),V+=1}}for(let B=0;B<b;B++)for(let ee=0;ee<_;ee++){let me=d+ee+k*B,Me=d+ee+k*(B+1),K=d+(ee+1)+k*(B+1),ce=d+(ee+1)+k*B;l.push(me,Me,ce),l.push(Me,K,ce),ie+=6}o.addGroup(f,ie,D),f+=ie,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ei=class i extends tn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=n*2+r,x=s+1,m=new F,p=new F;for(let v=0;v<=g;v++){let w=0,M=0,E=0,T=0;if(v<=n){let D=v/n,C=D*Math.PI/2;M=-h-e*Math.cos(C),E=e*Math.sin(C),T=-e*Math.cos(C),w=D*u}else if(v<=n+r){let D=(v-n)/r;M=-h+D*t,E=e,T=0,w=u+D*d}else{let D=(v-n-r)/n,C=D*Math.PI/2;M=h+e*Math.sin(C),E=e*Math.cos(C),T=e*Math.sin(C),w=u+d+D*u}let _=Math.max(0,Math.min(1,w/f)),b=0;v===0?b=.5/s:v===g&&(b=-.5/s);for(let D=0;D<=s;D++){let C=D/s,U=C*Math.PI*2,O=Math.sin(U),X=Math.cos(U);p.x=-E*X,p.y=M,p.z=E*O,o.push(p.x,p.y,p.z),m.set(-E*X,T,E*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+b,_)}if(v>0){let D=(v-1)*x;for(let C=0;C<s;C++){let U=D+C,O=D+C+1,X=v*x+C,R=v*x+C+1;a.push(U,O,X),a.push(O,R,X)}}}this.setIndex(a),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ci=class i extends tn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,h=new Se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},an=class i extends tn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;v(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function v(){let M=new F,E=new F,T=0,_=(t-e)/n;for(let b=0;b<=r;b++){let D=[],C=b/r,U=C*(t-e)+e;for(let O=0;O<=s;O++){let X=O/s,R=X*l+o,k=Math.sin(R),Y=Math.cos(R);E.x=U*k,E.y=-C*n+m,E.z=U*Y,u.push(E.x,E.y,E.z),M.set(k,_,Y).normalize(),d.push(M.x,M.y,M.z),f.push(X,1-C),D.push(g++)}x.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let C=x[D][b],U=x[D+1][b],O=x[D+1][b+1],X=x[D][b+1];(e>0||D!==0)&&(h.push(C,U,X),T+=3),(t>0||D!==r-1)&&(h.push(U,O,X),T+=3)}c.addGroup(p,T,0),p+=T}function w(M){let E=g,T=new Se,_=new F,b=0,D=M===!0?e:t,C=M===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),g++;let U=g;for(let O=0;O<=s;O++){let R=O/s*l+o,k=Math.cos(R),Y=Math.sin(R);_.x=D*Y,_.y=m*C,_.z=D*k,u.push(_.x,_.y,_.z),d.push(0,C,0),T.x=k*.5+.5,T.y=Y*.5*C+.5,f.push(T.x,T.y),g++}for(let O=0;O<s;O++){let X=E+O,R=U+O;M===!0?h.push(R,R+1,X):h.push(R+1,R,X),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$s=class i extends an{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Se:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new vt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(nt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(nt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ls=class extends un{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ga=class extends ls{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Zc=new F,Kc=new F,ol=new Jl,ll=new Jl,cl=new Jl,cs=class extends un{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Kc.subVectors(s[0],s[1]).add(s[0]),c=Kc);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Zc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ol.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),ll.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),cl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ol.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ll.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),cl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ol.calc(l),ll.calc(l),cl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qc(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Vd(i,e){let t=1-i;return t*t*e}function Wd(i,e){return 2*(1-i)*i*e}function Xd(i,e){return i*i*e}function Ls(i,e,t,n){return Vd(i,e)+Wd(i,t)+Xd(i,n)}function $d(i,e){let t=1-i;return t*t*t*e}function Yd(i,e){let t=1-i;return 3*t*t*i*e}function qd(i,e){return 3*(1-i)*i*i*e}function Jd(i,e){return i*i*i*e}function Ds(i,e,t,n,s){return $d(i,e)+Yd(i,t)+qd(i,n)+Jd(i,s)}var Ys=class extends un{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ds(e,s.x,r.x,a.x,o.x),Ds(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends un{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ds(e,s.x,r.x,a.x,o.x),Ds(e,s.y,r.y,a.y,o.y),Ds(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qs=class extends un{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends un{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Js=class extends un{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ls(e,s.x,r.x,a.x),Ls(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zs=class extends un{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ls(e,s.x,r.x,a.x),Ls(e,s.y,r.y,a.y),Ls(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Qc(o,l.x,c.x,h.x,u.x),Qc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},ya=Object.freeze({__proto__:null,ArcCurve:ga,CatmullRomCurve3:cs,CubicBezierCurve:Ys,CubicBezierCurve3:_a,EllipseCurve:ls,LineCurve:qs,LineCurve3:xa,QuadraticBezierCurve:Js,QuadraticBezierCurve3:Zs,SplineCurve:Ks}),va=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ya[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ya[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qs=class extends va{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qs(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Js(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ys(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ks(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ls(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hs=class extends Qs{constructor(e){super(e),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Qs().fromJSON(s))}return this}};function Zd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=qh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=tf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return js(r,a,t,o,l,c,0),a}function qh(i,e,t,n,s){let r;if(s===ff(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=jc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=jc(a/n|0,i[a],i[a+1],r);return r&&us(r,r.next)&&(tr(r),r=r.next),r}function Ri(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(us(t,t.next)||At(t.prev,t,t.next)===0)){if(tr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function js(i,e,t,n,s,r,a){if(!i)return;!a&&r&&of(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Qd(i,n,s,r):Kd(i)){e.push(l.i,i.i,c.i),tr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=jd(Ri(i),e),js(i,e,t,n,s,r,2)):a===2&&ef(i,e,t,n,s,r):js(Ri(i),e,t,n,s,r,1);break}}}function Kd(i){let e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ps(s,o,r,l,a,c,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Qd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(At(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),x=Math.max(o,l,c),m=Math.max(h,u,d),p=ml(f,g,e,t,n),v=ml(x,m,e,t,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=p&&M&&M.z<=v;){if(w.x>=f&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&Ps(o,h,l,u,c,d,w.x,w.y)&&At(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Ps(o,h,l,u,c,d,M.x,M.y)&&At(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&Ps(o,h,l,u,c,d,w.x,w.y)&&At(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Ps(o,h,l,u,c,d,M.x,M.y)&&At(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function jd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!us(n,s)&&Zh(n,t,t.next,s)&&er(n,s)&&er(s,n)&&(e.push(n.i,t.i,s.i),tr(t),tr(t.next),t=i=s),t=t.next}while(t!==i);return Ri(t)}function ef(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hf(a,o)){let l=Kh(a,o);a=Ri(a,a.next),l=Ri(l,l.next),js(a,e,t,n,s,r,0),js(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function tf(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=qh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(cf(c))}s.sort(nf);for(let r=0;r<s.length;r++)t=sf(s[r],t);return t}function nf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function sf(i,e){let t=rf(i,e);if(!t)return e;let n=Kh(t,i);return Ri(n,n.next),Ri(t,t.next)}function rf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(us(i,t))return t;do{if(us(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Jh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);er(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&af(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function af(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function of(i,e,t,n){let s=i;do s.z===0&&(s.z=ml(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lf(s)}function lf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function ml(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function cf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Jh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ps(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Jh(i,e,t,n,s,r,a,o)}function hf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!uf(i,e)&&(er(i,e)&&er(e,i)&&df(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||us(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function us(i,e){return i.x===e.x&&i.y===e.y}function Zh(i,e,t,n){let s=$r(At(i,e,t)),r=$r(At(i,e,n)),a=$r(At(t,n,i)),o=$r(At(t,n,e));return!!(s!==r&&a!==o||s===0&&Xr(i,t,e)||r===0&&Xr(i,n,e)||a===0&&Xr(t,i,n)||o===0&&Xr(t,e,n))}function Xr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $r(i){return i>0?1:i<0?-1:0}function uf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Zh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function er(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function df(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Kh(i,e){let t=gl(i.i,i.x,i.y),n=gl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function jc(i,e,t,n){let s=gl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ff(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var _l=class{static triangulate(e,t,n=2){return Zd(e,t,n)}},wi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];eh(e),th(n,e);let a=e.length;t.forEach(eh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,th(n,t[l]);let o=_l.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function eh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function th(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var nr=class i extends tn{constructor(e=new hs([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:pf,w,M=!1,E,T,_,b;if(p){w=p.getSpacedPoints(h),M=!0,d=!1;let ne=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(h,ne),T=new F,_=new F,b=new F}d||(m=0,f=0,g=0,x=0);let D=o.extractPoints(c),C=D.shape,U=D.holes;if(!wi.isClockWise(C)){C=C.reverse();for(let ne=0,ue=U.length;ne<ue;ne++){let he=U[ne];wi.isClockWise(he)&&(U[ne]=he.reverse())}}function X(ne){let he=10000000000000001e-36,_e=ne[0];for(let re=1;re<=ne.length;re++){let Ge=re%ne.length,Pe=ne[Ge],Ye=Pe.x-_e.x,Ze=Pe.y-_e.y,ke=Ye*Ye+Ze*Ze,L=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(_e.x),Math.abs(_e.y)),Mt=he*L*L;if(ke<=Mt){ne.splice(Ge,1),re--;continue}_e=Pe}}X(C),U.forEach(X);let R=U.length,k=C;for(let ne=0;ne<R;ne++){let ue=U[ne];C=C.concat(ue)}function Y(ne,ue,he){return ue||Xe("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ue,he)}let V=C.length;function ie(ne,ue,he){let _e,re,Ge,Pe=ne.x-ue.x,Ye=ne.y-ue.y,Ze=he.x-ne.x,ke=he.y-ne.y,L=Pe*Pe+Ye*Ye,Mt=Pe*ke-Ye*Ze;if(Math.abs(Mt)>Number.EPSILON){let Qe=Math.sqrt(L),at=Math.sqrt(Ze*Ze+ke*ke),ge=ue.x-Ye/Qe,mt=ue.y+Pe/Qe,Ne=he.x-ke/at,We=he.y+Ze/at,A=((Ne-ge)*ke-(We-mt)*Ze)/(Pe*ke-Ye*Ze);_e=ge+Pe*A-ne.x,re=mt+Ye*A-ne.y;let y=_e*_e+re*re;if(y<=2)return new Se(_e,re);Ge=Math.sqrt(y/2)}else{let Qe=!1;Pe>Number.EPSILON?Ze>Number.EPSILON&&(Qe=!0):Pe<-Number.EPSILON?Ze<-Number.EPSILON&&(Qe=!0):Math.sign(Ye)===Math.sign(ke)&&(Qe=!0),Qe?(_e=-Ye,re=Pe,Ge=Math.sqrt(L)):(_e=Pe,re=Ye,Ge=Math.sqrt(L/2))}return new Se(_e/Ge,re/Ge)}let q=[];for(let ne=0,ue=k.length,he=ue-1,_e=ne+1;ne<ue;ne++,he++,_e++)he===ue&&(he=0),_e===ue&&(_e=0),q[ne]=ie(k[ne],k[he],k[_e]);let B=[],ee,me=q.concat();for(let ne=0,ue=R;ne<ue;ne++){let he=U[ne];ee=[];for(let _e=0,re=he.length,Ge=re-1,Pe=_e+1;_e<re;_e++,Ge++,Pe++)Ge===re&&(Ge=0),Pe===re&&(Pe=0),ee[_e]=ie(he[_e],he[Ge],he[Pe]);B.push(ee),me=me.concat(ee)}let Me;if(m===0)Me=wi.triangulateShape(k,U);else{let ne=[],ue=[];for(let he=0;he<m;he++){let _e=he/m,re=f*Math.cos(_e*Math.PI/2),Ge=g*Math.sin(_e*Math.PI/2)+x;for(let Pe=0,Ye=k.length;Pe<Ye;Pe++){let Ze=Y(k[Pe],q[Pe],Ge);Ee(Ze.x,Ze.y,-re),_e===0&&ne.push(Ze)}for(let Pe=0,Ye=R;Pe<Ye;Pe++){let Ze=U[Pe];ee=B[Pe];let ke=[];for(let L=0,Mt=Ze.length;L<Mt;L++){let Qe=Y(Ze[L],ee[L],Ge);Ee(Qe.x,Qe.y,-re),_e===0&&ke.push(Qe)}_e===0&&ue.push(ke)}}Me=wi.triangulateShape(ne,ue)}let K=Me.length,ce=g+x;for(let ne=0;ne<V;ne++){let ue=d?Y(C[ne],me[ne],ce):C[ne];M?(_.copy(E.normals[0]).multiplyScalar(ue.x),T.copy(E.binormals[0]).multiplyScalar(ue.y),b.copy(w[0]).add(_).add(T),Ee(b.x,b.y,b.z)):Ee(ue.x,ue.y,0)}for(let ne=1;ne<=h;ne++)for(let ue=0;ue<V;ue++){let he=d?Y(C[ue],me[ue],ce):C[ue];M?(_.copy(E.normals[ne]).multiplyScalar(he.x),T.copy(E.binormals[ne]).multiplyScalar(he.y),b.copy(w[ne]).add(_).add(T),Ee(b.x,b.y,b.z)):Ee(he.x,he.y,u/h*ne)}for(let ne=m-1;ne>=0;ne--){let ue=ne/m,he=f*Math.cos(ue*Math.PI/2),_e=g*Math.sin(ue*Math.PI/2)+x;for(let re=0,Ge=k.length;re<Ge;re++){let Pe=Y(k[re],q[re],_e);Ee(Pe.x,Pe.y,u+he)}for(let re=0,Ge=U.length;re<Ge;re++){let Pe=U[re];ee=B[re];for(let Ye=0,Ze=Pe.length;Ye<Ze;Ye++){let ke=Y(Pe[Ye],ee[Ye],_e);M?Ee(ke.x,ke.y+w[h-1].y,w[h-1].x+he):Ee(ke.x,ke.y,u+he)}}}xe(),Ce();function xe(){let ne=s.length/3;if(d){let ue=0,he=V*ue;for(let _e=0;_e<K;_e++){let re=Me[_e];Je(re[2]+he,re[1]+he,re[0]+he)}ue=h+m*2,he=V*ue;for(let _e=0;_e<K;_e++){let re=Me[_e];Je(re[0]+he,re[1]+he,re[2]+he)}}else{for(let ue=0;ue<K;ue++){let he=Me[ue];Je(he[2],he[1],he[0])}for(let ue=0;ue<K;ue++){let he=Me[ue];Je(he[0]+V*h,he[1]+V*h,he[2]+V*h)}}n.addGroup(ne,s.length/3-ne,0)}function Ce(){let ne=s.length/3,ue=0;de(k,ue),ue+=k.length;for(let he=0,_e=U.length;he<_e;he++){let re=U[he];de(re,ue),ue+=re.length}n.addGroup(ne,s.length/3-ne,1)}function de(ne,ue){let he=ne.length;for(;--he>=0;){let _e=he,re=he-1;re<0&&(re=ne.length-1);for(let Ge=0,Pe=h+m*2;Ge<Pe;Ge++){let Ye=V*Ge,Ze=V*(Ge+1),ke=ue+_e+Ye,L=ue+re+Ye,Mt=ue+re+Ze,Qe=ue+_e+Ze;Re(ke,L,Mt,Qe)}}}function Ee(ne,ue,he){l.push(ne),l.push(ue),l.push(he)}function Je(ne,ue,he){He(ne),He(ue),He(he);let _e=s.length/3,re=v.generateTopUV(n,s,_e-3,_e-2,_e-1);Oe(re[0]),Oe(re[1]),Oe(re[2])}function Re(ne,ue,he,_e){He(ne),He(ue),He(_e),He(ue),He(he),He(_e);let re=s.length/3,Ge=v.generateSideWallUV(n,s,re-6,re-3,re-2,re-1);Oe(Ge[0]),Oe(Ge[1]),Oe(Ge[3]),Oe(Ge[1]),Oe(Ge[2]),Oe(Ge[3])}function He(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function Oe(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return mf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ya[s.type]().fromJSON(s)),new i(n,e.options)}},pf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Se(r,a),new Se(o,l),new Se(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Se(a,1-l),new Se(c,1-u),new Se(d,1-g),new Se(x,1-p)]:[new Se(o,1-l),new Se(h,1-u),new Se(f,1-g),new Se(m,1-p)]}};function mf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Zn=class i extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*d-a;for(let w=0;w<c;w++){let M=w*u-r;g.push(M,-v,0),x.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let w=v+c*p,M=v+c*(p+1),E=v+1+c*(p+1),T=v+1+c*p;f.push(w,M,T),f.push(M,E,T)}this.setIndex(f),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Pi=class i extends tn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],w=p/n,M=a+w*o,E=e*Math.cos(M),T=Math.sqrt(e*e-E*E),_=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let D=b/t,C=s+D*r;u.x=-T*Math.cos(C),u.y=E,u.z=T*Math.sin(C),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(D+_,1-w),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let w=h[p][v+1],M=h[p][v],E=h[p+1][v],T=h[p+1][v+1];(p!==0||a>0)&&f.push(w,M,T),(p!==n-1||l<Math.PI)&&f.push(M,E,T)}this.setIndex(f),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kn=class i extends tn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new F,f=new F,g=new F;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,w=(s+1)*(x-1)+m,M=(s+1)*x+m;l.push(p,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ir=class i extends tn{constructor(e=new Zs(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new Se,h=new F,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function x(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),v(),p()}function m(w){h=e.getPointAt(w/t,h);let M=a.normals[w],E=a.binormals[w];for(let T=0;T<=s;T++){let _=T/s*Math.PI*2,b=Math.sin(_),D=-Math.cos(_);l.x=D*M.x+b*E.x,l.y=D*M.y+b*E.y,l.z=D*M.z+b*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=t;w++)for(let M=1;M<=s;M++){let E=(s+1)*(w-1)+(M-1),T=(s+1)*w+(M-1),_=(s+1)*w+M,b=(s+1)*(w-1)+M;g.push(E,T,b),g.push(T,_,b)}}function v(){for(let w=0;w<=t;w++)for(let M=0;M<=s;M++)c.x=w/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ya[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var sr=class extends qn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new et(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Oi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(nh(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(nh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function qt(i){let e={};for(let t=0;t<i.length;t++){let n=Oi(i[t]);for(let s in n)e[s]=n[s]}return e}function nh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Qh={clone:Oi,merge:qt},_f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_f,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oi(e.uniforms),this.uniformsGroups=gf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new Se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sa=class extends Dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},It=class extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ma=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ba=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Yr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var di=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wa=class extends di{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dl,endingEnd:dl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fl:r=e,o=2*t-n;break;case pl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fl:a=e,l=2*n-t;break;case pl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+v*a[c+E]+w*a[l+E]+M*a[u+E];return r}},Ta=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Aa=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ea=class extends di{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),x=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let x=a[c+g],m=a[l+g],p=f*d+g*2,v=u[p],w=u[p+1],M=e*d+g*2,E=h[M],T=h[M+1],_=vf(n,t,v,E,s);r[g]=jh(_,x,w,T,m)}return r}};function jh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function yf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function vf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=jh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=yf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qi(t,this.TimeBufferType),this.values=Qi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qi(e.times,Array),values:Qi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Yr(e.settings)&&(n.settings={inTangents:Qi(e.settings.inTangents,Array),outTangents:Qi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ea(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case oa:t=this.InterpolantFactoryMethodLinear;break;case Zr:t=this.InterpolantFactoryMethodSmooth;break;case ul:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return Zr;case this.InterpolantFactoryMethodBezier:return ul}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Yr(this.settings)&&(ih(this.settings.inTangents,e),ih(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Yr(this.settings)&&(sh(this.settings.inTangents,e),sh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Sd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Yr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ih(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function sh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=oa;var fi=class extends dn{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Ns;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};Ca.prototype.ValueTypeName="color";var Ra=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};Ra.prototype.ValueTypeName="number";var Pa=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},rr=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Pa(this.times,this.values,this.getValueSize(),e)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends dn{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Ns;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};Ia.prototype.ValueTypeName="vector";var La=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},eu=new La,Da=class{constructor(e){this.manager=e!==void 0?e:eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Da.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ii=class extends ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hl=new vt,rh=new F,ah=new F,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ui,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(rh),ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ah),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){hl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===is||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qr=new F,Jr=new Ln,Cn=new F,or=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qr,Jr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qr,Jr,Cn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(qr,Jr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qr,Jr,Cn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},li=new F,oh=new Se,lh=new Se,Kt=class extends or{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=la*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return la*2*Math.atan(Math.tan(ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,oh,lh),t.subVectors(lh,oh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ko*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Li=class extends or{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xl=class extends Na{constructor(){super(new Li(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nn=class extends ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new xl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ji=-90,es=1,ds=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(ji,es,e,t);s.layers=this.layers,this.add(s);let r=new Kt(ji,es,e,t);r.layers=this.layers,this.add(r);let a=new Kt(ji,es,e,t);a.layers=this.layers,this.add(a);let o=new Kt(ji,es,e,t);o.layers=this.layers,this.add(o);let l=new Kt(ji,es,e,t);l.layers=this.layers,this.add(l);let c=new Kt(ji,es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ua=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Kl="\\[\\]\\.:\\/",Sf=new RegExp("["+Kl+"]","g"),Ql="[^"+Kl+"]",Mf="[^"+Kl.replace("\\.","")+"]",bf=/((?:WC+[\/:])*)/.source.replace("WC",Ql),wf=/(WCOD+)?/.source.replace("WCOD",Mf),Tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),Af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),Ef=new RegExp("^"+bf+wf+Tf+Af+"$"),Cf=["material","materials","bones","map"],yl=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sf,"")}static parseTrackName(e){let t=Ef.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=yl;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ix=new Float32Array(1);var sc=class sc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};sc.prototype.isMatrix2=!0;var vl=sc;function jl(i,e,t,n){let s=Rf(n);switch(t){case kl:return i*e;case Gl:return i*e/s.components*s.byteLength;case Va:return i*e/s.components*s.byteLength;case gi:return i*e*2/s.components*s.byteLength;case Wa:return i*e*2/s.components*s.byteLength;case Hl:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case Xa:return i*e*4/s.components*s.byteLength;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ur:case dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:case Ja:return Math.max(i,16)*Math.max(e,8)/4;case $a:case qa:return Math.max(i,8)*Math.max(e,8)/2;case Za:case Ka:case ja:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qa:case fr:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ho:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _o:case xo:case yo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vo:case So:return Math.ceil(i/4)*Math.ceil(e/4)*8;case pr:case Mo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rf(i){switch(i){case on:case Fl:return{byteLength:1,components:1};case gs:case Ol:case Tn:return{byteLength:2,components:1};case Ha:case Ga:return{byteLength:2,components:4};case bn:case ka:case wn:return{byteLength:4,components:1};case Bl:case zl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Mu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function If(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,Nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kf=`#ifdef USE_BATCHING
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
#endif`,Hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tp=`#define PI 3.141592653589793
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
} // validated`,np=`vec3 transformedNormal = objectNormal;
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
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bp=`#ifdef USE_ENVMAP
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
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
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
#endif`,Rp=`uniform sampler2D dfgLUT;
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
}`,Pp=`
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hp=`#if defined( USE_POINTS_UV )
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
#endif`,Gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xp=`#if defined( USE_MORPHCOLORS )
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
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,em=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gm=`float getShadowMask() {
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
}`,_m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,Sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform float backgroundBlurriness;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`#include <common>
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
}`,Bm=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,km=`#define DISTANCE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,Ym=`#define LAMBERT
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
}`,qm=`#define LAMBERT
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
}`,Jm=`#define MATCAP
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
}`,Zm=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,Qm=`#define NORMAL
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
}`,jm=`#define PHONG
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
}`,e0=`#define PHONG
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
}`,t0=`#define STANDARD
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
}`,n0=`#define STANDARD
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
}`,i0=`#define TOON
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
}`,s0=`#define TOON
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
}`,r0=`uniform float size;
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
}`,a0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,l0=`uniform vec3 color;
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
}`,c0=`uniform float rotation;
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
}`,h0=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Lf,alphahash_pars_fragment:Df,alphamap_fragment:Nf,alphamap_pars_fragment:Uf,alphatest_fragment:Ff,alphatest_pars_fragment:Of,aomap_fragment:Bf,aomap_pars_fragment:zf,batching_pars_vertex:kf,batching_vertex:Hf,begin_vertex:Gf,beginnormal_vertex:Vf,bsdfs:Wf,iridescence_fragment:Xf,bumpmap_pars_fragment:$f,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:Jf,clipping_planes_vertex:Zf,color_fragment:Kf,color_pars_fragment:Qf,color_pars_vertex:jf,color_vertex:ep,common:tp,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:ap,colorspace_fragment:op,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:dp,envmap_physical_pars_fragment:bp,envmap_vertex:fp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:_p,gradientmap_pars_fragment:xp,lightmap_pars_fragment:yp,lights_lambert_fragment:vp,lights_lambert_pars_fragment:Sp,lights_pars_begin:Mp,lights_toon_fragment:wp,lights_toon_pars_fragment:Tp,lights_phong_fragment:Ap,lights_phong_pars_fragment:Ep,lights_physical_fragment:Cp,lights_physical_pars_fragment:Rp,lights_fragment_begin:Pp,lights_fragment_maps:Ip,lights_fragment_end:Lp,lightprobes_pars_fragment:Dp,logdepthbuf_fragment:Np,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Fp,logdepthbuf_vertex:Op,map_fragment:Bp,map_pars_fragment:zp,map_particle_fragment:kp,map_particle_pars_fragment:Hp,metalnessmap_fragment:Gp,metalnessmap_pars_fragment:Vp,morphinstance_vertex:Wp,morphcolor_vertex:Xp,morphnormal_vertex:$p,morphtarget_pars_vertex:Yp,morphtarget_vertex:qp,normal_fragment_begin:Jp,normal_fragment_maps:Zp,normal_pars_fragment:Kp,normal_pars_vertex:Qp,normal_vertex:jp,normalmap_pars_fragment:em,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:im,iridescence_pars_fragment:sm,opaque_fragment:rm,packing:am,premultiplied_alpha_fragment:om,project_vertex:lm,dithering_fragment:cm,dithering_pars_fragment:hm,roughnessmap_fragment:um,roughnessmap_pars_fragment:dm,shadowmap_pars_fragment:fm,shadowmap_pars_vertex:pm,shadowmap_vertex:mm,shadowmask_pars_fragment:gm,skinbase_vertex:_m,skinning_pars_vertex:xm,skinning_vertex:ym,skinnormal_vertex:vm,specularmap_fragment:Sm,specularmap_pars_fragment:Mm,tonemapping_fragment:bm,tonemapping_pars_fragment:wm,transmission_fragment:Tm,transmission_pars_fragment:Am,uv_pars_fragment:Em,uv_pars_vertex:Cm,uv_vertex:Rm,worldpos_vertex:Pm,background_vert:Im,background_frag:Lm,backgroundCube_vert:Dm,backgroundCube_frag:Nm,cube_vert:Um,cube_frag:Fm,depth_vert:Om,depth_frag:Bm,distance_vert:zm,distance_frag:km,equirect_vert:Hm,equirect_frag:Gm,linedashed_vert:Vm,linedashed_frag:Wm,meshbasic_vert:Xm,meshbasic_frag:$m,meshlambert_vert:Ym,meshlambert_frag:qm,meshmatcap_vert:Jm,meshmatcap_frag:Zm,meshnormal_vert:Km,meshnormal_frag:Qm,meshphong_vert:jm,meshphong_frag:e0,meshphysical_vert:t0,meshphysical_frag:n0,meshtoon_vert:i0,meshtoon_frag:s0,points_vert:r0,points_frag:a0,shadow_vert:o0,shadow_frag:l0,sprite_vert:c0,sprite_frag:h0},we={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},On={basic:{uniforms:qt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:qt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:qt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:qt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:qt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new et(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:qt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:qt([we.points,we.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:qt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:qt([we.common,we.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:qt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:qt([we.sprite,we.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:qt([we.common,we.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:qt([we.lights,we.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};On.physical={uniforms:qt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var wo={r:0,b:0,g:0},u0=new vt,bu=new qe;bu.set(-1,0,0,0,1,0,0,0,1);function d0(i,e,t,n,s,r){let a=new et(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let M=v.backgroundBlurriness>0;w=e.get(w,M)}return w}function g(v){let w=!1,M=f(v);M===null?m(a,o):M&&M.isColor&&(m(M,1),w=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,w){let M=f(w);M&&M.isCubeTexture?(c===void 0&&(c=new $e(new Mn(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Oi(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(u0.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bu),c.material.toneMapped=rt.getTransfer(M.colorSpace)!==ht,(h!==M||u!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new $e(new Zn(2,2),new Dn({name:"BackgroundMaterial",uniforms:Oi(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=rt.getTransfer(M.colorSpace)!==ht,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,w){v.getRGB(wo,Zl(i)),t.buffers.color.setClear(wo.r,wo.g,wo.b,w,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:x,dispose:p}}function f0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(U,O,X,R,k){let Y=!1,V=u(U,R,X,O);r!==V&&(r=V,c(r.object)),Y=f(U,R,X,k),Y&&g(U,R,X,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(U,O,X,R),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,O,X,R){let k=R.wireframe===!0,Y=n[O.id];Y===void 0&&(Y={},n[O.id]=Y);let V=U.isInstancedMesh===!0?U.id:0,ie=Y[V];ie===void 0&&(ie={},Y[V]=ie);let q=ie[X.id];q===void 0&&(q={},ie[X.id]=q);let B=q[k];return B===void 0&&(B=d(l()),q[k]=B),B}function d(U){let O=[],X=[],R=[];for(let k=0;k<t;k++)O[k]=0,X[k]=0,R[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:X,attributeDivisors:R,object:U,attributes:{},index:null}}function f(U,O,X,R){let k=r.attributes,Y=O.attributes,V=0,ie=X.getAttributes();for(let q in ie)if(ie[q].location>=0){let ee=k[q],me=Y[q];if(me===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(me=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(me=U.instanceColor)),ee===void 0||ee.attribute!==me||me&&ee.data!==me.data)return!0;V++}return r.attributesNum!==V||r.index!==R}function g(U,O,X,R){let k={},Y=O.attributes,V=0,ie=X.getAttributes();for(let q in ie)if(ie[q].location>=0){let ee=Y[q];ee===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor));let me={};me.attribute=ee,ee&&ee.data&&(me.data=ee.data),k[q]=me,V++}r.attributes=k,r.attributesNum=V,r.index=R}function x(){let U=r.newAttributes;for(let O=0,X=U.length;O<X;O++)U[O]=0}function m(U){p(U,0)}function p(U,O){let X=r.newAttributes,R=r.enabledAttributes,k=r.attributeDivisors;X[U]=1,R[U]===0&&(i.enableVertexAttribArray(U),R[U]=1),k[U]!==O&&(i.vertexAttribDivisor(U,O),k[U]=O)}function v(){let U=r.newAttributes,O=r.enabledAttributes;for(let X=0,R=O.length;X<R;X++)O[X]!==U[X]&&(i.disableVertexAttribArray(X),O[X]=0)}function w(U,O,X,R,k,Y,V){V===!0?i.vertexAttribIPointer(U,O,X,k,Y):i.vertexAttribPointer(U,O,X,R,k,Y)}function M(U,O,X,R){x();let k=R.attributes,Y=X.getAttributes(),V=O.defaultAttributeValues;for(let ie in Y){let q=Y[ie];if(q.location>=0){let B=k[ie];if(B===void 0&&(ie==="instanceMatrix"&&U.instanceMatrix&&(B=U.instanceMatrix),ie==="instanceColor"&&U.instanceColor&&(B=U.instanceColor)),B!==void 0){let ee=B.normalized,me=B.itemSize,Me=e.get(B);if(Me===void 0)continue;let K=Me.buffer,ce=Me.type,xe=Me.bytesPerElement,Ce=ce===i.INT||ce===i.UNSIGNED_INT||B.gpuType===ka;if(B.isInterleavedBufferAttribute){let de=B.data,Ee=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Je=B.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Re=0;Re<q.locationSize;Re++)p(q.location+Re,de.meshPerAttribute);U.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Re=0;Re<q.locationSize;Re++)m(q.location+Re);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Re=0;Re<q.locationSize;Re++)w(q.location+Re,me/q.locationSize,ce,ee,Ee*xe,(Je+me/q.locationSize*Re)*xe,Ce)}else{if(B.isInstancedBufferAttribute){for(let de=0;de<q.locationSize;de++)p(q.location+de,B.meshPerAttribute);U.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let de=0;de<q.locationSize;de++)m(q.location+de);i.bindBuffer(i.ARRAY_BUFFER,K);for(let de=0;de<q.locationSize;de++)w(q.location+de,me/q.locationSize,ce,ee,me*xe,me/q.locationSize*de*xe,Ce)}}else if(V!==void 0){let ee=V[ie];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(q.location,ee);break;case 3:i.vertexAttrib3fv(q.location,ee);break;case 4:i.vertexAttrib4fv(q.location,ee);break;default:i.vertexAttrib1fv(q.location,ee)}}}}v()}function E(){D();for(let U in n){let O=n[U];for(let X in O){let R=O[X];for(let k in R){let Y=R[k];for(let V in Y)h(Y[V].object),delete Y[V];delete R[k]}}delete n[U]}}function T(U){if(n[U.id]===void 0)return;let O=n[U.id];for(let X in O){let R=O[X];for(let k in R){let Y=R[k];for(let V in Y)h(Y[V].object),delete Y[V];delete R[k]}}delete n[U.id]}function _(U){for(let O in n){let X=n[O];for(let R in X){let k=X[R];if(k[U.id]===void 0)continue;let Y=k[U.id];for(let V in Y)h(Y[V].object),delete Y[V];delete k[U.id]}}}function b(U){for(let O in n){let X=n[O],R=U.isInstancedMesh===!0?U.id:0,k=X[R];if(k!==void 0){for(let Y in k){let V=k[Y];for(let ie in V)h(V[ie].object),delete V[ie];delete k[Y]}delete X[R],Object.keys(X).length===0&&delete n[O]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function p0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function m0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==An&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==on&&_!==wn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ve("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:E,samples:T}}function g0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Sn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,w=v*4,M=p.clippingState||null;l.value=M,M=h(g,d,w,f);for(let E=0;E!==w;++E)M[E]=t[E];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,M=f;w!==x;++w,M+=4)a.copy(u[w]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var _r=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Di});r.uniforms.tEquirect.value=t;let a=new $e(s,r),o=t.minFilter;return t.minFilter===jn&&(t.minFilter=jt),new ds(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},tu=256,_0=3,x0=20,wu=256,Tu=16,y0=3,v0=new F,S0=new et,Ao=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ds(1,10,null),this._boxMesh=new $e(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=v0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(S0));let m=new ds(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tu,$h(e))}_fromTexture(e,t){e.mapping===Ui||e.mapping===ms?this._setSize(e.image.length===0?tu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nu(e,!1,!1),n=Math.log2(e)-_0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ui||e.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=iu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=M0(),this._integrationMaterial=b0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Tu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-y0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(wu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=w0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function nu(i,e,t){return new _r(i,{minFilter:jn,generateMipmaps:e,type:Tn,colorSpace:Us,depthBuffer:t})}function xr(i,e,t){return new Dn({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:nn,blending:Di,depthTest:!1,depthWrite:!1})}function M0(){return xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wu}u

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
	`)}function b0(){return xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tu}},`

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
	`)}function w0(){return xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x0}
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
	`)}function iu(){return xr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function su(){return xr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function T0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Oa||f===Ba)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new _r(g.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Oa||f===Ba,x=f===Ui||f===ms;if(g||x){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Ao(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Ao(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Oa?d.mapping=Ui:f===Ba&&(d.mapping=ms),d}function l(d){let f=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function A0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Is("WebGLRenderer: "+n+" extension not supported."),s}}}function E0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,w=m.count>=65535?Gs:Hs,M=new w(Math.ceil(v/3)*6,1),E=M.array;if(x!==null){let _=x.array;p=x.version;for(let b=0,D=0;b<v;b+=3){let C=_[b+0],U=_[b+1],O=_[b+2];E[D++]=C,E[D++]=U,E[D++]=U,E[D++]=O,E[D++]=O,E[D++]=C}}else{p=m.version;for(let _=0,b=0;_<v;_+=3){let D=_+0,C=_+1,U=_+2;E[b++]=D,E[b++]=C,E[b++]=C,E[b++]=U,E[b++]=U,E[b++]=D}}M.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,M)}function d(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function C0(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function R0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function P0(i,e,t){let n=new WeakMap,s=new bt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let D=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let M=o.attributes.position.count*w,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*E*4*u),_=new Bs(T,M,E,u);_.type=wn,_.needsUpdate=!0;let b=w*4;for(let C=0;C<u;C++){let U=m[C],O=p[C],X=v[C],R=M*E*4*C;for(let k=0;k<U.count;k++){let Y=k*b;f===!0&&(s.fromBufferAttribute(U,k),T[R+Y+0]=s.x,T[R+Y+1]=s.y,T[R+Y+2]=s.z,T[R+Y+3]=0),g===!0&&(s.fromBufferAttribute(O,k),T[R+Y+4]=s.x,T[R+Y+5]=s.y,T[R+Y+6]=s.z,T[R+Y+7]=0),x===!0&&(s.fromBufferAttribute(X,k),T[R+Y+8]=s.x,T[R+Y+9]=s.y,T[R+Y+10]=s.z,T[R+Y+11]=X.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Se(M,E)},n.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function I0(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var L0={[Cl]:"LINEAR_TONE_MAPPING",[Rl]:"REINHARD_TONE_MAPPING",[Pl]:"CINEON_TONE_MAPPING",[Il]:"ACES_FILMIC_TONE_MAPPING",[Dl]:"AGX_TONE_MAPPING",[Nl]:"NEUTRAL_TONE_MAPPING",[Ll]:"CUSTOM_TONE_MAPPING"};function D0(i,e,t,n,s,r){let a=new hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new tn;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));let u=new Sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $e(h,u),f=new Li(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,v=null,w=[],M=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let _=0;_<w.length;_++){let b=w[_];b.setSize&&b.setSize(E,T)}},this.setEffects=function(E){w=E,M=w.length>0&&w[0].isRenderPass===!0;let T=a.width,_=a.height;w.length>0&&o===null&&(o=new hn(T,_,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(T,_,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&w.some(D=>D.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Jn(T,_),r===!0&&(c.format=ei,c.type=Fi)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let D=0;D<w.length;D++){let C=w[D];C.setSize&&C.setSize(T,_),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,T){if(m||E.toneMapping===Un&&w.length===0)return!1;if(v=T,T!==null){let _=T.width,b=T.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return M===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=Un,!0},this.hasRenderPass=function(){return M},this.end=function(E,T){E.toneMapping=p,m=!0;let _=a,b=o;for(let D=0;D<w.length;D++){let C=w[D];C.enabled!==!1&&(C.render(E,b,_,T),C.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(g!==E.outputColorSpace||x!==E.toneMapping){g=E.outputColorSpace,x=E.toneMapping,u.defines={},rt.getTransfer(g)===ht&&(u.defines.SRGB_TRANSFER="");let D=L0[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(v),E.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Au=new en,Eu=new Jn(1,1),Cu=new Ws(1),Ru=new Bs,Pu=new ua,Iu=new Vs,ru=[],au=[],ou=new Float32Array(16),lu=new Float32Array(9),cu=new Float32Array(4);function vs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ru[s];if(r===void 0&&(r=new Float32Array(s),ru[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Eo(i,e){let t=au[e];t===void 0&&(t=new Int32Array(e),au[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function N0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function U0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function F0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function O0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function B0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;cu.set(n),i.uniformMatrix2fv(this.addr,!1,cu),Dt(t,n)}}function z0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;lu.set(n),i.uniformMatrix3fv(this.addr,!1,lu),Dt(t,n)}}function k0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;ou.set(n),i.uniformMatrix4fv(this.addr,!1,ou),Dt(t,n)}}function H0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function G0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function V0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function W0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function X0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function Co(i){return i.version===0&&(i.compareFunction=Xl,i.needsUpdate=!0),i}function J0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Co(Eu):r=Au,t.setTexture2D(e||r,s)}function Z0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Pu,s)}function K0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Co(Cu):r=Iu,t.setTextureCube(e||r,s)}function Q0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ru,s)}function j0(i){switch(i){case 5126:return N0;case 35664:return U0;case 35665:return F0;case 35666:return O0;case 35674:return B0;case 35675:return z0;case 35676:return k0;case 5124:case 35670:return H0;case 35667:case 35671:return G0;case 35668:case 35672:return V0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return $0;case 36295:return Y0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return Z0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return Q0}}function eg(i,e){i.uniform1fv(this.addr,e)}function tg(i,e){let t=vs(e,this.size,2);i.uniform2fv(this.addr,t)}function ng(i,e){let t=vs(e,this.size,3);i.uniform3fv(this.addr,t)}function ig(i,e){let t=vs(e,this.size,4);i.uniform4fv(this.addr,t)}function sg(i,e){let t=vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rg(i,e){let t=vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ag(i,e){let t=vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function og(i,e){i.uniform1iv(this.addr,e)}function lg(i,e){i.uniform2iv(this.addr,e)}function cg(i,e){i.uniform3iv(this.addr,e)}function hg(i,e){i.uniform4iv(this.addr,e)}function ug(i,e){i.uniform1uiv(this.addr,e)}function dg(i,e){i.uniform2uiv(this.addr,e)}function fg(i,e){i.uniform3uiv(this.addr,e)}function pg(i,e){i.uniform4uiv(this.addr,e)}function mg(i,e,t){let n=this.cache,s=e.length,r=Eo(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Co(Eu):a=Au;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function gg(i,e,t){let n=this.cache,s=e.length,r=Eo(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Pu,r[a])}function _g(i,e,t){let n=this.cache,s=e.length,r=Eo(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Co(Cu):a=Iu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function xg(i,e,t){let n=this.cache,s=e.length,r=Eo(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ru,r[a])}function yg(i){switch(i){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return xg}}var oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=j0(t.type)}},lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yg(t.type)}},cc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},rc=/(\w+)(\])?(\[|\.)?/g;function hu(i,e){i.seq.push(e),i.map[e.id]=e}function vg(i,e,t){let n=i.name,s=n.length;for(rc.lastIndex=0;;){let r=rc.exec(n),a=rc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hu(t,c===void 0?new oc(o,i,e):new lc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new cc(o),hu(t,u)),t=u}}}var xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);vg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function uu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Sg=37297,Mg=0;function bg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var du=new qe;function wg(i){rt._getMatrix(du,rt.workingColorSpace,i);let e=`mat3( ${du.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Fs:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+bg(i.getShaderSource(e),o)}else return r}function Tg(i,e){let t=wg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ag={[Cl]:"Linear",[Rl]:"Reinhard",[Pl]:"Cineon",[Il]:"ACESFilmic",[Dl]:"AgX",[Nl]:"Neutral",[Ll]:"Custom"};function Eg(i,e){let t=Ag[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var To=new F;function Cg(){rt.getLuminanceCoefficients(To);let i=To.x.toFixed(4),e=To.y.toFixed(4),t=To.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function Pg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ig(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function gr(i){return i!==""}function pu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(i){return i.replace(Lg,Dg)}function Dg(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hc(t)}var Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gu(i){return i.replace(Ng,Ug)}function Ug(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _u(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Fg={[Qn]:"SHADOWMAP_TYPE_PCF",[fs]:"SHADOWMAP_TYPE_VSM"};function Og(i){return Fg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bg={[ms]:"ENVMAP_MODE_REFRACTION"};function zg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Bg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kg={[El]:"ENVMAP_BLENDING_MULTIPLY",[Ph]:"ENVMAP_BLENDING_MIX",[Ih]:"ENVMAP_BLENDING_ADD"};function Hg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":kg[i.combine]||"ENVMAP_BLENDING_NONE"}function Gg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Og(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zg(t),u=Hg(t),d=Rg(t),f=Pg(r),g=s.createProgram(),x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(gr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(gr).join(`
`),m.length>0&&(m+=`
`)):(x=[_u(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),m=[_u(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?tt.tonemapping_pars_fragment:"",t.toneMapping!==Un?Eg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Tg("linearToOutputTexel",t.outputColorSpace),Cg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gr).join(`
`)),a=hc(a),a=pu(a,t),a=mu(a,t),o=hc(o),o=pu(o,t),o=mu(o,t),a=gu(a),o=gu(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+x+a,w=p+m+o,M=uu(s,s.VERTEX_SHADER,v),E=uu(s,s.FRAGMENT_SHADER,w);s.attachShader(g,M),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(M)||"",X=s.getShaderInfoLog(E)||"",R=U.trim(),k=O.trim(),Y=X.trim(),V=!0,ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,E);else{let q=fu(s,M,"vertex"),B=fu(s,E,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+q+`
`+B)}else R!==""?Ve("WebGLProgram: Program Info Log:",R):(k===""||Y==="")&&(ie=!1);ie&&(C.diagnostics={runnable:V,programLog:R,vertexShader:{log:k,prefix:x},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(M),s.deleteShader(E),_=new xs(s,g),b=Ig(s,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Sg)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=E,this}var Vg=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dc(e),t.set(e,n)),n}},dc=class{constructor(e){this.id=Vg++,this.code=e,this.usedTimes=0}};function Wg(i){return i===gi||i===fr||i===pr}function Xg(i,e,t,n,s,r){let a=new zs,o=new uc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,D,C,U,O){let X=C.fog,R=U.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=e.get(_.envMap||k,Y),ie=d[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&Ve("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let B=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ee=B!==void 0?B.length:0,me=0;R.morphAttributes.position!==void 0&&(me=1),R.morphAttributes.normal!==void 0&&(me=2),R.morphAttributes.color!==void 0&&(me=3);let Me,K,ce,xe;if(ie){let be=On[ie];Me=be.vertexShader,K=be.fragmentShader}else{Me=_.vertexShader,K=_.fragmentShader;let be=o.getVertexShaderStage(_),ft=o.getFragmentShaderStage(_);o.update(_,be,ft),ce=be.id,xe=ft.id}let Ce=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Ee=U.isInstancedMesh===!0,Je=U.isBatchedMesh===!0,Re=!!_.map,He=!!_.matcap,Oe=!!V,ne=Oe&&V.isPMREMTexture===!0,ue=!!_.aoMap,he=!!_.lightMap,_e=!!_.bumpMap&&_.wireframe===!1,re=!!_.normalMap,Ge=!!_.displacementMap,Pe=!!_.emissiveMap,Ye=!!_.metalnessMap,Ze=!!_.roughnessMap,ke=_.anisotropy>0,L=_.clearcoat>0,Mt=_.diffuseRoughness>0,Qe=_.dispersion>0,at=_.retroreflectivity>0,ge=_.iridescence>0,mt=_.sheen>0,Ne=_.transmission>0,We=ke&&!!_.anisotropyMap,A=L&&!!_.clearcoatMap,y=L&&!!_.clearcoatNormalMap,z=L&&!!_.clearcoatRoughnessMap,le=Mt&&!!_.diffuseRoughnessMap,I=ge&&!!_.iridescenceMap,Q=ge&&!!_.iridescenceThicknessMap,se=mt&&!!_.sheenColorMap,$=mt&&!!_.sheenRoughnessMap,j=!!_.specularMap,fe=!!_.specularColorMap,P=!!_.specularIntensityMap,te=Ne&&!!_.transmissionMap,H=Ne&&!!_.thicknessMap,oe=!!_.gradientMap,Z=!!_.alphaMap,pe=_.alphaTest>0,Te=!!_.alphaHash,Le=!!_.extensions,ae=Un;_.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Be=ne?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,je={shaderID:ie,shaderType:_.type,shaderName:_.name,vertexShader:Me,fragmentShader:K,defines:_.defines,customVertexShaderID:ce,customFragmentShaderID:xe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:Je,batchingColor:Je&&U._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&U.instanceColor!==null,instancingMorph:Ee&&U.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Re,matcap:He,envMap:Oe,envMapMode:Oe&&V.mapping,envMapPMREM:ne,envMapMaxLod:ne?Be.length-1:null,envMapSize:ne?Be[0].width:null,aoMap:ue,lightMap:he,bumpMap:_e,normalMap:re,displacementMap:Ge,emissiveMap:Pe,normalMapObjectSpace:re&&_.normalMapType===Nh,normalMapTangentSpace:re&&_.normalMapType===bo,packedNormalMap:re&&_.normalMapType===bo&&Wg(_.normalMap.format),metalnessMap:Ye,roughnessMap:Ze,anisotropy:ke,anisotropyMap:We,clearcoat:L,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:z,diffuseRoughness:Mt,diffuseRoughnessMap:le,dispersion:Qe,retroreflection:at,iridescence:ge,iridescenceMap:I,iridescenceThicknessMap:Q,sheen:mt,sheenColorMap:se,sheenRoughnessMap:$,specularMap:j,specularColorMap:fe,specularIntensityMap:P,transmission:Ne,transmissionMap:te,thicknessMap:H,gradientMap:oe,opaque:_.transparent===!1&&_.blending===ps&&_.alphaToCoverage===!1,alphaMap:Z,alphaTest:pe,alphaHash:Te,combine:_.combine,mapUv:Re&&f(_.map.channel),aoMapUv:ue&&f(_.aoMap.channel),lightMapUv:he&&f(_.lightMap.channel),bumpMapUv:_e&&f(_.bumpMap.channel),normalMapUv:re&&f(_.normalMap.channel),displacementMapUv:Ge&&f(_.displacementMap.channel),emissiveMapUv:Pe&&f(_.emissiveMap.channel),metalnessMapUv:Ye&&f(_.metalnessMap.channel),roughnessMapUv:Ze&&f(_.roughnessMap.channel),anisotropyMapUv:We&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:I&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:se&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(_.sheenRoughnessMap.channel),specularMapUv:j&&f(_.specularMap.channel),specularColorMapUv:fe&&f(_.specularColorMap.channel),specularIntensityMapUv:P&&f(_.specularIntensityMap.channel),transmissionMapUv:te&&f(_.transmissionMap.channel),thicknessMapUv:H&&f(_.thicknessMap.channel),alphaMapUv:Z&&f(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(re||ke),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!R.attributes.uv&&(Re||Z),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&re===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:me,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:O.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:Re&&_.map.isVideoTexture===!0&&rt.getTransfer(_.map.colorSpace)===ht,decodeVideoTextureEmissive:Pe&&_.emissiveMap.isVideoTexture===!0&&rt.getTransfer(_.emissiveMap.colorSpace)===ht,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===sn,flipSided:_.side===nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Le&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&_.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)b.push(D),b.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(m(b,_),p(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let b=d[_.type],D;if(b){let C=On[b];D=Qh.clone(C.uniforms)}else D=_.uniforms;return D}function w(_,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new Gg(i,b,_,s),c.push(D),h.set(b,D)),D}function M(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:T}}function $g(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Yg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function xu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,x,m,p){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:p},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=p),e++,v}function l(d,f,g,x,m,p,v){v.reversedDepth===!0&&(m=-m);let w=o(d,f,g,x,m,p);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(d,f,g,x,m,p){let v=o(d,f,g,x,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||Yg),n.length>1&&n.sort(f||xu),s.length>1&&s.sort(f||xu)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function qg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new yu,i.set(n,[a])):s>=r.length?(a=new yu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Jg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new et};break;case"SpotLight":t={position:new F,direction:new F,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Zg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Kg=0;function Qg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jg(i){let e=new Jg,t=Zg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new vt,a=new vt;function o(c){let h=0,u=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,w=0,M=0,E=0,T=0,_=0,b=0,D=0,C=0;c.sort(Qg);for(let O=0,X=c.length;O<X;O++){let R=c[O],k=R.color,Y=R.intensity,V=R.distance,ie=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===gi?ie=R.shadow.map.texture:ie=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=k.r*Y,u+=k.g*Y,d+=k.b*Y;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],Y);C++}else if(R.isSunLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,ee=t.get(R);ee.shadowIntensity=B.intensity,ee.shadowBias=B.bias,ee.shadowNormalBias=B.normalBias,ee.shadowRadius=B.radius,ee.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=ie;let me=B.getViewportCount();for(let Me=0;Me<me;Me++)n.sunShadowMatrix[x+Me]=B.getMatrix(Me),n.sunShadowCascade[x+Me]=B._cascadeData[Me];x+=me,g++}n.sun[f]=q,f++}else if(R.isDirectionalLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,ee=t.get(R);ee.shadowIntensity=B.intensity,ee.shadowBias=B.bias,ee.shadowNormalBias=B.normalBias,ee.shadowRadius=B.radius,ee.shadowMapSize=B.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=ie,n.directionalShadowMatrix[m]=R.shadow.matrix,E++}n.directional[m]=q,m++}else if(R.isSpotLight){let q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(k).multiplyScalar(Y),q.distance=V,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[v]=q;let B=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,B.updateMatrices(R),R.castShadow&&D++),n.spotLightMatrix[v]=B.matrix,R.castShadow){let ee=t.get(R);ee.shadowIntensity=B.intensity,ee.shadowBias=B.bias,ee.shadowNormalBias=B.normalBias,ee.shadowRadius=B.radius,ee.shadowMapSize=B.mapSize,n.spotShadow[v]=ee,n.spotShadowMap[v]=ie,_++}v++}else if(R.isRectAreaLight){let q=e.get(R);q.color.copy(k).multiplyScalar(Y),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[w]=q,w++}else if(R.isPointLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let B=R.shadow,ee=t.get(R);ee.shadowIntensity=B.intensity,ee.shadowBias=B.bias,ee.shadowNormalBias=B.normalBias,ee.shadowRadius=B.radius,ee.shadowMapSize=B.mapSize,ee.shadowCameraNear=B.camera.near,ee.shadowCameraFar=B.camera.far,n.pointShadow[p]=ee,n.pointShadowMap[p]=ie,n.pointShadowMatrix[p]=R.shadow.matrix,T++}n.point[p]=q,p++}else if(R.isHemisphereLight){let q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(Y),q.groundColor.copy(R.groundColor).multiplyScalar(Y),n.hemi[M]=q,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.sunLength!==f||U.directionalLength!==m||U.pointLength!==p||U.spotLength!==v||U.rectAreaLength!==w||U.hemiLength!==M||U.numSunShadows!==g||U.numDirectionalShadows!==E||U.numPointShadows!==T||U.numSpotShadows!==_||U.numSpotMaps!==b||U.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=w,n.point.length=p,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=C,U.sunLength=f,U.directionalLength=m,U.pointLength=p,U.spotLength=v,U.rectAreaLength=w,U.hemiLength=M,U.numSunShadows=g,U.numDirectionalShadows=E,U.numPointShadows=T,U.numSpotShadows=_,U.numSpotMaps=b,U.numLightProbes=C,n.version=Kg++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let M=c[v];if(M.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(M.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function vu(i){let e=new jg(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function e_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new vu(i),e.set(s,[o])):r>=a.length?(o=new vu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var t_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n_=`uniform sampler2D shadow_pass;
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
}`,i_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],s_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Su=new vt,mr=new F,ac=new F;function r_(i,e,t){let n=new ui,s=new Se,r=new Se,a=new bt,o=new Ma,l=new ba,c={},h=t.maxTextureSize,u={[mi]:nn,[nn]:mi,[sn]:sn},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:t_,fragmentShader:n_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $e(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qn;let p=this.type;this.render=function(T,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===uh&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qn);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Di),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let X=p!==this.type;X&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(k=>k.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,k=T.length;R<k;R++){let Y=T[R],V=Y.shadow;if(V===void 0){Ve("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ie=V.getFrameExtents();s.multiply(ie),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,V.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||X===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===fs){if(Y.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new hn(s.x,s.y,{format:gi,type:Tn,minFilter:jt,magFilter:jt,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new Jn(s.x,s.y,wn),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=$n,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ot,V.map.depthTexture.magFilter=Ot}else Y.isPointLight?(V.map=new _r(s.x),V.map.depthTexture=new Ws(s.x,bn)):(V.map=new hn(s.x,s.y),V.map.depthTexture=new Jn(s.x,s.y,bn)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=$n,this.type===Qn?(V.map.depthTexture.compareFunction=q?Wl:Vl,V.map.depthTexture.minFilter=jt,V.map.depthTexture.magFilter=jt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ot,V.map.depthTexture.magFilter=Ot);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let B=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,b);let ee=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let me=0;me<B;me++){let Me=V.getCamera(me);if(Y.isPointLight){let K=V.camera,ce=V.matrix,xe=Y.distance||K.far;xe!==K.far&&(K.far=xe,K.updateProjectionMatrix()),mr.setFromMatrixPosition(Y.matrixWorld),K.position.copy(mr),ac.copy(K.position),ac.add(i_[me]),K.up.copy(s_[me]),K.lookAt(ac),K.updateMatrixWorld(),ce.makeTranslation(-mr.x,-mr.y,-mr.z),Su.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Su,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,me),i.clear();else{me===0&&(i.setRenderTarget(V.map),i.clear());let K=V.getViewport(me);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),O.viewport(a)}n=V.getFrustum(me),M(_,b,Me,Y,ee,this.type)}V.isPointLightShadow!==!0&&this.type===fs&&v(V,b),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,C,U)};function v(T,_){let b=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new hn(s.x,s.y,{format:gi,type:Tn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,b,f,x,null)}function w(T,_,b,D){let C=null,U=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)C=U;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=C.uuid,X=_.uuid,R=c[O];R===void 0&&(R={},c[O]=R);let k=R[X];k===void 0&&(k=C.clone(),R[X]=k,_.addEventListener("dispose",E)),C=k}if(C.visible=_.visible,C.wireframe=_.wireframe,D===fs?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=i.properties.get(C);O.light=b}return C}function M(T,_,b,D,C,U){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===fs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let R=e.update(T),k=T.material;if(Array.isArray(k)){let Y=R.groups;for(let V=0,ie=Y.length;V<ie;V++){let q=Y[V],B=k[q.materialIndex];if(B&&B.visible){let ee=w(T,B,D,U);T.onBeforeShadow(i,T,_,b,R,ee,q),i.renderBufferDirect(b,null,R,ee,T,q),T.onAfterShadow(i,T,_,b,R,ee,q)}}}else if(k.visible){let Y=w(T,k,D,U);T.onBeforeShadow(i,T,_,b,R,Y,null),i.renderBufferDirect(b,null,R,Y,T,null),T.onAfterShadow(i,T,_,b,R,Y,null)}}let X=T.children;for(let R=0,k=X.length;R<k;R++)M(X[R],_,b,D,C,U)}function E(T){T.target.removeEventListener("dispose",E);for(let b in c){let D=c[b],C=T.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function a_(i,e){function t(){let P=!1,te=new bt,H=null,oe=new bt(0,0,0,0);return{setMask:function(Z){H!==Z&&!P&&(i.colorMask(Z,Z,Z,Z),H=Z)},setLocked:function(Z){P=Z},setClear:function(Z,pe,Te,Le,ae){ae===!0&&(Z*=Le,pe*=Le,Te*=Le),te.set(Z,pe,Te,Le),oe.equals(te)===!1&&(i.clearColor(Z,pe,Te,Le),oe.copy(te))},reset:function(){P=!1,H=null,oe.set(-1,0,0,0)}}}function n(){let P=!1,te=!1,H=null,oe=null,Z=null;return{setReversed:function(pe){if(te!==pe){let Te=e.get("EXT_clip_control");pe?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),te=pe;let Le=Z;Z=null,this.setClear(Le)}},getReversed:function(){return te},setTest:function(pe){pe?de(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(pe){H!==pe&&!P&&(i.depthMask(pe),H=pe)},setFunc:function(pe){if(te&&(pe=Xh[pe]),oe!==pe){switch(pe){case Qr:i.depthFunc(i.NEVER);break;case jr:i.depthFunc(i.ALWAYS);break;case ea:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case ta:i.depthFunc(i.EQUAL);break;case na:i.depthFunc(i.GEQUAL);break;case ia:i.depthFunc(i.GREATER);break;case sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=pe}},setLocked:function(pe){P=pe},setClear:function(pe){Z!==pe&&(Z=pe,te&&(pe=1-pe),i.clearDepth(pe))},reset:function(){P=!1,H=null,oe=null,Z=null,te=!1}}}function s(){let P=!1,te=null,H=null,oe=null,Z=null,pe=null,Te=null,Le=null,ae=null;return{setTest:function(Be){P||(Be?de(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(Be){te!==Be&&!P&&(i.stencilMask(Be),te=Be)},setFunc:function(Be,je,be){(H!==Be||oe!==je||Z!==be)&&(i.stencilFunc(Be,je,be),H=Be,oe=je,Z=be)},setOp:function(Be,je,be){(pe!==Be||Te!==je||Le!==be)&&(i.stencilOp(Be,je,be),pe=Be,Te=je,Le=be)},setLocked:function(Be){P=Be},setClear:function(Be){ae!==Be&&(i.clearStencil(Be),ae=Be)},reset:function(){P=!1,te=null,H=null,oe=null,Z=null,pe=null,Te=null,Le=null,ae=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],x=null,m=!1,p=null,v=null,w=null,M=null,E=null,T=null,_=null,b=new et(0,0,0),D=0,C=!1,U=null,O=null,X=null,R=null,k=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ie=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=ie>=1):q.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=ie>=2);let B=null,ee={},me=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),K=new bt().fromArray(me),ce=new bt().fromArray(Me);function xe(P,te,H,oe){let Z=new Uint8Array(4),pe=i.createTexture();i.bindTexture(P,pe),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<H;Te++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,Z):i.texImage2D(te+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Z);return pe}let Ce={};Ce[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(ns),_e(!1),re(Sl),de(i.CULL_FACE),ue(Di);function de(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ee(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Je(P,te){return d[P]!==te?(i.bindFramebuffer(P,te),d[P]=te,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=te),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Re(P,te){let H=g,oe=!1;if(P){H=f.get(te),H===void 0&&(H=[],f.set(te,H));let Z=P.textures;if(H.length!==Z.length||H[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Te=Z.length;pe<Te;pe++)H[pe]=i.COLOR_ATTACHMENT0+pe;H.length=Z.length,oe=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,oe=!0);oe&&i.drawBuffers(H)}function He(P){return x!==P?(i.useProgram(P),x=P,!0):!1}let Oe={[Ni]:i.FUNC_ADD,[fh]:i.FUNC_SUBTRACT,[ph]:i.FUNC_REVERSE_SUBTRACT};Oe[mh]=i.MIN,Oe[gh]=i.MAX;let ne={[_h]:i.ZERO,[xh]:i.ONE,[yh]:i.SRC_COLOR,[Tl]:i.SRC_ALPHA,[Th]:i.SRC_ALPHA_SATURATE,[bh]:i.DST_COLOR,[Sh]:i.DST_ALPHA,[vh]:i.ONE_MINUS_SRC_COLOR,[Al]:i.ONE_MINUS_SRC_ALPHA,[wh]:i.ONE_MINUS_DST_COLOR,[Mh]:i.ONE_MINUS_DST_ALPHA,[Ah]:i.CONSTANT_COLOR,[Eh]:i.ONE_MINUS_CONSTANT_COLOR,[Ch]:i.CONSTANT_ALPHA,[Rh]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(P,te,H,oe,Z,pe,Te,Le,ae,Be){if(P===Di){m===!0&&(Ee(i.BLEND),m=!1);return}if(m===!1&&(de(i.BLEND),m=!0),P!==dh){if(P!==p||Be!==C){if((v!==Ni||E!==Ni)&&(i.blendEquation(i.FUNC_ADD),v=Ni,E=Ni),Be)switch(P){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ml:i.blendFunc(i.ONE,i.ONE);break;case bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",P);break}else switch(P){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ml:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bl:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wl:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",P);break}w=null,M=null,T=null,_=null,b.set(0,0,0),D=0,p=P,C=Be}return}Z=Z||te,pe=pe||H,Te=Te||oe,(te!==v||Z!==E)&&(i.blendEquationSeparate(Oe[te],Oe[Z]),v=te,E=Z),(H!==w||oe!==M||pe!==T||Te!==_)&&(i.blendFuncSeparate(ne[H],ne[oe],ne[pe],ne[Te]),w=H,M=oe,T=pe,_=Te),(Le.equals(b)===!1||ae!==D)&&(i.blendColor(Le.r,Le.g,Le.b,ae),b.copy(Le),D=ae),p=P,C=!1}function he(P,te){P.side===sn?Ee(i.CULL_FACE):de(i.CULL_FACE);let H=P.side===nn;te&&(H=!H),_e(H),P.blending===ps&&P.transparent===!1?ue(Di):ue(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let oe=P.stencilWrite;o.setTest(oe),oe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Pe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(P){U!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),U=P)}function re(P){P!==ch?(de(i.CULL_FACE),P!==O&&(P===Sl?i.cullFace(i.BACK):P===hh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),O=P}function Ge(P){P!==X&&(V&&i.lineWidth(P),X=P)}function Pe(P,te,H){P?(de(i.POLYGON_OFFSET_FILL),(R!==te||k!==H)&&(R=te,k=H,a.getReversed()&&(te=-te,H=-H),i.polygonOffset(te,H))):Ee(i.POLYGON_OFFSET_FILL)}function Ye(P){P?de(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function Ze(P){P===void 0&&(P=i.TEXTURE0+Y-1),B!==P&&(i.activeTexture(P),B=P)}function ke(P,te,H){H===void 0&&(B===null?H=i.TEXTURE0+Y-1:H=B);let oe=ee[H];oe===void 0&&(oe={type:void 0,texture:void 0},ee[H]=oe),(oe.type!==P||oe.texture!==te)&&(B!==H&&(i.activeTexture(H),B=H),i.bindTexture(P,te||Ce[P]),oe.type=P,oe.texture=te)}function L(){let P=ee[B];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Mt(){try{i.compressedTexImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function Qe(){try{i.compressedTexImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function at(){try{i.texSubImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function ge(){try{i.texSubImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function mt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function We(){try{i.texStorage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function A(){try{i.texStorage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function y(){try{i.texImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function z(){try{i.texImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function le(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function I(P,te){u[P]!==te&&(i.pixelStorei(P,te),u[P]=te)}function Q(P){K.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function se(P){ce.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ce.copy(P))}function $(P,te){let H=c.get(te);H===void 0&&(H=new WeakMap,c.set(te,H));let oe=H.get(P);oe===void 0&&(oe=i.getUniformBlockIndex(te,P.name),i.uniformBlockBinding(te,oe,oe),H.set(P,oe))}function j(P,te,H){let Z=c.get(te).get(P);l[Z]!==H&&(i.bindBufferBase(i.UNIFORM_BUFFER,Z,H),l[Z]=H)}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},B=null,ee={},d={},l={},f=new WeakMap,g=[],x=null,m=!1,p=null,v=null,w=null,M=null,E=null,T=null,_=null,b=new et(0,0,0),D=0,C=!1,U=null,O=null,X=null,R=null,k=null,K.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:Ee,bindFramebuffer:Je,drawBuffers:Re,useProgram:He,setBlending:ue,setMaterial:he,setFlipSided:_e,setCullFace:re,setLineWidth:Ge,setPolygonOffset:Pe,setScissorTest:Ye,activeTexture:Ze,bindTexture:ke,unbindTexture:L,compressedTexImage2D:Mt,compressedTexImage3D:Qe,texImage2D:y,texImage3D:z,pixelStorei:I,getParameter:le,updateUBOMapping:$,uniformBlockBinding:j,texStorage2D:We,texStorage3D:A,texSubImage2D:at,texSubImage3D:ge,compressedTexSubImage2D:mt,compressedTexSubImage3D:Ne,scissor:Q,viewport:se,reset:fe}}function o_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,y){return m?new OffscreenCanvas(A,y):Os("canvas")}function v(A,y,z){let le=1,I=We(A);if((I.width>z||I.height>z)&&(le=z/Math.max(I.width,I.height)),le<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Q=Math.floor(le*I.width),se=Math.floor(le*I.height);d===void 0&&(d=p(Q,se));let $=y?p(Q,se):d;return $.width=Q,$.height=se,$.getContext("2d").drawImage(A,0,0,Q,se),Ve("WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+Q+"x"+se+")."),$}else return"data"in A&&Ve("WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),A;return A}function w(A){return A.generateMipmaps}function M(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,y,z,le,I,Q=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let se;le&&(se=e.get("EXT_texture_norm16"),se||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=y;if(y===i.RED&&(z===i.FLOAT&&($=i.R32F),z===i.HALF_FLOAT&&($=i.R16F),z===i.UNSIGNED_BYTE&&($=i.R8),z===i.UNSIGNED_SHORT&&se&&($=se.R16_EXT),z===i.SHORT&&se&&($=se.R16_SNORM_EXT)),y===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.R8UI),z===i.UNSIGNED_SHORT&&($=i.R16UI),z===i.UNSIGNED_INT&&($=i.R32UI),z===i.BYTE&&($=i.R8I),z===i.SHORT&&($=i.R16I),z===i.INT&&($=i.R32I)),y===i.RG&&(z===i.FLOAT&&($=i.RG32F),z===i.HALF_FLOAT&&($=i.RG16F),z===i.UNSIGNED_BYTE&&($=i.RG8),z===i.UNSIGNED_SHORT&&se&&($=se.RG16_EXT),z===i.SHORT&&se&&($=se.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RG8UI),z===i.UNSIGNED_SHORT&&($=i.RG16UI),z===i.UNSIGNED_INT&&($=i.RG32UI),z===i.BYTE&&($=i.RG8I),z===i.SHORT&&($=i.RG16I),z===i.INT&&($=i.RG32I)),y===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGB8UI),z===i.UNSIGNED_SHORT&&($=i.RGB16UI),z===i.UNSIGNED_INT&&($=i.RGB32UI),z===i.BYTE&&($=i.RGB8I),z===i.SHORT&&($=i.RGB16I),z===i.INT&&($=i.RGB32I)),y===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGBA8UI),z===i.UNSIGNED_SHORT&&($=i.RGBA16UI),z===i.UNSIGNED_INT&&($=i.RGBA32UI),z===i.BYTE&&($=i.RGBA8I),z===i.SHORT&&($=i.RGBA16I),z===i.INT&&($=i.RGBA32I)),y===i.RGB&&(z===i.UNSIGNED_SHORT&&se&&($=se.RGB16_EXT),z===i.SHORT&&se&&($=se.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),y===i.RGBA){let j=Q?Fs:rt.getTransfer(I);z===i.FLOAT&&($=i.RGBA32F),z===i.HALF_FLOAT&&($=i.RGBA16F),z===i.UNSIGNED_BYTE&&($=j===ht?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&se&&($=se.RGBA16_EXT),z===i.SHORT&&se&&($=se.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(A,y){let z;return A?y===null||y===bn||y===Fi?z=i.DEPTH24_STENCIL8:y===wn?z=i.DEPTH32F_STENCIL8:y===gs&&(z=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===bn||y===Fi?z=i.DEPTH_COMPONENT24:y===wn?z=i.DEPTH_COMPONENT32F:y===gs&&(z=i.DEPTH_COMPONENT16),z}function b(A,y){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ot&&A.minFilter!==jt?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function D(A){let y=new WeakRef(A);n.get(A).__ref=y,g.add(y),x.register(A,y,y)}function C(A){let y=n.get(A).__ref;y!==void 0&&(g.delete(y),x.unregister(y))}function U(A){X(A.target)}function O(A){R(A.target)}function X(A){A.removeEventListener("dispose",U),C(A),Y(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function R(A){A.removeEventListener("dispose",O),C(A),ie(A)}function k(){for(let A of g){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?R(y):X(y))}g.clear(),u.clear()}function Y(A){let y=n.get(A);if(y.__webglInit===void 0)return;let z=A.source,le=f.get(z);if(le){let I=le[y.__cacheKey];I.usedTimes--,I.usedTimes===0&&V(A),Object.keys(le).length===0&&f.delete(z)}n.remove(A)}function V(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let z=A.source,le=f.get(z);delete le[y.__cacheKey],a.memory.textures--}function ie(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A&&X(z),A.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(y.__webglFramebuffer[I]))for(let Q=0;Q<y.__webglFramebuffer[I].length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[I][Q]);else i.deleteFramebuffer(y.__webglFramebuffer[I]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[I])}else{if(Array.isArray(y.__webglFramebuffer))for(let I=0;I<y.__webglFramebuffer.length;I++)i.deleteFramebuffer(y.__webglFramebuffer[I]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let I=0;I<y.__webglColorRenderbuffer.length;I++)y.__webglColorRenderbuffer[I]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[I]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let le=A.textures;for(let I=0,Q=le.length;I<Q;I++){let se=n.get(le[I]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),a.memory.textures--),n.remove(le[I])}n.remove(A)}let q=0;function B(){q=0}function ee(){return q}function me(A){q=A}function Me(){let A=q;return A>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function K(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function ce(A,y){let z=n.get(A);if(A.isVideoTexture&&mt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let le=A.image;if(le===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{he(z,A,y);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+y)}function xe(A,y){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){he(z,A,y);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+y)}function Ce(A,y){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){he(z,A,y);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+y)}function de(A,y){let z=n.get(A);if(A.version>0&&z.__version!==A.version){_e(z,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+y)}let Ee={[ra]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[aa]:i.MIRRORED_REPEAT},Je={[Ot]:i.NEAREST,[Lh]:i.NEAREST_MIPMAP_NEAREST,[lr]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[za]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},Re={[Fh]:i.NEVER,[Xl]:i.ALWAYS,[Oh]:i.LESS,[Vl]:i.LEQUAL,[Bh]:i.EQUAL,[Wl]:i.GEQUAL,[zh]:i.GREATER,[kh]:i.NOTEQUAL};function He(A,y){if(y.type===wn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===jt||y.magFilter===za||y.magFilter===lr||y.magFilter===jn||y.minFilter===jt||y.minFilter===za||y.minFilter===lr||y.minFilter===jn)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Ee[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ee[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ee[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Je[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Je[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Re[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ot||y.minFilter!==lr&&y.minFilter!==jn||y.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Oe(A,y){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",U),D(y));let le=y.source,I=f.get(le);I===void 0&&(I={},f.set(le,I));let Q=K(y);if(Q!==A.__cacheKey){I[Q]===void 0&&(I[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),I[Q].usedTimes++;let se=I[A.__cacheKey];se!==void 0&&(I[A.__cacheKey].usedTimes--,se.usedTimes===0&&V(y)),A.__cacheKey=Q,A.__webglTexture=I[Q].texture}return z}function ne(A,y,z){return Math.floor(Math.floor(A/z)/y)}function ue(A,y,z,le){let Q=A.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,z,le,y.data);else{Q.sort((P,te)=>P.start-te.start);let se=0;for(let P=1;P<Q.length;P++){let te=Q[se],H=Q[P],oe=te.start+te.count,Z=ne(H.start,y.width,4),pe=ne(te.start,y.width,4);H.start<=oe+1&&Z===pe&&ne(H.start+H.count-1,y.width,4)===Z?te.count=Math.max(te.count,H.start+H.count-te.start):(++se,Q[se]=H)}Q.length=se+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let P=0,te=Q.length;P<te;P++){let H=Q[P],oe=Math.floor(H.start/4),Z=Math.ceil(H.count/4),pe=oe%y.width,Te=Math.floor(oe/y.width),Le=Z,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(i.TEXTURE_2D,0,pe,Te,Le,ae,z,le,y.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function he(A,y,z){let le=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(le=i.TEXTURE_3D);let I=Oe(A,y),Q=y.source;t.bindTexture(le,A.__webglTexture,i.TEXTURE0+z);let se=n.get(Q);if(Q.version!==se.__version||I===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ae=rt.getPrimaries(rt.workingColorSpace),Be=y.colorSpace===ti?null:rt.getPrimaries(y.colorSpace),je=y.colorSpace===ti||ae===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let j=v(y.image,!1,s.maxTextureSize);j=Ne(y,j);let fe=r.convert(y.format,y.colorSpace),P=r.convert(y.type),te=T(y.internalFormat,fe,P,y.normalized,y.colorSpace,y.isVideoTexture);He(le,y);let H,oe=y.mipmaps,Z=y.isVideoTexture!==!0,pe=se.__version===void 0||I===!0,Te=Q.dataReady,Le=b(y,j);if(y.isDepthTexture)te=_(y.format===ei,y.type),pe&&(Z?t.texStorage2D(i.TEXTURE_2D,1,te,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,te,j.width,j.height,0,fe,P,null));else if(y.isDataTexture)if(oe.length>0){Z&&pe&&t.texStorage2D(i.TEXTURE_2D,Le,te,oe[0].width,oe[0].height);for(let ae=0,Be=oe.length;ae<Be;ae++)H=oe[ae],Z?Te&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,H.width,H.height,fe,P,H.data):t.texImage2D(i.TEXTURE_2D,ae,te,H.width,H.height,0,fe,P,H.data);y.generateMipmaps=!1}else Z?(pe&&t.texStorage2D(i.TEXTURE_2D,Le,te,j.width,j.height),Te&&ue(y,j,fe,P)):t.texImage2D(i.TEXTURE_2D,0,te,j.width,j.height,0,fe,P,j.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Z&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,te,oe[0].width,oe[0].height,j.depth);for(let ae=0,Be=oe.length;ae<Be;ae++)if(H=oe[ae],y.format!==An)if(fe!==null)if(Z){if(Te)if(y.layerUpdates.size>0){let je=jl(H.width,H.height,y.format,y.type);for(let be of y.layerUpdates){let ft=H.data.subarray(be*je/H.data.BYTES_PER_ELEMENT,(be+1)*je/H.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,be,H.width,H.height,1,fe,ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,H.width,H.height,j.depth,fe,H.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,te,H.width,H.height,j.depth,0,H.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,H.width,H.height,j.depth,fe,P,H.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,te,H.width,H.height,j.depth,0,fe,P,H.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Z&&pe&&t.texStorage2D(i.TEXTURE_2D,Le,te,oe[0].width,oe[0].height);for(let ae=0,Be=oe.length;ae<Be;ae++)H=oe[ae],y.format!==An?fe!==null?Z?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,H.width,H.height,fe,H.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,te,H.width,H.height,0,H.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?Te&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,H.width,H.height,fe,P,H.data):t.texImage2D(i.TEXTURE_2D,ae,te,H.width,H.height,0,fe,P,H.data)}else if(y.isDataArrayTexture)if(Z){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,te,j.width,j.height,j.depth),Te)if(y.layerUpdates.size>0){let ae=jl(j.width,j.height,y.format,y.type);for(let Be of y.layerUpdates){let je=j.data.subarray(Be*ae/j.data.BYTES_PER_ELEMENT,(Be+1)*ae/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,j.width,j.height,1,fe,P,je)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,fe,P,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,j.width,j.height,j.depth,0,fe,P,j.data);else if(y.isData3DTexture)Z?(pe&&t.texStorage3D(i.TEXTURE_3D,Le,te,j.width,j.height,j.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,fe,P,j.data)):t.texImage3D(i.TEXTURE_3D,0,te,j.width,j.height,j.depth,0,fe,P,j.data);else if(y.isFramebufferTexture){if(pe)if(Z)t.texStorage2D(i.TEXTURE_2D,Le,te,j.width,j.height);else{let ae=j.width,Be=j.height;for(let je=0;je<Le;je++)t.texImage2D(i.TEXTURE_2D,je,te,ae,Be,0,fe,P,null),ae>>=1,Be>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let ae=i.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),j.parentNode!==ae){ae.appendChild(j),u.add(y),ae.onpaint=Be=>{let je=Be.changedElements;for(let be of u)je.includes(be.image)&&(be.needsUpdate=!0)},ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let je=i.RGBA,be=i.RGBA,ft=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,je,be,ft,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(Z&&pe){let ae=We(oe[0]);t.texStorage2D(i.TEXTURE_2D,Le,te,ae.width,ae.height)}for(let ae=0,Be=oe.length;ae<Be;ae++)H=oe[ae],Z?Te&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,fe,P,H):t.texImage2D(i.TEXTURE_2D,ae,te,fe,P,H);y.generateMipmaps=!1}else if(Z){if(pe){let ae=We(j);t.texStorage2D(i.TEXTURE_2D,Le,te,ae.width,ae.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,P,j)}else t.texImage2D(i.TEXTURE_2D,0,te,fe,P,j);w(y)&&y.mipmapsAutoUpdate===!0&&M(le),se.__version=Q.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function _e(A,y,z){if(y.image.length!==6)return;let le=Oe(A,y),I=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);let Q=n.get(I);if(I.version!==Q.__version||le===!0){t.activeTexture(i.TEXTURE0+z);let se=rt.getPrimaries(rt.workingColorSpace),$=y.colorSpace===ti?null:rt.getPrimaries(y.colorSpace),j=y.colorSpace===ti||se===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let fe=y.isCompressedTexture||y.image[0].isCompressedTexture,P=y.image[0]&&y.image[0].isDataTexture,te=[];for(let be=0;be<6;be++)!fe&&!P?te[be]=v(y.image[be],!0,s.maxCubemapSize):te[be]=P?y.image[be].image:y.image[be],te[be]=Ne(y,te[be]);let H=te[0],oe=r.convert(y.format,y.colorSpace),Z=r.convert(y.type),pe=T(y.internalFormat,oe,Z,y.normalized,y.colorSpace),Te=y.isVideoTexture!==!0,Le=Q.__version===void 0||le===!0,ae=I.dataReady,Be=b(y,H);He(i.TEXTURE_CUBE_MAP,y);let je;if(y.isDepthTexture){if(pe=_(y.format===ei,y.type),Le)if(Te)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,H.width,H.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,H.width,H.height,0,oe,Z,null)}else if(fe){Te&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,pe,H.width,H.height);for(let be=0;be<6;be++){je=te[be].mipmaps;for(let ft=0;ft<je.length;ft++){let Nt=je[ft];y.format!==An?oe!==null?Te?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ft,0,0,Nt.width,Nt.height,oe,Nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ft,pe,Nt.width,Nt.height,0,Nt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ft,0,0,Nt.width,Nt.height,oe,Z,Nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ft,pe,Nt.width,Nt.height,0,oe,Z,Nt.data)}}}else{if(je=y.mipmaps,Te&&Le){je.length>0&&Be++;let be=We(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,pe,be.width,be.height)}for(let be=0;be<6;be++)if(P){Te?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,te[be].width,te[be].height,oe,Z,te[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,te[be].width,te[be].height,0,oe,Z,te[be].data);for(let ft=0;ft<je.length;ft++){let ni=je[ft].image[be].image;Te?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ft+1,0,0,ni.width,ni.height,oe,Z,ni.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ft+1,pe,ni.width,ni.height,0,oe,Z,ni.data)}}else{Te?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,oe,Z,te[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,oe,Z,te[be]);for(let ft=0;ft<je.length;ft++){let Nt=je[ft];Te?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ft+1,0,0,oe,Z,Nt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ft+1,pe,oe,Z,Nt.image[be])}}}w(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Q.__version=I.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function re(A,y,z,le,I,Q){let se=r.convert(z.format,z.colorSpace),$=r.convert(z.type),j=T(z.internalFormat,se,$,z.normalized,z.colorSpace),fe=n.get(y),P=n.get(z);if(P.__renderTarget=y,!fe.__hasExternalTextures){let te=Math.max(1,y.width>>Q),H=Math.max(1,y.height>>Q);I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?t.texImage3D(I,Q,j,te,H,y.depth,0,se,$,null):t.texImage2D(I,Q,j,te,H,0,se,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ge(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,I,P.__webglTexture,0,at(y)):(I===i.TEXTURE_2D||I>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,I,P.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(A,y,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let le=y.depthTexture,I=le&&le.isDepthTexture?le.type:null,Q=_(y.stencilBuffer,I),se=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(y),Q,y.width,y.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(y),Q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Q,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,A)}else{let le=y.textures;for(let I=0;I<le.length;I++){let Q=le[I],se=r.convert(Q.format,Q.colorSpace),$=r.convert(Q.type),j=T(Q.internalFormat,se,$,Q.normalized,Q.colorSpace);ge(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(y),j,y.width,y.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(y),j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(A,y,z){let le=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let I=n.get(y.depthTexture);I.__renderTarget=y;let Q=le?y.depthTexture.image[0]:y.depthTexture.image;(!I.__webglTexture||Q.width!==y.width||Q.height!==y.height)&&(Q.width=y.width,Q.height=y.height,y.depthTexture.needsUpdate=!0),le?de(y.depthTexture,0):ce(y.depthTexture,0);let se=I.__webglTexture,$=at(y),j=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,fe=y.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===$n)ge(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,j,se,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,fe,j,se,0);else if(y.depthTexture.format===ei)ge(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,j,se,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,fe,j,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(A){let y=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let le=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),le){let I=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,le.removeEventListener("dispose",I)};le.addEventListener("dispose",I),y.__depthDisposeCallback=I}y.__boundDepthTexture=le}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let le=0;le<6;le++)Pe(y.__webglFramebuffer[le],A,le);else A.texture.mipmaps.length>0?Pe(y.__webglFramebuffer[0],A,0):Pe(y.__webglFramebuffer,A,0);else if(z){y.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[le]),y.__webglDepthbuffer[le]===void 0)y.__webglDepthbuffer[le]=i.createRenderbuffer(),Ge(y.__webglDepthbuffer[le],A,!1);else{let I=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,I,i.RENDERBUFFER,Q)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ge(y.__webglDepthbuffer,A,!1);else{let I=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,I,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(A,y,z){let le=n.get(A);y!==void 0&&re(le.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ye(A)}function ke(A){let y=A.texture,z=n.get(A),le=n.get(y);A.addEventListener("dispose",O),D(A);let I=A.textures,Q=A.isWebGLCubeRenderTarget===!0,se=I.length>1;if(se||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=y.version,a.memory.textures++),Q){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(y.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let j=0;j<y.mipmaps.length;j++)z.__webglFramebuffer[$][j]=i.createFramebuffer()}else z.__webglFramebuffer[$]=i.createFramebuffer()}else{if(y.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<y.mipmaps.length;$++)z.__webglFramebuffer[$]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(se)for(let $=0,j=I.length;$<j;$++){let fe=n.get(I[$]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ge(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<I.length;$++){let j=I[$];z.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let fe=r.convert(j.format,j.colorSpace),P=r.convert(j.type),te=T(j.internalFormat,fe,P,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),H=at(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,H,te,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,z.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),He(i.TEXTURE_CUBE_MAP,y);for(let $=0;$<6;$++)if(y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)re(z.__webglFramebuffer[$][j],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,j);else re(z.__webglFramebuffer[$],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);w(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(se){for(let $=0,j=I.length;$<j;$++){let fe=I[$],P=n.get(fe),te=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(te=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,P.__webglTexture),He(te,fe),re(z.__webglFramebuffer,A,fe,i.COLOR_ATTACHMENT0+$,te,0),w(fe)&&M(te)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,le.__webglTexture),He($,y),y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)re(z.__webglFramebuffer[j],A,y,i.COLOR_ATTACHMENT0,$,j);else re(z.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,$,0);w(y)?M($):y.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Ye(A)}function L(A){let y=A.textures;for(let z=0,le=y.length;z<le;z++){let I=y[z];if(w(I)&&I.mipmapsAutoUpdate===!0){let Q=E(A),se=n.get(I).__webglTexture;t.bindTexture(Q,se),M(Q),t.unbindTexture()}}}let Mt=[];function Qe(A){if(A.samples>0){if(ge(A)===!1){let y=A.textures,z=A.width,le=A.height,I=i.COLOR_BUFFER_BIT,Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=n.get(A),$=y.length>1;if($)for(let fe=0;fe<y.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let fe=0;fe<y.length;fe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(I|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(I|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);let P=n.get(y[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,z,le,0,0,z,le,I,i.NEAREST),l===!0&&(Mt.length=0,Mt.push(i.COLOR_ATTACHMENT0+fe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Mt.push(Q),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let fe=0;fe<y.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);let P=n.get(y[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function at(A){return Math.min(s.maxSamples,A.samples)}function ge(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function mt(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Ne(A,y){let z=A.colorSpace,le=A.format,I=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Us&&z!==ti&&(rt.getTransfer(z)===ht?(le!==An||I!==on)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",z)),y}function We(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Me,this.resetTextureUnits=B,this.getTextureUnits=ee,this.setTextureUnits=me,this.setTexture2D=ce,this.setTexture2DArray=xe,this.setTexture3D=Ce,this.setTextureCube=de,this.rebindTextures=Ze,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ge,this.dispose=k}function l_(i,e){function t(n,s=ti){let r,a=rt.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===Ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fl)return i.BYTE;if(n===Ol)return i.SHORT;if(n===gs)return i.UNSIGNED_SHORT;if(n===ka)return i.INT;if(n===bn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===kl)return i.ALPHA;if(n===Hl)return i.RGB;if(n===An)return i.RGBA;if(n===$n)return i.DEPTH_COMPONENT;if(n===ei)return i.DEPTH_STENCIL;if(n===Gl)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===gi)return i.RG;if(n===Wa)return i.RG_INTEGER;if(n===Xa)return i.RGBA_INTEGER;if(n===cr||n===hr||n===ur||n===dr)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Ya||n===qa||n===Ja)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Za||n===Ka||n===Qa||n===ja||n===eo||n===fr||n===to)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Za||n===Ka)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qa)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ja)return r.COMPRESSED_R11_EAC;if(n===eo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fr)return r.COMPRESSED_RG11_EAC;if(n===to)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===no)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===io)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ro)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ao)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===co)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ho)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===po)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===go)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_o||n===xo||n===yo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_o)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vo||n===So||n===pr||n===Mo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h_=`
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

}`,fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dn({vertexShader:c_,fragmentShader:h_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pc=class extends In{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new fc,p={},v=t.getContextAttributes(),w=null,M=null,E=[],T=[],_=new Se,b=null,D=null,C=new Kt;C.viewport=new bt;let U=new Kt;U.viewport=new bt;let O=[C,U],X=new Ua,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ce=E[K];return ce===void 0&&(ce=new as,E[K]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(K){let ce=E[K];return ce===void 0&&(ce=new as,E[K]=ce),ce.getGripSpace()},this.getHand=function(K){let ce=E[K];return ce===void 0&&(ce=new as,E[K]=ce),ce.getHandSpace()};function Y(K){let ce=T.indexOf(K.inputSource);if(ce===-1)return;let xe=E[ce];xe!==void 0&&(xe.update(K.inputSource,K.frame,c||a),xe.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ie);for(let K=0;K<E.length;K++){let ce=T[K];ce!==null&&(T[K]=null,E[K].disconnect(ce))}R=null,k=null,m.reset();for(let K in p)delete p[K];if(e.setRenderTarget(w),f=null,d=null,u=null,s=null,M=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),D!==null){let K=D.camera;K.fov=D.fov,K.zoom=D.zoom,K.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ie),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ce=null,de=null;v.depth&&(de=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=v.stencil?ei:$n,Ce=v.stencil?Fi:bn);let Ee={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ee),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new hn(d.textureWidth,d.textureHeight,{format:An,type:on,depthTexture:new Jn(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new hn(f.framebufferWidth,f.framebufferHeight,{format:An,type:on,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(K){for(let ce=0;ce<K.removed.length;ce++){let xe=K.removed[ce],Ce=T.indexOf(xe);Ce>=0&&(T[Ce]=null,E[Ce].disconnect(xe))}for(let ce=0;ce<K.added.length;ce++){let xe=K.added[ce],Ce=T.indexOf(xe);if(Ce===-1){for(let Ee=0;Ee<E.length;Ee++)if(Ee>=T.length){T.push(xe),Ce=Ee;break}else if(T[Ee]===null){T[Ee]=xe,Ce=Ee;break}if(Ce===-1)break}let de=E[Ce];de&&de.connect(xe)}}function q(K,ce){ce===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ce.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ce=K.near,xe=K.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),X.near=U.near=C.near=ce,X.far=U.far=C.far=xe,(R!==X.near||k!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),R=X.near,k=X.far),X.layers.mask=K.layers.mask|6,C.layers.mask=X.layers.mask&-5,U.layers.mask=X.layers.mask&-3;let Ce=K.parent,de=X.cameras;q(X,Ce);for(let Ee=0;Ee<de.length;Ee++)q(de[Ee],Ce);X.projectionMatrix.copy(C.projectionMatrix),X.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&K.isPerspectiveCamera&&(D={camera:K,fov:K.fov,zoom:K.zoom}),B(K,X,Ce)};function B(K,ce,xe){xe===null?K.matrix.copy(ce.matrixWorld):(K.matrix.copy(xe.matrixWorld),K.matrix.invert(),K.matrix.multiply(ce.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ce.projectionMatrix),K.projectionMatrixInverse.copy(ce.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=la*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(K){return p[K]};let ee=null;function me(K,ce){if(h=ce.getViewerPose(c||a),g=ce,h!==null){let xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ce=!1;xe.length!==X.cameras.length&&(X.cameras.length=0,Ce=!0);for(let Re=0;Re<xe.length;Re++){let He=xe[Re],Oe=null;if(f!==null)Oe=f.getViewport(He);else{let ue=u.getViewSubImage(d,He);Oe=ue.viewport,Re===0&&(e.setRenderTargetTextures(M,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(M))}let ne=O[Re];ne===void 0&&(ne=new Kt,ne.layers.enable(Re),ne.viewport=new bt,O[Re]=ne),ne.matrix.fromArray(He.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(He.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Re===0&&(X.matrix.copy(ne.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ce===!0&&X.cameras.push(ne)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Re=u.getDepthInformation(xe[0]);Re&&Re.isValid&&Re.texture&&m.init(Re,s.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Re=0;Re<xe.length;Re++){let He=xe[Re].camera;if(He){let Oe=p[He];Oe||(Oe=new Xs,p[He]=Oe);let ne=u.getCameraImage(He);Oe.sourceTexture=ne}}}}for(let xe=0;xe<E.length;xe++){let Ce=T[xe],de=E[xe];Ce!==null&&de!==void 0&&de.update(Ce,ce,c||a)}ee&&ee(K,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let Me=new Mu;Me.setAnimationLoop(me),this.setAnimationLoop=function(K){ee=K},this.dispose=function(){}}},u_=new vt,Lu=new qe;Lu.set(-1,0,0,0,1,0,0,0,1);function d_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,w,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),w=v.envMap,M=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(u_.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Lu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f_(i,e,t,n){let s={},r={};function a(v,w){let M=w.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,w){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let E=w.program;n.updateUBOMapping(v,E);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let w=i.createBuffer(),M=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],M=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,_=M.length;T<_;T++){let b=M[T];if(Array.isArray(b))for(let D=0,C=b.length;D<C;D++)h(b[D],T,D,E);else h(b,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,M,E){if(d(v,w,M,E)===!0){let T=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let D=0;D<_.length;D++){let C=_[D],U=x(C,!0);u(C,v.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function u(v,w,M){typeof v=="number"||typeof v=="boolean"?w[M]=v:v.isMatrix3?(w[M]=v.elements[0],w[M+1]=v.elements[1],w[M+2]=v.elements[2],w[M+3]=0,w[M+4]=v.elements[3],w[M+5]=v.elements[4],w[M+6]=v.elements[5],w[M+7]=0,w[M+8]=v.elements[6],w[M+9]=v.elements[7],w[M+10]=v.elements[8],w[M+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-M),M):v.toArray(w,M)}function d(v,w,M,E){let T=v.value,_=w+"_"+M;if(Array.isArray(T)){E[_]===void 0&&(E[_]=[]);let b=E[_],D=!1;for(let C=0;C<T.length;C++)f(T[C],b,C)===!0&&(D=!0);return D}return f(T,E,_)}function f(v,w,M){if(w[M]===void 0)return typeof v=="number"||typeof v=="boolean"?w[M]=v:ArrayBuffer.isView(v)?w[M]=v.slice():w[M]=v.clone(),!0;{let E=w[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return w[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function g(v){let w=v.uniforms,M=0,E=16;for(let _=0,b=w.length;_<b;_++){let D=Array.isArray(w[_])?w[_]:[w[_]];for(let C=0,U=D.length;C<U;C++){let O=D[C],X=Array.isArray(O.value)?O.value:[O.value],R=Array.isArray(w[_])||Array.isArray(O.value),k=M;for(let V=0,ie=X.length;V<ie;V++){let q=X[V],B=x(q,R),ee=M%E,me=ee%B.boundary,Me=ee+me;M+=me,Me!==0&&E-Me<B.storage&&(M+=E-Me),V===0&&(k=M),M+=B.storage}let Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((M-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let T=M%E;return T>0&&(M+=E-T),v.__size=M,v.__cache={},this}function x(v,w){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let w=v.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var p_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fn=null;function m_(){return Fn===null&&(Fn=new pa(p_,16,16,gi,Tn),Fn.name="DFG_LUT",Fn.minFilter=jt,Fn.magFilter=jt,Fn.wrapS=Rn,Fn.wrapT=Rn,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}var ys=class{constructor(e={}){let{canvas:t=Gh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=on}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=f,m=new Set([Xa,Wa,Va]),p=new Set([on,bn,gs,Fi,Ha,Ga]),v=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},E=null,T=null,_=[],b=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,O=null,X=null,R=null,k=null;this._outputColorSpace=Gt;let Y=0,V=0,ie=null,q=-1,B=null,ee=new bt,me=new bt,Me=null,K=new et(0),ce=0,xe=t.width,Ce=t.height,de=1,Ee=null,Je=null,Re=new bt(0,0,xe,Ce),He=new bt(0,0,xe,Ce),Oe=!1,ne=new ui,ue=new ma,he=!1,_e=!1,re=new vt,Ge=new F,Pe=new bt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function ke(){return ie===null?de:1}let L=n;function Mt(S,N){return t.getContext(S,N)}let Qe,at,ge,mt,Ne,We,A,y,z,le,I,Q,se,$,j,fe,P,te,H,oe,Z,pe,Te;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",be,!1),L===null){let N="webgl2";if(L=Mt(N,S),L===null)throw Mt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(S){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Xe("WebGLRenderer: "+S.message),S}function Le(){Qe=new A0(L),Qe.init(),Z=new l_(L,Qe),at=new m0(L,Qe,e,Z),ge=new a_(L,Qe),at.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),X=L.createFramebuffer(),R=L.createFramebuffer(),k=L.createFramebuffer(),mt=new R0(L),Ne=new $g,We=new o_(L,Qe,ge,Ne,at,Z,mt),A=new T0(C),y=new If(L),pe=new f0(L,y),z=new E0(L,y,mt,pe),le=new I0(L,z,y,pe,mt),te=new P0(L,at,We),j=new g0(Ne),I=new Xg(C,A,Qe,at,pe,j),Q=new d_(C,Ne),se=new qg,$=new e_(Qe),P=new d0(C,A,ge,le,g,l),fe=new r_(C,le,at),Te=new f_(L,mt,at,ge),H=new p0(L,Qe,mt),oe=new C0(L,Qe,mt),mt.programs=I.programs,C.capabilities=at,C.extensions=Qe,C.properties=Ne,C.renderLists=se,C.shadowMap=fe,C.state=ge,C.info=mt}x!==on&&(D=new D0(x,t.width,t.height,o,s,r));let ae=new pc(C,L);this.xr=ae,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=Qe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Qe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(S){S!==void 0&&(de=S,this.setSize(xe,Ce,!1))},this.getSize=function(S){return S.set(xe,Ce)},this.setSize=function(S,N,J=!0){if(ae.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=S,Ce=N,t.width=Math.floor(S*de),t.height=Math.floor(N*de),J===!0&&(t.style.width=S+"px",t.style.height=N+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(xe*de,Ce*de).floor()},this.setDrawingBufferSize=function(S,N,J){xe=S,Ce=N,de=J,t.width=Math.floor(S*J),t.height=Math.floor(N*J),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(x===on){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ee)},this.getViewport=function(S){return S.copy(Re)},this.setViewport=function(S,N,J,G){S.isVector4?Re.set(S.x,S.y,S.z,S.w):Re.set(S,N,J,G),ge.viewport(ee.copy(Re).multiplyScalar(ke()).round())},this.getScissor=function(S){return S.copy(He)},this.setScissor=function(S,N,J,G){S.isVector4?He.set(S.x,S.y,S.z,S.w):He.set(S,N,J,G),ge.scissor(me.copy(He).multiplyScalar(ke()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(S){ge.setScissorTest(Oe=S)},this.setOpaqueSort=function(S){Ee=S},this.setTransparentSort=function(S){Je=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,J=!0){let G=0;if(S){let W=!1;if(ie!==null){let ve=ie.texture.format;W=m.has(ve)}if(W){let ve=ie.texture.type,De=p.has(ve),ye=P.getClearColor(),Ae=P.getClearAlpha(),ze=ye.r,Ke=ye.g,it=ye.b;De?(v[0]=ze,v[1]=Ke,v[2]=it,v[3]=Ae,L.clearBufferuiv(L.COLOR,0,v)):(w[0]=ze,w[1]=Ke,w[2]=it,w[3]=Ae,L.clearBufferiv(L.COLOR,0,w))}else G|=L.COLOR_BUFFER_BIT}N&&(G|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),O=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",be,!1),P.dispose(),se.dispose(),$.dispose(),We.dispose(),Ne.dispose(),A.dispose(),le.dispose(),z.dispose(),pe.dispose(),Te.dispose(),I.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",wc),ae.removeEventListener("sessionend",Tc),_i.stop()};function Be(S){S.preventDefault(),Yl("WebGLRenderer: Context Lost."),U=!0}function je(){Yl("WebGLRenderer: Context Restored."),U=!1;let S=mt.autoReset,N=fe.enabled,J=fe.autoUpdate,G=fe.needsUpdate,W=fe.type;Le(),mt.autoReset=S,fe.enabled=N,fe.autoUpdate=J,fe.needsUpdate=G,fe.type=W}function be(S){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ft(S){let N=S.target;N.removeEventListener("dispose",ft),Nt(N)}function Nt(S){ni(S),Ne.remove(S)}function ni(S){let N=Ne.get(S).programs;N!==void 0&&(N.forEach(function(J){I.releaseProgram(J)}),S.isShaderMaterial&&I.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,J,G,W,ve){N===null&&(N=Ye);let De=W.isMesh&&W.matrixWorld.determinantAffine()<0,ye=_d(S,N,J,G,W);ge.setMaterial(G,De);let Ae=J.index,ze=1;if(G.wireframe===!0){if(Ae=z.getWireframeAttribute(J),Ae===void 0)return;ze=2}let Ke=J.drawRange,it=J.attributes.position,Ue=Ke.start*ze,st=(Ke.start+Ke.count)*ze;ve!==null&&(Ue=Math.max(Ue,ve.start*ze),st=Math.min(st,(ve.start+ve.count)*ze)),Ae!==null?(Ue=Math.max(Ue,0),st=Math.min(st,Ae.count)):it!=null&&(Ue=Math.max(Ue,0),st=Math.min(st,it.count));let Ct=st-Ue;if(Ct<0||Ct===1/0)return;pe.setup(W,G,ye,J,Ae);let _t,gt=H;if(Ae!==null&&(_t=y.get(Ae),gt=oe,gt.setIndex(_t)),W.isMesh)G.wireframe===!0?(ge.setLineWidth(G.wireframeLinewidth*ke()),gt.setMode(L.LINES)):gt.setMode(L.TRIANGLES);else if(W.isLine){let Vt=G.linewidth;Vt===void 0&&(Vt=1),ge.setLineWidth(Vt*ke()),W.isLineSegments?gt.setMode(L.LINES):W.isLineLoop?gt.setMode(L.LINE_LOOP):gt.setMode(L.LINE_STRIP)}else W.isPoints?gt.setMode(L.POINTS):W.isSprite&&gt.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))gt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Vt=W._multiDrawStarts,Fe=W._multiDrawCounts,Zt=W._multiDrawCount,ct=Ae?y.get(Ae).bytesPerElement:1,xi=Ne.get(G).currentProgram.getUniforms();for(let Wt=0;Wt<Zt;Wt++)xi.setValue(L,"_gl_DrawID",Wt),gt.render(Vt[Wt]/ct,Fe[Wt])}else if(W.isInstancedMesh)gt.renderInstances(Ue,Ct,W.count);else if(J.isInstancedBufferGeometry){let Vt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Fe=Math.min(J.instanceCount,Vt);gt.renderInstances(Ue,Ct,Fe)}else gt.render(Ue,Ct)};function bc(S,N,J,G){O!==null&&S.isNodeMaterial&&O.setObject(G,S),he===!0&&j.setState(S,J,!1),S.transparent===!0&&S.side===sn&&S.forceSinglePass===!1?(S.side=nn,S.needsUpdate=!0,Ts(S,N,G),S.side=mi,S.needsUpdate=!0,Ts(S,N,G),S.side=sn):Ts(S,N,G)}this.compile=function(S,N,J=null){J===null&&(J=S),O!==null&&O.renderStart(S,N,J),T=$.get(J),T.init(N),b.push(T),J.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),S!==J&&S.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),_e=this.localClippingEnabled,he=j.init(this.clippingPlanes,_e),he===!0&&j.setGlobalState(this.clippingPlanes,N),O!==null&&fe.render(T.state.shadowsArray,J,N);let G=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ve=W.material;if(ve)if(Array.isArray(ve))for(let De=0;De<ve.length;De++){let ye=ve[De];bc(ye,J,N,W),G.add(ye)}else bc(ve,J,N,W),G.add(ve)}),T=b.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(S,N,J=null){let G=this.compile(S,N,J);return new Promise(W=>{function ve(){if(G.forEach(function(De){let Ae=Ne.get(De).currentProgram;(Ae===void 0||Ae.isReady())&&G.delete(De)}),G.size===0){W(S);return}setTimeout(ve,10)}Qe.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Bo=null;function md(S){Bo&&Bo(S)}function wc(){_i.stop()}function Tc(){_i.start()}let _i=new Mu;_i.setAnimationLoop(md),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(S){Bo=S,ae.setAnimationLoop(S),S===null?_i.stop():_i.start()},ae.addEventListener("sessionstart",wc),ae.addEventListener("sessionend",Tc),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(S,N);let J=ae.enabled===!0&&ae.isPresenting===!0,G=D!==null&&(ie===null||J)&&D.begin(C,ie);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(N),N=ae.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,N,ie),T=$.get(S,b.length),T.init(N),T.state.textureUnits=We.getTextureUnits(),b.push(T),re.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ue.setFromArrayCamera(N):ne.setFromProjectionMatrix(re,mn,N.reversedDepth),_e=this.localClippingEnabled,he=j.init(this.clippingPlanes,_e),E=se.get(S,_.length),E.init(),_.push(E),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let De=C.xr.getDepthSensingMesh();De!==null&&zo(De,N,-1/0,C.sortObjects)}zo(S,N,0,C.sortObjects),E.finish(),O!==null&&O.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(Ee,Je),Ze=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Ze&&P.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),he===!0&&j.beginShadows();let W=T.state.shadowsArray;if(fe.render(W,S,N),he===!0&&j.endShadows(),(G&&D.hasRenderPass())===!1){let De=E.opaque,ye=E.transmissive;if(T.setupLights(),N.isArrayCamera){let Ae=N.cameras;if(ye.length>0)for(let ze=0,Ke=Ae.length;ze<Ke;ze++){let it=Ae[ze];Ec(De,ye,S,it)}Ze&&P.render(S);for(let ze=0,Ke=Ae.length;ze<Ke;ze++){let it=Ae[ze];Ac(E,S,it,it.viewport)}}else ye.length>0&&Ec(De,ye,S,N),Ze&&P.render(S),Ac(E,S,N)}ie!==null&&V===0&&(We.updateMultisampleRenderTarget(ie),We.updateRenderTargetMipmap(ie)),G&&D.end(C),S.isScene===!0&&S.onAfterRender(C,S,N),pe.resetDefaultState(),q=-1,B=null,b.pop(),b.length>0?(T=b[b.length-1],We.setTextureUnits(T.state.textureUnits),he===!0&&j.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,O!==null&&O.renderEnd()};function zo(S,N,J,G){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)J=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let De=N.isArrayCamera?ue:ne;if(!S.frustumCulled||S.intersectsFrustum(De)){G&&Pe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(re);let ye=le.update(S),Ae=S.material;Ae.visible&&E.push(S,ye,Ae,J,Pe.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let De=N.isArrayCamera?ue:ne;if(!S.frustumCulled||S.intersectsFrustum(De)){let ye=le.update(S),Ae=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pe.copy(S.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Pe.copy(ye.boundingSphere.center)),Pe.applyMatrix4(S.matrixWorld).applyMatrix4(re)),Array.isArray(Ae)){let ze=ye.groups;for(let Ke=0,it=ze.length;Ke<it;Ke++){let Ue=ze[Ke],st=Ae[Ue.materialIndex];st&&st.visible&&E.push(S,ye,st,J,Pe.z,Ue,N)}}else Ae.visible&&E.push(S,ye,Ae,J,Pe.z,null,N)}}}let ve=S.children;for(let De=0,ye=ve.length;De<ye;De++)zo(ve[De],N,J,G)}function Ac(S,N,J,G){let{opaque:W,transmissive:ve,transparent:De}=S;T.setupLightsView(J),he===!0&&j.setGlobalState(C.clippingPlanes,J),G&&ge.viewport(ee.copy(G)),W.length>0&&Ar(W,N,J),ve.length>0&&Ar(ve,N,J),De.length>0&&Ar(De,N,J),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Ec(S,N,J,G){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let Ue=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new hn(1,1,{generateMipmaps:!0,type:Ue?Tn:on,minFilter:jn,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let ve=T.state.transmissionRenderTarget[G.id],De=G.viewport||ee;ve.setSize(De.z*C.transmissionResolutionScale,De.w*C.transmissionResolutionScale);let ye=C.getRenderTarget(),Ae=C.getActiveCubeFace(),ze=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(K),ce=C.getClearAlpha(),ce<1&&C.setClearColor(16777215,.5),C.clear(),Ze&&P.render(J);let Ke=C.toneMapping;C.toneMapping=Un;let it=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),he===!0&&j.setGlobalState(C.clippingPlanes,G),Ar(S,J,G),We.updateMultisampleRenderTarget(ve),We.updateRenderTargetMipmap(ve),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let st=0,Ct=N.length;st<Ct;st++){let _t=N[st],{object:gt,geometry:Vt,material:Fe,group:Zt}=_t;if(Fe.side===sn&&gt.layers.test(G.layers)){let ct=Fe.side;Fe.side=nn,Fe.needsUpdate=!0,Cc(gt,J,G,Vt,Fe,Zt),Fe.side=ct,Fe.needsUpdate=!0,Ue=!0}}Ue===!0&&(We.updateMultisampleRenderTarget(ve),We.updateRenderTargetMipmap(ve))}C.setRenderTarget(ye,Ae,ze),C.setClearColor(K,ce),it!==void 0&&(G.viewport=it),C.toneMapping=Ke}function Ar(S,N,J){let G=N.isScene===!0?N.overrideMaterial:null;for(let W=0,ve=S.length;W<ve;W++){let De=S[W],{object:ye,geometry:Ae,group:ze}=De,Ke=De.material;Ke.allowOverride===!0&&G!==null&&(Ke=G),ye.layers.test(J.layers)&&Cc(ye,N,J,Ae,Ke,ze)}}function Cc(S,N,J,G,W,ve){O!==null&&W.isNodeMaterial&&O.setObject(S,W),S.onBeforeRender(C,N,J,G,W,ve),S.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(C,N,J,G,S,ve),W.transparent===!0&&W.side===sn&&W.forceSinglePass===!1?(W.side=nn,W.needsUpdate=!0,C.renderBufferDirect(J,N,G,W,S,ve),W.side=mi,W.needsUpdate=!0,C.renderBufferDirect(J,N,G,W,S,ve),W.side=sn):C.renderBufferDirect(J,N,G,W,S,ve),S.onAfterRender(C,N,J,G,W,ve)}function Rc(S){let N=0;for(let J of S)J.texture!==null&&N++;return N}function Ts(S,N,J){N.isScene!==!0&&(N=Ye);let G=Ne.get(S),W=T.state.lights,ve=T.state.shadowsArray,De=W.state.version,ye=I.getParameters(S,W.state,ve,N,J,T.state.lightProbeGridArray),Ae=I.getProgramCacheKey(ye),ze=G.programs;G.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Ke=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;G.envMap=A.get(S.envMap||G.environment,Ke),G.envMapRotation=G.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,ze===void 0&&(S.addEventListener("dispose",ft),ze=new Map,G.programs=ze,G.programVariants=new Map);let it=ze.get(Ae);if(it!==void 0){if(G.currentProgram===it&&G.lightsStateVersion===De)return Ic(S,ye),it}else ye.uniforms=I.getUniforms(S),O!==null&&S.isNodeMaterial&&O.build(S,J,ye),S.onBeforeCompile(ye,C),it=I.acquireProgram(ye,Ae),ze.set(Ae,it),G.uniforms=ye.uniforms;let Ue=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ue.clippingPlanes=j.uniform),Ic(S,ye),G.needsLights=yd(S),G.lightsStateVersion=De,G.needsLights&&(Ue.ambientLightColor.value=W.state.ambient,Ue.lightProbe.value=W.state.probe,Ue.sunLights.value=W.state.sun,Ue.sunLightShadows.value=W.state.sunShadow,Ue.directionalLights.value=W.state.directional,Ue.directionalLightShadows.value=W.state.directionalShadow,Ue.spotLights.value=W.state.spot,Ue.spotLightShadows.value=W.state.spotShadow,Ue.rectAreaLights.value=W.state.rectArea,Ue.ltc_1.value=W.state.rectAreaLTC1,Ue.ltc_2.value=W.state.rectAreaLTC2,Ue.pointLights.value=W.state.point,Ue.pointLightShadows.value=W.state.pointShadow,Ue.hemisphereLights.value=W.state.hemi,Ue.sunShadowMatrix.value=W.state.sunShadowMatrix,Ue.sunShadowCascade.value=W.state.sunShadowCascade,Ue.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ue.spotLightMatrix.value=W.state.spotLightMatrix,Ue.spotLightMap.value=W.state.spotLightMap,Ue.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=Rc(T.state.lightProbeGridArray),G.currentProgram=it,G.uniformsList=null,it}function gd(S,N,J,G,W){let ve=Ne.get(S),De=ve.currentProgram.id+","+G+","+W,ye=ve.programVariants.get(De);return ye===void 0?(ye=Ts(S,N,J),ve.programVariants.set(De,ye)):(ve.currentProgram=ye,ve.uniformsList=null,ve.outputColorSpace=G,ve.toneMapping=W),ye}function Pc(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=xs.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Ic(S,N){let J=Ne.get(S);J.outputColorSpace=N.outputColorSpace,J.batching=N.batching,J.batchingColor=N.batchingColor,J.instancing=N.instancing,J.instancingColor=N.instancingColor,J.instancingMorph=N.instancingMorph,J.skinning=N.skinning,J.morphTargets=N.morphTargets,J.morphNormals=N.morphNormals,J.morphColors=N.morphColors,J.morphTargetsCount=N.morphTargetsCount,J.numClippingPlanes=N.numClippingPlanes,J.numIntersection=N.numClipIntersection,J.vertexAlphas=N.vertexAlphas,J.vertexTangents=N.vertexTangents,J.toneMapping=N.toneMapping}function _d(S,N,J,G,W){N.isScene!==!0&&(N=Ye),We.resetTextureUnits();let ve=N.fog,De=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,ye=ie===null?C.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:rt.workingColorSpace,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,ze=A.get(G.envMap||De,Ae),Ke=G.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,it=!!J.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ue=!!J.morphAttributes.position,st=!!J.morphAttributes.normal,Ct=!!J.morphAttributes.color,_t=Un;G.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(_t=C.toneMapping);let gt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Vt=gt!==void 0?gt.length:0,Fe=Ne.get(G),Zt=T.state.lights;if(he===!0&&(_e===!0||S!==B)){let Tt=S===B&&G.id===q;j.setState(G,S,Tt)}let ct=!1,xi=!1;G.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Zt.state.version||W.isBatchedMesh&&Fe.batching===!1||!W.isBatchedMesh&&Fe.batching===!0||W.isBatchedMesh&&Fe.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Fe.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Fe.instancing===!1||!W.isInstancedMesh&&Fe.instancing===!0||W.isSkinnedMesh&&Fe.skinning===!1||!W.isSkinnedMesh&&Fe.skinning===!0||W.isInstancedMesh&&Fe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Fe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Fe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Fe.instancingMorph===!1&&W.morphTexture!==null||Fe.envMap!==ze||G.fog===!0&&Fe.fog!==ve||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==j.numPlanes||Fe.numIntersection!==j.numIntersection)||Fe.vertexAlphas!==Ke||Fe.vertexTangents!==it||Fe.morphTargets!==Ue||Fe.morphNormals!==st||Fe.morphColors!==Ct||Fe.morphTargetsCount!==Vt||Fe.numLightProbeGrids!==Rc(T.state.lightProbeGridArray)?ct=!0:(Fe.outputColorSpace!==ye||Fe.toneMapping!==_t)&&(xi=!0):(ct=!0,Fe.__version=G.version);let Wt=Fe.currentProgram;(ct===!0||xi===!0)&&(Wt=xi===!0?gd(G,N,W,ye,_t):Ts(G,N,W),O&&G.isNodeMaterial&&O.onUpdateProgram(G,Wt,Fe));let Er=!1,ii=!1,yi=!1,ot=Wt.getUniforms(),Ht=Fe.uniforms;if(ge.useProgram(Wt.program)&&(Er=!0,ii=!0,yi=!0),G.id!==q&&(q=G.id,ii=!0),Er||B!==S){ge.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ot.setValue(L,"projectionMatrix",S.projectionMatrix),ot.setValue(L,"viewMatrix",S.matrixWorldInverse);let Ut=ot.map.cameraPosition;Ut!==void 0&&Ut.setValue(L,Ge.setFromMatrixPosition(S.matrixWorld)),at.logarithmicDepthBuffer&&ot.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ot.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),B!==S&&(B=S,ii=!0,yi=!0)}if(Fe.needsLights&&(Zt.state.sunShadowMap.length>0&&ot.setValue(L,"sunShadowMap",Zt.state.sunShadowMap,We),Zt.state.directionalShadowMap.length>0&&ot.setValue(L,"directionalShadowMap",Zt.state.directionalShadowMap,We),Zt.state.spotShadowMap.length>0&&ot.setValue(L,"spotShadowMap",Zt.state.spotShadowMap,We),Zt.state.pointShadowMap.length>0&&ot.setValue(L,"pointShadowMap",Zt.state.pointShadowMap,We)),W.isSkinnedMesh){ot.setOptional(L,W,"bindMatrix"),ot.setOptional(L,W,"bindMatrixInverse");let Tt=W.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),ot.setValue(L,"boneTexture",Tt.boneTexture,We))}W.isBatchedMesh&&(ot.setOptional(L,W,"batchingTexture"),ot.setValue(L,"batchingTexture",W._matricesTexture,We),ot.setOptional(L,W,"batchingIdTexture"),ot.setValue(L,"batchingIdTexture",W._indirectTexture,We),ot.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&ot.setValue(L,"batchingColorTexture",W._colorsTexture,We));let _n=J.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&te.update(W,J,Wt),(ii||Fe.receiveShadow!==W.receiveShadow)&&(Fe.receiveShadow=W.receiveShadow,ot.setValue(L,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(Ht.envMapIntensity.value=N.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=m_()),ii){if(ot.setValue(L,"toneMappingExposure",C.toneMappingExposure),Fe.needsLights&&xd(Ht,yi),ve&&G.fog===!0&&Q.refreshFogUniforms(Ht,ve),Q.refreshMaterialUniforms(Ht,G,de,Ce,T.state.transmissionRenderTarget[S.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Tt=M,Ut=0;for(let zn of T.state.lightProbeGridArray)zn.texture!==null&&(Tt.textures[Ut]=zn.texture,Tt.min[Ut]=zn.boundingBox.min,Tt.max[Ut]=zn.boundingBox.max,Tt.resolution[Ut]=zn.resolution,Ut++);for(let zn in Tt)Tt[zn].length=Ut;Ht.probesSH.value=Tt.textures,Ht.probesMin.value=Tt.min,Ht.probesMax.value=Tt.max,Ht.probesResolution.value=Tt.resolution}xs.upload(L,Pc(Fe),Ht,We)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(xs.upload(L,Pc(Fe),Ht,We),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ot.setValue(L,"center",W.center),ot.setValue(L,"modelViewMatrix",W.modelViewMatrix),ot.setValue(L,"normalMatrix",W.normalMatrix),ot.setValue(L,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Tt=G.uniformsGroups;for(let Ut=0,zn=Tt.length;Ut<zn;Ut++){let Dc=Tt[Ut];Te.update(Dc,Wt),Te.bind(Dc,Wt)}}return Wt}function xd(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function yd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(S,N,J){let G=Ne.get(S);G.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ne.get(S.texture).__webglTexture=N,Ne.get(S.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:J,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let J=Ne.get(S);J.__webglFramebuffer=N,J.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,J=0){ie=S,Y=N,V=J;let G=null,W=!1,ve=!1;if(S){let ye=Ne.get(S);if(ye.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(L.FRAMEBUFFER,ye.__webglFramebuffer),ee.copy(S.viewport),me.copy(S.scissor),Me=S.scissorTest,ge.viewport(ee),ge.scissor(me),ge.setScissorTest(Me),q=-1;return}else if(ye.__webglFramebuffer===void 0)We.setupRenderTarget(S);else if(ye.__hasExternalTextures)We.rebindTextures(S,Ne.get(S.texture).__webglTexture,Ne.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ke=S.depthTexture;if(ye.__boundDepthTexture!==Ke){if(Ke!==null&&Ne.has(Ke)&&(S.width!==Ke.image.width||S.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(S)}}let Ae=S.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ve=!0);let ze=Ne.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ze[N])?G=ze[N][J]:G=ze[N],W=!0):S.samples>0&&We.useMultisampledRTT(S)===!1?G=Ne.get(S).__webglMultisampledFramebuffer:Array.isArray(ze)?G=ze[J]:G=ze,ee.copy(S.viewport),me.copy(S.scissor),Me=S.scissorTest}else ee.copy(Re).multiplyScalar(de).floor(),me.copy(He).multiplyScalar(de).floor(),Me=Oe;if(J!==0&&(G=X),ge.bindFramebuffer(L.FRAMEBUFFER,G)&&ge.drawBuffers(S,G),ge.viewport(ee),ge.scissor(me),ge.setScissorTest(Me),W){let ye=Ne.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,ye.__webglTexture,J)}else if(ve){let ye=N;for(let Ae=0;Ae<S.textures.length;Ae++){let ze=Ne.get(S.textures[Ae]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ae,ze.__webglTexture,J,ye)}}else if(S!==null&&J!==0){let ye=Ne.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ye.__webglTexture,J)}q=-1};function Lc(S){let N=Ne.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=at.textureFormatReadable(S.format),N.__typeReadable=at.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,J,G,W,ve,De,ye=0){if(!(S&&S.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ne.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){ge.bindFramebuffer(L.FRAMEBUFFER,Ae);try{let ze=S.textures[ye],Ke=ze.format,it=ze.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ye);let Ue=Lc(ze);if(Ue.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-G&&J>=0&&J<=S.height-W&&L.readPixels(N,J,G,W,Z.convert(Ke),Z.convert(it),ve)}finally{let ze=ie!==null?Ne.get(ie).__webglFramebuffer:null;ge.bindFramebuffer(L.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(S,N,J,G,W,ve,De,ye=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ne.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(N>=0&&N<=S.width-G&&J>=0&&J<=S.height-W){ge.bindFramebuffer(L.FRAMEBUFFER,Ae);let ze=S.textures[ye],Ke=ze.format,it=ze.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ye);let Ue=Lc(ze);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.bufferData(L.PIXEL_PACK_BUFFER,ve.byteLength,L.STREAM_READ),L.readPixels(N,J,G,W,Z.convert(Ke),Z.convert(it),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let Ct=ie!==null?Ne.get(ie).__webglFramebuffer:null;ge.bindFramebuffer(L.FRAMEBUFFER,Ct);let _t=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Wh(L,_t,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ve),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(st),L.deleteSync(_t),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,J=0){let G=Math.pow(2,-J),W=Math.floor(S.image.width*G),ve=Math.floor(S.image.height*G),De=N!==null?N.x:0,ye=N!==null?N.y:0;We.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,J,0,0,De,ye,W,ve),ge.unbindTexture()},this.copyTextureToTexture=function(S,N,J=null,G=null,W=0,ve=0){let De,ye,Ae,ze,Ke,it,Ue,st,Ct,_t=S.isCompressedTexture?S.mipmaps[ve]:S.image;if(J!==null)De=J.max.x-J.min.x,ye=J.max.y-J.min.y,Ae=J.isBox3?J.max.z-J.min.z:1,ze=J.min.x,Ke=J.min.y,it=J.isBox3?J.min.z:0;else{let ot=Math.pow(2,-W);De=Math.floor(_t.width*ot),ye=Math.floor(_t.height*ot),S.isDataArrayTexture?Ae=_t.depth:S.isData3DTexture?Ae=Math.floor(_t.depth*ot):Ae=1,ze=0,Ke=0,it=0}G!==null?(Ue=G.x,st=G.y,Ct=G.z):(Ue=0,st=0,Ct=0);let gt=Z.convert(N.format),Vt=Z.convert(N.type),Fe;N.isData3DTexture?(We.setTexture3D(N,0),Fe=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(We.setTexture2DArray(N,0),Fe=L.TEXTURE_2D_ARRAY):(We.setTexture2D(N,0),Fe=L.TEXTURE_2D),ge.activeTexture(L.TEXTURE0),ge.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),ge.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ge.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let Zt=ge.getParameter(L.UNPACK_ROW_LENGTH),ct=ge.getParameter(L.UNPACK_IMAGE_HEIGHT),xi=ge.getParameter(L.UNPACK_SKIP_PIXELS),Wt=ge.getParameter(L.UNPACK_SKIP_ROWS),Er=ge.getParameter(L.UNPACK_SKIP_IMAGES);ge.pixelStorei(L.UNPACK_ROW_LENGTH,_t.width),ge.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_t.height),ge.pixelStorei(L.UNPACK_SKIP_PIXELS,ze),ge.pixelStorei(L.UNPACK_SKIP_ROWS,Ke),ge.pixelStorei(L.UNPACK_SKIP_IMAGES,it);let ii=S.isDataArrayTexture||S.isData3DTexture,yi=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let ot=Ne.get(S),Ht=Ne.get(N),_n=Ne.get(ot.__renderTarget),Tt=Ne.get(Ht.__renderTarget);ge.bindFramebuffer(L.READ_FRAMEBUFFER,_n.__webglFramebuffer),ge.bindFramebuffer(L.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Ut=0;Ut<Ae;Ut++)ii&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ne.get(S).__webglTexture,W,it+Ut),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ne.get(N).__webglTexture,ve,Ct+Ut)),L.blitFramebuffer(ze,Ke,ze+De,Ke+ye,Ue,st,Ue+De,st+ye,L.DEPTH_BUFFER_BIT,L.NEAREST);ge.bindFramebuffer(L.READ_FRAMEBUFFER,null),ge.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||Ne.has(S)){let ot=Ne.get(S),Ht=Ne.get(N);ge.bindFramebuffer(L.READ_FRAMEBUFFER,R),ge.bindFramebuffer(L.DRAW_FRAMEBUFFER,k);for(let _n=0;_n<Ae;_n++)ii?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ot.__webglTexture,W,it+_n):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ot.__webglTexture,W),yi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ht.__webglTexture,ve,Ct+_n):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ht.__webglTexture,ve),W!==0?L.blitFramebuffer(ze,Ke,ze+De,Ke+ye,Ue,st,Ue+De,st+ye,L.COLOR_BUFFER_BIT,L.NEAREST):yi?L.copyTexSubImage3D(Fe,ve,Ue,st,Ct+_n,ze,Ke,De,ye):L.copyTexSubImage2D(Fe,ve,Ue,st,ze,Ke,De,ye);ge.bindFramebuffer(L.READ_FRAMEBUFFER,null),ge.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else yi?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(Fe,ve,Ue,st,Ct,De,ye,Ae,gt,Vt,_t.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Fe,ve,Ue,st,Ct,De,ye,Ae,gt,_t.data):L.texSubImage3D(Fe,ve,Ue,st,Ct,De,ye,Ae,gt,Vt,_t):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ve,Ue,st,De,ye,gt,Vt,_t.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ve,Ue,st,_t.width,_t.height,gt,_t.data):L.texSubImage2D(L.TEXTURE_2D,ve,Ue,st,De,ye,gt,Vt,_t);ge.pixelStorei(L.UNPACK_ROW_LENGTH,Zt),ge.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ct),ge.pixelStorei(L.UNPACK_SKIP_PIXELS,xi),ge.pixelStorei(L.UNPACK_SKIP_ROWS,Wt),ge.pixelStorei(L.UNPACK_SKIP_IMAGES,Er),ve===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&L.generateMipmap(Fe),ge.unbindTexture()},this.initRenderTarget=function(S){Ne.get(S).__webglFramebuffer===void 0&&We.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?We.setTextureCube(S,0):S.isData3DTexture?We.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?We.setTexture2DArray(S,0):We.setTexture2D(S,0),ge.unbindTexture()},this.resetState=function(){Y=0,V=0,ie=null,ge.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var ut=()=>globalThis.Logic,Bt=i=>/^H\d+[GYTPQR]$/.test(i),Ro=i=>!Bt(i)&&/[HD](~\d)?$/.test(i),g_={S:"\uC2A4\uD398\uC774\uB4DC",H:"\uD558\uD2B8",D:"\uB2E4\uC774\uC544",C:"\uD074\uB7FD"},__={S:"\u2660",H:"\u2665",D:"\u2666",C:"\u2663"},Du=i=>i.split("~")[0],dt=i=>{if(Bt(i))return`${ut().monthOf(i)}\uC6D4`;let e=Du(i);return`${g_[e.slice(-1)]} ${e.slice(0,-1)}`},Ie=i=>{if(Bt(i))return`${ut().monthOf(i)}\uC6D4`;let e=Du(i);return`${e.slice(0,-1)}${__[e.slice(-1)]}`};function Jt(i,e=[],t=7,n=""){let s=ut();return s.shuffle(s.fullDeck().filter(r=>!e.includes(r)),s.seeded(t)).slice(0,i).map(r=>r+n)}function zt(i,e=[],t=7){let n=ut();return n.shuffle(n.hwatuDeck().filter(s=>!e.includes(s)),n.seeded(t)).slice(0,i)}function yr(i){let e=i.start(),t={};Object.keys(i.piles).forEach(s=>{e[s]||(e[s]=[]),t[s]=0});let n={};return Object.entries(i.props?i.props():{}).forEach(([s,r])=>{n[s]={...x_,...r}}),{piles:e,tilt:t,face:{...i.startFace?i.startFace():{}},yaw:{},offset:{},free:i.startFree?i.startFree():{},props:n}}var x_={x:0,y:0,z:0,rx:0,ry:0,rz:0,s:1,vis:1},En=i=>({1:{rx:0,rz:0},6:{rx:Math.PI,rz:0},2:{rx:-Math.PI/2,rz:0},5:{rx:Math.PI/2,rz:0},3:{rx:0,rz:Math.PI/2},4:{rx:0,rz:-Math.PI/2}})[i];function vr(i){let e=(t,n)=>Math.abs(((t-n)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI)<1e-6;return[1,2,3,4,5,6].find(t=>e(i.rx,En(t).rx)&&e(i.rz,En(t).rz))}var _c=(i,e)=>Object.keys(i.piles).find(t=>i.piles[t].includes(e));function mc(i,e){let t=_c(i,e);return t&&i.piles[t].splice(i.piles[t].indexOf(e),1),delete i.free[e],t}var gc=i=>{let e=new Set;return i.filter(t=>e.has(t.id)?!1:e.add(t.id))};function Sr(i,e){switch(e.type){case"move":{let t=i.piles[e.from].splice(0,e.n);return t.forEach(n=>{i.yaw[n]=e.yaw||0,e.face!==void 0&&(i.face[n]=e.face)}),i.piles[e.to].unshift(...t),{dur:e.fast?600:e.n===1?950:1100,cards:t.map((n,s)=>({id:n,lift:e.fast?.2:.3,tiltZ:.2,delay:s*30}))}}case"pile":{let t=i.piles[e.from];return t.forEach(n=>{i.yaw[n]=e.yaw||0}),i.piles[e.to]=[...t,...i.piles[e.to]],i.piles[e.from]=[],{dur:1300,cards:t.map(n=>({id:n,lift:.4}))}}case"flip":{let t=i.piles[e.pile].splice(0,e.n);t.forEach(s=>{i.face[s]=!i.face[s]});let n=t.slice();return i.piles[e.pile].unshift(...t.reverse()),{dur:1300,pivot:"cards",delta:Math.PI,cards:n.map(s=>({id:s,lift:.36}))}}case"flipCard":return e.ids.forEach(t=>{i.face[t]=!i.face[t]}),{dur:1e3,cards:e.ids.map((t,n)=>({id:t,lift:.3,delay:n*(e.stagger??140)}))};case"insert":{let t=i.piles[e.pile],n=t.shift();return e.at==="bottom"?t.push(n):t.splice(e.at,0,n),{dur:e.fast?650:1600,cards:gc([{id:n,zArc:e.fast?.55:.75},...t.map(s=>({id:s}))])}}case"toBottom":{let t=i.piles[e.pile],n=t.splice(0,e.n);return t.push(...n),{dur:e.fast?650:1200,cards:gc([...n.map((s,r)=>({id:s,zArc:.9,delay:r*30})),...t.map(s=>({id:s}))])}}case"shift":return e.ids.forEach(t=>{let n=i.offset[t]||(i.offset[t]={dy:0,dz:0});n.dz+=e.dz||0,n.dy+=e.dy||0}),{dur:900,cards:e.ids.map(t=>({id:t}))};case"take":{let t=mc(i,e.id);i.yaw[e.id]=0;let n=i.piles[e.to];n.splice(e.at??0,0,e.id);let s=[...t?i.piles[t]:[],...n].map(r=>({id:r}));return{dur:1700,cards:gc([{id:e.id,lift:.3,slideOut:e.slideOut??.95},...s])}}case"collect":{let t=e.ids.slice();return t.forEach(n=>{mc(i,n),i.yaw[n]=0,e.face!==void 0&&(i.face[n]=e.face)}),i.piles[e.to].unshift(...t),{dur:900,cards:t.slice().reverse().map((n,s)=>({id:n,lift:.25,delay:s*(e.stagger??60)}))}}case"tilt":{let t=e.angle-i.tilt[e.pile];return i.tilt[e.pile]=e.angle,{dur:1400,pivot:e.pile,delta:t,cards:i.piles[e.pile].map(n=>({id:n}))}}case"riffle":{e.from.forEach(n=>{i.piles[n]=[]}),i.piles[e.to]=e.order.slice();let t=e.order.length;return{dur:520,cards:e.order.map((n,s)=>({id:n,lift:.14,delay:(t-1-s)*110}))}}case"place":return e.cards.forEach(t=>{mc(i,t.id),i.free[t.id]={x:t.x,y:t.y??.016/2,z:t.z,rotY:t.rotY||0},t.face!==void 0&&(i.face[t.id]=!!t.face)}),{dur:e.dur||900,cards:e.cards.map((t,n)=>({id:t.id,lift:e.lift??.25,delay:n*(e.stagger??120)}))};case"prop":{let t=Object.keys(e.set);return t.forEach(n=>{if(!i.props[n])throw new Error(`\uC5C6\uB294 \uC18C\uD488 ${n}`);Object.assign(i.props[n],e.set[n])}),{dur:e.dur||900,view:e.view,cards:[],props:t.map((n,s)=>({id:n,lift:e.lift??0,delay:s*(e.stagger??0)}))}}case"view":return{dur:1e3,view:e.name,cards:[]};default:return{dur:e.ms||1e3,cards:[]}}}function pt(i){let e=yr(i),t=[];return{s:e,events:t,add(n){return Sr(e,n),t.push(n),n}}}var Bn=(i,{x0:e,dx:t,z:n=0,face:s,y0:r=.016/2})=>i.map((a,o)=>({id:a,x:e+o*t,z:n,y:r+o*.016*.7,face:s})),Nu=(i,e,t=0)=>{let n=i/12*Math.PI*2-Math.PI/2;return{x:Math.cos(n)*e,z:t+Math.sin(n)*e}};var Mr=new F;function gn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Mr.copy(e),Mr[n]=0,Mr.normalize();let c=.5*a/(a+o),h=1-Mr.angleTo(i)/l;return Math.sign(Mr[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Bi=class i extends Mn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new F,m=.5/a;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[v+0]=gn(x,c,"z","y",r,n),f[v+1]=1-gn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[v+0]=1-gn(x,c,"z","y",r,n),f[v+1]=1-gn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[v+0]=1-gn(x,c,"x","z",r,e),f[v+1]=gn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-gn(x,c,"x","z",r,e),f[v+1]=1-gn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-gn(x,c,"x","y",r,e),f[v+1]=1-gn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[v+0]=gn(x,c,"x","y",r,e),f[v+1]=1-gn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var zi=(i,e)=>Object.assign(document.createElement("canvas"),{width:i,height:e}),St={coin:.011,die:.085,cup:.16,ball:.055,band:.012,note:.004,hand:.035,pencil:.018,clip:.003,bill:.002,rope:.014,cloth:.003,glass:.16};function Uu(i,e){let t=zi(256,256),n=t.getContext("2d"),s=e?["#976021","#ffe8a5","#d79b40","#fff0ad","#b27427"]:["#777980","#fefefa","#afb4be","#fffdf0","#9499a3"],r=n.createLinearGradient(24,20,240,230);s.forEach((a,o)=>r.addColorStop(o/4,a)),n.fillStyle=r,n.fillRect(0,0,256,256),n.translate(128,128),n.rotate(i==="t"?Math.PI/2:-Math.PI/2),n.strokeStyle=n.fillStyle=e?"#825018":"#515563";for(let a of[100,118,125])n.beginPath(),n.arc(0,0,a,0,Math.PI*2),n.lineWidth=a===118?5:2,n.stroke();for(let a=0;a<72;a++)n.fillRect(-1.6,104,3.2,8),n.rotate(Math.PI/36);if(n.shadowColor="#fff5d8",n.shadowOffsetY=3,i==="t")n.font="bold 97px Georgia,serif",n.textAlign="center",n.fillText(e?"500":"100",0,31);else{n.fill(new Path2D("M-46 56 Q-12 36 -22 15 C-67 -25 -33 -80 9 -63 Q42 -53 34 -21 L46 -4 L35 0 Q34 24 15 22 Q6 32 42 56 Z"));for(let a of[-1,1]){n.save(),n.scale(a,1);for(let o=0;o<9;o++)n.beginPath(),n.ellipse(76,-10,5,13,.45,0,Math.PI*2),n.fill(),n.rotate(.23);n.restore()}}return t}var y_={1:[[64,64]],2:[[34,34],[94,94]],3:[[34,34],[64,64],[94,94]],4:[[34,34],[94,34],[34,94],[94,94]],5:[[34,34],[94,34],[64,64],[34,94],[94,94]],6:[[34,30],[94,30],[34,64],[94,64],[34,98],[94,98]]};function v_(i){let e=zi(128,128),t=e.getContext("2d");return t.fillStyle="#fbf8f1",t.fillRect(0,0,128,128),t.fillStyle=i===1?"#c8263a":"#2b2320",y_[i].forEach(([n,s])=>{t.beginPath(),t.arc(n,s,i===1?17:12,0,Math.PI*2),t.fill()}),e}function S_(i,e,t){let n=zi(Math.min(2048,Math.round(384*e/t)),384),s=n.getContext("2d");s.fillStyle="#fbf5e4",s.fillRect(0,0,n.width,n.height),s.strokeStyle="#e4d8b8",s.lineWidth=8,s.strokeRect(4,4,n.width-8,n.height-8);let r=String(i).split(`
`);s.strokeStyle="#bb904e",s.lineWidth=3,s.strokeRect(13,13,n.width-26,n.height-26);for(let l of[14,n.width-14])for(let c of[14,n.height-14])s.fillStyle="#956b30",s.beginPath(),s.arc(l,c,8,0,Math.PI*2),s.fill();s.fillStyle="#182c29",s.textAlign="center",s.textBaseline="middle";let a=Math.min(239,280/r.length);s.font=`700 ${a}px "Gowun Batang", serif`;let o=Math.max(...r.map(l=>s.measureText(l).width));return o>n.width*.85&&(a*=n.width*.85/o),s.font=`700 ${a}px "Gowun Batang", serif`,r.forEach((l,c)=>s.fillText(l,n.width/2,n.height/2+(c-(r.length-1)/2)*a*1.15)),n}function M_(i="1000",e="#9fc3d8"){let t=zi(512,240),n=t.getContext("2d");n.fillStyle=e,n.fillRect(0,0,512,240),n.strokeStyle="#5f8aa3",n.lineWidth=8,n.strokeRect(8,8,496,224),n.fillStyle="rgba(255,255,255,0.4)",n.beginPath(),n.arc(370,120,64,0,Math.PI*2),n.fill(),n.strokeStyle="#28495388",n.lineWidth=1.4;for(let s=0;s<36;s++)n.beginPath(),n.ellipse(370,120,76,38,s*Math.PI/36,0,2*Math.PI),n.stroke();return n.strokeRect(17,17,478,206),n.fillStyle="#2b2f3a",n.font='700 72px "Gowun Batang", serif',n.fillText(i,60,146),t}function b_(i,e,t,n){let s=new Qt,r=new Qt;t==="L"&&(r.scale.x=-1),s.add(r);let a=new $e(new Bi(.284,.078,.3,4,.038),i);a.position.z=.016,r.add(a);let o=new $e(new Ei(.07,.096,5,12),i);o.rotation.x=Math.PI/2,o.position.z=.202,o.scale.z=.7,r.add(o);let l=new $e(new Bi(.184,.115,.069,3,.024),n({color:"#fff4d9"}));l.position.set(0,-.005,.225);let c=new $e(new Bi(.21,.13,.097,3,.026),n({color:"#1e2934"}));c.position.set(0,-.008,.295);let h=new $e(new Pi(.013,12,8),n({color:"#ffcc6b",metalness:.4,roughness:.26}));h.position.set(.061,.055,.283),r.add(l,c,h);let u=new $e(new Pi(.074,16,12),e);u.scale.set(1,.65,1.37),u.position.set(-.084,.002,.045),r.add(u);let d=[];for(let[x,m]of[.188,.21,.195,.154].entries()){let p=r,v=[];for(let[w,M]of[.46,.31,.23].entries()){let E=new Qt;w?E.position.z=-m*(w===1?.46:.31):E.position.set((x-1.5)*.068,.003,x===3?-.095:-.114),p.add(E);let T=new $e(new Ei(.033-w*.002-(x===3?.003:0),m*M,4,10),i);T.rotation.x=Math.PI/2,T.position.z=-m*M/2,E.add(T),v.push(E),p=E}d.push(v)}let f=new Qt;f.position.set(-.108,.008,.085),r.add(f);let g=new $e(new Ei(.036,.135,6,12),i);return g.rotation.x=Math.PI/2,g.position.z=-.067,f.add(g),s.userData.curl=x=>{d.forEach((m,p)=>m.forEach((v,w)=>{v.rotation.x=[1.18,1.78,1.17][w]*x,w||(v.rotation.y=(1.5-p)*.085*(1-x))})),f.position.y=.008+.129*x,f.rotation.set(.19+.1*x,.83-1.76*x,0),s.userData.grip=x},s.userData.curl(0),s}function Po(i,e,t){let n=a=>e(new It({roughness:.55,...a})),s=new Qt,r=a=>(a.castShadow=!0,a.receiveShadow=!0,s.add(a),a);switch(i.kind){case"coin":{let a=n({color:i.gold?"#f1bb58":"#d6d3cc",metalness:.48,roughness:.24});for(let o of[-.01,.01]){let l=r(new $e(e(new Kn(.124,.005,6,48)),a));l.rotation.x=Math.PI/2,l.position.y=o}r(new $e(e(new an(.13,.13,.022,40)),[a,n({map:t(Uu("h",i.gold)),metalness:.22,roughness:.37}),n({map:t(Uu("t",i.gold)),metalness:.22,roughness:.37})]));break}case"die":{let a=[3,4,1,6,2,5].map(o=>n({map:t(v_(o)),roughness:.27}));r(new $e(e(new Bi(.17,.17,.17,3,.022)),a));break}case"cup":{let a=n({color:"#f4b657",metalness:.46,roughness:.27});for(let[f,g]of[[.156,.12],[-.155,.17],[-.073,.156],[.105,.13]]){let x=r(new $e(e(new Kn(g,.006,8,48)),a));x.rotation.x=Math.PI/2,x.position.y=f}let o=zi(256,16),l=o.getContext("2d"),c=l.createLinearGradient(0,0,256,0);for(let[f,g]of[[0,"#a9686c"],[.13,"#ffeee1"],[.21,"#bda3a1"],[.49,"#594946"],[.68,"#71535d"],[.87,"#ffe8ce"],[.92,"#fff8ea"],[1,"#a9686c"]])c.addColorStop(f,g);l.fillStyle=c,l.fillRect(0,0,256,16);let h=n({color:i.color||"#c92e3a",map:t(o),side:sn,roughness:.26,metalness:.12});r(new $e(e(new an(.12,.17,.32,32,1,!0)),h));let u=r(new $e(e(new Ci(.12,32)),n({color:"#8e221b",side:sn})));u.rotation.x=-Math.PI/2,u.position.y=.16;let d=r(new $e(e(new Kn(.152,.006,6,40)),n({color:"#e0a81c",metalness:.4})));d.rotation.x=Math.PI/2,d.position.y=-.05;break}case"ball":r(new $e(e(new Pi(.055,24,16)),n({color:i.color||"#d23a2e",roughness:.8})));break;case"band":r(new $e(e(new Kn(i.r||.11,.012,10,48)),n({color:i.color||"#e8892b",roughness:.7})));break;case"note":{let a=i.w||.46,o=i.h||.28,l=n({color:"#efe6cf"});r(new $e(e(new Mn(a,.008,o)),[l,l,n({map:t(S_(i.txt||"",a,o)),roughness:.8}),l,l,l]));break}case"hand":{let a=b_(n({color:"#dba988",roughness:.75}),n({color:"#d7a584",roughness:.75}),i.side,n);a.traverse(o=>{o.isMesh&&(o.castShadow=!0,e(o.geometry))}),s.add(a),s.userData=a.userData;break}case"pencil":{let a=r(new $e(e(new an(.018,.018,.5,6)),n({color:"#f2c230"})));a.rotation.z=Math.PI/2;let o=r(new $e(e(new $s(.018,.07,6)),n({color:"#e9cfa3"})));o.rotation.z=Math.PI/2,o.position.x=-.285;for(let[c,h,u,d]of[[-.315,.006,.021,"#222124"],[.242,.02,.036,"#ced2d5"]]){let f=r(new $e(e(new an(h,h,u,12)),n({color:d})));f.rotation.z=Math.PI/2,f.position.x=c}let l=r(new $e(e(new an(.019,.019,.05,12)),n({color:"#e58a9a"})));l.rotation.z=Math.PI/2,l.position.x=.275;break}case"clip":{let a=new cs([[-33,70],[-33,-45],[-27,-70],[0,-80],[27,-70],[33,-45],[33,52],[13,75],[-10,54],[-10,-40]].map(([o,l])=>new F(o*.001,0,l*.001)));r(new $e(e(new ir(a,48,.006,8,!1)),n({color:"#ecedea",metalness:.38,roughness:.27})));break}case"glass":{let a=n({color:"#dcebf5",transparent:!0,opacity:.28,roughness:.05,metalness:.1,side:sn,depthWrite:!1});for(let[c,h]of[[.16,.15],[-.15,.12],[.089,.14]]){if(c===.089&&!i.water)continue;let u=r(new $e(e(new Kn(h,.004,6,40)),n({color:c===.089?"#99deff":"#ddffff",transparent:!0,opacity:.8})));u.position.y=c,u.rotation.x=Math.PI/2,u.castShadow=!1}let o=r(new $e(e(new an(.15,.12,.32,32,1,!0)),a));o.castShadow=!1;let l=r(new $e(e(new an(.12,.12,.012,32)),a));if(l.position.y=-.154,i.water){let c=r(new $e(e(new an(.14,.12,.24,32)),n({color:"#5aa0dc",transparent:!0,opacity:.35,roughness:.1,depthWrite:!1})));c.position.y=-.03,c.castShadow=!1}break}case"rope":{let a=i.len||.8,o=zi(64,512),l=o.getContext("2d");l.fillStyle="#eed7a3",l.fillRect(0,0,64,512),l.strokeStyle="#966d40",l.lineWidth=5;for(let h=-64;h<=512;h+=24)l.beginPath(),l.moveTo(0,h),l.lineTo(64,h+48),l.stroke();let c=r(new $e(e(new an(.014,.014,a,16)),n({map:t(o),roughness:.87})));c.rotation.z=Math.PI/2,s.userData.rope=c,s.userData.ropeBase=a,s.userData.curLen=a;break}case"cloth":{let a=i.w||.55,o=zi(256,256),l=o.getContext("2d");l.fillStyle=i.color||"#2f6fa8",l.fillRect(0,0,256,256),l.strokeStyle="rgba(255,255,255,0.35)",l.lineWidth=8,[85,171].forEach(d=>{l.beginPath(),l.moveTo(d,0),l.lineTo(d,256),l.moveTo(0,d),l.lineTo(256,d),l.stroke()});let c=n({map:t(o),roughness:.95,side:sn});l.strokeStyle="#fae5b2",l.lineWidth=3,l.strokeRect(9,9,238,238),l.strokeRect(15,15,226,226);let h=e(new Zn(a,a,30,30).rotateX(-Math.PI/2)),u=h.attributes.position;for(let d=0;d<u.count;d++){let f=u.getX(d)/a,g=u.getZ(d)/a;u.setY(d,.008*(1+Math.sin(26*f+3*Math.sin(6*g))*.7+.3*Math.cos(25*g+3*f)))}h.computeVertexNormals(),r(new $e(h,c));break}case"bill":{let a=n({color:i.color||"#9fc3d8"});r(new $e(e(new Mn(.7,.004,.33)),[a,a,n({map:t(M_(i.txt,i.color))}),a,a,a]));break}default:throw new Error(`\uBAA8\uB974\uB294 \uC18C\uD488 ${i.kind}`)}return i.mark&&s.traverse(a=>{if(!a.isMesh)return;let o=l=>{let c=e(l.clone());return c.emissive.set("#6a4a12"),c.emissiveIntensity=.55,c};a.material=Array.isArray(a.material)?a.material.map(o):o(a.material)}),s}var wt=Math.PI,Pt=()=>ut(),rn=({props:i,plan:e,...t})=>({piles:{},start:()=>({}),props:i,minR:1.3,marks:[],labels:[],plan:()=>{let n=[];return e({set:(r,a,o={})=>n.push({type:"prop",set:a,say:r,...o}),hold:(r,a=2e3)=>n.push({type:"hold",ms:a,say:r}),view:(r,a)=>n.push({type:"view",name:r,say:a})}),n},...t}),kt=(i,e,t,n={})=>({kind:"note",txt:i,x:e,y:St.note,z:t,vis:0,...n}),w_=(i,e={})=>Object.fromEntries(i.map(t=>[t,{vis:1,...e}]));function T_(){let i=Pt().kruskalDeck(Pt().seeded(20261102),28,5),e=Pt().kruskalPath(i,1),t=Pt().kruskalPath(i,4),n=i[e[e.length-1]],s=(r,a)=>({id:i[r],x:-.99+r%7*.33,z:-.95+Math.floor(r/7)*.58,y:.016*(.5+r*.6)+(a?.1:0),face:!0});return{piles:{deck:{x:0,z:1.7}},start:()=>({deck:i.slice()}),views:["top","diag","side"],fit:1.6,fitV:1.9,lookAt:[0,0,-.1],marks:[n],labels:[{id:n,text:`\uB3C4\uCC29 ${Ie(n)}`}],intro:"\uCE74\uB4DC 28\uC7A5\uC744 \uC55E\uBA74\uC73C\uB85C \uC77C\uACF1 \uC7A5\uC529 \uB124 \uC904 \uD3BC\uCE69\uB2C8\uB2E4",plan:r=>{let a=pt(r);return a.add({type:"place",cards:i.map((o,l)=>s(l)),stagger:50,dur:600,say:"\uCE74\uB4DC 28\uC7A5\uC744 \uC55E\uBA74\uC73C\uB85C \uC77C\uACF1 \uC7A5\uC529 \uB124 \uC904 \uD3BC\uCE69\uB2C8\uB2E4"}),a.add({type:"hold",ms:2200,say:"A\uB294 1, \uC22B\uC790\uB294 \uADF8\uB300\uB85C, J\xB7Q\xB7K\uB294 5\uB85C \uC149\uB2C8\uB2E4"}),e.forEach((o,l)=>a.add({type:"place",cards:[s(o,!0)],dur:600,gap:300,say:l===0?"\uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC740 1\uBC88\uC9F8 \uCE74\uB4DC\uC5D0\uC11C \uCD9C\uBC1C\uD574 \uAC12\uB9CC\uD07C \uC55E\uC73C\uB85C \uC149\uB2C8\uB2E4":`\uAC12\uB9CC\uD07C \uC55E\uC73C\uB85C: ${o+1}\uBC88\uC9F8 \uCE74\uB4DC (${Ie(i[o])})`})),a.add({type:"hold",ms:2e3,say:`\uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC740 ${Ie(n)}\uC5D0 \uB3C4\uCC29\uD588\uC2B5\uB2C8\uB2E4`}),a.add({type:"place",cards:e.map(o=>s(o)),stagger:40,dur:500,say:"\uB4E4\uC5B4 \uC62C\uB9B0 \uCE74\uB4DC\uB97C \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),t.forEach((o,l)=>a.add({type:"place",cards:[s(o,!0)],dur:600,gap:300,say:l===0?"\uB450 \uBC88\uC9F8 \uC0AC\uB78C\uC740 4\uBC88\uC9F8 \uCE74\uB4DC\uC5D0\uC11C \uCD9C\uBC1C\uD569\uB2C8\uB2E4":`\uAC12\uB9CC\uD07C \uC55E\uC73C\uB85C: ${o+1}\uBC88\uC9F8 \uCE74\uB4DC (${Ie(i[o])})`})),a.add({type:"hold",ms:3e3,say:`\uB2E4\uB978 \uACF3\uC5D0\uC11C \uCD9C\uBC1C\uD574\uB3C4 \uAC19\uC740 ${Ie(n)}\uC5D0 \uB3C4\uCC29\uD569\uB2C8\uB2E4`}),a.events},check:r=>r.free[n]&&r.free[n].y>.05&&Object.keys(r.free).length===28}}function A_(){let i=["6C","QH","KS"],e=(t,n={})=>({id:i[t],x:-.7+t*.7,z:.1,face:!1,...n});return{piles:{deck:{x:0,z:1.6},out:{x:1.4,z:-.9}},start:()=>({deck:i.slice()}),props:()=>({pred:kt("\uC608\uC5B8: \u2665Q",0,-.85,{w:.6,h:.3,vis:1})}),fit:1.4,marks:["QH"],labels:[{id:"QH",text:"\uC608\uC5B8\uD55C \u2665Q"}],intro:"\uC608\uC5B8\uC740 \uD558\uD2B8 \uD038\uC785\uB2C8\uB2E4. \uCE74\uB4DC \uC138 \uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4",plan:t=>{let n=pt(t);return n.add({type:"place",cards:[0,1,2].map(s=>e(s)),stagger:200,say:"\uC608\uC5B8\uC740 \uD558\uD2B8 \uD038\uC785\uB2C8\uB2E4. \uCE74\uB4DC \uC138 \uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"}),n.add({type:"place",cards:[e(0,{z:.35}),e(1,{z:.35})],stagger:150,say:'"\uB450 \uC7A5\uC744 \uACE0\uB974\uC138\uC694." \uAD00\uAC1D\uC774 6\u2663\uC640 \u2665Q\uB97C \uACE0\uB985\uB2C8\uB2E4'}),n.add({type:"take",id:"KS",to:"out",say:"\uACE0\uB978 \uB450 \uC7A5\uC5D0 \uC608\uC5B8 \uCE74\uB4DC\uAC00 \uC788\uC73C\uB2C8, \uACE0\uB974\uC9C0 \uC54A\uC740 K\u2660\uB97C \uCE58\uC6C1\uB2C8\uB2E4"}),n.add({type:"hold",ms:1800,say:'"\uC774\uBC88\uC5D0\uB294 \uD55C \uC7A5\uC744 \uACE0\uB974\uC138\uC694." \uAD00\uAC1D\uC774 6\u2663\uB97C \uACE0\uB985\uB2C8\uB2E4'}),n.add({type:"take",id:"6C",to:"out",say:"\uACE0\uB978 \uCE74\uB4DC\uAC00 \uC608\uC5B8\uC774 \uC544\uB2C8\uB2C8 \uADF8 \uCE74\uB4DC\uB97C \uCE58\uC6C1\uB2C8\uB2E4"}),n.add({type:"flipCard",ids:["QH"],say:"\uB0A8\uC740 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),n.add({type:"hold",ms:2800,say:"\uC608\uC5B8\uD55C \uD558\uD2B8 \uD038\uC785\uB2C8\uB2E4. \uC5B4\uB5A4 \uC120\uD0DD\uC744 \uD574\uB3C4 \uC5EC\uAE30\uC5D0 \uB3C4\uCC29\uD569\uB2C8\uB2E4"}),n.events},check:t=>t.face.QH===!0&&t.piles.out.length===2}}function E_(){let i=["3S","10H","KD","7S","6C"],e=Pt().cheneyEncode(i);return{piles:{deck:{x:0,z:1.6},hide:{x:0,z:-.85}},start:()=>({deck:i.slice()}),fit:1.55,marks:[e.hidden],labels:[{id:e.hidden,text:`\uC228\uAE34 \uCE74\uB4DC ${Ie(e.hidden)}`},{id:e.shown[0],text:"\uCCAB \uCE74\uB4DC",plain:!0}],intro:"\uAD00\uAC1D\uC774 \uACE0\uB978 \uB2E4\uC12F \uC7A5\uC785\uB2C8\uB2E4. \uC870\uC218\uAC00 \uD55C \uC7A5\uC744 \uC228\uAE30\uACE0 \uB124 \uC7A5\uC744 \uB298\uC5B4\uB193\uC2B5\uB2C8\uB2E4",plan:t=>{let n=pt(t);return n.add({type:"place",cards:i.map((s,r)=>({id:s,x:-1+r*.5,z:.2,face:!0})),stagger:150,say:"\uAD00\uAC1D\uC774 \uACE0\uB978 \uB2E4\uC12F \uC7A5\uC785\uB2C8\uB2E4"}),n.add({type:"hold",ms:2200,say:`\uAC19\uC740 \uBB34\uB2AC \uB450 \uC7A5(${Ie(e.shown[0])}, ${Ie(e.hidden)}) \uC911 \uD558\uB098\uB97C \uC228\uAE30\uACE0, \uD558\uB098\uB97C \uCCAB \uCE74\uB4DC\uB85C \uC501\uB2C8\uB2E4`}),n.add({type:"take",id:e.hidden,to:"hide",say:`\uC870\uC218\uB294 ${Ie(e.hidden)}\uB97C \uB4B7\uBA74\uC73C\uB85C \uC228\uAE41\uB2C8\uB2E4`}),n.add({type:"flipCard",ids:[e.hidden],say:`\uC870\uC218\uB294 ${Ie(e.hidden)}\uB97C \uB4B7\uBA74\uC73C\uB85C \uC228\uAE41\uB2C8\uB2E4`}),n.add({type:"place",cards:e.shown.map((s,r)=>({id:s,x:-.75+r*.5,z:.35,face:!0})),stagger:220,say:"\uB098\uBA38\uC9C0 \uB124 \uC7A5\uC744 \uC815\uD574\uC9C4 \uC21C\uC11C\uB85C \uB298\uC5B4\uB193\uC2B5\uB2C8\uB2E4"}),n.add({type:"hold",ms:2600,say:`\uCCAB \uCE74\uB4DC ${Ie(e.shown[0])}: \uC228\uAE34 \uCE74\uB4DC\uC758 \uBB34\uB2AC\uC774\uC790 \uAE30\uC900 \uC22B\uC790\uC785\uB2C8\uB2E4`}),n.add({type:"hold",ms:2800,say:`\uB098\uBA38\uC9C0 \uC138 \uC7A5\uC758 \uD06C\uAE30 \uC21C\uC11C\uAC00 ${e.distance}\uC744 \uB73B\uD569\uB2C8\uB2E4. \uAE30\uC900\uC5D0\uC11C ${e.distance}\uB9CC\uD07C \uC138\uBA74\u2026`}),n.add({type:"flipCard",ids:[e.hidden],say:"\uC228\uAE34 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),n.add({type:"hold",ms:2800,say:`${dt(e.hidden)}\uC785\uB2C8\uB2E4`}),n.events},check:t=>t.face[e.hidden]===!0&&Pt().cheneyDecode(e.shown)===e.hidden}}function C_(){let i=Pt().RANKS.map(s=>`${s}S`),e=i.map((s,r)=>[s,r+1]),t=Pt().spellStack(e),n=s=>({x:-1.05+s%7*.35,z:s<7?.3:1.15,y:.016*(.5+s*.6),face:!0});return{piles:{hand:{x:0,y:.3,z:-.75}},start:()=>({hand:t.slice()}),fit:1.45,fitV:1.6,lookAt:[0,.05,.2],marks:[],labels:[],intro:"\uC2A4\uD398\uC774\uB4DC 13\uC7A5\uC744 \uBBF8\uB9AC \uC815\uD55C \uC21C\uC11C\uB85C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4",plan:s=>{let r=pt(s);return r.add({type:"hold",ms:1800,say:"\uC2A4\uD398\uC774\uB4DC 13\uC7A5\uC744 \uBBF8\uB9AC \uC815\uD55C \uC21C\uC11C\uB85C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4"}),e.forEach(([,a],o)=>{let l=r.s.piles.hand.length;if(a<=3)for(let h=0;h<a;h++)r.add({type:"insert",pile:"hand",at:"bottom",fast:!0,gap:90,say:`"${["\uD558\uB098","\uB458","\uC14B"][h]}" \uD55C \uC7A5\uC529 \uC544\uB798\uB85C`});else a%l&&r.add({type:"toBottom",pile:"hand",n:a%l,fast:!0,say:`${a}\uAE4C\uC9C0 \uC138\uBA70 \uD55C \uC7A5\uC529 \uC544\uB798\uB85C (\uB0A8\uC740 ${l}\uC7A5\uC744 \uB3CC\uB824 \uC149\uB2C8\uB2E4)`});let c=r.s.piles.hand[0];r.add({type:"place",cards:[{id:c,...n(o)}],dur:700,gap:250,say:`\uB2E4\uC74C \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74 ${Ie(c)}`})}),r.add({type:"hold",ms:3e3,say:"A\uBD80\uD130 K\uAE4C\uC9C0 \uC21C\uC11C\uB300\uB85C \uB098\uC654\uC2B5\uB2C8\uB2E4"}),r.events},check:s=>i.every((r,a)=>s.free[r]&&s.free[r].x===n(a).x&&s.free[r].z===n(a).z&&s.face[r])}}function Fu({first:i,second:e,unit:t}){let n=(s,r)=>s.map((a,o)=>{let l=o-(s.length-1)/2;return{id:a,x:l*.32,z:r+Math.abs(l)*.04,y:.016*(.5+o),rotY:-l*.12,face:!0}});return{piles:{hand:{x:0,z:1.5},pocket:{x:1.25,y:.05,z:.85},away:{x:-1.25,y:.05,z:.85}},start:()=>({hand:i.slice(),pocket:e.slice()}),fit:1.75,marks:[],labels:[],intro:`${t} \uB2E4\uC12F \uC7A5\uC744 \uBCF4\uC5EC \uC8FC\uACE0, \uB098\uC911\uC5D0 \uBCF4\uC5EC \uC904 \uB124 \uC7A5\uC740 \uC624\uB978\uCABD \uC8FC\uBA38\uB2C8\uC5D0 \uC228\uACA8 \uB461\uB2C8\uB2E4`,plan:s=>{let r=pt(s);return r.add({type:"hold",ms:2e3,say:"\uB098\uC911\uC5D0 \uBCF4\uC5EC \uC904 \uB124 \uC7A5\uC740 \uC624\uB978\uCABD \uC8FC\uBA38\uB2C8\uC5D0 \uC228\uACA8 \uB461\uB2C8\uB2E4"}),r.add({type:"place",cards:n(i,0),stagger:120,say:`${t} \uB2E4\uC12F \uC7A5\uC744 \uD3BC\uCCD0 \uBCF4\uC5EC \uC8FC\uACE0, \uAD00\uAC1D\uC774 \uD55C \uC7A5\uC744 \uB9C8\uC74C\uC18D\uC73C\uB85C \uACE0\uB985\uB2C8\uB2E4`}),r.add({type:"hold",ms:2600,say:"\uAD00\uAC1D\uC740 \uC790\uAE30\uAC00 \uACE0\uB978 \uD55C \uC7A5\uB9CC \uAE30\uC5B5\uD569\uB2C8\uB2E4"}),r.add({type:"collect",ids:i.slice(),to:"away",face:!1,say:'"\uD55C \uC7A5\uC744 \uBE7C\uACA0\uC2B5\uB2C8\uB2E4." \uB2E4\uC12F \uC7A5\uC744 \uBAA8\uB450 \uC8FC\uBA38\uB2C8\uC5D0 \uB123\uC2B5\uB2C8\uB2E4'}),r.add({type:"place",cards:n(e,0),stagger:140,say:"\uAEBC\uB0B4\uB294 \uAC83\uC740 \uC228\uACA8 \uB454 \uB2E4\uB978 \uB124 \uC7A5\uC785\uB2C8\uB2E4"}),r.add({type:"hold",ms:3e3,say:"\uAD00\uAC1D\uC758 \uAC83\uB9CC \uC0AC\uB77C\uC9C4 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC9C0\uB9CC, \uB2E4\uC12F \uC7A5\uC774 \uBAA8\uB450 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4"}),r.events},check:s=>e.every(r=>s.free[r]&&s.face[r])&&i.every(r=>s.piles.away.includes(r))}}function R_(){let i=Pt().BINARY_BITS,e=i.map((o,l)=>Pt().monthsWithBit(o).map(c=>`H${c}${Pt().HWATU_KINDS[c][l]}`)),t=7,n=`H${t}${Pt().HWATU_KINDS[t][3]}`,s=e.flat(),r=e.map((o,l)=>Pt().monthsWithBit(i[l]).includes(t)?l:-1).filter(o=>o>=0),a=(o,l,c)=>({id:e[o][l],x:-.85+l*.34,z:-.9+o*.55,y:.016*(.5+l*.6)+(c?.1:0),face:!0});return{piles:{deck:{x:0,z:1.7},ans:{x:1.35,z:1}},start:()=>({deck:s.slice(),ans:[n]}),views:["top","diag","side"],fit:1.65,fitV:1.95,lookAt:[.15,0,-.1],marks:r.map(o=>e[o][0]),labels:[],intro:"\uCCAB \uD328\uAC00 1, 2, 4, 8\uC6D4\uC778 \uBB36\uC74C \uB124 \uAC1C\uC785\uB2C8\uB2E4",plan:o=>{let l=pt(o);return e.forEach((c,h)=>l.add({type:"place",cards:c.map((u,d)=>a(h,d)),stagger:80,dur:600,say:`${i[h]}\uC6D4 \uBB36\uC74C: \uCCAB \uD328\uAC00 ${i[h]}\uC6D4\uC785\uB2C8\uB2E4`})),l.add({type:"hold",ms:2200,say:`\uAD00\uAC1D\uC774 \uC0DD\uAC01\uD55C \uB2EC(\uC608: ${t}\uC6D4)\uC774 \uC788\uB294 \uBB36\uC74C\uC744 \uCC28\uB840\uB85C \uBB3B\uC2B5\uB2C8\uB2E4`}),r.forEach(c=>l.add({type:"place",cards:[a(c,0,!0)],dur:700,say:`${i[c]}\uC6D4 \uBB36\uC74C\uC5D0 \uC788\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uCCAB \uD328 ${i[c]}\uC744 \uB354\uD569\uB2C8\uB2E4`})),l.add({type:"hold",ms:2400,say:`${r.map(c=>i[c]).join(" + ")} = ${t}`}),l.add({type:"flipCard",ids:[n],say:`\uC0DD\uAC01\uD55C \uB2EC\uC740 ${t}\uC6D4\uC785\uB2C8\uB2E4`}),l.add({type:"hold",ms:2600,say:`\uC0DD\uAC01\uD55C \uB2EC\uC740 ${t}\uC6D4\uC785\uB2C8\uB2E4`}),l.events},check:o=>o.face[n]===!0&&r.reduce((l,c)=>l+i[c],0)===t}}function P_(){let i=["H1G","H3G","H12G","H8G","H11G"],e=n=>({id:i[n],x:-1+n*.5,z:.2,face:!1}),t=(n,s)=>({id:n,x:-.9+s*.6,z:-.85,face:!0});return{piles:{deck:{x:0,z:1.6}},start:()=>({deck:i.slice()}),props:()=>({pred:kt("\uC608\uC5B8: \uBE44\uAD11",1,-.85,{w:.6,h:.3,vis:1})}),fit:1.5,marks:["H12G"],labels:[{id:"H12G",text:"\uBE44\uAD11"}],intro:"\uAD11 \uB2E4\uC12F \uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uBE44\uAD11\uC758 \uC790\uB9AC\uB9CC \uC555\uB2C8\uB2E4",plan:n=>{let s=pt(n);return s.add({type:"place",cards:i.map((r,a)=>e(a)),stagger:150,say:"\uAD11 \uB2E4\uC12F \uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uBE44\uAD11\uC758 \uC790\uB9AC\uB9CC \uC555\uB2C8\uB2E4"}),["H1G","H8G","H3G"].forEach((r,a)=>s.add({type:"place",cards:[t(r,a)],say:`"\uD55C \uC7A5\uC744 \uACE0\uB974\uC138\uC694." ${dt(r)} \uAD11\uC744 \uACE0\uB974\uBA74 "\uADF8 \uD328\uB294 \uCE58\uC6C1\uB2C8\uB2E4"`})),s.add({type:"hold",ms:2200,say:'"\uC774\uBC88\uC5D0\uB3C4 \uACE0\uB974\uC138\uC694." \uAD00\uAC1D\uC774 \uBE44\uAD11\uC744 \uACE0\uB974\uBA74 "\uC774 \uD328\uB97C \uB0A8\uAE30\uACA0\uC2B5\uB2C8\uB2E4"'}),s.add({type:"place",cards:[t("H11G",3)],say:"\uB0A8\uAE30\uAE30\uB85C \uD55C \uBE44\uAD11\uB9CC \uB450\uACE0 \uB098\uBA38\uC9C0\uB97C \uCE58\uC6C1\uB2C8\uB2E4"}),s.add({type:"flipCard",ids:["H12G"],say:"\uB0A8\uC740 \uD328\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),s.add({type:"hold",ms:2800,say:"\uC608\uC5B8\uACFC \uAC19\uC740 \uBE44\uAD11\uC785\uB2C8\uB2E4. \uACE0\uB978 \uD328\uB97C \uC4F8\uC9C0 \uCE58\uC6B8\uC9C0\uB294 \uB9C8\uC220\uC0AC\uAC00 \uC815\uD569\uB2C8\uB2E4"}),s.events},check:n=>n.face.H12G===!0&&["H1G","H8G","H3G","H11G"].every(s=>n.free[s].z===-.85)}}var Ms=(i,e,t,n,s={})=>({kind:"hand",side:i,x:e,y:t,z:n,...s}),Ou=(i,e,t=!0,n={})=>({kind:"coin",x:i,y:St.coin,z:e,rx:t?0:wt,...n}),I_=()=>rn({props:()=>({L:Ms("L",-.45,.3,.15),R:Ms("R",.6,.48,.1,{rz:wt}),coin:{kind:"coin",x:-.45,y:.44,z:-.2,rx:wt/2}}),fit:.82,lookAt:[.07,.32,0],views:["diag","side","top"],marks:["coin"],labels:[{id:"coin",text:"\uB3D9\uC804"}],intro:"\uC67C\uC190 \uC190\uB05D\uC5D0 \uB3D9\uC804\uC744 \uC138\uC6CC \uB4ED\uB2C8\uB2E4",plan:i=>{i.hold("\uC67C\uC190 \uC190\uB05D\uC5D0 \uB3D9\uC804\uC744 \uC138\uC6CC \uB4ED\uB2C8\uB2E4",1800),i.set("\uC624\uB978\uC190\uC774 \uB2E4\uAC00\uC640 \uB3D9\uC804\uC744 \uB36E\uC2B5\uB2C8\uB2E4",{R:{x:-.43,y:.56,z:-.08}},{dur:1100}),i.set("\uB36E\uB294 \uC21C\uAC04 \uC67C\uC190\uC774 \uB3D9\uC804\uC744 \uB193\uC544 \uC190\uBC14\uB2E5 \uC548\uC73C\uB85C \uB5A8\uC5B4\uB728\uB9BD\uB2C8\uB2E4",{coin:{y:.35,z:.1,rx:0},R:{closed:1}},{dur:700}),i.set("\uC624\uB978\uC190\uC740 \uB3D9\uC804\uC744 \uC954 \uCC99 \uB5A0\uB098\uACE0, \uB9C8\uC220\uC0AC\uC758 \uB208\uB3C4 \uC624\uB978\uC190\uC744 \uB530\uB77C\uAC11\uB2C8\uB2E4",{R:{x:.55,y:.5,z:.05}},{dur:1200}),i.set("\uC67C\uC190\uC740 \uB3D9\uC804\uC744 \uC954 \uCC44 \uD798\uC744 \uBE7C\uACE0 \uB0B4\uB9BD\uB2C8\uB2E4",{L:{y:.22,closed:1},coin:{y:.27}},{dur:900}),i.hold("\uAD00\uAC1D\uC740 \uC624\uB978\uC190\uC5D0 \uB3D9\uC804\uC774 \uC788\uB2E4\uACE0 \uBBFF\uC2B5\uB2C8\uB2E4",2200),i.set("\uC624\uB978\uC190\uC744 \uD3B4\uBA74 \uBE44\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",{R:{closed:0,rz:0}},{dur:1e3}),i.hold("\uC624\uB978\uC190\uC744 \uD3B4\uBA74 \uBE44\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",1600),i.set("\uB3D9\uC804\uC740 \uCC98\uC74C\uBD80\uD130 \uC67C\uC190\uC5D0 \uC788\uC5C8\uC2B5\uB2C8\uB2E4",{L:{closed:0,y:.3},coin:{y:.35}},{dur:900}),i.hold("\uB3D9\uC804\uC740 \uCC98\uC74C\uBD80\uD130 \uC67C\uC190\uC5D0 \uC788\uC5C8\uC2B5\uB2C8\uB2E4",2400)},check:i=>i.props.coin.x===i.props.L.x&&i.props.R.closed===0&&i.props.L.closed===0}),L_=()=>rn({props:()=>({R:Ms("R",0,.3,0),coin:{kind:"coin",x:0,y:.35,z:-.12,gold:!0}}),fit:.55,lookAt:[0,.27,0],views:["diag","below","side"],marks:["coin"],labels:[{id:"coin",text:"500\uC6D0"}],intro:"\uC190\uBC14\uB2E5 \uC704\uC5D0 \uB3D9\uC804\uC744 \uC62C\uB9BD\uB2C8\uB2E4",plan:i=>{i.hold("\uC190\uBC14\uB2E5 \uC704\uC5D0 \uB3D9\uC804\uC744 \uC62C\uB9BD\uB2C8\uB2E4",1800),i.set("\uAC00\uC6B4\uB370 \uC190\uAC00\uB77D\uC73C\uB85C \uB3D9\uC804\uC744 \uC190\uBC14\uB2E5 \uAC00\uC6B4\uB370\uB85C \uBC00\uC5B4 \uB123\uC2B5\uB2C8\uB2E4",{coin:{z:.03}},{dur:1e3}),i.set("\uC190\uC744 \uC0B4\uC9DD \uC624\uBBC0\uB824 \uC5C4\uC9C0 \uCABD\uACFC \uC0C8\uB07C \uCABD \uB450\uB369 \uC0AC\uC774\uC5D0 \uB07C\uC6CC \uC7A1\uC2B5\uB2C8\uB2E4",{R:{closed:1}},{dur:900}),i.set("\uC190\uC744 \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4",{R:{rz:wt,closed:0},coin:{y:.25,rz:wt}},{dur:1300}),i.view("below","\uC544\uB798\uC5D0\uC11C \uBCF4\uBA74 \uB3D9\uC804\uC774 \uC190\uBC14\uB2E5\uC5D0 \uBD99\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"),i.hold("\uC544\uB798\uC5D0\uC11C \uBCF4\uBA74 \uB3D9\uC804\uC774 \uC190\uBC14\uB2E5\uC5D0 \uBD99\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",2400),i.view("diag","\uAD00\uAC1D \uCABD\uC5D0\uC11C\uB294 \uC190\uB4F1\uB9CC \uBCF4\uC785\uB2C8\uB2E4. \uC190\uAC00\uB77D\uC740 \uC0B4\uC9DD \uAD7D\uD799\uB2C8\uB2E4"),i.hold("\uAD00\uAC1D \uCABD\uC5D0\uC11C\uB294 \uC190\uB4F1\uB9CC \uBCF4\uC785\uB2C8\uB2E4. \uC190\uAC00\uB77D\uC740 \uC0B4\uC9DD \uAD7D\uD799\uB2C8\uB2E4",2200),i.set("\uB450\uB369\uC758 \uD798\uC744 \uBE7C\uBA74 \uB3D9\uC804\uC774 \uB5A8\uC5B4\uC838 \uB098\uC635\uB2C8\uB2E4",{coin:{y:St.coin,x:.08,z:.1,rz:0}},{dur:800}),i.hold("\uB450\uB369\uC758 \uD798\uC744 \uBE7C\uBA74 \uB3D9\uC804\uC774 \uB5A8\uC5B4\uC838 \uB098\uC635\uB2C8\uB2E4",2200)},check:i=>i.props.coin.y===St.coin&&i.props.R.rz===wt});function D_(){let i=[!0,!1,!1,!0,!1,!0,!1],e=[1,4,4,6,2],t=3,n=i.filter(Boolean).length,s=i.slice();e.forEach(l=>{s[l]=!s[l]});let r=s.filter((l,c)=>l&&c!==t).length,a=Pt().coveredIsHeads(n,e.length,r),o={H:Ms("R",1.5,.35,.3,{rz:wt})};return i.forEach((l,c)=>{o[`c${c}`]=Ou(-.84+c*.28,0,l)}),rn({props:()=>JSON.parse(JSON.stringify(o)),fit:.98,views:["top","diag","side"],marks:[`c${t}`],intro:`\uB3D9\uC804 7\uAC1C, \uC55E\uBA74\uC740 ${n}\uAC1C(${n%2?"\uD640\uC218":"\uC9DD\uC218"})\uC785\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uB3CC\uC544\uC12D\uB2C8\uB2E4`,plan:l=>{l.hold(`\uB3D9\uC804 7\uAC1C, \uC55E\uBA74\uC740 ${n}\uAC1C(${n%2?"\uD640\uC218":"\uC9DD\uC218"})\uC785\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uB3CC\uC544\uC12D\uB2C8\uB2E4`,2400);let c=i.map(h=>h?0:wt);e.forEach((h,u)=>{c[h]+=wt,l.set(`"\uB4A4\uC9D1\uC5C8\uC5B4\uC694" ${u+1}\uBC88: \uB9C8\uC220\uC0AC\uB294 \uD640\uC9DD\uB9CC \uBC14\uAFD4 \uAE30\uC5B5\uD569\uB2C8\uB2E4 (${(n+u+1)%2?"\uD640":"\uC9DD"})`,{[`c${h}`]:{rx:c[h]}},{dur:700,lift:.18,gap:500})}),l.set("\uAD00\uAC1D\uC774 \uB3D9\uC804 \uD558\uB098\uB97C \uC190\uC73C\uB85C \uB36E\uC2B5\uB2C8\uB2E4",{H:{x:-.84+t*.28,y:.09,z:.05}},{dur:1100}),l.hold(`\uBCF4\uC774\uB294 \uC55E\uBA74\uC740 ${r}\uAC1C(${r%2?"\uD640":"\uC9DD"}). \uAE30\uB300\uD55C \uD640\uC9DD\uC740 ${(n+e.length)%2?"\uD640":"\uC9DD"}`,2800),l.hold(`\uADF8\uB798\uC11C \uB36E\uC778 \uB3D9\uC804\uC740 ${a?"\uC55E\uBA74":"\uB4B7\uBA74"}\uC785\uB2C8\uB2E4`,2200),l.set("\uC190\uC744 \uCE58\uC6B0\uBA74\u2026",{H:{x:1.5,y:.35,z:.3}},{dur:1e3}),l.hold(`${a?"\uC55E\uBA74":"\uB4B7\uBA74"}\uC785\uB2C8\uB2E4`,2400)},check:l=>(h=>Math.round(h.rx/wt)%2===0)(l.props[`c${t}`])===a})}function N_(){let i=[!1,!0,!1,!1,!0,!1,!1,!0,!1,!1],e=[0,4,6],t={};return i.forEach((n,s)=>{t[`c${s}`]=Ou(-.4+s%5*.3,-.25+Math.floor(s/5)*.32,n)}),rn({props:()=>JSON.parse(JSON.stringify(t)),fit:1.2,lookAt:[-.05,0,0],views:["top","diag","side"],marks:e.map(n=>`c${n}`),intro:"\uB3D9\uC804 10\uAC1C, \uC55E\uBA74\uC740 3\uAC1C\uC785\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uB208\uC744 \uAC10\uC2B5\uB2C8\uB2E4",plan:n=>{n.hold("\uB3D9\uC804 10\uAC1C, \uC55E\uBA74\uC740 3\uAC1C\uC785\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uB208\uC744 \uAC10\uC2B5\uB2C8\uB2E4",2400),e.forEach((a,o)=>n.set("\uC55E\uBA74 \uC218\uC640 \uAC19\uC740 3\uAC1C\uB97C \uC544\uBB34\uAC70\uB098 \uC67C\uCABD\uC73C\uB85C \uC62E\uAE41\uB2C8\uB2E4",{[`c${a}`]:{x:-.95,z:-.3+o*.3}},{dur:800,lift:.1})),n.set("\uC62E\uAE34 3\uAC1C\uB97C \uBAA8\uB450 \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4",Object.fromEntries(e.map(a=>[`c${a}`,{rx:i[a]?wt:0}])),{dur:900,lift:.18,stagger:200});let s=e.filter(a=>!i[a]).length,r=i.filter((a,o)=>a&&!e.includes(o)).length;n.hold(`\uB208\uC744 \uB728\uBA74 \uC67C\uCABD \uC55E\uBA74 ${s}\uAC1C, \uC624\uB978\uCABD \uC55E\uBA74 ${r}\uAC1C\uB85C \uAC19\uC2B5\uB2C8\uB2E4`,3200)},check:n=>{let s=l=>Math.round(l.rx/wt)%2===0,r=Object.keys(n.props),a=r.filter(l=>n.props[l].x<-.7),o=r.filter(l=>n.props[l].x>=-.7);return a.length===3&&a.filter(l=>s(n.props[l])).length===o.filter(l=>s(n.props[l])).length}})}function Io({lines:i,intro:e,env:t,final:n,fit:s=1.15}){let r={};return i.forEach(([a],o)=>{r[`n${o}`]=kt(a,0,-.75+o*.32,{w:1.1,h:.26})}),t&&(r.env=kt("\uC608\uC5B8",1,-.75,{w:.42,h:.28,vis:1}),r.pred=kt(t,1,-.75,{w:.42,h:.28})),rn({props:()=>JSON.parse(JSON.stringify(r)),fit:t?1.45:s,fitV:.25+i.length*.2,lookAt:[t?.25:0,0,-.75+(i.length-1)*.16],views:["top","diag"],marks:n?[`n${i.length-1}`,...t?["pred"]:[]]:[],intro:e,plan:a=>{a.hold(e,2e3),i.forEach(([,o],l)=>a.set(o,{[`n${l}`]:{vis:1}},{dur:700,lift:.08,gap:900})),t&&a.set("\uC608\uC5B8\uC744 \uD3BC\uCE58\uBA74\u2026",{env:{vis:0},pred:{vis:1}},{dur:900,lift:.1}),a.hold(n||"\uB05D",2800)},check:a=>i.every((o,l)=>a.props[`n${l}`].vis===1)&&(!t||a.props.pred.vis===1)})}function U_(){let i=Pt().trick1089(732);return Io({intro:"\uC608\uC5B8\uC744 \uC801\uC5B4 \uB450\uACE0, \uAD00\uAC1D\uC774 \uC138 \uC790\uB9AC \uC218\uB97C \uC815\uD569\uB2C8\uB2E4",env:"1089",lines:[["732","\uCCAB \uC790\uB9AC\uC640 \uB05D \uC790\uB9AC\uAC00 \uB2E4\uB978 \uC138 \uC790\uB9AC \uC218: 732"],[`${i.a} \u2212 ${i.b} = ${i.diff}`,"\uB4A4\uC9D1\uC740 \uC218\uC640 \uBE44\uAD50\uD574 \uD070 \uC218\uC5D0\uC11C \uC791\uC740 \uC218\uB97C \uBE8D\uB2C8\uB2E4"],[`${i.diff} + ${i.diffRev} = ${i.sum}`,"\uADF8 \uB2F5\uC744 \uB4A4\uC9D1\uC5B4 \uB354\uD569\uB2C8\uB2E4"]],final:"\uC608\uC5B8\uACFC \uAC19\uC740 1089\uC785\uB2C8\uB2E4"})}function F_(){let r=Pt().birthdayCode(8,15);return Io({intro:"\uAD00\uAC1D\uC774 \uACC4\uC0B0\uAE30\uB85C \uC0DD\uC77C\uC744 \uACC4\uC0B0\uD569\uB2C8\uB2E4. \uC608: 8\uC6D4 15\uC77C",lines:[["8 \xD7 5 = 40","\uD0DC\uC5B4\uB09C \uB2EC \xD7 5"],["(40 + 6) \xD7 4 = 184","6\uC744 \uB354\uD558\uACE0 4\uB97C \uACF1\uD569\uB2C8\uB2E4"],["(184 + 9) \xD7 5 = 965","9\uB97C \uB354\uD558\uACE0 5\uB97C \uACF1\uD569\uB2C8\uB2E4"],[`965 + 15 = ${r}`,`\uD0DC\uC5B4\uB09C \uB0A0\uC744 \uB354\uD574 ${r}\uB9CC \uC54C\uB824 \uC90D\uB2C8\uB2E4`],[`${r} \u2212 165 = ${r-165}`,"\uB9C8\uC220\uC0AC\uB294 165\uB97C \uBE8D\uB2C8\uB2E4"],["8\uC6D4 15\uC77C","\uC55E\uC790\uB9AC\uB294 \uB2EC, \uB4A4 \uB450 \uC790\uB9AC\uB294 \uB0A0\uC785\uB2C8\uB2E4"]],final:"\uC0DD\uC77C\uC740 8\uC6D4 15\uC77C\uC785\uB2C8\uB2E4"})}function O_(){return Io({intro:"\uAD00\uAC1D\uC774 \uB9C8\uC74C\uC18D\uC73C\uB85C \uC22B\uC790 \uD558\uB098\uB97C \uC0DD\uAC01\uD569\uB2C8\uB2E4. \uC608: 7",env:"5",lines:[["7 \xD7 2 = 14","2\uB97C \uACF1\uD558\uC138\uC694"],["14 + 10 = 24","10\uC744 \uB354\uD558\uC138\uC694"],[`24 \xF7 2 = ${24/2}`,"2\uB85C \uB098\uB204\uC138\uC694"],[`${24/2} \u2212 7 = 5`,"\uCC98\uC74C \uC0DD\uAC01\uD55C \uC218\uB97C \uBE7C\uC138\uC694"]],final:"\uCC98\uC74C \uC218\uAC00 \uC0AC\uB77C\uC838\uC11C \uB2F5\uC740 \uC5B8\uC81C\uB098 10\uC758 \uC808\uBC18, 5\uC785\uB2C8\uB2E4"})}function B_(){return Io({intro:"\uAD00\uAC1D\uC774 \uC218\uB97C \uC801\uACE0, \uAC19\uC740 \uC22B\uC790\uB97C \uC11E\uC740 \uC218\uC640\uC758 \uCC28\uB97C \uAD6C\uD569\uB2C8\uB2E4",lines:[["5284 \u2212 4825 = 459","\uC11E\uC740 \uC218\uC640\uC758 \uCC28\uB294 \uC5B8\uC81C\uB098 9\uC758 \uBC30\uC218\uC785\uB2C8\uB2E4"],["4 \xB7 \u25CB \xB7 9","0\uC774 \uC544\uB2CC \uC22B\uC790 \uD558\uB098(5)\uB97C \uC228\uAE30\uACE0 \uB098\uBA38\uC9C0\uB97C \uBD88\uB7EC \uC90D\uB2C8\uB2E4"],["4 + 9 = 13 \u2192 1 + 3 = 4","\uBD88\uB7EC \uC900 \uC22B\uC790\uB97C \uB354\uD574 \uD55C \uC790\uB9AC\uB85C \uC904\uC785\uB2C8\uB2E4"],["9 \u2212 4 = 5","9\uC5D0\uC11C \uBE7C\uBA74 \uC228\uAE34 \uC22B\uC790\uC785\uB2C8\uB2E4"]],final:"\uC228\uAE34 \uC22B\uC790\uB294 5\uC785\uB2C8\uB2E4"})}function z_(){let t=[0,1,2,7,8,9,14,15,16].map(s=>9+s),n={};for(let s=0;s<28;s++){let r=3+s;n[`d${r}`]={kind:"note",txt:String(r),w:.24,h:.2,x:-.84+s%7*.28,y:St.note,z:-.5+Math.floor(s/7)*.24}}return n.sum=kt("17 \xD7 9 = 153",0,.62,{w:.9,h:.24}),rn({props:()=>JSON.parse(JSON.stringify(n)),fit:1.05,fitV:.85,lookAt:[0,0,.05],views:["top","diag"],marks:["d17","sum"],intro:"\uB2EC\uB825\uC5D0\uC11C \uAD00\uAC1D\uC774 3\xD73 \uB124\uBAA8\uB97C \uACE0\uB985\uB2C8\uB2E4",plan:s=>{s.hold("\uB2EC\uB825\uC5D0\uC11C \uAD00\uAC1D\uC774 3\xD73 \uB124\uBAA8\uB97C \uACE0\uB985\uB2C8\uB2E4",2e3),s.set("\uC774 \uC544\uD649 \uB0A0\uC9DC\uC785\uB2C8\uB2E4",Object.fromEntries(t.map(r=>[`d${r}`,{y:.05}])),{dur:800,stagger:60}),s.hold("\uB9C8\uC220\uC0AC\uB294 \uAC00\uC6B4\uB370 \uB0A0\uC9DC(17\uC77C)\uB9CC \uBD05\uB2C8\uB2E4",2400),s.set("\uAC00\uC6B4\uB370 \xD7 9\uAC00 \uC544\uD649 \uB0A0\uC9DC\uC758 \uD569\uC785\uB2C8\uB2E4",{sum:{vis:1}},{dur:800,lift:.08}),s.hold("\uD569\uC740 153\uC785\uB2C8\uB2E4. \uACC4\uC0B0\uAE30\uB85C \uB354\uD574\uB3C4 \uAC19\uC2B5\uB2C8\uB2E4",3e3)},check:s=>t.every(r=>s.props[`d${r}`].y===.05)&&s.props.sum.vis===1})}function k_(){let e=Pt().magicSquare(52),t=[[0,0],[1,2],[2,3],[3,1]],n={};e.forEach((r,a)=>r.forEach((o,l)=>{n[`q${a}${l}`]=kt(String(o),-.48+l*.32,-.48+a*.32,{w:.28,h:.28})})),n.n=kt("52",.95,-.48,{w:.34,h:.3,vis:1});let s=[...t,...e.flatMap((r,a)=>r.map((o,l)=>[a,l])).filter(([r,a])=>!t.some(([o,l])=>o===r&&l===a))];return rn({props:()=>JSON.parse(JSON.stringify(n)),fit:1.2,fitV:.85,lookAt:[.2,0,0],views:["top","diag"],marks:t.map(([r,a])=>`q${r}${a}`),intro:"\uAD00\uAC1D\uC774 \uBD80\uB978 \uC22B\uC790\uB294 52\uC785\uB2C8\uB2E4",plan:r=>{r.hold("\uAD00\uAC1D\uC774 \uBD80\uB978 \uC22B\uC790\uB294 52\uC785\uB2C8\uB2E4",2e3),s.forEach(([a,o],l)=>r.set(l<4?`\uAE08\uC0C9 \uB124 \uCE78\uB9CC \uACC4\uC0B0\uD569\uB2C8\uB2E4: ${["N\u221220","N\u221221","N\u221218","N\u221219"][l]} = ${e[a][o]}`:"\uB098\uBA38\uC9C0 \uCE78\uC740 \uC678\uC6CC \uB454 1~12\uB97C \uCC44\uC6C1\uB2C8\uB2E4",{[`q${a}${o}`]:{vis:1}},{dur:500,lift:.06,gap:l<4?700:120})),r.hold("\uAC00\uB85C, \uC138\uB85C, \uB300\uAC01\uC120, \uB124 \uADC0\uD241\uC774\uC758 \uD569\uC774 \uBAA8\uB450 52\uC785\uB2C8\uB2E4",3200)},check:r=>Object.keys(r.props).every(a=>r.props[a].vis===1)})}function H_(){let i=Pt().ageCards(),e=[1,2,8,16],t={};return i.forEach((n,s)=>{t[`a${s}`]=kt(`${n[0]}
${n.slice(1,4).join(" ")} \u2026`,-.6+s%3*.6,-.35+Math.floor(s/3)*.45,{w:.5,h:.36,vis:1})}),t.age=kt("27",0,.55,{w:.4,h:.3}),rn({props:()=>JSON.parse(JSON.stringify(t)),fit:1,fitV:.85,views:["top","diag"],marks:["age"],intro:"1~63\uC774 \uB098\uB258\uC5B4 \uC801\uD78C \uCE74\uB4DC \uC5EC\uC12F \uC7A5\uC785\uB2C8\uB2E4",plan:n=>{n.hold("1~63\uC774 \uB098\uB258\uC5B4 \uC801\uD78C \uCE74\uB4DC \uC5EC\uC12F \uC7A5\uC785\uB2C8\uB2E4. \uCCAB \uC22B\uC790\uB294 1, 2, 4, 8, 16, 32\uC785\uB2C8\uB2E4",2600),n.set("\uAD00\uAC1D\uC774 \uB098\uC774\uAC00 \uC801\uD78C \uCE74\uB4DC\uB97C \uACE8\uB77C \uC55E\uC73C\uB85C \uB0C5\uB2C8\uB2E4",Object.fromEntries(i.map((s,r)=>[r,s[0]]).filter(([,s])=>e.includes(s)).map(([s])=>[`a${s}`,{y:.06,z:t[`a${s}`].z+.06}])),{dur:900,stagger:150}),n.hold(`\uACE0\uB978 \uCE74\uB4DC\uC758 \uCCAB \uC22B\uC790\uB97C \uB354\uD569\uB2C8\uB2E4: ${e.join(" + ")}`,2600),n.set(`\uB098\uC774\uB294 ${e.reduce((s,r)=>s+r,0)}\uC0B4\uC785\uB2C8\uB2E4`,{age:{vis:1}},{dur:800,lift:.08}),n.hold(`\uB098\uC774\uB294 ${e.reduce((s,r)=>s+r,0)}\uC0B4\uC785\uB2C8\uB2E4`,2600)},check:n=>n.props.age.vis===1&&e.reduce((s,r)=>s+r,0)===27})}var Ss=(i,e,t,n={})=>({kind:"die",x:e,y:St.die,z:t,...En(i),...n});function G_(){let i=[5,3,2],e=Pt().diceHiddenSum(i[0]);return rn({props:()=>({d0:Ss(i[0],-.6,.3),d1:Ss(i[1],0,.45),d2:Ss(i[2],.6,.25),h0:kt(`${7-i[0]}`,-.55,.55,{w:.34,h:.22}),h1:kt(`${i[1]} + ${7-i[1]}`,0,.55,{w:.4,h:.22}),h2:kt(`${i[2]} + ${7-i[2]}`,.55,.55,{w:.4,h:.22}),total:kt(`21 \u2212 ${i[0]} = ${e}`,0,-.55,{w:.8,h:.26})}),fit:1.05,lookAt:[0,.15,0],views:["diag","side","top"],marks:["d0","total"],labels:[{id:"d0",text:`\uB9E8 \uC704 ${i[0]}`}],intro:"\uAD00\uAC1D\uC774 \uC8FC\uC0AC\uC704 \uC138 \uAC1C\uB97C \uAD74\uB838\uC2B5\uB2C8\uB2E4",plan:t=>{t.hold("\uAD00\uAC1D\uC774 \uC8FC\uC0AC\uC704 \uC138 \uAC1C\uB97C \uAD74\uB838\uC2B5\uB2C8\uB2E4",1600),t.set("\uD0D1\uC73C\uB85C \uC313\uC2B5\uB2C8\uB2E4",{d2:{x:0,z:0}},{dur:800,lift:.15}),t.set("\uD0D1\uC73C\uB85C \uC313\uC2B5\uB2C8\uB2E4",{d1:{x:0,z:0,y:St.die*3}},{dur:800,lift:.15}),t.set("\uD0D1\uC73C\uB85C \uC313\uC2B5\uB2C8\uB2E4",{d0:{x:0,z:0,y:St.die*5}},{dur:800,lift:.15}),t.hold(`\uBCF4\uC774\uB294 \uAC83\uC740 \uB9E8 \uC704 ${i[0]}\uBFD0\uC785\uB2C8\uB2E4. \uB9DE\uB2FF\uC740 \uB2E4\uC12F \uBA74\uC740 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4`,2400),t.set("\uB9C8\uC8FC \uBCF4\uB294 \uBA74\uC758 \uD569\uC740 7\uC774\uBBC0\uB85C \uC228\uC740 \uD569\uC740 21 \u2212 \uB9E8 \uC704",{total:{vis:1}},{dur:800,lift:.08}),t.hold(`\uC228\uC740 \uB2E4\uC12F \uBA74\uC758 \uD569\uC740 ${e}\uC785\uB2C8\uB2E4`,2400),t.set("\uD0D1\uC744 \uD5C8\uBB3C\uC5B4 \uC228\uC740 \uBA74\uC744 \uB354\uD574 \uBD05\uB2C8\uB2E4",{d0:{x:-.55,y:St.die,z:.25},d1:{x:0,y:St.die,z:.25},d2:{x:.55,z:.25}},{dur:1e3,lift:.15,stagger:150}),t.set(`${7-i[0]} + ${i[1]} + ${7-i[1]} + ${i[2]} + ${7-i[2]} = ${e}`,w_(["h0","h1","h2"]),{dur:800,stagger:150}),t.hold(`${7-i[0]} + ${i[1]} + ${7-i[1]} + ${i[2]} + ${7-i[2]} = ${e}`,3e3)},check:t=>vr(t.props.d0)===i[0]&&t.props.total.vis===1&&7-i[0]+7+7===e})}function V_(){let i=[4,2,6],e=3,t=i.reduce((n,s)=>n+s,0)+(7-i[0])+e;return rn({props:()=>({d0:Ss(i[0],-.45,0),d1:Ss(i[1],0,0),d2:Ss(i[2],.45,0),s1:kt(`${i.join(" + ")} = ${i.reduce((n,s)=>n+s,0)}`,-.5,-.55,{w:.7,h:.22}),s2:kt(`+ \uBC14\uB2E5 ${7-i[0]}`,.35,-.55,{w:.55,h:.22}),s3:kt(`+ \uB2E4\uC2DC \uAD74\uB9B0 ${e} = ${t}`,-.1,-.85,{w:.95,h:.22}),m:kt(`${e} + ${i[1]} + ${i[2]} + 7 = ${t}`,0,.6,{w:1.1,h:.26})}),fit:1.05,fitV:.95,views:["diag","top","side"],marks:["m"],labels:[{id:"d0",text:"\uAD00\uAC1D\uC774 \uACE0\uB978 \uC8FC\uC0AC\uC704"}],intro:"\uB9C8\uC220\uC0AC\uAC00 \uB3CC\uC544\uC120 \uC0AC\uC774 \uAD00\uAC1D\uC774 \uC8FC\uC0AC\uC704 \uC138 \uAC1C\uB97C \uAD74\uB9BD\uB2C8\uB2E4",plan:n=>{n.set("\uAD00\uAC1D\uC774 \uC138 \uC717\uBA74\uC744 \uB354\uD569\uB2C8\uB2E4",{s1:{vis:1}},{dur:700}),n.set(`\uC544\uBB34 \uC8FC\uC0AC\uC704\uB098 \uB4E4\uC5B4 \uBC14\uB2E5 \uBA74(${7-i[0]})\uB3C4 \uB354\uD569\uB2C8\uB2E4`,{d0:{y:.35,...En(7-i[0]),rx:En(7-i[0]).rx}},{dur:1100}),n.set(`\uC544\uBB34 \uC8FC\uC0AC\uC704\uB098 \uB4E4\uC5B4 \uBC14\uB2E5 \uBA74(${7-i[0]})\uB3C4 \uB354\uD569\uB2C8\uB2E4`,{s2:{vis:1}},{dur:600});let s=En(e);n.set("\uADF8 \uC8FC\uC0AC\uC704\uB97C \uB2E4\uC2DC \uAD74\uB9BD\uB2C8\uB2E4",{d0:{y:St.die,rx:s.rx+4*wt,rz:s.rz+2*wt,x:-.5}},{dur:1300,lift:.3}),n.set("\uC0C8 \uC717\uBA74\uB3C4 \uB354\uD574 \uD569\uACC4\uB9CC \uAE30\uC5B5\uD569\uB2C8\uB2E4",{s3:{vis:1}},{dur:700}),n.hold("\uB9C8\uC220\uC0AC\uB294 \uB3CC\uC544\uC11C\uC11C \uC9C0\uAE08 \uBCF4\uC774\uB294 \uC138 \uC717\uBA74\uC5D0 7\uC744 \uB354\uD569\uB2C8\uB2E4",2400),n.set(`${e} + ${i[1]} + ${i[2]} + 7 = ${t}`,{m:{vis:1}},{dur:800,lift:.08}),n.hold(`\uD569\uACC4\uB294 ${t}\uC785\uB2C8\uB2E4`,2800)},check:n=>vr(n.props.d0)+vr(n.props.d1)+vr(n.props.d2)+7===t})}var W_=()=>rn({props:()=>({H:Ms("R",0,.38,0,{rx:wt/2}),B:{kind:"band",r:.075,x:-.07,y:.52,z:0,rx:wt/2}}),fit:.45,lookAt:[0,.48,0],views:["diag","side","top"],marks:["B"],labels:[{id:"B",text:"\uACE0\uBB34\uC904"}],intro:"\uAC80\uC9C0\uC640 \uAC00\uC6B4\uB370 \uC190\uAC00\uB77D \uBC11\uB3D9\uC5D0 \uACE0\uBB34\uC904\uC744 \uAC81\uB2C8\uB2E4",plan:i=>{i.hold("\uAC80\uC9C0\uC640 \uAC00\uC6B4\uB370 \uC190\uAC00\uB77D \uBC11\uB3D9\uC5D0 \uACE0\uBB34\uC904\uC744 \uAC81\uB2C8\uB2E4",2200),i.view("top","\uC8FC\uBA39\uC744 \uC958 \uB54C \uACE0\uBB34\uC904\uC744 \uC190\uBC14\uB2E5 \uCABD\uC73C\uB85C \uB2F9\uACA8 \uB298\uB9BD\uB2C8\uB2E4"),i.set("\uC8FC\uBA39\uC744 \uC958 \uB54C \uACE0\uBB34\uC904\uC744 \uC190\uBC14\uB2E5 \uCABD\uC73C\uB85C \uB2F9\uACA8 \uB298\uB9BD\uB2C8\uB2E4",{B:{x:0,z:.08,s:1.6}},{dur:1e3}),i.set("\uB124 \uC190\uAC00\uB77D \uB05D\uC744 \uBAA8\uB450 \uACE0\uBB34\uC904 \uC548\uC5D0 \uB123\uC73C\uBA70 \uC8FC\uBA39\uC744 \uC961\uB2C8\uB2E4",{H:{closed:1},B:{y:.46}},{dur:1e3}),i.view("diag","\uC190\uB4F1 \uCABD\uC5D0\uC11C\uB294 \uB450 \uC190\uAC00\uB77D\uC5D0\uB9CC \uAC78\uB9B0 \uAC83\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4"),i.hold("\uC190\uB4F1 \uCABD\uC5D0\uC11C\uB294 \uB450 \uC190\uAC00\uB77D\uC5D0\uB9CC \uAC78\uB9B0 \uAC83\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4",2200),i.set("\uC190\uAC00\uB77D\uC744 \uD3B4\uBA74 \uACE0\uBB34\uC904\uC774 \uC57D\uC9C0\uC640 \uC0C8\uB07C\uC190\uAC00\uB77D\uC73C\uB85C \uAC74\uB108\uAC11\uB2C8\uB2E4",{H:{closed:0},B:{x:.07,y:.52,z:0,s:1}},{dur:800,lift:.04}),i.hold("\uC190\uAC00\uB77D\uC744 \uD3B4\uBA74 \uACE0\uBB34\uC904\uC774 \uC57D\uC9C0\uC640 \uC0C8\uB07C\uC190\uAC00\uB77D\uC73C\uB85C \uAC74\uB108\uAC11\uB2C8\uB2E4",2600)},check:i=>i.props.B.x>0&&i.props.H.closed===0}),X_=()=>rn({props:()=>({P:{kind:"pencil",x:0,y:.42,z:0},H:Ms("R",.32,.38,.05,{closed:1,ry:-wt/2})}),fit:.6,lookAt:[.05,.4,0],views:["side","diag","top"],intro:"\uC5F0\uD544 \uB05D\uC5D0\uC11C 3\uBD84\uC758 1\uCBE4\uC744 \uC5C4\uC9C0\uC640 \uAC80\uC9C0\uB85C \uB290\uC2A8\uD558\uAC8C \uC7A1\uC2B5\uB2C8\uB2E4",plan:i=>{i.hold("\uC5F0\uD544 \uB05D\uC5D0\uC11C 3\uBD84\uC758 1\uCBE4\uC744 \uC5C4\uC9C0\uC640 \uAC80\uC9C0\uB85C \uB290\uC2A8\uD558\uAC8C \uC7A1\uC2B5\uB2C8\uB2E4",2200);for(let e=0;e<10;e++){let t=e%2===0;i.set("\uC190\uBAA9\uC73C\uB85C \uC704\uC544\uB798\uB85C \uC791\uAC8C \uD754\uB4E4\uBA74 \uC5F0\uD544\uC774 \uC190\uAC00\uB77D \uC0AC\uC774\uC5D0\uC11C \uC2DC\uC18C\uCC98\uB7FC \uD754\uB4E4\uB9BD\uB2C8\uB2E4",{H:{y:t?.42:.34},P:{y:t?.44:.4,rz:t?-.32:.32}},{dur:200,gap:0})}i.set("\uBA48\uCD94\uBA74 \uD3C9\uBC94\uD55C \uC5F0\uD544\uC785\uB2C8\uB2E4",{H:{y:.38},P:{y:.42,rz:0}},{dur:600}),i.hold("\uD754\uB4E4\uB9AC\uB294 \uB05D\uACFC \uC190\uC758 \uC6C0\uC9C1\uC784\uC774 \uACB9\uCCD0 \uB208\uC5D0\uB294 \uC5F0\uD544\uC774 \uD718\uC5B4 \uBCF4\uC785\uB2C8\uB2E4",2800)},check:i=>i.props.P.rz===0});function $_(){let i=[-.45,0,.45],e=St.cup;return rn({props:()=>({c0:{kind:"cup",x:i[0],y:e,z:0},c1:{kind:"cup",x:i[1],y:e,z:0,rx:wt},c2:{kind:"cup",x:i[2],y:e,z:0}}),fit:1,lookAt:[0,.12,0],views:["diag","side","top"],intro:"\uAC00\uC6B4\uB370 \uCEF5\uB9CC \uBC14\uB85C \uC11C \uC788\uACE0 \uC591\uCABD\uC740 \uC5CE\uC5B4\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC5CE\uC5B4\uC9C4 \uCEF5\uC740 2\uAC1C(\uC9DD\uC218)",plan:t=>{let n=[0,wt,0],s=(a,o,l)=>{n[a]+=wt,n[o]+=wt,t.set(l,{[`c${a}`]:{rx:n[a]},[`c${o}`]:{rx:n[o]}},{dur:900,lift:.3,gap:500})};t.hold("\uAC00\uC6B4\uB370 \uCEF5\uB9CC \uBC14\uB85C \uC11C \uC788\uACE0 \uC591\uCABD\uC740 \uC5CE\uC5B4\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC5CE\uC5B4\uC9C4 \uCEF5\uC740 2\uAC1C(\uC9DD\uC218)",2600),Pt().cupsSolution([!1,!0,!1]).forEach(([a,o],l)=>s(a,o,`${l+1}\uBC88\uC9F8: ${a+1}\uBC88\uACFC ${o+1}\uBC88 \uCEF5\uC744 \uD568\uAED8 \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4`)),t.hold("\uC138 \uBC88 \uB9CC\uC5D0 \uBAA8\uB450 \uBC14\uB85C \uC130\uC2B5\uB2C8\uB2E4",2e3),n[1]+=wt,t.set('"\uCC98\uC74C\uCC98\uB7FC \uB193\uACA0\uC2B5\uB2C8\uB2E4" \uD558\uBA70 \uAC00\uC6B4\uB370 \uCEF5\uB9CC \uC5CE\uC2B5\uB2C8\uB2E4. \uC5CE\uC5B4\uC9C4 \uCEF5\uC740 1\uAC1C(\uD640\uC218)',{c1:{rx:n[1]}},{dur:900,lift:.3}),t.hold("\uAD00\uAC1D \uCC28\uB840\uC785\uB2C8\uB2E4. \uCC98\uC74C\uACFC \uAC19\uC544 \uBCF4\uC774\uC9C0\uB9CC \uBC18\uB300\uC785\uB2C8\uB2E4",2400),s(0,1,"\uAD00\uAC1D\uC774 \uB450 \uAC1C\uB97C \uB4A4\uC9D1\uC5B4\uB3C4 \uC5CE\uC5B4\uC9C4 \uCEF5\uC740 \uC5EC\uC804\uD788 \uD640\uC218"),s(1,2,"\uB610 \uB4A4\uC9D1\uC5B4\uB3C4 \uD640\uC218"),s(0,2,"\uC138 \uBC88\uC9F8\uC5D0\uB3C4 \uD640\uC218. \uBAA8\uB450 \uBC14\uB85C \uC138\uC6B8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4"),t.hold("\uB450 \uAC1C\uC529 \uB4A4\uC9D1\uC73C\uBA74 \uC5CE\uC5B4\uC9C4 \uCEF5 \uC218\uC758 \uD640\uC9DD\uC740 \uBC14\uB00C\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4",3e3)},check:t=>["c0","c1","c2"].filter(n=>Math.round(t.props[n].rx/wt)%2===0).length%2===1})}function Y_(){let i=[-.5,0,.5],e=St.cup;return rn({props:()=>({c0:{kind:"cup",x:i[0],y:e,z:0},c1:{kind:"cup",x:i[1],y:e,z:0},c2:{kind:"cup",x:i[2],y:e,z:0},b1:{kind:"ball",x:.35,y:St.ball,z:.45},b2:{kind:"ball",x:0,y:St.ball,z:0}}),fit:1.05,lookAt:[0,.25,0],views:["diag","side","below"],marks:["b2"],labels:[{id:"b2",text:"\uC228\uAE34 \uACF5"},{id:"b1",text:"\uBCF4\uC774\uB294 \uACF5",plain:!0}],intro:"\uAC00\uC6B4\uB370 \uCEF5 \uC548\uC5D0\uB294 \uACF5 \uD558\uB098\uAC00 \uBBF8\uB9AC \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",plan:t=>{t.hold("\uAC00\uC6B4\uB370 \uCEF5 \uC548\uC5D0\uB294 \uACF5 \uD558\uB098\uAC00 \uBBF8\uB9AC \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",2400),t.set("\uBCF4\uC774\uB294 \uACF5\uC744 \uAC00\uC6B4\uB370 \uCEF5 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4",{b1:{x:0,y:.32+St.ball,z:0}},{dur:1e3,lift:.2}),t.set("\uC624\uB978\uCABD \uCEF5\uC744 \uADF8 \uC704\uC5D0 \uACB9\uCCD0 \uB36E\uC2B5\uB2C8\uB2E4",{c2:{x:0,y:e+.11}},{dur:1100,lift:.3}),t.view("side","\uC606\uC5D0\uC11C \uBCF4\uBA74 \uACF5\uC740 \uB450 \uCEF5 \uC0AC\uC774\uC5D0 \uAC07\uD600 \uC788\uC2B5\uB2C8\uB2E4"),t.hold("\uC606\uC5D0\uC11C \uBCF4\uBA74 \uACF5\uC740 \uB450 \uCEF5 \uC0AC\uC774\uC5D0 \uAC07\uD600 \uC788\uC2B5\uB2C8\uB2E4",2400),t.view("diag","\uD1A1 \uB450\uB4DC\uB9AC\uACE0 \uB450 \uCEF5\uC744 \uD568\uAED8 \uB4E4\uC5B4 \uC62C\uB9BD\uB2C8\uB2E4"),t.set("\uD1A1 \uB450\uB4DC\uB9AC\uACE0 \uB450 \uCEF5\uC744 \uD568\uAED8 \uB4E4\uC5B4 \uC62C\uB9BD\uB2C8\uB2E4",{c1:{y:e+.5},c2:{y:e+.61},b1:{y:.32+St.ball+.5}},{dur:1300}),t.hold("\uC228\uACA8 \uB454 \uACF5\uC774 \uB4DC\uB7EC\uB098\uC11C, \uACF5\uC774 \uCEF5\uC744 \uB6AB\uACE0 \uB0B4\uB824\uAC04 \uAC83\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4",3e3)},check:t=>t.props.c1.y>.5&&t.props.b2.y===St.ball&&t.props.b1.y>.8})}var q_=()=>rn({props:()=>({bill:{kind:"bill",x:0,y:St.bill,z:0},k1:{kind:"clip",x:-.35,y:St.clip,z:.45,s:1.6},k2:{kind:"clip",x:.35,y:St.clip,z:.45,s:1.6}}),fit:.85,lookAt:[0,.15,0],views:["diag","top","side"],marks:["k1","k2"],intro:"\uC9C0\uD3D0 \uD55C \uC7A5\uACFC \uD074\uB9BD \uB450 \uAC1C\uC785\uB2C8\uB2E4",plan:i=>{i.hold("\uC9C0\uD3D0 \uD55C \uC7A5\uACFC \uD074\uB9BD \uB450 \uAC1C\uC785\uB2C8\uB2E4",1800),i.set("\uC9C0\uD3D0\uB97C \uC138\uC6CC S\uC790\uB85C \uC811\uC2B5\uB2C8\uB2E4",{bill:{y:.2,rx:wt/2,s:.55}},{dur:1100}),i.set("\uAC01 \uD074\uB9BD\uC774 \uC11C\uB85C \uB2E4\uB978 \uB450 \uACB9\uC744 \uBB3C\uB3C4\uB85D \uAF42\uC2B5\uB2C8\uB2E4",{k1:{x:-.08,y:.38,z:.01,rx:0},k2:{x:.08,y:.38,z:-.01,rx:0}},{dur:1e3,stagger:200,lift:.1}),i.hold("\uC704\uC5D0\uC11C \uBCF4\uBA74 S\uC790\uC758 \uBC14\uAE65 \uB450 \uACB9\uC529\uC744 \uAC01\uAC01 \uBB3C\uACE0 \uC788\uC2B5\uB2C8\uB2E4",2200),i.set("\uC591 \uB05D\uC744 \uC7A1\uACE0 \uD671 \uB2F9\uAE41\uB2C8\uB2E4",{bill:{s:1},k1:{x:-.02,y:.7,rz:1.2},k2:{x:.03,y:.75,rz:-1.2}},{dur:600}),i.set("\uD074\uB9BD\uC774 \uB5A8\uC5B4\uC9C0\uBA74 \uC11C\uB85C \uAC78\uB824 \uC788\uC2B5\uB2C8\uB2E4",{bill:{y:St.bill,rx:0,z:-.2},k1:{x:-.04,y:.006,z:.38,rx:0,rz:0,ry:.5},k2:{x:.05,y:.014,z:.4,rx:0,rz:0,ry:-.6}},{dur:900}),i.hold("\uD074\uB9BD\uC774 \uB5A8\uC5B4\uC9C0\uBA74 \uC11C\uB85C \uAC78\uB824 \uC788\uC2B5\uB2C8\uB2E4",2800)},check:i=>Math.abs(i.props.k1.x-i.props.k2.x)<.1&&i.props.bill.s===1}),Bu={kruskal3d:T_,magchoice:A_,fivecard:E_,countstack:C_,princess:()=>Fu({first:["KS","QH","JC","KD","QC"],second:["KC","QD","JS","QS"],unit:"\uADF8\uB9BC \uCE74\uB4DC"}),hwvanish:()=>Fu({first:["H2Y","H4Y","H6Y","H9Y","H10Y"],second:["H5Y","H7Y","H8Y","H12Y"],unit:"\uC5F4\uB057 \uD328"}),hwthinkmonth:R_,hwfivegwang:P_,frenchdrop:I_,classicpalm:L_,coinparity:D_,coinsplit:N_,num1089:U_,birthday:F_,alwaysfive:O_,missingdigit:B_,calendar:z_,magicsquare:k_,agecards:H_,dicestack:G_,dicesum:V_,bandjump:W_,rubberpencil:X_,threecups:$_,cupsball:Y_,linkingclips:q_};var ku=Math.PI/180,xc=i=>i.k==="card",br=i=>({x:i.x||0,z:i.z||0,y:i.hide?-.6:i.y??.016/2,rotY:-(i.r||0)*ku,face:!!i.face});function wr(i){let e={x:i.x||0,y:i.y??St[i.k],z:i.z||0,rx:0,ry:-(i.r||0)*ku,rz:0,s:i.s||1,vis:i.hide?0:1};return i.k==="coin"&&i.face===!1&&(e.rx=Math.PI),i.k==="coin"&&i.stand&&(e.rx=Math.PI/2),i.k==="die"&&Object.assign(e,En(i.v||1)),i.k==="cup"&&i.down===!1&&(e.rx=Math.PI),i.k==="glass"&&i.flip&&(e.rx=Math.PI),i.k==="hand"&&(e.closed=i.closed?1:0,i.palm==="down"&&(e.rz=Math.PI),i.palm==="front"&&(e.rx=Math.PI/2)),(i.k==="band"||i.k==="clip")&&(e.rx=i.k==="band"?Math.PI/2:0),i.k==="rope"&&(e.len=i.len||.8),e}var zu=(i,e)=>JSON.stringify(i)===JSON.stringify(e);function Hu(i){let{start:e,steps:t}=i,n=Object.keys(e),s=n.filter(m=>xc(e[m])),r=n.filter(m=>!xc(e[m])),a=m=>xc(e[m])?e[m].id:m,o=[e,...t.map(m=>m.state)].flatMap(m=>n.filter(p=>!m[p].hide).map(p=>m[p])),l={card:[.32,.44],note:null,hand:[.2,.3],coin:[.13,.13],die:[.09,.09],cup:[.17,.17],ball:[.06,.06],band:[.12,.12],pencil:[.3,.05],clip:[.05,.08],bill:[.35,.17],cloth:[.3,.3],glass:[.16,.16]},c=m=>m.k==="note"?[(m.w||.46)/2,(m.h||.28)/2]:m.k==="rope"?[(m.len||.8)/2,.05]:m.k==="cloth"?[(m.w||.55)/2,(m.w||.55)/2]:l[m.k]||[.2,.2],h=o.flatMap(m=>[(m.x||0)-c(m)[0],(m.x||0)+c(m)[0]]),u=o.flatMap(m=>[(m.z||0)-c(m)[1],(m.z||0)+c(m)[1]]),d=o.map(m=>m.y||0),f=(Math.min(...h)+Math.max(...h))/2,g=(Math.min(...u)+Math.max(...u))/2,x=m=>e[m];return{piles:{},start:()=>({}),startFree:()=>Object.fromEntries(s.map(m=>{let p=br(x(m));return[e[m].id,{x:p.x,y:p.y,z:p.z,rotY:p.rotY}]})),startFace:()=>Object.fromEntries(s.map(m=>[e[m].id,!!e[m].face])),props:()=>Object.fromEntries(r.map(m=>{let p=e[m];return[m,{kind:p.k,side:p.side,gold:p.gold,txt:p.txt,w:p.w,h:p.h,len:p.len,color:p.color,water:p.water,r:p.k==="band"?p.ring:void 0,...wr(p)}]})),minR:1.3,fit:(Math.max(...h)-Math.min(...h))/2+.18,fitV:(Math.max(...u)-Math.min(...u))/2+.22,lookAt:[f,Math.min(.3,Math.max(...d)*.45),g],views:i.views||["diag","top","side"],marks:(i.marks||[]).map(a),labels:(i.labels3d||[]).map(m=>({...m,id:a(m.id)})),intro:t[0]?t[0].say:"",plan:()=>{let m=[],p=e;return t.forEach(v=>{let w=v.state,M=s.filter(T=>!zu(br(p[T]),br(w[T]))),E=r.filter(T=>!zu(wr(p[T]),wr(w[T])));M.length&&m.push({type:"place",cards:M.map(T=>({id:e[T].id,...br(w[T])})),stagger:M.length>6?50:120,dur:800,say:v.say}),E.length&&m.push({type:"prop",set:Object.fromEntries(E.map(T=>[T,wr(w[T])])),dur:900,say:v.say,lift:0}),m.push({type:"hold",ms:v.ms||Math.max(1500,(v.say||"").length*55),say:v.say}),p=w}),m},check:m=>{let p=t[t.length-1].state,v=s.every(M=>{let E=br(p[M]),T=m.free[e[M].id];return T&&Math.abs(T.x-E.x)<1e-9&&Math.abs(T.z-E.z)<1e-9&&!!m.face[e[M].id]===E.face}),w=r.every(M=>{let E=wr(p[M]),T=m.props[M];return Math.abs(T.x-E.x)<1e-9&&Math.abs(T.z-E.z)<1e-9&&T.vis===E.vis});return v&&w}}}var Gu=["AS","7D","KC","3H","JS","9C","QD","5H","2S","10D","6C","8H","4D","QS"],J_=["9C","4H","KD","2S","JH","6C","QS","3D","8H","5S","10C","7D","AH","JD"],Z_=["5C","JD","8S","3H","KS","6D","10S","4C","AH","7H","2D","QS"],K_=["QD","3C","9H","6S","JC","2H","KD","5S","10H","7C","4S","AD","JH","8S"],id=["3H","8S","QD","2C","7H","KS","5D","9C","JH","4S","10D","6C"],Q_=["2C","9S","KD","4H","JC","7D","AS","3H","QS","5C","10H","8D","6S","KC","2D","9H","JS","4C","QD","7H","10S"],xt=(i,e)=>Bt(i)?{\uB294:"\uC740",\uAC00:"\uC774",\uB97C:"\uC744",\uB77C\uACE0:"\uC774\uB77C\uACE0"}[e]:e,fn=i=>Bt(i)?"\uD328":"\uCE74\uB4DC";function sd(i,e=4){let t=ut(),n=[],s=t.overhandPeelTop(i,e),r=Ie(i[0]),a=i.length;s.forEach((c,h)=>{n.push({type:"move",from:"right",to:"left",n:a-c.right.length,say:h===0?`\u2460 \uB9E8 \uC704 \uD55C \uC7A5(${r})\uB9CC \uBA3C\uC800 \uC67C\uCABD\uC5D0 \uB5A8\uC5B4\uB728\uB9BD\uB2C8\uB2E4`:"\u2461 \uB098\uBA38\uC9C0\uB294 \uBA87 \uC7A5\uC529 \uB369\uC5B4\uB9AC\uC9F8 \uADF8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4"}),a=c.right.length}),n.push({type:"hold",ms:1800,say:`${r}\uC740 \uC774\uC81C \uB9E8 \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`}),n.push({type:"pile",from:"left",to:"right",say:"\u2462 \uC774 \uB371\uC744 \uB2E4\uC2DC \uB4E4\uACE0 \uD55C \uBC88 \uB354 \uC11E\uC2B5\uB2C8\uB2E4"});let o=s[s.length-1].left,l=t.overhandRunToLast(o,1,e);return a=o.length,l.forEach((c,h)=>{n.push({type:"move",from:"right",to:"left",n:a-c.right.length,say:h===l.length-1?`\u2464 \uB05D\uC5D0 \uB0A8\uACA8 \uB454 \uD55C \uC7A5(${r})\uC744 \uB9C8\uC9C0\uB9C9\uC73C\uB85C \uC5B9\uC2B5\uB2C8\uB2E4`:"\u2463 \uC774\uBC88\uC5D0\uB3C4 \uB369\uC5B4\uB9AC\uC9F8 \uB0B4\uB9AC\uACE0, \uB9E8 \uB05D \uD55C \uC7A5\uC740 \uB0A8\uACA8 \uB461\uB2C8\uB2E4"}),a=c.right.length}),n.push({type:"flip",pile:"left",n:1,say:"\u2465 \uB9E8 \uC704 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC5B4 \uBCFC\uAE4C\uC694?"}),n.push({type:"hold",ms:2800,say:`${r}\uC774 \uB9E8 \uC704\uB85C \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4`}),n}var j_=i=>({piles:{right:{x:.52},left:{x:-.52}},start:()=>({right:i.slice(),left:[]}),marks:[i[0]],labels:[{id:i[0],text:Ie(i[0])}],intro:`\uB9E8 \uC704 ${Ie(i[0])}(\uAE08\uC0C9 \uD14C\uB450\uB9AC)\uC774 \uC5B4\uB514\uB85C \uAC00\uB294\uC9C0 \uC9C0\uCF1C\uBCF4\uC138\uC694`,plan:()=>sd(i),check:e=>e.piles.left[0]===i[0]&&e.face[i[0]]===!0}),ex=({deck:i,sel:e,other:t,at:n=7,selName:s=Ie(e)})=>({piles:{deck:{x:0}},start:()=>({deck:i.slice()}),marks:[e],labels:[{id:e,text:Ie(e)},{id:t,text:Ie(t),plain:!0}],intro:`\uAD00\uAC1D\uC774 \uACE0\uB978 ${s}${xt(e,"\uB294")} \uC704\uC5D0\uC11C \uB458\uC9F8\uC785\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0\uB294 \uB2E4\uB978 \uCE74\uB4DC ${Ie(t)}${xt(t,"\uAC00")} \uC788\uC2B5\uB2C8\uB2E4`,plan:()=>[{type:"hold",ms:1800,say:`\uAD00\uAC1D\uC774 \uACE0\uB978 ${s}${xt(e,"\uB294")} \uC704\uC5D0\uC11C \uB458\uC9F8\uC785\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0\uB294 \uB2E4\uB978 \uD328 ${Ie(t)}${xt(t,"\uAC00")} \uC788\uC2B5\uB2C8\uB2E4`},{type:"view",name:"side",say:"\uB9E8 \uC704 \uB450 \uC7A5\uC758 \uB05D\uC744 \uC815\uD655\uD788 \uB9DE\uCDB0 \uD55C \uB369\uC5B4\uB9AC\uB85C \uC7A1\uC2B5\uB2C8\uB2E4"},{type:"flip",pile:"deck",n:2,say:`\uB450 \uC7A5\uC744 \uD55C \uC7A5\uCC98\uB7FC \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4. \uAD00\uAC1D\uC5D0\uAC8C\uB294 ${s}${xt(e,"\uAC00")} \uBCF4\uC785\uB2C8\uB2E4`},{type:"hold",ms:2200,say:"\uC606\uC5D0\uC11C \uBCF4\uBA74 \uB450 \uC7A5\uC774\uC9C0\uB9CC, \uC815\uBA74\uC5D0\uC11C\uB294 \uD55C \uC7A5\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4"},{type:"flip",pile:"deck",n:2,say:`\uB450 \uC7A5\uC744 \uD568\uAED8 \uB2E4\uC2DC \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4. \uC774\uC81C \uB9E8 \uC704\uB294 ${Ie(t)}\uC785\uB2C8\uB2E4`},{type:"view",name:"diag",say:`\uAD00\uAC1D\uC740 \uB9E8 \uC704\uAC00 \uC5EC\uC804\uD788 ${s}${xt(e,"\uB77C\uACE0")} \uBBFF\uC2B5\uB2C8\uB2E4`},{type:"insert",pile:"deck",at:n,say:`\uB9E8 \uC704 \uD55C \uC7A5(\uC0AC\uC2E4\uC740 ${Ie(t)})\uC744 \uAC00\uC6B4\uB370\uC5D0 \uAF42\uC2B5\uB2C8\uB2E4`},{type:"hold",ms:1400,say:"\uC190\uAC00\uB77D\uC744 \uD55C \uBC88 \uD295\uAE30\uBA74\u2026"},{type:"flip",pile:"deck",n:1,say:`\uB9E8 \uC704\uB97C \uB4A4\uC9D1\uC73C\uBA74 ${s}${xt(e,"\uAC00")} \uC62C\uB77C\uC640 \uC788\uC2B5\uB2C8\uB2E4`},{type:"hold",ms:2800,say:`${s}${xt(e,"\uAC00")} \uAC00\uC6B4\uB370\uC5D0\uC11C \uB9E8 \uC704\uB85C \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4`}],check:r=>r.piles.deck[0]===e&&r.face[e]===!0&&r.piles.deck.indexOf(t)===n}),tx=({deck:i,bottom:e,second:t})=>({piles:{hand:{x:-.3,y:.55},table:{x:.58,z:.4}},fit:1.12,start:()=>({hand:i.slice(),table:[]}),lookAt:[.1,.3,0],views:["diag","side","below"],marks:[e],labels:[{id:e,text:Ie(e)},{id:t,text:Ie(t),plain:!0}],intro:"\uB4B7\uBA74\uC774 \uC704\uB85C \uC624\uAC8C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uB9E8 \uC544\uB798\uB97C \uAE30\uC5B5\uD558\uC138\uC694",plan:()=>[{type:"view",name:"below",say:`\uC544\uB798\uC5D0\uC11C \uBCF4\uBA74 \uB9E8 \uC544\uB798\uB294 ${dt(e)}\uC785\uB2C8\uB2E4`},{type:"hold",ms:1800,say:"\uAD00\uAC1D\uC5D0\uAC8C \uC774 \uD328\uB97C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"},{type:"shift",ids:[e],dz:-.18,say:"\uC57D\uC9C0\uB85C \uB9E8 \uC544\uB798 \uD55C \uC7A5\uB9CC \uBAB8 \uCABD\uC73C\uB85C \uC0B4\uC9DD \uB2F9\uAE41\uB2C8\uB2E4"},{type:"hold",ms:1800,say:`\uC55E\uCABD\uC5D0 \uB458\uC9F8 \uC7A5(${Ie(t)})\uC758 \uB05D\uC774 \uB4DC\uB7EC\uB0A9\uB2C8\uB2E4`},{type:"take",id:t,to:"table",say:"\uC624\uB978\uC190\uC740 \uB4DC\uB7EC\uB09C \uB458\uC9F8 \uC7A5\uC744 \uBE7C\uB0B4 \uD14C\uC774\uBE14\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"},{type:"shift",ids:[e],dz:.18,say:"\uB2F9\uACBC\uB358 \uB9E8 \uC544\uB798 \uC7A5\uC740 \uC81C\uC790\uB9AC\uB85C \uBC00\uC5B4 \uB123\uC2B5\uB2C8\uB2E4"},{type:"view",name:"diag",say:`\uAD00\uAC1D\uC740 ${dt(e)}${xt(e,"\uAC00")} \uD14C\uC774\uBE14\uC5D0 \uB193\uC600\uB2E4\uACE0 \uBBFF\uC2B5\uB2C8\uB2E4`},{type:"flip",pile:"table",n:1,say:"\uD14C\uC774\uBE14\uC758 \uD328\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"},{type:"hold",ms:2800,say:`${dt(e)}${xt(e,"\uAC00")} ${dt(t)}\uB85C \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4`}],check:n=>n.piles.table[0]===t&&n.face[t]===!0&&n.piles.hand[n.piles.hand.length-1]===e}),nx=({deck:i,bottom:e})=>({piles:{right:{x:.42,y:.5},left:{x:-.5,z:.1}},start:()=>({right:i.slice(),left:[]}),lookAt:[0,.25,0],marks:[e],labels:[{id:e,text:`${Ie(e)} \uC608\uC5B8`}],intro:`\uC608\uC5B8\uC740 \uB9E8 \uC544\uB798 \uD328, ${dt(e)}\uC785\uB2C8\uB2E4`,plan:()=>[{type:"hold",ms:1600,say:"\uC624\uB978\uC190\uC740 \uC9E7\uC740 \uCABD\uC744 \uC704\uC5D0\uC11C \uC7A1\uACE0 \uC788\uC2B5\uB2C8\uB2E4"},...[3,2,3,2].map((t,n)=>({type:"move",from:"right",to:"left",n:t,fast:!0,say:n===0?"\uC67C\uC190\uC73C\uB85C \uC704\uCABD \uBA87 \uC7A5\uC744 \uB04C\uC5B4\uB0B4\uB9BD\uB2C8\uB2E4":"\uACC4\uC18D \uB0B4\uB9BD\uB2C8\uB2E4. \uC624\uB978\uC190 \uB369\uC5B4\uB9AC\uC758 \uB9E8 \uC544\uB798\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"})),{type:"hold",ms:1300,say:'\uAD00\uAC1D\uC774 "\uBA48\uCDB0"\uB77C\uACE0 \uB9D0\uD569\uB2C8\uB2E4'},{type:"tilt",pile:"right",angle:-1.25,say:"\uC624\uB978\uC190 \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uBC14\uB2E5 \uD328\uB97C \uAD00\uAC1D\uC5D0\uAC8C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"},{type:"hold",ms:2600,say:`\uC5B8\uC81C \uBA48\uCDB0\uB3C4 \uBCF4\uC774\uB294 \uAC83\uC740 \uCC98\uC74C \uBC14\uB2E5 \uD328, ${dt(e)}\uC785\uB2C8\uB2E4`},{type:"tilt",pile:"right",angle:0,say:"\uB369\uC5B4\uB9AC\uB97C \uB2E4\uC2DC \uB0B4\uB9BD\uB2C8\uB2E4"},{type:"hold",ms:2e3,say:`\uBD09\uD22C \uC18D \uC608\uC5B8\uB3C4 ${dt(e)}\uC785\uB2C8\uB2E4`}],check:t=>t.piles.right[t.piles.right.length-1]===e&&t.tilt.right===0}),ix=({deck:i,n:e=7})=>{let t=i[0];return{piles:{deck:{x:-.5},a:{x:.45}},start:()=>({deck:i.slice()}),fit:1.15,marks:[t],labels:[{id:t,text:`\uC608\uC5B8 ${Ie(t)}`}],intro:`\uB9E8 \uC704 ${Ie(t)}${xt(t,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`,plan:()=>[{type:"hold",ms:1800,say:`\uB9E8 \uC704 ${Ie(t)}${xt(t,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`},{type:"move",from:"deck",to:"a",n:e,say:`\uAD00\uAC1D\uC774 \uC704\uCABD \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. ${Ie(t)}${xt(t,"\uB294")} \uADF8 \uB369\uC5B4\uB9AC \uB9E8 \uC704\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`},{type:"pile",from:"deck",to:"a",yaw:Math.PI/2,say:"\uB0A8\uC740 \uB369\uC5B4\uB9AC\uB97C 90\uB3C4 \uB3CC\uB824 \uADF8 \uC704\uC5D0 \uC2ED\uC790\uB85C \uC62C\uB9BD\uB2C8\uB2E4"},{type:"view",name:"side",say:"\uC7A0\uC2DC \uB2E4\uB978 \uC774\uC57C\uAE30\uB85C \uC2DC\uAC04\uC744 \uB055\uB2C8\uB2E4"},{type:"hold",ms:2400,say:`\uC2ED\uC790 \uC544\uB798\uC5D0\uB294 \uCC98\uC74C\uC758 \uB9E8 \uC704 ${Ie(t)}${xt(t,"\uAC00")} \uADF8\uB300\uB85C \uC788\uC2B5\uB2C8\uB2E4`},{type:"view",name:"diag",say:"\uAD00\uAC1D\uC740 \uC5B4\uB290 \uB369\uC5B4\uB9AC\uAC00 \uC704\uC600\uB294\uC9C0 \uC78A\uC5B4\uBC84\uB9BD\uB2C8\uB2E4"},{type:"move",from:"a",to:"deck",n:i.length-e,say:"\uC2ED\uC790\uB85C \uC62C\uB9B0 \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uCE58\uC6C1\uB2C8\uB2E4"},{type:"flipCard",ids:[t],say:'"\uC798\uB9B0 \uC790\uB9AC"\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026'},{type:"hold",ms:2800,say:`\uC608\uC5B8\uD55C ${dt(t)}\uC785\uB2C8\uB2E4`}],check:n=>n.piles.a[0]===t&&n.face[t]===!0}};function sx(){let i=ut(),e=[];for(let s=0;s<6;s++)e.push({type:"move",from:"deck",to:"right",n:1,fast:!0,say:"\uC704\uC5D0\uC11C 6\uC7A5\uC744 \uD55C \uC7A5\uC529 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. \uADF8\uB7EC\uBA74 \uC774 \uB369\uC5B4\uB9AC\uB294 \uC21C\uC11C\uAC00 \uB4A4\uC9D1\uD799\uB2C8\uB2E4"});e.push({type:"pile",from:"deck",to:"left",say:"\uB0A8\uC740 6\uC7A5\uC744 \uC606\uC5D0 \uB461\uB2C8\uB2E4"});let t=i.gilbreath(id,6,i.seeded(12));e.push({type:"riffle",from:["left","right"],to:"mix",order:t,say:"\uAD00\uAC1D\uC774 \uB450 \uB369\uC5B4\uB9AC\uB97C \uD55C \uBC88 \uB9AC\uD50C \uC154\uD50C\uD569\uB2C8\uB2E4"}),e.push({type:"hold",ms:1400,say:"\uC11E\uC778 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC9C0\uB9CC \uADDC\uCE59\uC740 \uADF8\uB300\uB85C \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4"}),e.push({type:"view",name:"top",say:"\uC704\uC5D0\uC11C\uBD80\uD130 \uB450 \uC7A5\uC529 \uC9D1\uC5B4 \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"});let n=[];for(let s=0;s<6;s++){let r=s%2===0?-.6:.6,a=(Math.floor(s/2)-1)*1;n.push({id:t[2*s],x:r-.16,z:a,face:!0}),n.push({id:t[2*s+1],x:r+.16,z:a,y:.016*1.5,face:!0})}return e.push({type:"place",cards:n,say:"\uC704\uC5D0\uC11C\uBD80\uD130 \uB450 \uC7A5\uC529 \uC9D1\uC5B4 \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"}),e.push({type:"hold",ms:3200,say:"\uC5B4\uB290 \uC30D\uC774\uB098 \uBE68\uAC15 \uD558\uB098, \uAC80\uC815 \uD558\uB098\uC785\uB2C8\uB2E4"}),e}var rx=[-.85,-.15,.55],ax=["\uB9E8 \uC704","\uAC00\uC6B4\uB370","\uB9E8 \uC544\uB798"];function rd(i,{pick:e,places:t=[1,1,1],rowGap:n=.3,z0:s=-.95}){let r=pt(i),a=r.s.piles.hand.length,o=Bt(e)?"\uD328":"\uCE74\uB4DC",l=["\uAD00\uAC1D\uC740 \uB9C8\uC74C\uC18D\uC73C\uB85C \uD55C \uC7A5\uC744 \uACE0\uB974\uACE0, \uC5B4\uB290 \uC5F4\uC5D0 \uC788\uB294\uC9C0\uB9CC \uB9D0\uD569\uB2C8\uB2E4","\uC774\uBC88\uC5D0\uB294 \uC5B4\uB290 \uC5F4\uC778\uC9C0 \uB2E4\uC2DC \uBB3B\uC2B5\uB2C8\uB2E4","\uB9C8\uC9C0\uB9C9\uC73C\uB85C \uD55C \uBC88\uB9CC \uB354 \uBB3B\uC2B5\uB2C8\uB2E4"];r.add({type:"hold",ms:1600,say:`${a}\uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB4E4\uACE0 \uC2DC\uC791\uD569\uB2C8\uB2E4. \uAE08\uC0C9 ${o}\uAC00 \uAD00\uAC1D\uC774 \uACE0\uB97C ${o}\uC785\uB2C8\uB2E4`});for(let h=0;h<3;h++){let u=r.s.piles.hand.slice(),d=u.map((p,v)=>{let w=Math.floor(v/3);return{id:p,x:rx[v%3],z:s+w*n,y:.016/2+w*.016*1.5,face:!0}});r.add({type:"place",cards:d,stagger:150,lift:.18,dur:700,say:h===0?`\uB9E8 \uC704 ${o}\uBD80\uD130 \uC67C\uCABD, \uAC00\uC6B4\uB370, \uC624\uB978\uCABD \uC21C\uC11C\uB85C \uD55C \uC7A5\uC529 \uB3CC\uC544\uAC00\uBA70 \uB193\uC2B5\uB2C8\uB2E4`:"\uB2E4\uC2DC \uC67C\uCABD, \uAC00\uC6B4\uB370, \uC624\uB978\uCABD \uC21C\uC11C\uB85C \uD55C \uC7A5\uC529 \uB3CC\uC544\uAC00\uBA70 \uB193\uC2B5\uB2C8\uB2E4"});let f=p=>u.filter((v,w)=>w%3===p),g=[0,1,2].find(p=>f(p).includes(e));r.add({type:"hold",ms:1800,say:l[h]});let x=[0,1,2].filter(p=>p!==g);x.splice(t[h],0,g);let m=(p,v)=>p!==g?v===0?"\uB2E4\uB978 \uC5F4 \uD558\uB098\uB97C \uBA3C\uC800 \uBAA8\uC74D\uB2C8\uB2E4":"\uB098\uBA38\uC9C0 \uC5F4\uC744 \uBAA8\uC544 \uC5B9\uC2B5\uB2C8\uB2E4":t[h]===1&&t.every(w=>w===1)?"\uACE0\uB978 \uC5F4\uC744 \uADF8 \uC704\uC5D0 \uC313\uC2B5\uB2C8\uB2E4. \uACE0\uB978 \uC5F4\uC740 \uBC18\uB4DC\uC2DC \uAC00\uC6B4\uB370\uC785\uB2C8\uB2E4":`\uACE0\uB978 \uC5F4\uC744 \uBAA8\uC74D\uB2C8\uB2E4. \uC774\uBC88 \uB77C\uC6B4\uB4DC\uC5D0\uB294 ${ax[t[h]]}\uC5D0 \uC624\uAC8C \uD569\uB2C8\uB2E4`;x.forEach((p,v)=>r.add({type:"collect",ids:f(p).slice().reverse(),to:"hand",say:m(p,v)})),r.add({type:"flip",pile:"hand",n:a,say:"\uBAA8\uC740 \uB354\uBBF8\uB97C \uB4A4\uC9D1\uC5B4 \uB2E4\uC2DC \uB4B7\uBA74\uC774 \uC704\uB85C \uC624\uAC8C \uB4ED\uB2C8\uB2E4"})}let c=r.s.piles.hand.indexOf(e)+1;for(let h=0;h<c-1;h++)r.add({type:"move",from:"hand",to:"count",n:1,fast:!0,gap:110,say:`\uC704\uC5D0\uC11C ${c-1}\uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4`});return r.add({type:"flipCard",ids:[r.s.piles.hand[0]],say:`${c}\uBC88\uC9F8 ${o}\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026`}),r.add({type:"hold",ms:2800,say:`\uAD00\uAC1D\uC774 \uACE0\uB978 ${dt(e)}\uC785\uB2C8\uB2E4`}),r.events}var ox=i=>rd(i,{pick:"9H"}),Vu=({deck:i,pick:e,places:t=[1,1,1],rowGap:n,z0:s,fit:r=1.65,fitV:a=1.5,hw:o,target:l})=>({piles:{hand:{x:1.25,z:-.15},count:{x:1.25,z:-1.1}},start:()=>({hand:i.slice()}),fit:r,fitV:a,lookAt:[.2,.1,-.05],marks:[e],labels:[{id:e,text:`\uACE0\uB978 ${o?"\uD328":"\uCE74\uB4DC"} ${Ie(e)}`}],intro:`${i.length}\uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB4E4\uACE0 \uC2DC\uC791\uD569\uB2C8\uB2E4`,plan:c=>rd(c,{pick:e,places:t,rowGap:n,z0:s}),check:c=>c.piles.hand[0]===e&&c.face[e]===!0&&c.piles.count.length===(l||11)-1});function Do({deck:i,sel:e,key:t,keyTop:n,intro:s,pickSay:r,cutSay:a,revealSay:o,endSay:l,hw:c}){return{piles:{deck:{x:-.55},spect:{x:.6,z:.55},cut:{x:.6,z:-.45}},start:()=>({deck:i()}),fit:1.45,marks:[e],labels:[{id:e,text:`\uAD00\uAC1D ${Ie(e)}`},{id:t,text:`\uC5F4\uC1E0 ${Ie(t)}`,plain:!0},...n?[{id:n,text:Ie(n),plain:!0}]:[]],intro:s,plan:h=>{let u=pt(h);u.add({type:"hold",ms:1800,say:s}),u.add({type:"take",id:e,to:"spect",say:r}),u.add({type:"flipCard",ids:[e],say:"\uAD00\uAC1D\uC774 \uCE74\uB4DC\uB97C \uBCF4\uACE0 \uAE30\uC5B5\uD569\uB2C8\uB2E4"}),u.add({type:"flipCard",ids:[e],say:"\uB2E4\uC2DC \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4"}),u.add({type:"take",id:e,to:"deck",slideOut:0,say:"\uADF8 \uCE74\uB4DC\uB97C \uB371 \uB9E8 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"}),u.add({type:"move",from:"deck",to:"cut",n:Math.floor(u.s.piles.deck.length/2),say:"\uC704\uCABD \uC808\uBC18\uC744 \uB4E4\uC5B4 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),u.add({type:"pile",from:"deck",to:"cut",say:a}),u.add({type:"hold",ms:1600,say:a});let d=u.s.piles.cut.slice(),f=c?.12:.13;return u.add({type:"place",cards:Bn(d,{x0:-(d.length-1)*f/2,dx:f,z:.05,face:!0}),stagger:70,say:o}),u.add({type:"hold",ms:3e3,say:l}),u.events},check:h=>{let u=Object.keys(h.free).sort((f,g)=>h.free[f].x-h.free[g].x),d=u.indexOf(t);return u[d+1]===e&&(!n||u[d+2]===n)}}}function Wu({deck:i,known:e,n:t,hw:n,intro:s}){return{views:["top","diag","side"],piles:{deck:{x:-1.8,z:1.5},pocket:{x:1.8,z:1.5},twelve:{x:-1.8,z:-1.5}},start:()=>({deck:i()}),fit:2.5,fitV:2.25,marks:[e],labels:[{id:e,text:`\uC608\uC5B8 ${Ie(e)}`}],intro:s,plan:r=>{let a=pt(r);a.add({type:"hold",ms:2e3,say:s}),a.add({type:"move",from:"deck",to:"pocket",n:t,say:`\uAD00\uAC1D\uC774 1~12 \uC911 \uC22B\uC790(\uC608: ${t})\uB97C \uC815\uD574 \uADF8\uB9CC\uD07C \uC704\uC5D0\uC11C \uBE7C\uC5B4 \uC228\uAE41\uB2C8\uB2E4`});for(let l=0;l<12;l++)a.add({type:"move",from:"deck",to:"twelve",n:1,fast:!0,gap:120,say:"12\uC7A5\uC744 \uD55C \uC7A5\uC529 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. \uC21C\uC11C\uAC00 \uB4A4\uC9D1\uD799\uB2C8\uB2E4"});a.add({type:"pile",from:"twelve",to:"deck",say:"\uC774 \uB354\uBBF8\uB97C \uB2E4\uC2DC \uB371 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"});let o=a.s.piles.deck.slice(0,12).map((l,c)=>({id:l,...Nu(c+1,1.2),face:!1}));return a.add({type:"place",cards:o,stagger:230,say:"\uC704\uC5D0\uC11C\uBD80\uD130 1\uC2DC, 2\uC2DC \u2026 12\uC2DC \uC790\uB9AC\uC5D0 \uCC28\uB840\uB85C \uB193\uC2B5\uB2C8\uB2E4"}),a.add({type:"view",name:"top",say:`\uC228\uAE34 \uC7A5\uC218\uC640 \uAC19\uC740 ${t}\uC2DC \uC790\uB9AC\uB97C \uBD05\uB2C8\uB2E4`}),a.add({type:"flipCard",ids:[o[t-1].id],say:`${t}\uC2DC \uC790\uB9AC \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026`}),a.add({type:"hold",ms:2800,say:`\uC608\uC5B8\uD55C ${dt(e)}\uC785\uB2C8\uB2E4`}),a.events},check:r=>r.face[e]===!0&&!!r.free[e]}}function Xu({deck:i,bases:e,top:t,sub:n,remaining:s,hw:r}){return{t:.008,piles:{deck:{x:0,z:-.95},p1:{x:r?-.65:-.75,z:.35},p2:{x:0,z:.35},p3:{x:r?.65:.75,z:.35}},start:()=>({deck:i()}),fit:1.2,fitV:1.4,lookAt:[0,.1,-.25],marks:e.map(a=>a.id),labels:[],intro:"\uB9E8 \uC704 \uCE74\uB4DC\uC758 \uAC12\uBD80\uD130 \uC138\uC5B4 \uB354\uBBF8\uB97C \uB9CC\uB4ED\uB2C8\uB2E4",plan:a=>{let o=pt(a);o.add({type:"hold",ms:1600,say:r?"\uD328\uB97C \uD55C \uC7A5 \uC55E\uBA74\uC73C\uB85C \uB193\uACE0 \uADF8 \uB2EC\uBD80\uD130 12\uAE4C\uC9C0 \uC138\uBA70 \uC5B9\uC2B5\uB2C8\uB2E4":"A=1, J=11, Q=12, K=13\uC73C\uB85C \uC149\uB2C8\uB2E4"}),e.forEach((c,h)=>{let u=`p${h+1}`;o.add({type:"move",from:"deck",to:u,n:1,face:!0,say:`${Ie(c.id)}\uB97C \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4`}),o.add({type:"move",from:"deck",to:u,n:c.size-1,face:!0,say:`${c.value}\uBD80\uD130 ${t}\uAE4C\uC9C0 \uC138\uBA70 ${c.size-1}\uC7A5\uC744 \uC5B9\uC2B5\uB2C8\uB2E4 (${t+1} \u2212 ${c.value} = ${c.size}\uC7A5)`}),o.add({type:"flip",pile:u,n:c.size,say:"\uB354\uBBF8\uB97C \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC5B4 \uB193\uC2B5\uB2C8\uB2E4. \uCC98\uC74C \uCE74\uB4DC\uB294 \uC774\uC81C \uB9E8 \uC704\uC5D0 \uB4B7\uBA74\uC73C\uB85C \uC788\uC2B5\uB2C8\uB2E4"})}),o.add({type:"hold",ms:2200,say:`\uC138 \uB354\uBBF8\uB97C \uACE0\uB974\uACE0 \uB098\uBA38\uC9C0\uB97C \uBC1B\uC544 \uC149\uB2C8\uB2E4. \uB0A8\uC740 \uCE74\uB4DC\uB294 ${s}\uC7A5\uC785\uB2C8\uB2E4`}),o.add({type:"flipCard",ids:[e[0].id,e[1].id],stagger:400,say:"\uB450 \uB354\uBBF8\uC758 \uB9E8 \uC704(\uCC98\uC74C \uB193\uC740 \uCE74\uB4DC)\uB97C \uB4A4\uC9D1\uC5B4 \uBD05\uB2C8\uB2E4"});let l=s-n-e[0].value-e[1].value;return o.add({type:"hold",ms:2600,say:`${s} \u2212 ${n} \u2212 ${e[0].value} \u2212 ${e[1].value} = ${l}`}),o.add({type:"flipCard",ids:[e[2].id],say:`\uB9C8\uC9C0\uB9C9 \uB354\uBBF8\uC758 \uCC98\uC74C \uCE74\uB4DC\uB294 ${l}${r?"\uC6D4":""}\uC785\uB2C8\uB2E4`}),o.add({type:"hold",ms:2600,say:`\uB9C8\uC9C0\uB9C9 \uB354\uBBF8\uC758 \uCC98\uC74C \uCE74\uB4DC\uB294 ${l}${r?"\uC6D4":""}\uC785\uB2C8\uB2E4`}),o.events},check:a=>a.piles.p3[0]===e[2].id&&a.face[e[2].id]===!0&&a.piles.deck.length===s}}function $u({deck:i,sel:e,intro:t,endSay:n}){return{piles:{hand:{x:.5,y:.3},table:{x:-.5}},start:()=>({hand:i()}),marks:[e],labels:[{id:e,text:Ie(e)}],intro:t,plan:s=>{let r=pt(s);for(r.add({type:"hold",ms:1800,say:t});r.s.piles.hand.length>1;)r.add({type:"move",from:"hand",to:"table",n:1,fast:!0,gap:120,say:"\uD55C \uC7A5\uC740 \uD14C\uC774\uBE14\uC5D0 \uB0B4\uB9AC\uACE0"}),r.s.piles.hand.length>1&&r.add({type:"insert",pile:"hand",at:"bottom",fast:!0,gap:120,say:"\uB2E4\uC74C \uD55C \uC7A5\uC740 \uB9E8 \uC544\uB798\uB85C \uBCF4\uB0C5\uB2C8\uB2E4"});return r.add({type:"flipCard",ids:[r.s.piles.hand[0]],say:"\uB9C8\uC9C0\uB9C9 \uB0A8\uC740 \uD55C \uC7A5\uC744 \uB4A4\uC9D1\uC73C\uBA74\u2026"}),r.add({type:"hold",ms:2800,say:n}),r.events},check:s=>s.piles.hand.length===1&&s.piles.hand[0]===e&&s.face[e]===!0}}function vc({deck:i,targets:e,xs:t,fit:n,intro:s,hw:r,what:a="\uC5D0\uC774\uC2A4",endSay:o=r?"\uACE0\uB3C4\uB9AC \uC138 \uC7A5\uC785\uB2C8\uB2E4":"\uB124 \uC7A5 \uBAA8\uB450 \uC5D0\uC774\uC2A4\uC785\uB2C8\uB2E4"}){let l=e.length,c={};return t.forEach((h,u)=>{c[`p${u+1}`]={x:h}}),{piles:c,start:()=>({p1:i()}),fit:n,marks:e,labels:[],intro:s,plan:h=>{let u=pt(h),d=u.s.piles.p1.length;u.add({type:"hold",ms:1800,say:s}),l===4?(u.add({type:"move",from:"p1",to:"p3",n:d/2,say:"\uAD00\uAC1D\uC774 \uC704\uCABD \uC808\uBC18\uC744 \uC624\uB978\uCABD\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),u.add({type:"move",from:"p1",to:"p2",n:d/4,say:"\uC67C\uCABD \uB369\uC5B4\uB9AC\uC758 \uC704\uCABD \uC808\uBC18\uC744 \uADF8 \uC606\uC5D0"}),u.add({type:"move",from:"p3",to:"p4",n:d/4,say:`\uC624\uB978\uCABD \uB369\uC5B4\uB9AC\uC758 \uC704\uCABD \uC808\uBC18\uC744 \uB9E8 \uC624\uB978\uCABD\uC5D0. ${a}\uB294 \uB9E8 \uC624\uB978\uCABD \uB354\uBBF8\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`})):(u.add({type:"move",from:"p1",to:"p3",n:d/3,say:"\uAD00\uAC1D\uC774 \uC704\uCABD 3\uBD84\uC758 1\uC744 \uC624\uB978\uCABD \uB05D\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),u.add({type:"move",from:"p1",to:"p2",n:d/3,say:"\uB2E4\uC74C \uB369\uC5B4\uB9AC\uB97C \uAC00\uC6B4\uB370\uC5D0. \uC0C8 \uC138 \uC7A5\uC740 \uC624\uB978\uCABD \uB05D \uB354\uBBF8\uC5D0 \uC788\uC2B5\uB2C8\uB2E4"}));let f=Object.keys(c);return f.forEach((g,x)=>{let m=x===f.length-1?"\uB9C8\uC9C0\uB9C9 \uB354\uBBF8":`${x+1}\uBC88\uC9F8 \uB354\uBBF8`;u.add({type:"toBottom",pile:g,n:l-1,say:`${m}: \uC704 ${l-1}\uC7A5\uC744 \uB369\uC5B4\uB9AC\uC9F8 \uB9E8 \uC544\uB798\uB85C`}),f.filter(p=>p!==g).forEach(p=>u.add({type:"move",from:g,to:p,n:1,fast:!0,gap:150,say:`${m}: \uB2E4\uC74C ${l-1}\uC7A5\uC744 \uB2E4\uB978 \uB354\uBBF8\uC5D0 \uD55C \uC7A5\uC529`}))}),u.add({type:"flipCard",ids:f.map(g=>u.s.piles[g][0]),say:"\uAC01 \uB354\uBBF8\uC758 \uB9E8 \uC704\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),u.add({type:"hold",ms:2800,say:o}),u.events},check:h=>Object.keys(c).map(u=>h.piles[u][0]).sort().join()===e.slice().sort().join()&&e.every(u=>h.face[u])}}function Yu({deck:i,next:e,intro:t,ruleSay:n,hw:s}){return{t:.007,piles:{deck:{x:-.45},cut:{x:.45},spect:{x:.45,z:1.05}},start:()=>({deck:i()}),fit:1.25,fitV:1.45,lookAt:[0,.1,.15],marks:[],labels:[],intro:t,plan:r=>{let a=pt(r),o=a.s.piles.deck.slice(0,6),l=s?.3:.34;a.add({type:"place",cards:Bn(o,{x0:-.85,dx:l,z:1.05,face:!0}),stagger:160,say:n}),a.add({type:"hold",ms:2600,say:n}),a.add({type:"collect",ids:o,to:"deck",face:!1,say:"\uB2E4\uC2DC \uB371 \uC704\uC5D0 \uADF8\uB300\uB85C \uBAA8\uC74D\uB2C8\uB2E4"}),a.add({type:"move",from:"deck",to:"cut",n:17,say:"\uAD00\uAC1D\uC774 \uC704\uCABD \uB369\uC5B4\uB9AC\uB97C \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),a.add({type:"pile",from:"deck",to:"cut",say:"\uC544\uB798 \uB369\uC5B4\uB9AC\uB97C \uADF8 \uC704\uC5D0 \uC5B9\uC5B4 \uCEF7\uC744 \uB9C8\uCE69\uB2C8\uB2E4. \uC21C\uC11C\uB294 \uADF8\uB300\uB85C \uB3CC\uAE30\uB9CC \uD569\uB2C8\uB2E4"});let c=a.s.piles.cut[a.s.piles.cut.length-1],h=a.s.piles.cut[0];return a.add({type:"tilt",pile:"cut",angle:-1.2,say:"\uB371\uC744 \uC815\uB9AC\uD558\uB294 \uCC99 \uAE30\uC6B8\uC5EC \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB97C \uC2AC\uCA4D \uBD05\uB2C8\uB2E4"}),a.add({type:"hold",ms:2200,say:`\uB9E8 \uC544\uB798\uB294 ${dt(c)}\uC785\uB2C8\uB2E4`}),a.add({type:"tilt",pile:"cut",angle:0,say:`\uB9E8 \uC544\uB798\uB294 ${dt(c)}\uC785\uB2C8\uB2E4`}),a.add({type:"take",id:h,to:"spect",slideOut:0,say:"\uAD00\uAC1D\uC774 \uB9E8 \uC704 \uCE74\uB4DC\uB97C \uAC00\uC838\uAC11\uB2C8\uB2E4"}),a.add({type:"hold",ms:2600,say:e(c,h)}),a.add({type:"flipCard",ids:[h],say:`\uB9DE\uC2B5\uB2C8\uB2E4. ${dt(h)}\uC785\uB2C8\uB2E4`}),a.add({type:"hold",ms:2400,say:`\uB9DE\uC2B5\uB2C8\uB2E4. ${dt(h)}\uC785\uB2C8\uB2E4`}),a.events},check:r=>{let a=r.piles.spect[0],o=r.piles.cut[r.piles.cut.length-1];return r.face[a]===!0&&(s?ut().nextMonth(ut().monthOf(o))===ut().monthOf(a):ut().stebbinsNext(o)===a)}}}var No=["2S","9H","KC","6D","4D","JS","7C","QH","5S","8D"];function lx(i){let e=pt(i),t="6D",n=o=>Bn(o,{x0:-.765,dx:.17,z:.5});e.add({type:"place",cards:n(e.s.piles.a.slice()),stagger:60,dur:600,say:"\uC55E\uB4A4\uB97C \uBC88\uAC08\uC544 \uB193\uC740 \uCE74\uB4DC 10\uC7A5\uC785\uB2C8\uB2E4. \uAD00\uAC1D\uC774 \uC55E\uBA74 \uCE74\uB4DC \uD558\uB098\uB97C \uAE30\uC5B5\uD558\uACE0 \uB4A4\uC9D1\uC5B4 \uB461\uB2C8\uB2E4"}),e.add({type:"hold",ms:2600,say:"\uAD00\uAC1D \uCE74\uB4DC 6\u2666\uB9CC \uBC88\uAC08\uC544 \uB193\uC778 \uADDC\uCE59\uC5D0\uC11C \uBC97\uC5B4\uB098 \uC788\uC2B5\uB2C8\uB2E4"}),e.add({type:"collect",ids:No.slice(),to:"a",say:"\uC21C\uC11C\uC640 \uBC29\uD5A5 \uADF8\uB300\uB85C \uD55C \uBB36\uC74C\uC73C\uB85C \uBAA8\uC74D\uB2C8\uB2E4"});let s="a";[3,6,2,7].forEach((o,l)=>{let c=s==="a"?"b":"a";e.add({type:"flip",pile:s,n:2,say:"\uAD00\uAC1D\uC774 \uB9E8 \uC704 \uB450 \uC7A5\uC744 \uD568\uAED8 \uB4A4\uC9D1\uACE0"}),e.add({type:"move",from:s,to:c,n:o,say:"\uC6D0\uD558\uB294 \uACF3\uC5D0\uC11C \uCEF7\uD569\uB2C8\uB2E4"}),e.add({type:"pile",from:s,to:c,say:"\uC6D0\uD558\uB294 \uACF3\uC5D0\uC11C \uCEF7\uD569\uB2C8\uB2E4"}),s=c}),e.add({type:"hold",ms:1600,say:"\uC644\uC804\uD788 \uB4A4\uC11E\uC600\uC2B5\uB2C8\uB2E4. \uD0C1\uC790 \uC544\uB798\uB85C \uAC00\uC838\uAC11\uB2C8\uB2E4"});let a=e.s.piles[s].slice();return e.add({type:"flipCard",ids:a.filter((o,l)=>l%2===1),stagger:120,say:"\uB458\uC9F8, \uB137\uC9F8, \uC5EC\uC12F\uC9F8\u2026 \uCE74\uB4DC\uB9CC \uC81C\uC790\uB9AC\uC5D0\uC11C \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4"}),e.add({type:"place",cards:n(e.s.piles[s].slice()),stagger:60,dur:600,say:"\uD3BC\uCE58\uBA74 \uAD00\uAC1D \uCE74\uB4DC\uB9CC \uBC29\uD5A5\uC774 \uB2E4\uB985\uB2C8\uB2E4"}),e.add({type:"hold",ms:3e3,say:"\uD3BC\uCE58\uBA74 \uAD00\uAC1D \uCE74\uB4DC\uB9CC \uBC29\uD5A5\uC774 \uB2E4\uB985\uB2C8\uB2E4"}),e.events}function cx(i){let e=pt(i),t="JD";e.add({type:"hold",ms:2e3,say:"\uB9E8 \uC544\uB798 \uCE74\uB4DC 2\u2660 \uD55C \uC7A5\uB9CC \uC55E\uB4A4\uB97C \uBC18\uB300\uB85C \uB123\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4"}),e.add({type:"take",id:t,to:"spect",say:"\uAD00\uAC1D\uC774 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:[t],say:"\uAD00\uAC1D\uC774 \uCE74\uB4DC\uB97C \uBCF4\uB294 \uC0AC\uC774\uC5D0"}),e.add({type:"flip",pile:"deck",n:e.s.piles.deck.length,say:"\uB9C8\uC220\uC0AC\uB294 \uB371\uC744 \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0 \uBCF4\uC774\uB294 \uAC83\uC740 2\u2660\uC758 \uB4B7\uBA74\uC785\uB2C8\uB2E4"}),e.add({type:"hold",ms:2200,say:"\uAC89\uBCF4\uAE30\uC5D0\uB294 \uADF8\uB300\uB85C\uC9C0\uB9CC \uADF8 \uC544\uB798\uB294 \uC804\uBD80 \uC55E\uBA74\uC785\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:[t],say:"\uAD00\uAC1D\uC774 \uCE74\uB4DC\uB97C \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4"}),e.add({type:"take",id:t,to:"deck",at:6,slideOut:0,say:"\uB4B7\uBA74 \uADF8\uB300\uB85C \uB371 \uAC00\uC6B4\uB370\uC5D0 \uB123\uC2B5\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:[e.s.piles.deck[0]],say:"\uD0C1\uC790 \uC544\uB798\uC5D0\uC11C \uB9E8 \uC704 \uCE74\uB4DC(2\u2660) \uD55C \uC7A5\uB9CC \uBC14\uB85C\uC7A1\uC2B5\uB2C8\uB2E4"}),e.add({type:"flip",pile:"deck",n:e.s.piles.deck.length,say:"\uB371 \uC804\uCCB4\uB97C \uB2E4\uC2DC \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4"});let n=e.s.piles.deck.slice();return e.add({type:"place",cards:Bn(n,{x0:-((n.length-1)*.13)/2,dx:.13,z:.2}),stagger:70,say:"\uD3BC\uCE58\uBA74 \uAD00\uAC1D \uCE74\uB4DC\uB9CC \uC55E\uBA74\uC785\uB2C8\uB2E4"}),e.add({type:"hold",ms:3e3,say:"\uD3BC\uCE58\uBA74 \uAD00\uAC1D \uCE74\uB4DC\uB9CC \uC55E\uBA74\uC785\uB2C8\uB2E4"}),e.events}var Lo=["JS","JH","JD","JC"],Tr=["5D","9C","2H"];function hx(i){let e=pt(i),t=[...Tr.map((r,a)=>({id:r,x:-.75,z:.15,y:.016*(.5+a),rotY:.24,face:!0})),{id:"JS",x:-.75,z:.15,y:.016*3.5,rotY:.24,face:!0},{id:"JH",x:-.53,z:.08,y:.016*4.5,rotY:.08,face:!0},{id:"JD",x:-.31,z:.08,y:.016*5.5,rotY:-.08,face:!0},{id:"JC",x:-.09,z:.15,y:.016*6.5,rotY:-.24,face:!0}];e.add({type:"place",cards:t,stagger:60,dur:700,say:"\uC7AD \uB124 \uC7A5\uC744 \uD3BC\uCCD0 \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"}),e.add({type:"hold",ms:2e3,say:"\uC55E\uC5D0\uC11C\uB294 \uC7AD \uB124 \uC7A5\uB9CC \uBCF4\uC785\uB2C8\uB2E4"}),e.add({type:"view",name:"side",say:"\uC606\uC5D0\uC11C \uBCF4\uBA74 \uCCAB \uBC88\uC9F8 \uC7AD \uC544\uB798\uC5D0 \uC138 \uC7A5\uC774 \uACB9\uCCD0 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"}),e.add({type:"hold",ms:2200,say:"\uC606\uC5D0\uC11C \uBCF4\uBA74 \uCCAB \uBC88\uC9F8 \uC7AD \uC544\uB798\uC5D0 \uC138 \uC7A5\uC774 \uACB9\uCCD0 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"}),e.add({type:"view",name:"diag",say:"\uBD80\uCC44\uB97C \uC811\uC5B4 \uB4A4\uC9D1\uC5B4 \uB371 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"}),e.add({type:"collect",ids:[...Tr,"JS","JH","JD","JC"],to:"deck",face:!1,say:"\uBD80\uCC44\uB97C \uC811\uC5B4 \uB4A4\uC9D1\uC5B4 \uB371 \uC704\uC5D0 \uC62C\uB9AC\uBA74 \uB9E8 \uC704 3\uC7A5\uC740 \uC7AD\uC774 \uC544\uB2CC \uC228\uAE34 \uCE74\uB4DC\uC785\uB2C8\uB2E4"}),[9,5,11].forEach((r,a)=>e.add({type:"insert",pile:"deck",at:r,say:['"\uCCAB \uBC88\uC9F8 \uB3C4\uB451\uC740 3\uCE35\uC73C\uB85C" \uB9E8 \uC704 \uCE74\uB4DC\uB97C \uAC00\uC6B4\uB370\uC5D0 \uB123\uC2B5\uB2C8\uB2E4','"\uB450 \uBC88\uC9F8\uB294 2\uCE35\uC73C\uB85C"','"\uC138 \uBC88\uC9F8\uB294 1\uCE35\uC73C\uB85C"'][a]}));let n=e.s.piles.deck[0];e.add({type:"flipCard",ids:[n],say:"\uB124 \uBC88\uC9F8 \uB3C4\uB451\uC740 \uC9C4\uC9DC \uC7AD\uC774\uB2C8 \uBCF4\uC5EC \uC918\uB3C4 \uB429\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:[n],say:"\uB2E4\uC2DC \uB9E8 \uC704\uC5D0 \uB461\uB2C8\uB2E4"});let s=e.s.piles.deck.slice(0,4);return e.add({type:"place",cards:s.map((r,a)=>({id:r,x:-.68+a*.45,z:.75,face:!0})),stagger:200,say:"\uB371\uC744 \uD1A1 \uB450\uB4DC\uB9AC\uACE0 \uB9E8 \uC704 \uB124 \uC7A5\uC744 \uB4A4\uC9D1\uC73C\uBA74\u2026"}),e.add({type:"hold",ms:2800,say:"\uB124 \uB3C4\uB451\uC774 \uBAA8\uB450 \uC625\uC0C1(\uB9E8 \uC704)\uC73C\uB85C \uB3C4\uB9DD\uCCD0 \uC788\uC2B5\uB2C8\uB2E4"}),e.events}function ux(i){let e=pt(i);e.add({type:"hold",ms:2e3,say:"\uBE68\uAC04 \uB371\uC740 \uB9C8\uC220\uC0AC, \uD30C\uB780 \uB371\uC740 \uAD00\uAC1D\uC758 \uAC83\uC785\uB2C8\uB2E4"}),e.add({type:"hold",ms:2e3,say:"\uB371\uC744 \uBC14\uAFB8\uAE30 \uC804\uC5D0 \uBE68\uAC04 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC 3\u2660\uB97C \uC2AC\uCA4D \uAE30\uC5B5\uD569\uB2C8\uB2E4"}),e.add({type:"pile",from:"L",to:"M",say:"\uB371\uC744 \uC11C\uB85C \uBC14\uAFC9\uB2C8\uB2E4"}),e.add({type:"pile",from:"R",to:"L",say:"\uB371\uC744 \uC11C\uB85C \uBC14\uAFC9\uB2C8\uB2E4"}),e.add({type:"pile",from:"M",to:"R",say:"\uB371\uC744 \uC11C\uB85C \uBC14\uAFC9\uB2C8\uB2E4"}),e.add({type:"take",id:"8H",to:"R",say:"\uAD00\uAC1D\uC740 \uBE68\uAC04 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5(8\u2665)\uC744 \uACE8\uB77C \uAE30\uC5B5\uD558\uACE0 \uB9E8 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"}),e.add({type:"take",id:e.s.piles.L[5],to:"L",say:"\uB9C8\uC220\uC0AC\uB3C4 \uB611\uAC19\uC774 \uD558\uB294 \uCC99\uD569\uB2C8\uB2E4. \uC774 \uCE74\uB4DC\uB294 \uAE30\uC5B5\uD558\uC9C0 \uC54A\uC544\uB3C4 \uB429\uB2C8\uB2E4"}),e.add({type:"move",from:"R",to:"M",n:6,say:"\uAD00\uAC1D\uC774 \uBE68\uAC04 \uB371\uC744 \uCEF7\uD569\uB2C8\uB2E4"}),e.add({type:"pile",from:"R",to:"M",say:"\uC5F4\uC1E0 \uCE74\uB4DC 3\u2660\uAC00 8\u2665 \uBC14\uB85C \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4"}),e.add({type:"pile",from:"L",to:"R",say:"\uB371\uC744 \uB2E4\uC2DC \uBC14\uAFC9\uB2C8\uB2E4"}),e.add({type:"pile",from:"M",to:"L",say:"\uB371\uC744 \uB2E4\uC2DC \uBC14\uAFC9\uB2C8\uB2E4"});let t=e.s.piles.L.slice();return e.add({type:"place",cards:Bn(t,{x0:-((t.length-1)*.13)/2,dx:.13,z:-.95,face:!0}),stagger:70,say:"\uB9C8\uC220\uC0AC\uB294 \uBE68\uAC04 \uB371\uC744 \uD6D1\uC5B4 3\u2660 \uB2E4\uC74C \uC7A5(8\u2665)\uC744 \uCC3E\uC2B5\uB2C8\uB2E4"}),e.add({type:"take",id:"8H~2",to:"O",say:"\uAD00\uAC1D\uC740 \uD30C\uB780 \uB371\uC5D0\uC11C \uC790\uAE30 \uCE74\uB4DC\uB97C \uCC3E\uC544 \uB0B4\uB193\uC2B5\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:["8H~2"],say:"\uD568\uAED8 \uB4A4\uC9D1\uC73C\uBA74\u2026"}),e.add({type:"hold",ms:2800,say:"\uB450 \uC0AC\uB78C\uC758 \uCE74\uB4DC\uAC00 \uB611\uAC19\uC774 \uD558\uD2B8 8\uC785\uB2C8\uB2E4"}),e.events}var qu=({deck:i,n:e,seed:t,kind:n,intro:s,ruleSay:r,endSay:a,hw:o})=>{let l=h=>n==="month"?ut().monthOf(h):ut().suitOf(h),c=o?"\uD328":"\uCE74\uB4DC";return{piles:{deck:{x:0,z:-.25},right:{x:.55,z:.3},left:{x:-.55,z:.3},mix:{x:0,z:-.25}},start:()=>({deck:i.slice()}),fit:1.25,fitV:1.95,marks:[],labels:[],intro:s,plan:()=>{let h=ut().gilbreath(i,e,ut().seeded(t)),u=[{type:"hold",ms:2e3,say:r}];for(let g=0;g<e;g++)u.push({type:"move",from:"deck",to:"right",n:1,fast:!0,say:`\uC704\uC5D0\uC11C ${e}\uC7A5\uC744 \uD55C \uC7A5\uC529 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. \uC774 \uB369\uC5B4\uB9AC\uB294 \uC21C\uC11C\uAC00 \uB4A4\uC9D1\uD799\uB2C8\uB2E4`});u.push({type:"pile",from:"deck",to:"left",say:`\uB0A8\uC740 ${c}\uB97C \uC606\uC5D0 \uB461\uB2C8\uB2E4`}),u.push({type:"riffle",from:["left","right"],to:"mix",order:h,say:"\uAD00\uAC1D\uC774 \uB450 \uB369\uC5B4\uB9AC\uB97C \uD55C \uBC88 \uB9AC\uD50C \uC154\uD50C\uD569\uB2C8\uB2E4"}),u.push({type:"hold",ms:1400,say:"\uC11E\uC778 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC9C0\uB9CC \uADDC\uCE59\uC740 \uADF8\uB300\uB85C \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4"}),u.push({type:"view",name:"top",say:"\uC704\uC5D0\uC11C\uBD80\uD130 \uB124 \uC7A5\uC529 \uC9D1\uC5B4 \uD55C \uC904\uC5D0 \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"});let d=o?.5:.55,f=h.map((g,x)=>({id:g,x:(x%4-1.5)*d,z:(Math.floor(x/4)-1.5)*.72,y:.016*(.5+x*.8),face:!0}));return u.push({type:"place",cards:f,stagger:110,say:"\uC704\uC5D0\uC11C\uBD80\uD130 \uB124 \uC7A5\uC529 \uC9D1\uC5B4 \uD55C \uC904\uC5D0 \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"}),u.push({type:"hold",ms:3200,say:a}),u},check:h=>{let u=Object.keys(h.free);if(u.length!==i.length)return!1;let d={};return u.forEach(f=>{(d[h.free[f].z.toFixed(2)]=d[h.free[f].z.toFixed(2)]||[]).push(f)}),Object.values(d).every(f=>f.length===4&&new Set(f.map(l)).size===4)}}},dx=({deck:i,sel:e,rev:t,at:n=6})=>({piles:{deck:{x:-.4},spect:{x:.6,z:.45}},start:()=>({deck:i.slice()}),startFace:()=>({[t]:!0}),fit:Bt(e)?1.5:1.3,marks:[e],labels:[{id:e,text:`\uAD00\uAC1D ${Ie(e)}`},{id:t,text:Ie(t),plain:!0}],intro:`\uB9E8 \uC544\uB798 ${Ie(t)} \uD55C \uC7A5\uB9CC \uC55E\uB4A4\uB97C \uBC18\uB300\uB85C \uB123\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`,plan:s=>{let r=pt(s),a=Bt(e)?"\uD328":"\uCE74\uB4DC";r.add({type:"hold",ms:2e3,say:`\uB9E8 \uC544\uB798 ${Ie(t)} \uD55C \uC7A5\uB9CC \uC55E\uB4A4\uB97C \uBC18\uB300\uB85C \uB123\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`}),r.add({type:"take",id:e,to:"spect",say:"\uAD00\uAC1D\uC774 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4"}),r.add({type:"flipCard",ids:[e],say:`\uAD00\uAC1D\uC774 ${a}\uB97C \uBCF4\uB294 \uC0AC\uC774\uC5D0`}),r.add({type:"flip",pile:"deck",n:r.s.piles.deck.length,say:`\uB9C8\uC220\uC0AC\uB294 \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0 \uBCF4\uC774\uB294 \uAC83\uC740 ${Ie(t)}\uC758 \uB4B7\uBA74\uC785\uB2C8\uB2E4`}),r.add({type:"hold",ms:2200,say:"\uAC89\uBCF4\uAE30\uC5D0\uB294 \uADF8\uB300\uB85C\uC9C0\uB9CC \uADF8 \uC544\uB798\uB294 \uC804\uBD80 \uC55E\uBA74\uC785\uB2C8\uB2E4"}),r.add({type:"flipCard",ids:[e],say:`\uAD00\uAC1D\uC774 ${a}\uB97C \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4`}),r.add({type:"take",id:e,to:"deck",at:n,slideOut:0,say:"\uB4B7\uBA74 \uADF8\uB300\uB85C \uAC00\uC6B4\uB370\uC5D0 \uB123\uC2B5\uB2C8\uB2E4"}),r.add({type:"flipCard",ids:[r.s.piles.deck[0]],say:`\uD0C1\uC790 \uC544\uB798\uC5D0\uC11C \uB9E8 \uC704(${Ie(t)}) \uD55C \uC7A5\uB9CC \uBC14\uB85C\uC7A1\uC2B5\uB2C8\uB2E4`}),r.add({type:"flip",pile:"deck",n:r.s.piles.deck.length,say:"\uC804\uCCB4\uB97C \uB2E4\uC2DC \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4"});let o=r.s.piles.deck.slice(),l=Bt(e)?.17:.13;return r.add({type:"place",cards:Bn(o,{x0:-((o.length-1)*l)/2,dx:l,z:.2}),stagger:70,say:`\uD3BC\uCE58\uBA74 \uAD00\uAC1D\uC758 ${a}\uB9CC \uC55E\uBA74\uC785\uB2C8\uB2E4`}),r.add({type:"hold",ms:3e3,say:`\uD3BC\uCE58\uBA74 \uAD00\uAC1D\uC758 ${a}\uB9CC \uC55E\uBA74\uC785\uB2C8\uB2E4`}),r.events},check:s=>Object.keys(s.free).length===i.length&&Object.keys(s.free).every(r=>s.face[r]===(r===e))}),fx=({thieves:i,hidden:e,rest:t,word:n,endSay:s})=>({piles:{deck:{x:.75,z:-.3}},start:()=>({deck:[...e,...i,...t]}),fit:1.45,marks:i,labels:[],intro:`${n} \uB124 \uC7A5\uC774 \uC624\uB298\uC758 \uB3C4\uB451\uC785\uB2C8\uB2E4`,plan:r=>{let a=pt(r),o=[...e.map((h,u)=>({id:h,x:-.75,z:.15,y:.016*(.5+u),rotY:.24,face:!0})),...i.map((h,u)=>({id:h,x:-.75+u*.22,z:u===0||u===3?.15:.08,y:.016*(3.5+u),rotY:[.24,.08,-.08,-.24][u],face:!0}))];a.add({type:"place",cards:o,stagger:60,dur:700,say:`${n} \uB124 \uC7A5\uC744 \uD3BC\uCCD0 \uBCF4\uC5EC \uC90D\uB2C8\uB2E4`}),a.add({type:"hold",ms:2e3,say:`\uC55E\uC5D0\uC11C\uB294 ${n} \uB124 \uC7A5\uB9CC \uBCF4\uC785\uB2C8\uB2E4`}),a.add({type:"view",name:"side",say:`\uC606\uC5D0\uC11C \uBCF4\uBA74 \uCCAB \uBC88\uC9F8 ${n} \uC544\uB798\uC5D0 \uC138 \uC7A5\uC774 \uACB9\uCCD0 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4`}),a.add({type:"hold",ms:2200,say:`\uC606\uC5D0\uC11C \uBCF4\uBA74 \uCCAB \uBC88\uC9F8 ${n} \uC544\uB798\uC5D0 \uC138 \uC7A5\uC774 \uACB9\uCCD0 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4`}),a.add({type:"view",name:"diag",say:"\uBD80\uCC44\uB97C \uC811\uC5B4 \uB4A4\uC9D1\uC5B4 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"}),a.add({type:"collect",ids:[...e,...i],to:"deck",face:!1,say:`\uBD80\uCC44\uB97C \uC811\uC5B4 \uB4A4\uC9D1\uC5B4 \uC62C\uB9AC\uBA74 \uB9E8 \uC704 3\uC7A5\uC740 ${n}\uC774 \uC544\uB2CC \uC228\uAE34 \uD328\uC785\uB2C8\uB2E4`}),[9,5,11].forEach((h,u)=>a.add({type:"insert",pile:"deck",at:h,say:['"\uCCAB \uBC88\uC9F8 \uB3C4\uB451\uC740 3\uCE35\uC73C\uB85C" \uB9E8 \uC704 \uD55C \uC7A5\uC744 \uAC00\uC6B4\uB370\uC5D0 \uB123\uC2B5\uB2C8\uB2E4','"\uB450 \uBC88\uC9F8\uB294 2\uCE35\uC73C\uB85C"','"\uC138 \uBC88\uC9F8\uB294 1\uCE35\uC73C\uB85C"'][u]}));let l=a.s.piles.deck[0];a.add({type:"flipCard",ids:[l],say:`\uB124 \uBC88\uC9F8 \uB3C4\uB451\uC740 \uC9C4\uC9DC ${n}\uC774\uB2C8 \uBCF4\uC5EC \uC918\uB3C4 \uB429\uB2C8\uB2E4`}),a.add({type:"flipCard",ids:[l],say:"\uB2E4\uC2DC \uB9E8 \uC704\uC5D0 \uB461\uB2C8\uB2E4"});let c=a.s.piles.deck.slice(0,4);return a.add({type:"place",cards:c.map((h,u)=>({id:h,x:-.68+u*.45,z:.75,face:!0})),stagger:200,say:"\uD1A1 \uB450\uB4DC\uB9AC\uACE0 \uB9E8 \uC704 \uB124 \uC7A5\uC744 \uB4A4\uC9D1\uC73C\uBA74\u2026"}),a.add({type:"hold",ms:2800,say:s}),a.events},check:r=>i.every(a=>r.free[a]&&r.face[a])&&e.every(a=>r.piles.deck.includes(a))}),px=({items:i})=>{let e=()=>ut().spellStack(i.map(([n,s])=>[n,s.length])),t=n=>({x:-1.25+n%6*.5,z:n<6?.2:1.2});return{piles:{hand:{x:0,y:.25,z:-.9}},start:()=>({hand:e()}),fit:2,fitV:1.7,lookAt:[0,.05,.25],marks:[],labels:[],intro:"\uC5F4\uB450 \uB2EC\uC758 \uD654\uD22C 12\uC7A5\uC744 \uBBF8\uB9AC \uC815\uD55C \uC21C\uC11C\uB85C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4",plan:n=>{let s=pt(n);return s.add({type:"hold",ms:2e3,say:"\uC5F4\uB450 \uB2EC\uC758 \uD654\uD22C 12\uC7A5\uC744 \uBBF8\uB9AC \uC815\uD55C \uC21C\uC11C\uB85C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4"}),i.forEach(([,r],a)=>{r.split("").forEach((l,c)=>s.add({type:"insert",pile:"hand",at:"bottom",fast:!0,gap:90,say:`"${r.slice(0,c+1)}" \uD55C \uAE00\uC790\uC5D0 \uD55C \uC7A5\uC529 \uB9E8 \uC544\uB798\uB85C`}));let o=s.s.piles.hand[0];s.add({type:"place",cards:[{id:o,...t(a),face:!0}],dur:800,gap:300,say:`\uB2E4\uC74C \uD328\uB97C \uB4A4\uC9D1\uC73C\uBA74 ${dt(o)} ${r}`})}),s.add({type:"hold",ms:3e3,say:"\uC774\uB984\uC744 \uBD80\uB97C \uB54C\uB9C8\uB2E4 \uADF8 \uB2EC\uC758 \uD328\uAC00 \uB098\uC654\uC2B5\uB2C8\uB2E4"}),s.events},check:n=>i.every(([s],r)=>n.free[s]&&n.face[s]&&n.free[s].x===t(r).x&&n.free[s].z===t(r).z)}},Ju=({deck:i,n:e})=>{let t=i[9],n=Math.floor(e/10)+e%10;return{piles:{deck:{x:-.8},dealt:{x:.1},counted:{x:.95}},start:()=>({deck:i.slice()}),fit:1.5,marks:[t],labels:[{id:t,text:`\uC608\uC5B8 ${Ie(t)}`}],intro:`\uC704\uC5D0\uC11C 10\uBC88\uC9F8 ${fn(t)} ${Ie(t)}${xt(t,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`,plan:s=>{let r=pt(s);r.add({type:"hold",ms:2e3,say:`\uC704\uC5D0\uC11C 10\uBC88\uC9F8 ${fn(t)} ${Ie(t)}${xt(t,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`}),r.add({type:"hold",ms:1600,say:`\uAD00\uAC1D\uC774 10~19 \uC911\uC5D0\uC11C \uACE0\uB978 \uC22B\uC790\uB294 ${e}\uC785\uB2C8\uB2E4`});for(let a=0;a<e;a++)r.add({type:"move",from:"deck",to:"dealt",n:1,fast:!0,gap:90,say:`${e}\uC7A5\uC744 \uD55C \uC7A5\uC529 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. \uC21C\uC11C\uAC00 \uB4A4\uC9D1\uD799\uB2C8\uB2E4`});r.add({type:"hold",ms:2200,say:`${e}\uC758 \uB450 \uC790\uB9AC\uB97C \uB354\uD558\uBA74 ${Math.floor(e/10)} + ${e%10} = ${n}\uC785\uB2C8\uB2E4`});for(let a=0;a<n-1;a++)r.add({type:"move",from:"dealt",to:"counted",n:1,fast:!0,gap:200,say:`\uB0B4\uB824\uB193\uC740 \uB354\uBBF8\uC5D0\uC11C ${n}\uC7A5\uC744 \uC149\uB2C8\uB2E4`});return r.add({type:"flipCard",ids:[t],say:`${n}\uBC88\uC9F8 ${fn(t)}\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026`}),r.add({type:"hold",ms:2800,say:`\uC608\uC5B8\uD55C ${dt(t)}\uC785\uB2C8\uB2E4`}),r.events},check:s=>s.piles.dealt[0]===t&&s.face[t]===!0&&s.piles.counted.length===n-1}},Zu=({deck:i,a:e,b:t})=>{let n=i[0];return{piles:{deck:{x:-.35},aside:{x:.7,z:.25}},start:()=>({deck:i.slice()}),fit:1.2,marks:[n],labels:[{id:n,text:`\uC608\uC5B8 ${Ie(n)}`}],intro:`\uB9E8 \uC704 ${fn(n)} ${Ie(n)}${xt(n,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`,plan:()=>[{type:"hold",ms:2e3,say:`\uB9E8 \uC704 ${fn(n)} ${Ie(n)}${xt(n,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`},{type:"flip",pile:"deck",n:e,say:"\uAD00\uAC1D\uC774 \uC704\uCABD\uC744 \uC870\uAE08 \uC798\uB77C \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC5B4 \uC5B9\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:2e3,say:`${Ie(n)}${xt(n,"\uB294")} \uC55E\uBA74 \uB369\uC5B4\uB9AC\uC758 \uB9E8 \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`},{type:"flip",pile:"deck",n:t,say:"\uC774\uBC88\uC5D0\uB294 \uB354 \uAE4A\uC774 \uC798\uB77C \uB2E4\uC2DC \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC5B4 \uC5B9\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:2400,say:`\uCC98\uC74C \uB369\uC5B4\uB9AC\uB294 \uC6D0\uB798 \uBC29\uD5A5\uC73C\uB85C \uB3CC\uC544\uAC00\uACE0, ${Ie(n)}${xt(n,"\uB294")} \uC55E\uBA74 ${fn(n)}\uB4E4 \uBC14\uB85C \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`},{type:"move",from:"deck",to:"aside",n:t-e,say:`\uC55E\uBA74\uC774 \uBCF4\uC774\uB294 ${fn(n)}\uB97C \uBAA8\uB450 \uAC77\uC5B4 \uB0C5\uB2C8\uB2E4`},{type:"flipCard",ids:[n],say:`\uCC98\uC74C \uB098\uC624\uB294 \uB4B7\uBA74 ${fn(n)}\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026`},{type:"hold",ms:2800,say:`\uC608\uC5B8\uD55C ${dt(n)}\uC785\uB2C8\uB2E4`}],check:s=>s.piles.deck[0]===n&&s.face[n]===!0&&s.piles.aside.length===t-e&&s.piles.aside.every(r=>s.face[r])}},mx=({deck:i,a:e=5,b:t=5})=>{let n=i[0];return{piles:{deck:{x:0,z:.75,y:.2},R:{x:.85,z:-.25},L:{x:-.85,z:-.25},M:{x:0,z:-.25}},start:()=>({deck:i.slice()}),fit:1.45,marks:[n],labels:[{id:n,text:Ie(n)}],intro:`\uB9E8 \uC704 ${Ie(n)}\uB97C \uAE30\uC5B5\uD574 \uB450\uC138\uC694`,plan:()=>[{type:"hold",ms:1800,say:`\uB9E8 \uC704 ${Ie(n)}\uB97C \uAE30\uC5B5\uD574 \uB450\uC138\uC694`},{type:"move",from:"deck",to:"R",n:e,say:"\u2460 \uB9E8 \uC704 \uB369\uC5B4\uB9AC\uB97C \uC624\uB978\uCABD\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"},{type:"move",from:"deck",to:"L",n:t,say:"\u2461 \uB2E4\uC74C \uB369\uC5B4\uB9AC\uB97C \uC67C\uCABD\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"},{type:"pile",from:"deck",to:"M",say:"\u2462 \uC190\uC5D0 \uB0A8\uC740 \uBC14\uB2E5 \uB369\uC5B4\uB9AC\uB97C \uAC00\uC6B4\uB370\uC5D0 \uB193\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:1400,say:"\uB369\uC5B4\uB9AC \uC138 \uAC1C\uAC00 \uC5EC\uAE30\uC800\uAE30 \uB193\uC600\uC2B5\uB2C8\uB2E4"},{type:"pile",from:"L",to:"M",say:"\uC67C\uCABD \uB354\uBBF8\uB97C \uAC00\uC6B4\uB370 \uB354\uBBF8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4"},{type:"pile",from:"R",to:"M",say:"\uC624\uB978\uCABD \uB354\uBBF8\uB97C \uB9E8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:1600,say:"\uC11E\uC778 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC9C0\uB9CC \uC21C\uC11C\uB294 \uCC98\uC74C \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"},{type:"flipCard",ids:[n],say:"\uB9E8 \uC704\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"},{type:"hold",ms:2600,say:`\uCC98\uC74C \uB9E8 \uC704\uC758 ${dt(n)} \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4`}],check:s=>s.piles.M.join()===i.join()&&s.face[n]===!0}},Ku=({deck:i,sel:e,at:t=6})=>({piles:{deck:{x:-.3},spect:{x:.7,z:.5}},start:()=>({deck:i.slice()}),fit:1.25,marks:[e],labels:[{id:e,text:`\uAD00\uAC1D ${Ie(e)}`}],intro:"\uAD00\uAC1D\uC774 \uD55C \uC7A5\uC744 \uACE0\uB985\uB2C8\uB2E4",plan:n=>{let s=pt(n),r=Bt(e),a=fn(e),o=r?"\uD654\uD22C":"\uB371";s.add({type:"take",id:e,to:"spect",say:`\uAD00\uAC1D\uC774 ${o} \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4`}),s.add({type:"flipCard",ids:[e],say:`\uAD00\uAC1D\uC774 ${a}\uB97C \uBCF4\uACE0 \uAE30\uC5B5\uD569\uB2C8\uB2E4`}),s.add({type:"flipCard",ids:[e],say:"\uB2E4\uC2DC \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4"}),s.add({type:"take",id:e,to:"deck",at:t,slideOut:0,say:`\uAD00\uAC1D ${a}\uB97C ${o} \uAC00\uC6B4\uB370\uC5D0 \uB3CC\uB824\uB193\uC2B5\uB2C8\uB2E4`});let l=s.s.piles.deck.slice(0,t);return s.add({type:"view",name:"side",say:`${a}\uB97C \uBC00\uC5B4 \uB123\uB294 \uC21C\uAC04 \uADF8 \uC704 \uB369\uC5B4\uB9AC \uC544\uB798\uC5D0 \uC0C8\uB07C\uC190\uAC00\uB77D \uC0B4\uC744 \uB07C\uC6C1\uB2C8\uB2E4`}),s.add({type:"shift",ids:l,dy:.05,say:"\uB4A4\uCABD\uC5D0\uB9CC \uC791\uC740 \uD2C8(\uBE0C\uB808\uC774\uD06C)\uC774 \uC0DD\uAE41\uB2C8\uB2E4"}),s.add({type:"hold",ms:2200,say:`\uC55E\uC5D0\uC11C \uBCF4\uBA74 ${r?"\uD654\uD22C\uB294":"\uB371\uC740"} \uAC00\uC9C0\uB7F0\uD569\uB2C8\uB2E4`}),s.add({type:"shift",ids:l,dy:-.05,say:"\uD2C8 \uC704 \uB369\uC5B4\uB9AC\uB9CC \uC624\uB978\uC190\uC73C\uB85C \uC9D1\uC2B5\uB2C8\uB2E4"}),s.add({type:"view",name:"diag",say:"\uD2C8 \uC704 \uB369\uC5B4\uB9AC\uB9CC \uC624\uB978\uC190\uC73C\uB85C \uC9D1\uC2B5\uB2C8\uB2E4"}),s.add({type:"toBottom",pile:"deck",n:t,say:"\uADF8 \uB369\uC5B4\uB9AC\uB97C \uC544\uB798\uB85C \uC62E\uAE41\uB2C8\uB2E4. \uD3C9\uBC94\uD55C \uCEF7\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4"}),s.add({type:"flipCard",ids:[e],say:"\uB9E8 \uC704\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),s.add({type:"hold",ms:2800,say:`\uAD00\uAC1D\uC774 \uACE0\uB978 ${dt(e)}\uC785\uB2C8\uB2E4`}),s.events},check:n=>n.piles.deck[0]===e&&n.face[e]===!0}),Qu=({deck:i,isA:e=Ro,aName:t="\uBE68\uAC15",bName:n="\uAC80\uC815",unit:s="\uCE74\uB4DC"})=>{let r=i.filter((c,h)=>h%2===0),a=i.filter((c,h)=>h%2===1),o=r.filter(e).length,l=`${t} 10\uC7A5, ${n} 10\uC7A5\uC744 \uC11E\uC5C8\uC2B5\uB2C8\uB2E4. \uAE08\uC0C9 \uD14C\uB450\uB9AC\uB294 \uB098\uC911\uC5D0 \uC140 ${s}\uC785\uB2C8\uB2E4`;return{piles:{deck:{x:0,z:-.9},A:{x:-.6,z:.2},B:{x:.6,z:.2}},start:()=>({deck:i.slice()}),views:["diag","top","side"],fit:1.45,fitV:1.6,lookAt:[0,0,.2],marks:[...r.filter(e),...a.filter(c=>!e(c))],labels:[],intro:l,plan:c=>{let h=pt(c);return h.add({type:"hold",ms:2200,say:l}),i.forEach((u,d)=>h.add({type:"move",from:"deck",to:d%2===0?"A":"B",n:1,fast:!0,gap:80,say:"\uD55C \uC7A5\uC529 \uBC88\uAC08\uC544 \uB450 \uB354\uBBF8\uB85C \uB098\uB215\uB2C8\uB2E4"})),h.add({type:"hold",ms:2400,say:`\uC608\uC5B8: \uC67C\uCABD \uB354\uBBF8\uC758 ${t} \uC218\uC640 \uC624\uB978\uCABD \uB354\uBBF8\uC758 ${n} \uC218\uAC00 \uAC19\uC2B5\uB2C8\uB2E4`}),h.add({type:"view",name:"top",say:"\uB450 \uB354\uBBF8\uB97C \uD3BC\uCCD0 \uC149\uB2C8\uB2E4"}),h.add({type:"place",cards:Bn(h.s.piles.A.slice(),{x0:-.9,dx:.2,z:-.35,face:!0}),stagger:70,say:"\uC67C\uCABD \uB354\uBBF8\uB97C \uC704 \uC904\uC5D0 \uD3BC\uCE69\uB2C8\uB2E4"}),h.add({type:"place",cards:Bn(h.s.piles.B.slice(),{x0:-.9,dx:.2,z:.75,face:!0}),stagger:70,say:"\uC624\uB978\uCABD \uB354\uBBF8\uB97C \uC544\uB798 \uC904\uC5D0 \uD3BC\uCE69\uB2C8\uB2E4"}),h.add({type:"hold",ms:3200,say:`\uC704 \uC904\uC758 ${t} ${o}\uC7A5, \uC544\uB798 \uC904\uC758 ${n} ${o}\uC7A5. \uC5B8\uC81C\uB098 \uAC19\uC2B5\uB2C8\uB2E4`}),h.events},check:c=>{let h=Object.keys(c.free).filter(d=>c.free[d].z===-.35),u=Object.keys(c.free).filter(d=>c.free[d].z===.75);return h.length===10&&u.length===10&&h.filter(e).length===u.filter(d=>!e(d)).length}}},gx=({ids:i,sel:e,dx:t=.17})=>{let n=fn(e);return{piles:{a:{x:-.45,y:.25},b:{x:.45,y:.25}},start:()=>({a:i.slice()}),startFace:()=>Object.fromEntries(i.map((s,r)=>[s,r%2===1!=(s===e)])),fit:1.45,marks:[e],labels:[{id:e,text:`\uAD00\uAC1D ${Ie(e)}`}],intro:`\uC55E\uB4A4\uB97C \uBC88\uAC08\uC544 \uB193\uC740 ${n} 10\uC7A5\uC785\uB2C8\uB2E4`,plan:s=>{let r=pt(s),a=c=>Bn(c,{x0:-t*4.5,dx:t,z:.5});r.add({type:"place",cards:a(r.s.piles.a.slice()),stagger:60,dur:600,say:`\uC55E\uB4A4\uB97C \uBC88\uAC08\uC544 \uB193\uC740 ${n} 10\uC7A5\uC785\uB2C8\uB2E4. \uAD00\uAC1D\uC774 \uC55E\uBA74 ${n} \uD558\uB098\uB97C \uAE30\uC5B5\uD558\uACE0 \uB4A4\uC9D1\uC5B4 \uB461\uB2C8\uB2E4`}),r.add({type:"hold",ms:2600,say:`\uAD00\uAC1D\uC758 ${Ie(e)}\uB9CC \uBC88\uAC08\uC544 \uB193\uC778 \uADDC\uCE59\uC5D0\uC11C \uBC97\uC5B4\uB098 \uC788\uC2B5\uB2C8\uB2E4`}),r.add({type:"collect",ids:i.slice(),to:"a",say:"\uC21C\uC11C\uC640 \uBC29\uD5A5 \uADF8\uB300\uB85C \uD55C \uBB36\uC74C\uC73C\uB85C \uBAA8\uC74D\uB2C8\uB2E4"});let o="a";[3,6,2,7].forEach(c=>{let h=o==="a"?"b":"a";r.add({type:"flip",pile:o,n:2,say:"\uAD00\uAC1D\uC774 \uB9E8 \uC704 \uB450 \uC7A5\uC744 \uD568\uAED8 \uB4A4\uC9D1\uACE0"}),r.add({type:"move",from:o,to:h,n:c,say:"\uC6D0\uD558\uB294 \uACF3\uC5D0\uC11C \uCEF7\uD569\uB2C8\uB2E4"}),r.add({type:"pile",from:o,to:h,say:"\uC6D0\uD558\uB294 \uACF3\uC5D0\uC11C \uCEF7\uD569\uB2C8\uB2E4"}),o=h}),r.add({type:"hold",ms:1600,say:"\uC644\uC804\uD788 \uB4A4\uC11E\uC600\uC2B5\uB2C8\uB2E4. \uD0C1\uC790 \uC544\uB798\uB85C \uAC00\uC838\uAC11\uB2C8\uB2E4"});let l=r.s.piles[o].slice();return r.add({type:"flipCard",ids:l.filter((c,h)=>h%2===1),stagger:120,say:`\uB458\uC9F8, \uB137\uC9F8, \uC5EC\uC12F\uC9F8\u2026 ${n}\uB9CC \uC81C\uC790\uB9AC\uC5D0\uC11C \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4`}),r.add({type:"place",cards:a(r.s.piles[o].slice()),stagger:60,dur:600,say:`\uD3BC\uCE58\uBA74 \uAD00\uAC1D\uC758 ${n}\uB9CC \uBC29\uD5A5\uC774 \uB2E4\uB985\uB2C8\uB2E4`}),r.add({type:"hold",ms:3e3,say:`\uD3BC\uCE58\uBA74 \uAD00\uAC1D\uC758 ${n}\uB9CC \uBC29\uD5A5\uC774 \uB2E4\uB985\uB2C8\uB2E4`}),r.events},check:s=>{let r=i.filter(a=>a!==e).map(a=>!!s.face[a]);return r.every(a=>a===r[0])&&!!s.face[e]!==r[0]&&Object.keys(s.free).length===10}}},ju=({pairs:i,chosen:e,rows:t,rowIdx:n})=>{let s=()=>ut(),r=Bt(i[0][0]),a=r?.62:.72,o=r?.86:.98,l=(c,h)=>({x:(h-2)*a,z:(c-1.5)*o});return{piles:{deck:{x:0,z:2}},start:()=>({deck:i.flat()}),views:["top","diag","side"],fit:1.75,fitV:2.05,marks:i[e],labels:[],intro:`\uAC19\uC740 ${r?"\uB2EC":"\uC22B\uC790"} \uB450 \uC7A5\uC529 10\uC30D\uC744 \uCC28\uB840\uB85C \uC313\uC558\uC2B5\uB2C8\uB2E4. \uAE08\uC0C9\uC740 \uAD00\uAC1D\uC774 \uAE30\uC5B5\uD55C \uC9DD\uC785\uB2C8\uB2E4`,plan:c=>{let h=pt(c),u=s().mutusLayout(i);h.add({type:"hold",ms:2400,say:`\uAC19\uC740 ${r?"\uB2EC":"\uC22B\uC790"} \uB450 \uC7A5\uC529 10\uC30D\uC744 \uCC28\uB840\uB85C \uC313\uC558\uC2B5\uB2C8\uB2E4. \uAE08\uC0C9\uC740 \uAD00\uAC1D\uC774 \uAE30\uC5B5\uD55C \uC9DD\uC785\uB2C8\uB2E4`});let d=h.s.piles.deck.slice(),f={};u.forEach((x,m)=>x.forEach((p,v)=>{f[p]=l(m,v)})),h.add({type:"place",cards:d.map(x=>({id:x,...f[x],face:!0})),stagger:200,dur:700,say:"\uC8FC\uBB38 MUTUS \xB7 DEDIT \xB7 NOMEN \xB7 COCIS\uC758 \uAC19\uC740 \uAE00\uC790 \uC790\uB9AC\uC5D0 \uC9DD\uC744 \uB193\uC2B5\uB2C8\uB2E4"}),h.add({type:"hold",ms:2600,say:`\uAD00\uAC1D: "${t}"`});let g=s().mutusFind(u,...n);return h.add({type:"place",cards:g.map(x=>({id:x,...f[x],y:.18,face:!0})),stagger:300,say:`\uB450 \uC904\uC5D0 \uD568\uAED8 \uC788\uB294 \uAE00\uC790 \uC790\uB9AC\uC758 ${r?"\uD328":"\uCE74\uB4DC"}\uAC00 \uC9DD\uC785\uB2C8\uB2E4`}),h.add({type:"flipCard",ids:d.filter(x=>!g.includes(x)),stagger:40,say:"\uB098\uBA38\uC9C0\uB97C \uB4A4\uC9D1\uC73C\uBA74 \uC9DD\uB9CC \uB0A8\uC2B5\uB2C8\uB2E4"}),h.add({type:"hold",ms:3e3,say:`\uAD00\uAC1D\uC774 \uAE30\uC5B5\uD55C \uC9DD\uC740 ${dt(g[0])} \uB450 \uC7A5\uC785\uB2C8\uB2E4`}),h.events},check:c=>i[e].every(h=>c.free[h]&&c.free[h].y===.18&&c.face[h])&&Object.keys(c.free).length===20&&Object.keys(c.free).filter(h=>c.face[h]).length===2}},ed=({t:i,a:e,b:t})=>({piles:{hand:{x:0,y:.45,z:.35},table:{x:.85,z:-.2}},start:()=>({hand:[e,i],table:[t]}),startFace:()=>({}),fit:1.3,views:["diag","side","below"],marks:[i],labels:[{id:i,text:Ie(i)}],intro:`\uC624\uB978\uC190\uC5D0 \uB450 \uC7A5\uC744 \uACB9\uCCD0 \uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC544\uB798\uAC00 ${Ie(i)}\uC785\uB2C8\uB2E4`,plan:n=>{let s=pt(n);return s.add({type:"hold",ms:1600,say:`\uC624\uB978\uC190\uC5D0 \uB450 \uC7A5\uC744 \uACB9\uCCD0 \uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC544\uB798\uAC00 ${Ie(i)}\uC785\uB2C8\uB2E4`}),s.add({type:"tilt",pile:"hand",angle:-1.15,say:`\uC190\uC744 \uAE30\uC6B8\uC5EC \uC544\uB798 ${fn(i)}, ${dt(i)}${xt(i,"\uB97C")} \uBCF4\uC5EC \uC90D\uB2C8\uB2E4`}),s.add({type:"hold",ms:1800,say:`\uAD00\uAC1D\uC740 ${dt(i)}${xt(i,"\uB97C")} \uB208\uC73C\uB85C \uB530\uB77C\uAC11\uB2C8\uB2E4`}),s.add({type:"tilt",pile:"hand",angle:0,say:"\uC190\uC744 \uB0B4\uB9BD\uB2C8\uB2E4"}),s.add({type:"place",cards:[{id:e,x:0,z:-.2,face:!1}],dur:700,say:`\uC544\uB798 ${fn(i)}\uAC00 \uC544\uB2C8\uB77C \uC704 ${fn(i)}\uB97C \uBA3C\uC800 \uAC00\uC6B4\uB370\uC5D0 \uB5A8\uC5B4\uB728\uB9BD\uB2C8\uB2E4`}),s.add({type:"place",cards:[{id:i,x:-.85,z:-.2,face:!1}],dur:700,say:`\uB0A8\uC740 ${dt(i)}${xt(i,"\uB294")} \uC67C\uCABD\uC5D0 \uB193\uC2B5\uB2C8\uB2E4`}),s.add({type:"hold",ms:1800,say:`\uAD00\uAC1D\uC740 \uCC98\uC74C \uB5A8\uC5B4\uC9C4 \uAC00\uC6B4\uB370\uAC00 ${dt(i)}${xt(i,"\uB77C\uACE0")} \uBBFF\uC2B5\uB2C8\uB2E4`}),s.add({type:"flipCard",ids:[e],say:"\uAC00\uC6B4\uB370\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),s.add({type:"flipCard",ids:[i],stagger:0,say:`${dt(i)}${xt(i,"\uB294")} \uC67C\uCABD\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`}),s.add({type:"hold",ms:2600,say:`${dt(i)}${xt(i,"\uB294")} \uC67C\uCABD\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`}),s.events},check:n=>n.free[e]&&n.free[e].x===0&&n.face[e]&&n.free[i].x===-.85&&n.face[i]}),_x=["H2T","H5P","H9Y","H12T","H1P","H8G","H4T","H7P","H10Y","H3Q","H6T","H11P","H2P","H9T","H5Y","H12Y","H7T","H1T","H10P","H4P","H6P"],xx=[0,1,2,3].flatMap(i=>[3,6,9,12].map(e=>`H${e}${{3:"GTPQ",6:"YTPQ",9:"YTPQ",12:"GYTP"}[e][i]}`)),yx=["AS","5H","9C","KD","3S","JH","6C","2D","8S","QH","4C","10D","7S","2H","JC","5D"],vx=[["H1G","\uC1A1\uD559"],["H2Y","\uB9E4\uC870"],["H3G","\uBC9A\uAF43"],["H4Y","\uD751\uC2F8\uB9AC"],["H5Y","\uB09C\uCD08"],["H6Y","\uBAA8\uB780"],["H7Y","\uD64D\uC2F8\uB9AC"],["H8G","\uACF5\uC0B0"],["H9Y","\uAD6D\uD654"],["H10Y","\uB2E8\uD48D"],["H11G","\uC624\uB3D9"],["H12G","\uBE44"]],yc=["H12G","H12Y","H12T","H12P"],Sx=[["H1G","H1T"],["H2Y","H2T"],["H3G","H3T"],["H4Y","H4T"],["H5Y","H5T"],["H6Y","H6T"],["H7Y","H7T"],["H8G","H8Y"],["H9Y","H9T"],["H10Y","H10T"]],Mx=[["AS","AH"],["2C","2D"],["3S","3H"],["4C","4D"],["5S","5H"],["6C","6D"],["7S","7H"],["8C","8D"],["9S","9H"],["10C","10D"]],td=["H1G","H3G","H8G","H11G"],Sc=i=>{let e;return()=>e||(e=i())},nd=Sc(()=>ut().shuffle(ut().fullDeck(),ut().seeded(51)).slice(0,27)),bx={hwsandwich:()=>Do({deck:()=>{let i=zt(12,["H6Y","H1G","H3G"],41);return["H1G",...i.slice(0,6),"H6Y",...i.slice(6),"H3G"]},sel:"H6Y",key:"H3G",keyTop:"H1G",hw:!0,intro:"\uC1A1\uD559 \uAD11\uC740 \uB9E8 \uC704, \uBC9A\uAF43 \uAD11\uC740 \uB9E8 \uC544\uB798\uC5D0 \uB450\uC5C8\uC2B5\uB2C8\uB2E4",pickSay:"\uAD00\uAC1D\uC774 \uD654\uD22C \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4",cutSay:"\uC544\uB798\uCABD \uC808\uBC18\uC744 \uC5B9\uC73C\uBA74 \uBC9A\uAF43 \uAD11\uC774 \uAD00\uAC1D \uD328 \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4",revealSay:"\uD3BC\uCE58\uBA74 \uB450 \uAD11\uC774 \uAD00\uAC1D\uC758 \uD328\uB97C \uB04C\uC5B4\uC548\uACE0 \uC788\uC2B5\uB2C8\uB2E4",endSay:"\uBC9A\uAF43 \uAD11, 6\uC6D4 \uBAA8\uB780, \uC1A1\uD559 \uAD11\uC774 \uB098\uB780\uD788 \uBD99\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"}),hwcrosscut:()=>ix({deck:["H11G",...zt(13,["H11G"],42)]}),hwfour:()=>vc({deck:()=>[...yc,...zt(20,yc,43)],targets:yc,xs:[-.9,-.3,.3,.9],fit:1.45,hw:!0,what:"\uBE44",intro:"\uD654\uD22C \uB9E8 \uC704 4\uC7A5\uC774 12\uC6D4 \uBE44\uC785\uB2C8\uB2E4",endSay:"\uB124 \uB354\uBBF8 \uB9E8 \uC704\uAC00 \uBAA8\uB450 12\uC6D4 \uBE44\uC785\uB2C8\uB2E4"}),hwdeal21:()=>Vu({deck:_x,pick:"H8G",hw:!0}),hwseasons:()=>qu({deck:xx,n:7,seed:44,kind:"month",hw:!0,intro:"3\uC6D4, 6\uC6D4, 9\uC6D4, 12\uC6D4\uC774 \uCC28\uB840\uB85C \uB124 \uBC88 \uBC18\uBCF5\uB429\uB2C8\uB2E4",ruleSay:"\uBC9A\uAF43(3\uC6D4), \uBAA8\uB780(6\uC6D4), \uAD6D\uD654(9\uC6D4), \uBE44(12\uC6D4) \uC21C\uC11C\uAC00 \uB124 \uBC88 \uBC18\uBCF5\uB429\uB2C8\uB2E4",endSay:"\uC5B4\uB290 \uC904\uC5D0\uB098 3\uC6D4, 6\uC6D4, 9\uC6D4, 12\uC6D4\uC774 \uD55C \uC7A5\uC529 \uC788\uC2B5\uB2C8\uB2E4"}),hwspell:()=>px({items:vx}),hwrise:()=>ex({deck:["H7P","H2Y",...zt(12,["H7P","H2Y"],45)],sel:"H2Y",other:"H7P"}),hwglide:()=>tx({deck:[...zt(10,["H5Y","H12G"],46),"H5Y","H12G"],bottom:"H12G",second:"H5Y"}),hwreturn:()=>j_(["H1G",...zt(13,["H1G"],47)]),hwhindu:()=>nx({deck:[...zt(13,["H8G"],48),"H8G"],bottom:"H8G"}),hwreversed:()=>{let i=zt(12,["H9Y","H4P"],49);return dx({deck:[...i.slice(0,6),"H9Y",...i.slice(6),"H4P"],sel:"H9Y",rev:"H4P"})},hwthieves:()=>fx({thieves:td,hidden:["H5P","H9P","H10P"],rest:zt(12,[...td,"H5P","H9P","H10P"],50),word:"\uAD11",endSay:"\uAD11 \uB124 \uC7A5\uC774 \uBAA8\uB450 \uB9E8 \uC704\uB85C \uBAA8\uC600\uC2B5\uB2C8\uB2E4"}),deal27:()=>Vu({deck:nd(),pick:nd()[4],places:ut().gergonnePlaces(20),rowGap:.24,z0:-1,fit:1.95,fitV:1.75,target:20}),tennineteen:()=>{let i=Jt(19,["7S"],53);return Ju({deck:[...i.slice(0,9),"7S",...i.slice(9)],n:15})},cutdeeper:()=>Zu({deck:["QD",...Jt(13,["QD"],55)],a:3,b:7}),foursuits:()=>qu({deck:yx,n:6,seed:45,kind:"suit",intro:"\uC2A4\uD398\uC774\uB4DC, \uD558\uD2B8, \uD074\uB7FD, \uB2E4\uC774\uC544\uAC00 \uCC28\uB840\uB85C \uB124 \uBC88 \uBC18\uBCF5\uB429\uB2C8\uB2E4",ruleSay:"\u2660 \u2665 \u2663 \u2666 \uC21C\uC11C\uAC00 \uB124 \uBC88 \uBC18\uBCF5\uB429\uB2C8\uB2E4",endSay:"\uC5B4\uB290 \uC904\uC5D0\uB098 \uB124 \uBB34\uB2AC\uAC00 \uD55C \uC7A5\uC529 \uC788\uC2B5\uB2C8\uB2E4"}),falsecut:()=>mx({deck:["AS",...Jt(14,["AS"],56)]}),breakcontrol:()=>{let i=Jt(13,["6H"],57);return Ku({deck:[...i.slice(0,8),"6H",...i.slice(8)],sel:"6H"})},hwpairs:()=>ju({pairs:Sx,chosen:8,rows:"\uC14B\uC9F8 \uC904\uACFC \uB137\uC9F8 \uC904\uC5D0 \uC788\uC5B4\uC694",rowIdx:[2,3]}),pairs:()=>ju({pairs:Mx,chosen:2,rows:"\uCCAB\uC9F8 \uC904\uACFC \uB458\uC9F8 \uC904\uC5D0 \uC788\uC5B4\uC694",rowIdx:[0,1]}),hwhummer:()=>gx({ids:["H1P","H5T","H8Y","H3P","H11G","H6P","H9T","H2P","H12Y","H7P"],sel:"H11G",dx:.15}),hwcutdeeper:()=>Zu({deck:["H7Y",...zt(13,["H7Y"],63)],a:3,b:7}),hwtennineteen:()=>{let i=zt(19,["H3G"],64);return Ju({deck:[...i.slice(0,9),"H3G",...i.slice(9)],n:13})},hwbalance:()=>{let i=["H1P","H2P","H3P","H4P","H5P","H6P","H7P","H8P","H9P","H10P"],e=["H1G","H2Y","H3T","H4Y","H5T","H6Y","H7T","H8G","H9Y","H10Y"];return Qu({deck:ut().shuffle([...i,...e],ut().seeded(62)),isA:t=>ut().isPi(t),aName:"\uD53C",bName:"\uB057",unit:"\uD328"})},hwbreak:()=>{let i=zt(13,["H10Y"],65);return Ku({deck:[...i.slice(0,8),"H10Y",...i.slice(8)],sel:"H10Y"})},hwmonte:()=>ed({t:"H12G",a:"H3P",b:"H5P"}),monte:()=>ed({t:"QH",a:"2S",b:"7C"}),balance:()=>{let i=["AH","3H","5H","7H","9H","2D","4D","6D","8D","10D"],e=["AS","3S","5S","7S","9S","2C","4C","6C","8C","10C"];return Qu({deck:ut().shuffle([...i,...e],ut().seeded(52))})}},ki={overhand:{piles:{right:{x:.52},left:{x:-.52}},start:()=>({right:Gu.slice(),left:[]}),marks:["AS"],labels:[{id:"AS",text:"A\u2660"}],intro:"\uB9E8 \uC704 \uCE74\uB4DC A\u2660(\uAE08\uC0C9 \uD14C\uB450\uB9AC)\uC774 \uC5B4\uB514\uB85C \uAC00\uB294\uC9C0 \uC9C0\uCF1C\uBCF4\uC138\uC694",plan:()=>sd(Gu),check:i=>i.piles.left[0]==="AS"&&i.face.AS===!0},ambitious:{piles:{deck:{x:0}},start:()=>({deck:J_.slice()}),marks:["4H"],labels:[{id:"4H",text:"4\u2665"},{id:"9C",text:"9\u2663",plain:!0}],intro:"\uAD00\uAC1D\uC774 \uACE0\uB978 4\u2665\uB294 \uC704\uC5D0\uC11C \uB458\uC9F8\uC785\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0\uB294 \uB2E4\uB978 \uCE74\uB4DC 9\u2663\uAC00 \uC788\uC2B5\uB2C8\uB2E4",plan:()=>[{type:"hold",ms:1800,say:"\uAD00\uAC1D\uC774 \uACE0\uB978 4\u2665\uB294 \uC704\uC5D0\uC11C \uB458\uC9F8\uC785\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0\uB294 \uB2E4\uB978 \uCE74\uB4DC 9\u2663\uAC00 \uC788\uC2B5\uB2C8\uB2E4"},{type:"view",name:"side",say:"\uB9E8 \uC704 \uB450 \uC7A5\uC758 \uB05D\uC744 \uC815\uD655\uD788 \uB9DE\uCDB0 \uD55C \uB369\uC5B4\uB9AC\uB85C \uC7A1\uC2B5\uB2C8\uB2E4"},{type:"flip",pile:"deck",n:2,say:"\uB450 \uC7A5\uC744 \uD55C \uC7A5\uCC98\uB7FC \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4. \uAD00\uAC1D\uC5D0\uAC8C\uB294 4\u2665\uAC00 \uBCF4\uC785\uB2C8\uB2E4"},{type:"hold",ms:2200,say:"\uC606\uC5D0\uC11C \uBCF4\uBA74 \uB450 \uC7A5\uC774\uC9C0\uB9CC, \uC815\uBA74\uC5D0\uC11C\uB294 \uD55C \uC7A5\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4"},{type:"flip",pile:"deck",n:2,say:"\uB450 \uC7A5\uC744 \uD568\uAED8 \uB2E4\uC2DC \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4. \uC774\uC81C \uB9E8 \uC704\uB294 9\u2663\uC785\uB2C8\uB2E4"},{type:"view",name:"diag",say:"\uAD00\uAC1D\uC740 \uB9E8 \uC704 \uCE74\uB4DC\uAC00 \uC5EC\uC804\uD788 4\u2665\uB77C\uACE0 \uBBFF\uC2B5\uB2C8\uB2E4"},{type:"insert",pile:"deck",at:7,say:"\uB9E8 \uC704 \uCE74\uB4DC(\uC0AC\uC2E4\uC740 9\u2663)\uB97C \uB371 \uAC00\uC6B4\uB370\uC5D0 \uAF42\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:1400,say:"\uC190\uAC00\uB77D\uC744 \uD55C \uBC88 \uD295\uAE30\uBA74\u2026"},{type:"flip",pile:"deck",n:1,say:"\uB9E8 \uC704 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74 4\u2665\uAC00 \uC62C\uB77C\uC640 \uC788\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:2800,say:"4\u2665\uAC00 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uB9E8 \uC704\uB85C \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4"}],check:i=>i.piles.deck[0]==="4H"&&i.face["4H"]===!0&&i.piles.deck.indexOf("9C")===7},glide:{piles:{hand:{x:-.3,y:.55},table:{x:.58,z:.4}},fit:1.12,start:()=>({hand:Z_.slice(),table:[]}),lookAt:[.1,.3,0],views:["diag","side","below"],marks:["QS"],labels:[{id:"QS",text:"Q\u2660"},{id:"2D",text:"2\u2666",plain:!0}],intro:"\uB371\uC744 \uB4B7\uBA74\uC774 \uC704\uB85C \uC624\uAC8C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB97C \uAE30\uC5B5\uD558\uC138\uC694",plan:()=>[{type:"view",name:"below",say:"\uC544\uB798\uC5D0\uC11C \uBCF4\uBA74 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uC2A4\uD398\uC774\uB4DC \uD038\uC785\uB2C8\uB2E4"},{type:"hold",ms:1800,say:"\uAD00\uAC1D\uC5D0\uAC8C \uC774 \uCE74\uB4DC\uB97C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"},{type:"shift",ids:["QS"],dz:-.18,say:"\uC57D\uC9C0\uB85C \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB9CC \uBAB8 \uCABD\uC73C\uB85C \uC0B4\uC9DD \uB2F9\uAE41\uB2C8\uB2E4"},{type:"hold",ms:1800,say:"\uC55E\uCABD\uC5D0 \uB458\uC9F8 \uC7A5(2\u2666)\uC758 \uB05D\uC774 \uB4DC\uB7EC\uB0A9\uB2C8\uB2E4"},{type:"take",id:"2D",to:"table",say:"\uC624\uB978\uC190\uC740 \uB4DC\uB7EC\uB09C \uB458\uC9F8 \uC7A5\uC744 \uBE7C\uB0B4 \uD14C\uC774\uBE14\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"},{type:"shift",ids:["QS"],dz:.18,say:"\uB2F9\uACBC\uB358 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uC81C\uC790\uB9AC\uB85C \uBC00\uC5B4 \uB123\uC2B5\uB2C8\uB2E4"},{type:"view",name:"diag",say:"\uAD00\uAC1D\uC740 \uC2A4\uD398\uC774\uB4DC \uD038\uC774 \uD14C\uC774\uBE14\uC5D0 \uB193\uC600\uB2E4\uACE0 \uBBFF\uC2B5\uB2C8\uB2E4"},{type:"flip",pile:"table",n:1,say:"\uD14C\uC774\uBE14\uC758 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"},{type:"hold",ms:2800,say:"\uC2A4\uD398\uC774\uB4DC \uD038\uC774 \uB2E4\uC774\uC544 2\uB85C \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4"}],check:i=>i.piles.table[0]==="2D"&&i.face["2D"]===!0&&i.piles.hand[i.piles.hand.length-1]==="QS"},hindu:{piles:{right:{x:.42,y:.5},left:{x:-.5,z:.1}},start:()=>({right:K_.slice(),left:[]}),lookAt:[0,.25,0],marks:["8S"],labels:[{id:"8S",text:"8\u2660 \uC608\uC5B8"}],intro:"\uC608\uC5B8\uC740 \uC774 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC, \uC2A4\uD398\uC774\uB4DC 8\uC785\uB2C8\uB2E4",plan:()=>[{type:"hold",ms:1600,say:"\uC624\uB978\uC190\uC740 \uB371\uC758 \uC9E7\uC740 \uCABD\uC744 \uC704\uC5D0\uC11C \uC7A1\uACE0 \uC788\uC2B5\uB2C8\uB2E4"},{type:"move",from:"right",to:"left",n:3,fast:!0,say:"\uC67C\uC190\uC73C\uB85C \uC704\uCABD \uBA87 \uC7A5\uC744 \uB04C\uC5B4\uB0B4\uB9BD\uB2C8\uB2E4"},{type:"move",from:"right",to:"left",n:2,fast:!0,say:"\uACC4\uC18D \uB0B4\uB9BD\uB2C8\uB2E4. \uC624\uB978\uC190 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"},{type:"move",from:"right",to:"left",n:3,fast:!0,say:"\uACC4\uC18D \uB0B4\uB9BD\uB2C8\uB2E4. \uC624\uB978\uC190 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"},{type:"move",from:"right",to:"left",n:2,fast:!0,say:"\uACC4\uC18D \uB0B4\uB9BD\uB2C8\uB2E4. \uC624\uB978\uC190 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"},{type:"hold",ms:1300,say:'\uAD00\uAC1D\uC774 "\uBA48\uCDB0"\uB77C\uACE0 \uB9D0\uD569\uB2C8\uB2E4'},{type:"tilt",pile:"right",angle:-1.25,say:"\uC624\uB978\uC190 \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uBC14\uB2E5 \uCE74\uB4DC\uB97C \uAD00\uAC1D\uC5D0\uAC8C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"},{type:"hold",ms:2600,say:"\uC5B8\uC81C \uBA48\uCDB0\uB3C4 \uBCF4\uC774\uB294 \uCE74\uB4DC\uB294 \uCC98\uC74C \uBC14\uB2E5 \uCE74\uB4DC, \uC2A4\uD398\uC774\uB4DC 8\uC785\uB2C8\uB2E4"},{type:"tilt",pile:"right",angle:0,say:"\uB369\uC5B4\uB9AC\uB97C \uB2E4\uC2DC \uB0B4\uB9BD\uB2C8\uB2E4"},{type:"hold",ms:2e3,say:"\uBD09\uD22C \uC18D \uC608\uC5B8\uB3C4 \uC2A4\uD398\uC774\uB4DC 8\uC785\uB2C8\uB2E4"}],check:i=>i.piles.right[i.piles.right.length-1]==="8S"&&i.tilt.right===0},riffle:{piles:{deck:{x:0,z:-.25},right:{x:.55,z:.3},left:{x:-.55,z:.3},mix:{x:0,z:-.25}},start:()=>({deck:id.slice()}),fit:1.15,fitV:1.5,marks:[],labels:[],intro:"\uBE68\uAC15\uACFC \uAC80\uC815\uC774 \uBC88\uAC08\uC544 \uB193\uC778 \uCE74\uB4DC 12\uC7A5\uC785\uB2C8\uB2E4",plan:sx,check:i=>{let e=Object.keys(i.free);if(e.length!==12)return!1;let t=e.sort((n,s)=>i.free[n].z-i.free[s].z||i.free[n].x-i.free[s].x);for(let n=0;n<12;n+=2)if(Ro(t[n])===Ro(t[n+1]))return!1;return!0}},deal21:{piles:{hand:{x:1.25,z:-.15},count:{x:1.25,z:-1.1}},start:()=>({hand:Q_.slice()}),fit:1.65,fitV:1.5,lookAt:[.2,.1,-.05],marks:["9H"],labels:[{id:"9H",text:"\uACE0\uB978 \uCE74\uB4DC 9\u2665"}],intro:"21\uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB4E4\uACE0 \uC2DC\uC791\uD569\uB2C8\uB2E4",plan:ox,check:i=>i.piles.hand[0]==="9H"&&i.face["9H"]===!0&&i.piles.count.length===10},keycard:Do({deck:()=>{let i=Jt(12,["QH","7C"],21);return[...i.slice(0,6),"QH",...i.slice(6),"7C"]},sel:"QH",key:"7C",intro:"\uB9E8 \uC544\uB798 \uCE74\uB4DC 7\u2663\uB97C \uC5F4\uC1E0 \uCE74\uB4DC\uB85C \uAE30\uC5B5\uD569\uB2C8\uB2E4",pickSay:"\uAD00\uAC1D\uC774 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4",cutSay:"\uC544\uB798\uCABD \uC808\uBC18\uC744 \uADF8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4. \uC5F4\uC1E0 \uCE74\uB4DC 7\u2663\uAC00 \uAD00\uAC1D \uCE74\uB4DC \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4",revealSay:"\uC55E\uBA74\uC774 \uBCF4\uC774\uAC8C \uD3BC\uCE58\uBA74 \uC5F4\uC1E0 \uCE74\uB4DC \uBC14\uB85C \uB2E4\uC74C\uC774 \uAD00\uAC1D \uCE74\uB4DC\uC785\uB2C8\uB2E4",endSay:"7\u2663 \uB2E4\uC74C \uC7A5, \uD558\uD2B8 \uD038\uC774 \uAD00\uAC1D\uC758 \uCE74\uB4DC\uC785\uB2C8\uB2E4"}),sandwich:Do({deck:()=>{let i=Jt(11,["10H","JC","JS"],22);return["JC",...i.slice(0,6),"10H",...i.slice(6),"JS"]},sel:"10H",key:"JS",keyTop:"JC",intro:"\uAC80\uC740 \uC7AD J\u2663\uB294 \uB9E8 \uC704, J\u2660\uB294 \uB9E8 \uC544\uB798\uC5D0 \uB450\uC5C8\uC2B5\uB2C8\uB2E4",pickSay:"\uAD00\uAC1D\uC774 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4",cutSay:"\uC544\uB798\uCABD \uC808\uBC18\uC744 \uC5B9\uC73C\uBA74 J\u2660\uAC00 \uAD00\uAC1D \uCE74\uB4DC \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4",revealSay:"\uD3BC\uCE58\uBA74 \uB450 \uC7AD\uC774 \uAD00\uAC1D \uCE74\uB4DC\uB97C \uB04C\uC5B4\uC548\uACE0 \uC788\uC2B5\uB2C8\uB2E4",endSay:"J\u2660, \uD558\uD2B8 10, J\u2663\uAC00 \uB098\uB780\uD788 \uBD99\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"}),hwkey:Do({deck:()=>{let i=zt(12,["H9Y","H1G"],23);return[...i.slice(0,6),"H9Y",...i.slice(6),"H1G"]},sel:"H9Y",key:"H1G",hw:!0,intro:"\uB9E8 \uC544\uB798 \uD328, 1\uC6D4 \uC1A1\uD559 \uAD11\uC744 \uC9DD\uAFCD \uD328\uB85C \uAE30\uC5B5\uD569\uB2C8\uB2E4",pickSay:"\uAD00\uAC1D\uC774 \uD654\uD22C \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4",cutSay:"\uC544\uB798\uCABD \uC808\uBC18\uC744 \uADF8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4. \uC9DD\uAFCD \uD328\uAC00 \uAD00\uAC1D \uD328 \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4",revealSay:"\uC55E\uBA74\uC774 \uBCF4\uC774\uAC8C \uD3BC\uCE58\uBA74 \uC9DD\uAFCD \uD328 \uBC14\uB85C \uB2E4\uC74C\uC774 \uAD00\uAC1D\uC758 \uD328\uC785\uB2C8\uB2E4",endSay:"1\uC6D4 \uAD11 \uB2E4\uC74C \uC7A5, 9\uC6D4 \uAD6D\uD654\uAC00 \uAD00\uAC1D\uC758 \uD328\uC785\uB2C8\uB2E4"}),crosscut:{piles:{deck:{x:-.5},a:{x:.45}},start:()=>({deck:["7D",...Jt(13,["7D"],24)]}),fit:1.15,marks:["7D"],labels:[{id:"7D",text:"\uC608\uC5B8 7\u2666"}],intro:"\uB9E8 \uC704 \uCE74\uB4DC 7\u2666\uB97C \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4",plan:()=>[{type:"hold",ms:1800,say:"\uB9E8 \uC704 \uCE74\uB4DC 7\u2666\uB97C \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4"},{type:"move",from:"deck",to:"a",n:7,say:"\uAD00\uAC1D\uC774 \uC704\uCABD \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. 7\u2666\uB294 \uADF8 \uB369\uC5B4\uB9AC \uB9E8 \uC704\uC5D0 \uC788\uC2B5\uB2C8\uB2E4"},{type:"pile",from:"deck",to:"a",yaw:Math.PI/2,say:"\uB0A8\uC740 \uB369\uC5B4\uB9AC\uB97C 90\uB3C4 \uB3CC\uB824 \uADF8 \uC704\uC5D0 \uC2ED\uC790\uB85C \uC62C\uB9BD\uB2C8\uB2E4"},{type:"view",name:"side",say:"\uC7A0\uC2DC \uB2E4\uB978 \uC774\uC57C\uAE30\uB85C \uC2DC\uAC04\uC744 \uB055\uB2C8\uB2E4"},{type:"hold",ms:2400,say:"\uC2ED\uC790 \uC544\uB798\uC5D0\uB294 \uCC98\uC74C\uC758 \uB9E8 \uC704 \uCE74\uB4DC 7\u2666\uAC00 \uADF8\uB300\uB85C \uC788\uC2B5\uB2C8\uB2E4"},{type:"view",name:"diag",say:"\uAD00\uAC1D\uC740 \uC5B4\uB290 \uB369\uC5B4\uB9AC\uAC00 \uC704\uC600\uB294\uC9C0 \uC78A\uC5B4\uBC84\uB9BD\uB2C8\uB2E4"},{type:"move",from:"a",to:"deck",n:7,say:"\uC2ED\uC790\uB85C \uC62C\uB9B0 \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uCE58\uC6C1\uB2C8\uB2E4"},{type:"flipCard",ids:["7D"],say:'"\uC798\uB9B0 \uC790\uB9AC"\uC758 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026'},{type:"hold",ms:2800,say:"\uC608\uC5B8\uD55C \uB2E4\uC774\uC544 7\uC785\uB2C8\uB2E4"}],check:i=>i.piles.a[0]==="7D"&&i.face["7D"]===!0},fouraces:vc({deck:()=>["AS","AH","AD","AC",...Jt(20,["AS","AH","AD","AC"],25)],targets:["AS","AH","AD","AC"],xs:[-1.05,-.35,.35,1.05],fit:1.7,intro:"\uB371 \uB9E8 \uC704 4\uC7A5\uC774 \uC5D0\uC774\uC2A4\uC785\uB2C8\uB2E4"}),godori:vc({deck:()=>["H2Y","H4Y","H8Y",...zt(15,["H2Y","H4Y","H8Y"],26)],targets:["H2Y","H4Y","H8Y"],xs:[-.7,0,.7],fit:1.1,intro:"\uD654\uD22C \uB9E8 \uC704 3\uC7A5\uC774 \uACE0\uB3C4\uB9AC \uC0C8 \uC138 \uB9C8\uB9AC\uC785\uB2C8\uB2E4",hw:!0}),reversed:{piles:{deck:{x:-.4},spect:{x:.6,z:.45}},start:()=>{let i=Jt(12,["JD","2S"],27);return{deck:[...i.slice(0,6),"JD",...i.slice(6),"2S"]}},startFace:()=>({"2S":!0}),fit:1.3,marks:["JD"],labels:[{id:"JD",text:"\uAD00\uAC1D J\u2666"},{id:"2S",text:"2\u2660",plain:!0}],intro:"\uB9E8 \uC544\uB798 \uCE74\uB4DC 2\u2660 \uD55C \uC7A5\uB9CC \uC55E\uB4A4\uB97C \uBC18\uB300\uB85C \uB123\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4",plan:cx,check:i=>Object.keys(i.free).length===14&&Object.keys(i.free).every(e=>i.face[e]===(e==="JD"))},clock:Wu({deck:()=>{let i=Jt(17,["JS"],28);return[...i.slice(0,12),"JS",...i.slice(12)]},known:"JS",n:5,intro:"\uC704\uC5D0\uC11C 13\uBC88\uC9F8 \uCE74\uB4DC J\u2660\uB97C \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB461\uB2C8\uB2E4"}),hwclock:Wu({deck:()=>{let i=zt(20,["H8G"],29);return[...i.slice(0,12),"H8G",...i.slice(12)]},known:"H8G",n:9,hw:!0,intro:"\uC704\uC5D0\uC11C 13\uBC88\uC9F8 \uD328, 8\uC6D4 \uACF5\uC0B0 \uAD11\uC744 \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB461\uB2C8\uB2E4"}),thirteen:Xu({deck:()=>{let e=Jt(49,["5H","9D","8C"],30);return["5H",...e.slice(0,8),"9D",...e.slice(8,12),"8C",...e.slice(12,17),...e.slice(17)]},bases:[{id:"5H",value:5,size:9},{id:"9D",value:9,size:5},{id:"8C",value:8,size:6}],top:13,sub:10,remaining:32}),monthpiles:Xu({deck:()=>{let e=zt(45,["H3T","H8Y","H6T"],31);return["H3T",...e.slice(0,9),"H8Y",...e.slice(9,13),"H6T",...e.slice(13,19),...e.slice(19)]},bases:[{id:"H3T",value:3,size:10},{id:"H8Y",value:8,size:5},{id:"H6T",value:6,size:7}],top:12,sub:9,remaining:26,hw:!0}),lastcard:$u({deck:()=>[...Jt(15,["10C"],32),"10C"],sel:"10C",intro:"\uAD00\uAC1D \uCE74\uB4DC 10\u2663\uB294 16\uC7A5 \uBB36\uC74C\uC758 \uB9E8 \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4",endSay:"\uB05D\uAE4C\uC9C0 \uB0A8\uC740 \uCE74\uB4DC\uB294 \uAD00\uAC1D\uC758 \uD074\uB7FD 10\uC785\uB2C8\uB2E4"}),lastgwang:$u({deck:()=>[...zt(15,["H12G"],33),"H12G"],sel:"H12G",intro:"\uBE44\uAD11\uC740 16\uC7A5 \uBB36\uC74C\uC758 \uB9E8 \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4",endSay:"\uB05D\uAE4C\uC9C0 \uC0B4\uC544\uB0A8\uC740 \uD328\uB294 \uBE44\uAD11\uC785\uB2C8\uB2E4"}),doasido:{piles:{L:{x:-.65},R:{x:.65},M:{x:0,z:.6},O:{x:0,z:.75}},start:()=>{let i=Jt(10,["8H","3S"],34),e=Jt(11,["8H"],35,"~2");return{L:[...i.slice(0,5),"8H",...i.slice(5),"3S"],R:[...e.slice(0,6),"8H~2",...e.slice(6)]}},blue:i=>i.endsWith("~2"),fit:1.5,fitV:1.5,marks:["8H","8H~2"],labels:[{id:"8H",text:"\uAD00\uAC1D 8\u2665"},{id:"3S",text:"\uC5F4\uC1E0 3\u2660",plain:!0}],intro:"\uBE68\uAC04 \uB371\uC740 \uB9C8\uC220\uC0AC, \uD30C\uB780 \uB371\uC740 \uAD00\uAC1D\uC758 \uAC83\uC785\uB2C8\uB2E4",plan:ux,check:i=>{let e=Object.keys(i.free).sort((t,n)=>i.free[t].x-i.free[n].x);return e[e.indexOf("3S")+1]==="8H"&&i.face["8H~2"]===!0}},stebbins:Yu({deck:()=>ut().stebbinsDeck(),next:(i,e)=>`\uBC14\uB2E5 ${Ie(i)}\uC5D0 3\uC744 \uB354\uD558\uACE0 \uB2E4\uC74C \uBB34\uB2AC\uB85C: \uB9E8 \uC704\uB294 ${Ie(e)}`,intro:"\uB371\uC740 \uC22B\uC790 +3, \uBB34\uB2AC \uD074\xB7\uD558\xB7\uC2A4\xB7\uB2E4 \uC21C\uC11C\uB85C \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4",ruleSay:"\uC22B\uC790\uB294 3\uC529 \uCEE4\uC9C0\uACE0 \uBB34\uB2AC\uB294 \uD074\uB7FD, \uD558\uD2B8, \uC2A4\uD398\uC774\uB4DC, \uB2E4\uC774\uC544 \uC21C\uC11C\uB85C \uB3D5\uB2C8\uB2E4"}),monthcycle:Yu({deck:()=>ut().cycleDeck(),next:(i,e)=>`\uBC14\uB2E5\uC774 ${Ie(i)}\uC774\uB2C8 \uB9E8 \uC704\uB294 \uADF8\uB2E4\uC74C \uB2EC, ${Ie(e)}`,intro:"\uD654\uD22C\uB294 1\uC6D4\uBD80\uD130 12\uC6D4\uAE4C\uC9C0 \uB124 \uBC14\uD034 \uC21C\uC11C\uB85C \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4",ruleSay:"1\uC6D4, 2\uC6D4, 3\uC6D4 \u2026 \uC21C\uC11C\uB85C \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4",hw:!0}),hummer:{piles:{a:{x:-.45,y:.25},b:{x:.45,y:.25}},start:()=>({a:No.slice()}),startFace:()=>Object.fromEntries(No.map((i,e)=>[i,e%2===1&&i!=="6D"])),fit:1.45,marks:["6D"],labels:[{id:"6D",text:"\uAD00\uAC1D 6\u2666"}],intro:"\uC55E\uB4A4\uB97C \uBC88\uAC08\uC544 \uB193\uC740 \uCE74\uB4DC 10\uC7A5\uC785\uB2C8\uB2E4",plan:lx,check:i=>{let e=No.filter(t=>t!=="6D").map(t=>!!i.face[t]);return e.every(t=>t===e[0])&&!!i.face["6D"]!==e[0]&&Object.keys(i.free).length===10}},burglars:{piles:{deck:{x:.75,z:-.3}},start:()=>({deck:[...Tr,...Lo,...Jt(12,[...Lo,...Tr],36)]}),fit:1.45,marks:Lo,labels:[],intro:"\uC7AD \uB124 \uC7A5\uC774 \uC624\uB298\uC758 \uB3C4\uB451\uC785\uB2C8\uB2E4",plan:hx,check:i=>Lo.every(e=>i.free[e]&&i.face[e])&&Tr.every(e=>i.piles.deck.includes(e))}};Object.entries({...bx,...Bu}).forEach(([i,e])=>{Object.defineProperty(ki,i,{get:Sc(e),enumerable:!0})});(globalThis.TRICKS||[]).filter(i=>i.kf).forEach(i=>{Object.defineProperty(ki,i.proto3d,{get:Sc(()=>Hu(i.kf)),enumerable:!0})});var ad=i=>[...Object.values(i.start()).flat(),...Object.keys(i.startFree?i.startFree():{})];var od=.88,ld=(i,e)=>Object.assign(document.createElement("canvas"),{width:i,height:e});function wx(i){return new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(i.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '))}`})}async function Uo(i){let[,e,t]=/^H(\d+)([A-Z])$/.exec(i),n=ld(200,326),s=n.getContext("2d");s.fillStyle="#fbf6ea",s.fillRect(0,0,200,326);let r=await wx(globalThis.CardUI.hwatuArt(Number(e),t));return r&&s.drawImage(r,0,3,200,320),s.fillStyle="rgba(251,246,234,0.92)",s.fillRect(6,6,e.length>1?72:41,54),s.fillStyle="#1d1a24",s.font='700 48px "Gowun Batang", serif',s.textBaseline="top",s.fillText(e,10,8),n}function Fo(){let i=ld(200,326),e=i.getContext("2d"),t=e.createLinearGradient(0,0,200,326);t.addColorStop(0,"#b3202f"),t.addColorStop(1,"#7c1320"),e.fillStyle=t,e.fillRect(0,0,200,326),e.strokeStyle="rgba(255,255,255,0.18)",e.lineWidth=3,e.strokeRect(10,10,180,306),e.strokeStyle="#ffc573",e.lineWidth=1.4,e.strokeRect(14,14,172,298),e.translate(100,163);for(let n=0;n<12;n++)e.beginPath(),e.ellipse(0,-35,16,38,0,0,Math.PI*2),e.stroke(),e.rotate(Math.PI/6);return e.fillStyle="#f2c584",e.beginPath(),e.arc(0,0,12,0,Math.PI*2),e.fill(),i}function bs(i,e,t){let n=i/2,s=od/2,r=t,a=new hs;a.moveTo(-n+r,-s),a.lineTo(n-r,-s),a.quadraticCurveTo(n,-s,n,-s+r),a.lineTo(n,s-r),a.quadraticCurveTo(n,s,n-r,s),a.lineTo(-n+r,s),a.quadraticCurveTo(-n,s,-n,s-r),a.lineTo(-n,-s+r),a.quadraticCurveTo(-n,-s,-n+r,-s);let o=new nr(a,{depth:e,bevelEnabled:!1,curveSegments:4}),{position:l,uv:c,normal:h}=o.attributes,u=o.groups[0].count;for(let d=0;d<u;d++)c.setXY(d,.5+l.getX(d)/i,.5+h.getZ(d)*l.getY(d)/od);return o.clearGroups(),o.addGroup(0,u/2,0),o.addGroup(u/2,u/2,1),o.addGroup(u,l.count-u,2),o.translate(0,0,-e/2).rotateX(-Math.PI/2)}var Hi=Math.PI,ws=.63/.155,Tx=i=>Math.max(0,Math.min(1,i)),Ax={coin:[.26,.26,.03],die:[.17,.17,.17],cup:[.34,.34,.32],ball:[.11,.11,.11],band:[.244,.244,.024],note:[.46,.28,.008],hand:[.45,.61,.18],pencil:[.63,.036,.038],clip:[.076,.17,.012],bill:[.7,.33,.004],rope:[.8,.028,.028],cloth:[.55,.55,.017],glass:[.3,.3,.32]};function Ex(i,e,t,n){let s=ws/e,r=Math.sin(t),a=Math.cos(t),o=[];for(let l of i.cards){let{p:c,id:h}=l,[u,d,f]=c?Ax[c]:[.63,.88,.014],[g,x]=c?n[c]:[1,1.4],m=l.s||1,p=(c==="coin"?.91:l.hw?.84:1)*(l.pwp?l.pwp*ws/100:g*.63)*m,v=(l.php?l.php*s/100:x*.63)*m,w=p/u,E=["die","cup","glass","ball","coin"].includes(c)?w:v/(d*r),T=c==="rope"?Math.min(w,1.65):w,_=(l.x-50)*ws/100,b=(l.y-50)*s/100,D=o.find(ie=>ie.item.p==="hand"),C=D&&c==="band"&&l.r===90&&l.s===.55;C&&(_=D.x+Math.sign(_-D.x)*D.sx*.069,b=D.y-D.depth*.218);let U=.002;for(let ie of o){let q=c==="coin"&&ie.item.p==="coin"?.4:.47;Math.abs(_-ie.x)<(p+ie.width)*q&&Math.abs(b-ie.y)<(v+ie.depth)*q&&(U=Math.max(U,ie.top))}let O=U+f*T,X=(O+U)/2,R=(b+X*a)/r,k=0,Y=0;!c&&(l.up||l.xr)&&(k=Hi),(c==="coin"&&l.side==="t"||c==="cup"&&l.down===!1)&&(k=Hi),c==="band"&&(k=Hi/2),c==="die"&&({rx:k,rz:Y}=En(l.v||1)),c==="glass"&&l.r===180&&(k=Hi);let V=C||c==="glass"&&l.r===180?0:-(l.r||0)*Hi/180;o.push({id:h,item:l,width:p,depth:v,top:O,x:_,y:b,z:R,level:X,rx:k,rz:Y,yaw:V,sx:C?1.24:w,sy:T,sz:C?.56:E,closed:+!!l.closed})}return o}async function Cx(i,e,t,n){let s=globalThis.DeckArt,a=[...e.show,...e.steps.flatMap(B=>B.frames)].flatMap(B=>B.cards),o=a.some(B=>B.blue),l=new Map;await Promise.all([...new Set(a.filter(B=>Bt(B.id)).map(B=>B.id))].map(async B=>l.set(B,await Uo(B)))),t.throwIfAborted();let c=new ys({alpha:!0,antialias:!0}),h=c.domElement;h.className="live-table",h.setAttribute("aria-hidden","true"),c.shadowMap.enabled=!0,c.shadowMap.type=Qn,c.setPixelRatio(Math.min(2,window.devicePixelRatio||1));let u=new Ti,d=new Li(-ws/2,ws/2,1,-1,.05,30),f=a.some(B=>["cup","glass","ball","hand","die","pencil"].includes(B.p))?.88:a.some(B=>B.p==="coin")?1.07:1.22;d.position.set(0,10*Math.sin(f),10*Math.cos(f)),d.lookAt(0,0,0);let g=new Nn("#fff1d9",2.18);g.position.set(-2.8,5,-1.5),g.castShadow=!0,g.shadow.mapSize.set(1024,1024),g.shadow.radius=3,g.shadow.normalBias=.003,g.shadow.bias=-35e-5,Object.assign(g.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.2,far:14});let x=new Nn("#e0f4ff",1.45);x.position.set(2,1,2),u.add(g,x,new Ii("#fff9ec","#b8b4aa",1.4));let m=new Set,p=B=>(m.add(B),B),v=B=>{let ee=p(new Ai(B));return ee.colorSpace=Gt,ee.anisotropy=Math.min(4,c.capabilities.getMaxAnisotropy()),ee},w=new $e(p(new Zn(12,12)),p(new sr({opacity:.56,color:new et("#00140c")})));w.rotation.x=-Hi/2,w.receiveShadow=!0,u.add(w);let M=p(bs(.63,.014,.043)),E=p(bs(.63,.014,.021)),T=new Map,_=new Map,b=(B,ee)=>(T.has(B)||T.set(B,p(new It({map:v(ee()),roughness:.64}))),T.get(B)),D=p(new It({color:"#c3a676",roughness:.78})),C=p(new It({color:"#6b1015"})),U=Fo(),O=B=>{let{id:ee,p:me,side:Me,txt:K,gold:ce,color:xe,water:Ce}=B,de=JSON.stringify([ee,me,me==="hand"?Me:"",K,ce,xe,Ce,B.pwp,B.php]),Ee=_.get(de);if(!Ee){let Je=B.pwp&&B.php?B.pwp*k/B.php:1.6428571428571428,Re=me?Po({kind:me,side:Me,txt:K,gold:ce,color:xe,water:Ce,...me==="note"?{w:.28*Je,h:.28}:{}},p,v):new $e(l.has(ee)?E:M,[D,D,D]);me==="note"&&(Re.scale.x=.46/(.28*Je)),Re.castShadow=Re.receiveShadow=!0;let He=new Qt;He.add(Re),u.add(He),Ee={body:Re,root:He},_.set(de,Ee)}if(!me){let Je=B.blue?"blue":o?"ruby":"emerald",Re=l.has(ee)||B.hw?b("hw",()=>U):b(Je,()=>s.back(Je)),He=B.strip?"strip":B.s<.7?"small":"",Oe=l.has(ee)?b(ee,()=>l.get(ee)):B.up||B.xr?b(ee+He,()=>s.face(ee,He)):Ee.face||Re;(B.up||B.xr)&&(Ee.face=Oe),Ee.body.material=[Oe,Re,l.has(ee)||B.hw?C:D]}return Ee},X=0,R,k,Y=!0,V=new Map;function ie(B,ee=!1,me=!1){if(!Y||!i.clientWidth||!i.clientHeight)return;cancelAnimationFrame(X);let Me=i.clientWidth,K=i.clientHeight;(!R||Me!==R.w||K!==R.h)&&(c.setSize(Me,K,!1),k=Me/K,d.top=ws/k/2,d.bottom=-d.top,d.updateProjectionMatrix());let ce=!R;R?.frame===B&&R.w===Me&&R.h===K&&(ee=!0),R={w:Me,h:K,frame:B};let xe=new Map;_.forEach(({root:Oe})=>Oe.visible=!1);let de=Ex(B,k,f,globalThis.CardUI.PROP_SIZE).map((Oe,ne)=>{let ue=O(Oe.item);ue.root.visible=!0;let he=ce&&!Oe.item.p?{...Oe,x:0,z:.28,level:.26+ne*.007,yaw:-.18}:Oe,_e=V.get(Oe.id)||(Oe.item.hl?{...he,item:{...Oe.item,hl:!1}}:he),re=ce&&!Oe.item.p?Math.min(ne*19,260,(B.ms||2e3)*.16):0;return xe.set(Oe.id,Oe),{obj:ue,from:_e,to:Oe,delay:re}});V=xe;let Ee=ee||matchMedia("(prefers-reduced-motion: reduce)").matches?0:Math.min(Math.max(B.mv||630,me?1100:0),(B.ms||2e3)*.78*(me?1.8:1)),Je=performance.now();function Re(Oe){let ne=!0;for(let{obj:{body:ue,root:he},from:_e,to:re,delay:Ge}of de){let Pe=Ee?Tx((Oe-Je-Ge)/Ee):1;Pe<1&&(ne=!1);let Ye=Pe*Pe*(3-2*Pe),Ze=Math.sin(Ye*Hi),ke=Ne=>_e[Ne]+(re[Ne]-_e[Ne])*Ye,L=Math.min(1,Math.hypot(_e.x-re.x,_e.z-re.z)),Qe=Math.abs(_e.rx-re.rx)>.5||Math.abs(_e.rz-re.rz)>.5?Math.min(.56,re.depth*.52):L*(re.item.p?.07:.17),at=re.item.hl&&!_e.item.hl&&!re.item.strip,ge=re.item.p?0:Ze*((re.x-_e.x)*.077+(at?.19:0)),mt=at&&["coin","note",void 0].includes(re.item.p)?.087*Ze:0;he.position.set(ke("x"),ke("level")+Qe*Ze+mt,ke("z")),he.rotation.y=ke("yaw"),he.scale.set(ke("sx"),ke("sy"),ke("sz")),he.scale.multiplyScalar(1+mt),ue.rotation.set(ke("rx"),0,ke("rz")+ge),ue.userData.curl?.(ke("closed"))}c.render(u,d),ne||(X=requestAnimationFrame(He))}function He(Oe){try{Re(Oe)}catch{n()}}Re(Je),h.isConnected||i.prepend(h),i.classList.add("in-3d")}function q(){Y&&(Y=!1,cancelAnimationFrame(X),h.removeEventListener("webglcontextlost",n),i.classList.remove("in-3d"),h.remove(),m.forEach(B=>B.dispose()),g.shadow.dispose(),c.dispose(),c.forceContextLoss())}return h.addEventListener("webglcontextlost",n),t.addEventListener("abort",q,{once:!0}),{render:ie,destroy:q,reset(){V.clear()}}}var cd=.63,hd=.54,Oo={diag:{az:0,el:.62},side:{az:0,el:.2},top:{az:0,el:1.45},below:{az:0,el:-.5}},Rx={diag:"\uBE44\uC2A4\uB4EC\uD788",side:"\uC606\uC5D0\uC11C",top:"\uC704\uC5D0\uC11C",below:"\uC544\uB798\uC5D0\uC11C"},yM=i=>(ki[i].views||["diag","side","top"]).map(e=>[e,Rx[e]]);function*Px(i){let e=ki[i],t=yr(e);for(let n of e.plan(e))Sr(t,n),yield{ev:n,state:t}}function vM(i){let e=null;for(let t of Px(i))e=t.state;return{state:e,ok:ki[i].check(e)}}function fd(i,e,t){let n=i.y-e.y,s=i.z-e.z;return i.y=e.y+n*Math.cos(t)-s*Math.sin(t),i.z=e.z+n*Math.sin(t)+s*Math.cos(t),i}function pd(i,e,t){let n=i.piles[t],s=i.t||.016;return new F(n.x??0,(n.y??0)+e.piles[t].length*s/2,n.z??0)}function Mc(i,e,t){let n=e.face[t]?Math.PI:0;if(e.free[t]){let d=e.free[t];return{pos:new F(d.x,d.y,d.z),rotX:n,rotY:d.rotY||0}}let s=_c(e,t),r=i.piles[s],a=e.piles[s],o=i.t||.016,l=a.length-1-a.indexOf(t),c=e.offset[t]||{dy:0,dz:0},h=new F(r.x??0,(r.y??0)+o/2+l*o+c.dy,(r.z??0)+c.dz),u=e.tilt[s];return u&&fd(h,pd(i,e,s),u),{pos:h,rotX:n+u,rotY:e.yaw[t]||0}}var ud=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,dd=i=>Math.min(1,Math.max(0,i));async function SM(i,e,{onSay:t=()=>{},onView:n=()=>{},slow:s=!1,onPosition:r=()=>{},signal:a}={}){let o=ki[e],l=o.t||.016;try{await document.fonts.load('700 40px "Gowun Batang"')}catch{}let c=ad(o),h={};await Promise.all(c.filter(Bt).map(async I=>{h[I]=await Uo(I)})),a?.throwIfAborted();let u=new ys({antialias:!0});u.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),u.shadowMap.enabled=!0,u.shadowMap.type=Qn,i.appendChild(u.domElement);let d=new Ti;d.background=new et("#041b14"),d.fog=new ks("#041b14",5,11);let f=new Kt(36,1,.05,40);d.add(new Ii("#fff6e6","#6e7a72",1.6));let g=new Nn("#fff6e3",2.45);g.position.set(-1.6,3.4,1.4),g.castShadow=!0,g.shadow.mapSize.set(1024,1024),Object.assign(g.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:.5,far:10}),g.shadow.bias=-4e-4,g.shadow.normalBias=.003,g.shadow.radius=3,d.add(g);let x=new Nn("#c5e8ff",1.26);x.position.set(2,1,-4),d.add(x);let m=new Nn("#fff6e6",1.3);m.position.set(.6,-3,2.2),d.add(m);let p=[],v=I=>(p.push(I),I),w=I=>{let Q=v(new Ai(I));return Q.colorSpace=Gt,Q.anisotropy=Math.min(8,u.capabilities.getMaxAnisotropy()),Q},M=globalThis.DeckArt,E=w(M.velvet());E.repeat.set(6,6),E.offset.set(-2.5,-2.5);let T=new $e(v(new Ci(20,96)),v(new It({map:E,roughness:.97})));T.rotation.x=-Math.PI/2,T.receiveShadow=!0,d.add(T);let _=v(bs(cd,l,.045)),b=v(bs(hd,l,.018)),D={red:v(new It({map:w(M.back(o.blue?"ruby":"emerald")),roughness:.55})),blue:v(new It({map:w(M.back("blue")),roughness:.55})),hwatu:v(new It({map:w(Fo()),roughness:.5}))},C=v(new It({color:"#ead6ab",roughness:.8})),U=v(new It({color:"#baa077",roughness:.8})),O=v(new It({color:"#5a0f18",roughness:.7})),X=v(new It({color:"#dcb76f",emissive:"#5a3f10",emissiveIntensity:.5,roughness:.4})),R={};c.forEach((I,Q)=>{let se=Bt(I),$=v(new It({map:w(se?h[I]:M.face(I)),roughness:.55})),j=o.marks.includes(I)?X:se?O:Q%2?U:C,fe=se?D.hwatu:o.blue&&o.blue(I)?D.blue:D.red,P=new $e(se?b:_,[$,fe,j]);P.castShadow=!0,P.receiveShadow=!0,d.add(P),R[I]=P});let k=o.props?o.props():{},Y=Object.keys(k),V={};Y.forEach(I=>{let Q=Po({...k[I],mark:(o.marks||[]).includes(I)},v,w);d.add(Q),V[I]=Q});let ie=(I,Q)=>{I.position.set(Q.x,Q.y,Q.z),I.rotation.set(Q.rx,Q.ry,Q.rz),I.scale.setScalar(Math.max(1e-4,Q.s*Q.vis)),I.visible=Q.vis>.001,I.userData.rope&&Q.len&&(I.userData.rope.scale.y=Q.len/I.userData.ropeBase,I.userData.curLen=Q.len),I.userData.curl?.(Number(Q.closed||0))},q=I=>R[I]||V[I],B=o.labels.map(I=>{let Q=document.createElement("span");return Q.className=`gl-label${I.plain?" plain":""}`,i.appendChild(Q),{...I,el:Q}}),ee=(o.views||["diag"])[0],me={...Oo[ee]},Me={...Oo[ee]},K=I=>{Object.assign(me,Oo[I]||Oo.diag),n(I)},ce,xe,Ce,de,Ee,Je=!matchMedia("(prefers-reduced-motion: reduce)").matches,Re=s?1.8:1;function He(){r(Ce,xe.length,Je)}function Oe(){ce=yr(o),xe=o.plan(o),c.forEach(I=>{let Q=Mc(o,ce,I);R[I].position.copy(Q.pos),R[I].rotation.set(Q.rotX,Q.rotY,0)}),Y.forEach(I=>ie(V[I],ce.props[I])),Ce=0,de=null,Ee=1400*Re,K(ee),t(o.intro),He()}function ne(I){I.say&&t(I.say);let Q={};c.forEach(H=>{Q[H]={pos:R[H].position.clone(),rotX:R[H].rotation.x,rotY:R[H].rotation.y}});let se=null,$=Sr(ce,I);$.view&&K($.view),$.pivot==="cards"?(se=new F,$.cards.forEach(H=>se.add(Q[H.id].pos)),se.multiplyScalar(1/$.cards.length)):$.pivot&&(se=pd(o,ce,$.pivot));let j=$.dur*Re,fe=$.cards.map(H=>({...H,m:R[H.id],from:Q[H.id],to:Mc(o,ce,H.id),delay:(H.delay||0)*Re})),P=($.props||[]).map(H=>{let oe=V[H.id],Z=oe.visible?1:0;return{...H,g:oe,delay:(H.delay||0)*Re,to:{...ce.props[H.id]},from:{x:oe.position.x,y:oe.position.y,z:oe.position.z,rx:oe.rotation.x,ry:oe.rotation.y,rz:oe.rotation.z,sv:oe.scale.x*Z,closed:oe.userData.grip||0,len:oe.userData.curLen}}}),te=new F;return{t:0,update(H){let oe=H>=j;return P.forEach(Z=>{let pe=dd((H-Z.delay)/j);pe<1&&(oe=!1);let Te=ud(pe),Le=(Be,je)=>Be+(je-Be)*Te,ae=Le(Z.from.sv,Z.to.s*Z.to.vis);ie(Z.g,{x:Le(Z.from.x,Z.to.x),y:Le(Z.from.y,Z.to.y)+Math.sin(Math.PI*Te)*(Z.lift||0),z:Le(Z.from.z,Z.to.z),rx:Le(Z.from.rx,Z.to.rx),ry:Le(Z.from.ry,Z.to.ry),rz:Le(Z.from.rz,Z.to.rz),s:1,vis:ae,closed:Le(Z.from.closed,Number(Z.to.closed||0)),len:Z.to.len?Le(Z.from.len,Z.to.len):void 0})}),fe.forEach(Z=>{let pe=dd((H-Z.delay)/j);pe<1&&(oe=!1);let Te=ud(pe),Le=Z.m;if(se){let ae=Te*$.delta;Le.position.copy(fd(te.copy(Z.from.pos),se,ae)),Le.position.y+=Math.sin(Math.PI*Te)*(Z.lift||0),Le.rotation.x=Z.from.rotX+ae}else if(Z.slideOut){let ae=te.copy(Z.from.pos);if(ae.z+=Z.slideOut,Te<.4)Le.position.lerpVectors(Z.from.pos,ae,Te/.4);else{let Be=(Te-.4)/.6;Le.position.lerpVectors(ae,Z.to.pos,Be),Le.position.y+=Math.sin(Math.PI*Be)*(Z.lift||0)}Le.rotation.x=Z.from.rotX+(Z.to.rotX-Z.from.rotX)*Te,Le.rotation.y=Z.from.rotY+(Z.to.rotY-Z.from.rotY)*Te}else Le.position.lerpVectors(Z.from.pos,Z.to.pos,Te),Le.position.y+=Math.sin(Math.PI*Te)*(Z.lift||0),Le.position.z+=Math.sin(Math.PI*Te)*(Z.zArc||0),Le.rotation.x=Z.from.rotX+(Z.to.rotX-Z.from.rotX)*Te,Le.rotation.y=Z.from.rotY+(Z.to.rotY-Z.from.rotY)*Te,Le.rotation.z=Math.sin(Math.PI*Te)*(Z.tiltZ||0)}),oe},finish(){P.forEach(H=>ie(H.g,H.to)),fe.forEach(H=>{H.m.position.copy(H.to.pos),H.m.rotation.set(H.to.rotX,H.to.rotY,0)})}}}function ue(I){if(Je){if(Ee>0){Ee-=I;return}de||(de=ne(xe[Ce])),de.t+=I,de.update(de.t)&&(de.finish(),de=null,Ee=(xe[Ce].gap??450)*Re,Ce+=1,Ce>=xe.length&&(Je=!1),He())}}function he(I){let Q=Math.max(0,Math.min(xe.length,Math.trunc(I)));for(Je=!1,ce=yr(o),de=null,Ce=0;Ce<Q;)Sr(ce,xe[Ce++]);for(let se of c){let $=Mc(o,ce,se);R[se].position.copy($.pos),R[se].rotation.set($.rotX,$.rotY,0)}for(let se of Y)ie(V[se],ce.props[se]);Ee=0,t(xe.slice(0,Ce).reverse().find(se=>se.say)?.say||o.intro),He(),A()}let _e=new F(...o.lookAt||[0,.12,0]),re=3.2,Ge=1,Pe=1,Ye=1;function Ze(I){let Q=Math.min(1,I*.005);Me.az+=(me.az-Me.az)*Q,Me.el+=(me.el-Me.el)*Q,f.position.set(_e.x+re/Ge*Math.cos(Me.el)*Math.sin(Me.az),_e.y+re/Ge*Math.sin(Me.el),_e.z+re/Ge*Math.cos(Me.el)*Math.cos(Me.az)),f.lookAt(_e)}let ke=u.domElement,L=null,Mt=I=>{L={x:I.clientX,y:I.clientY},ke.setPointerCapture(I.pointerId)},Qe=I=>{L&&(me.az-=(I.clientX-L.x)*.009,me.el=Math.min(1.5,Math.max(-.9,me.el+(I.clientY-L.y)*.007)),n(""),L={x:I.clientX,y:I.clientY})},at=()=>{L=null};ke.addEventListener("pointerdown",Mt),ke.addEventListener("pointermove",Qe),ke.addEventListener("pointerup",at),ke.addEventListener("pointercancel",at);function ge(){Pe=i.clientWidth||1,Ye=i.clientHeight||1,u.setSize(Pe,Ye,!1),f.aspect=Pe/Ye;let I=Math.tan(f.fov*Math.PI/360);re=Math.max(o.minR||2.4,(o.fit||1.02)/(I*f.aspect),(o.fitV||0)/I),d.fog.near=re+1.5,d.fog.far=re+9,f.updateProjectionMatrix(),ce&&A()}let mt=new ResizeObserver(ge);mt.observe(i),ge();let Ne=new F;function We(){B.forEach(I=>{let Q=q(I.id);if(I.el.hidden=!Q.visible||Q.position.y<-.3,I.el.hidden)return;let se=(Q.position.x<_e.x?1:-1)*(I.plain?-1:1);Ne.copy(Q.position),Ne.x+=se*(V[I.id]?.16:(Bt(I.id)?hd:cd)/2+.03),Ne.project(f);let $=(Ne.x*.5+.5)*Pe,j=(-Ne.y*.5+.5)*Ye,fe=se>0?`\u25C2 ${I.text}`:`${I.text} \u25B8`;I.el.textContent!==fe&&(I.el.textContent=fe);let P=Math.max(7,Math.min(Pe-I.el.offsetWidth-7,$-(se>0?0:I.el.offsetWidth)));I.el.style.transform=`translate(${P.toFixed(1)}px, ${Math.max(18,Math.min(Ye-18,j)).toFixed(1)}px) translateY(-50%)`})}function A(){u.render(d,f),We()}let y=performance.now(),z=0;function le(I){let Q=Math.min(64,I-y);if(y=I,Je||Math.abs(me.az-Me.az)+Math.abs(me.el-Me.el)>1e-4){let se=Je&&Ee<=0;ue(Q),Ze(Q),(se||Math.abs(me.az-Me.az)+Math.abs(me.el-Me.el)>1e-5)&&A()}z=requestAnimationFrame(le)}return Oe(),Ze(1e3),A(),z=requestAnimationFrame(le),{advance(I){for(let Q=I;Q>0;Q-=32)ue(Math.min(32,Q));Ze(1e3),A()},get position(){return{index:Ce,total:xe.length}},get canvas(){return ke},seek:he,setView:K,setZoom(I){Ge=Math.max(.75,Math.min(2.5,I)),Ze(1e3),A()},setSlow(I){Re=I?1.8:1},toggle(){return Ce===xe.length&&Oe(),Je=!Je,He(),Je},restart(){Je=!0,Oe(),A()},destroy(){cancelAnimationFrame(z),mt.disconnect(),ke.removeEventListener("pointerdown",Mt),ke.removeEventListener("pointermove",Qe),ke.removeEventListener("pointerup",at),ke.removeEventListener("pointercancel",at),p.forEach(I=>I.dispose()),g.shadow.dispose(),u.dispose(),u.forceContextLoss(),B.forEach(I=>I.el.remove()),ke.remove()}}}export{ki as SCENARIOS,Cx as createPerformance,SM as mount,Px as run,vM as simulate,yM as viewsOf};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
