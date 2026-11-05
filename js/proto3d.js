var uc=0,Io=1,dc=2;var vi=1,fc=2,Ji=3,ci=0,Kt=1,Qt=2,Si=0,Zi=1,Lo=2,Do=3,No=4,pc=5;var Mi=100,mc=101,gc=102,_c=103,xc=104,yc=200,vc=201,Sc=202,Mc=203,Uo=204,Fo=205,bc=206,wc=207,Tc=208,Ec=209,Ac=210,Cc=211,Rc=212,Pc=213,Ic=214,vr=0,Sr=1,Mr=2,Hi=3,br=4,wr=5,Tr=6,Er=7,Oo=0,Lc=1,Dc=2,Pn=0,Bo=1,zo=2,ko=3,Ho=4,Go=5,Vo=6,Wo=7;var Xo=300,bi=301,Ki=302,ea=303,ta=304,Ar=1e3,Tn=1001,Cr=1002,Pt=1003,Nc=1004;var Ls=1005;var qt=1006,na=1007;var Xn=1008;var nn=1009,$o=1010,Yo=1011,Qi=1012,ia=1013,vn=1014,Sn=1015,Mn=1016,sa=1017,ra=1018,wi=1020,qo=35902,Jo=35899,Zo=1021,Ko=1022,bn=1023,Hn=1026,$n=1027,Qo=1028,aa=1029,hi=1030,oa=1031;var la=1033,Ds=33776,Ns=33777,Us=33778,Fs=33779,ca=35840,ha=35841,ua=35842,da=35843,fa=36196,pa=37492,ma=37496,ga=37488,_a=37489,Os=37490,xa=37491,ya=37808,va=37809,Sa=37810,Ma=37811,ba=37812,wa=37813,Ta=37814,Ea=37815,Aa=37816,Ca=37817,Ra=37818,Pa=37819,Ia=37820,La=37821,Da=36492,Na=36494,Ua=36495,Fa=36283,Oa=36284,Bs=36285,Ba=36286;var hs=2300,Rr=2301,xr=2302,wo=2303,To=2400,Eo=2401,Ao=2402;var Uc=3200;var za=0,Fc=1,Yn="",$t="srgb",us="srgb-linear",ds="linear",je="srgb";var yr=7680;var Oc=519,Bc=512,zc=513,kc=514,jo=515,Hc=516,Gc=517,el=518,tl=519,Vc=35044;var nl="300 es",pn=2e3,Gi=2001;function Su(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wc(){let i=fs("canvas");return i.style.display="block",i}var Gl={},Vi=null;function il(...i){let e="THREE."+i.shift();Vi?Vi("log",e,...i):console.log(e,...i)}function Xc(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){i=Xc(i);let e="THREE."+i.shift();if(Vi)Vi("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ue(...i){i=Xc(i);let e="THREE."+i.shift();if(Vi)Vi("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function cs(...i){let e=i.join(" ");e in Gl||(Gl[e]=!0,De(...i))}function $c(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Yc={[vr]:vr,[Mr]:Tr,[br]:br,[Hi]:wr,[Sr]:Sr,[Tr]:Mr,[Er]:Er,[wr]:Hi},An=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var to=Math.PI/180,Pr=180/Math.PI;function zs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function bu(i,e){return(i%e+e)%e}function no(i,e,t){return(1-t)*i+t*e}function qc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wu(i,e){if(e.constructor===Float32Array)return i;let t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Tu(i,e){if(e.constructor===Float32Array)return i;let t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var cl=class cl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cl.prototype.isVector2=!0;var Ve=cl,Cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],m=r[a+1],_=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==m||h!==_){let d=l*f+c*m+h*_+u*v;d<0&&(f=-f,m=-m,_=-_,v=-v,d=-d);let p=1-o;if(d<.9995){let S=Math.acos(d),A=Math.sin(S);p=Math.sin(p*S)/A,o=Math.sin(o*S)/A,l=l*p+f*o,c=c*p+m*o,h=h*p+_*o,u=u*p+v*o}else{l=l*p+f*o,c=c*p+m*o,h=h*p+_*o,u=u*p+v*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+h*u+l*m-c*f,e[t+1]=l*_+h*f+c*u-o*m,e[t+2]=c*_+h*m+o*f-l*u,e[t+3]=h*_-o*u-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*m*_,this._y=c*m*u-f*h*_,this._z=c*h*_+f*m*u,this._w=c*h*u-f*m*_;break;case"YXZ":this._x=f*h*u+c*m*_,this._y=c*m*u-f*h*_,this._z=c*h*_-f*m*u,this._w=c*h*u+f*m*_;break;case"ZXY":this._x=f*h*u-c*m*_,this._y=c*m*u+f*h*_,this._z=c*h*_+f*m*u,this._w=c*h*u-f*m*_;break;case"ZYX":this._x=f*h*u-c*m*_,this._y=c*m*u+f*h*_,this._z=c*h*_-f*m*u,this._w=c*h*u+f*m*_;break;case"YZX":this._x=f*h*u+c*m*_,this._y=c*m*u+f*h*_,this._z=c*h*_-f*m*u,this._w=c*h*u-f*m*_;break;case"XZY":this._x=f*h*u-c*m*_,this._y=c*m*u-f*h*_,this._z=c*h*_+f*m*u,this._w=c*h*u+f*m*_;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hl=class hl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return io.copy(this).projectOnVector(e),this.sub(io)}reflect(e){return this.sub(io.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hl.prototype.isVector3=!0;var B=hl,io=new B,Vl=new Cn,ul=class ul{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],m=n[5],_=n[8],v=s[0],d=s[3],p=s[6],S=s[1],A=s[4],b=s[7],E=s[2],T=s[5],g=s[8];return r[0]=a*v+o*S+l*E,r[3]=a*d+o*A+l*T,r[6]=a*p+o*b+l*g,r[1]=c*v+h*S+u*E,r[4]=c*d+h*A+u*T,r[7]=c*p+h*b+u*g,r[2]=f*v+m*S+_*E,r[5]=f*d+m*A+_*T,r[8]=f*p+m*b+_*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,m=c*r-a*l,_=t*u+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(so.makeScale(e,t)),this}rotate(e){return cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(so.makeRotation(-e)),this}translate(e,t){return cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(so.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ul.prototype.isMatrix3=!0;var Fe=ul,so=new Fe,Wl=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eu(){let i={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===je&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===je&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?ds:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[us]:{primaries:e,whitePoint:n,transfer:ds,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:je,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}var $e=Eu();function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ai,Ir=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ai===void 0&&(Ai=fs("canvas")),Ai.width=e.width,Ai.height=e.height;let s=Ai.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ai}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=kn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(kn(t[n]/255)*255):t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Au=0,Wi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ro(s[a].image)):r.push(ro(s[a]))}else r=ro(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ir.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var Cu=0,ao=new B,Jt=class i extends An{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=qt,a=Xn,o=bn,l=nn,c=i.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=zs(),this.name="",this.source=new Wi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ao).x}get height(){return this.source.getSize(ao).y}get depth(){return this.source.getSize(ao).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ar:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ar:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Xo;Jt.DEFAULT_ANISOTROPY=1;var dl=class dl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],_=l[9],v=l[2],d=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(_-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(_+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,b=(m+1)/2,E=(p+1)/2,T=(h+f)/4,g=(u+v)/4,M=(_+d)/4;return A>b&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=T/n,r=g/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=M/r),this.set(n,s,r,t),this}let S=Math.sqrt((d-_)*(d-_)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(d-_)/S,this.y=(u-v)/S,this.z=(f-h)/S,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dl.prototype.isVector4=!0;var mt=dl,Lr=class extends An{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Jt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Wi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Lr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ps=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dr=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var jr=class jr{constructor(e,t,n,s,r,a,o,l,c,h,u,f,m,_,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,m,_,v,d)}set(e,t,n,s,r,a,o,l,c,h,u,f,m,_,v,d){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=m,p[7]=_,p[11]=v,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jr().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ci.setFromMatrixColumn(e,0).length(),r=1/Ci.setFromMatrixColumn(e,1).length(),a=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,m=a*u,_=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+_*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=_+m*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,m=l*u,_=c*h,v=c*u;t[0]=f+v*o,t[4]=_*o-m,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-_,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,m=l*u,_=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,m=a*u,_=o*h,v=o*u;t[0]=l*h,t[4]=_*c-m,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=m*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,m=a*c,_=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=_*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*u+_,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,m=a*c,_=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=m*u-_,t[2]=_*u-m,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ru,e,Pu)}lookAt(e,t,n){let s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),Kn.crossVectors(n,rn),Kn.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),Kn.crossVectors(n,rn)),Kn.normalize(),Qs.crossVectors(rn,Kn),s[0]=Kn.x,s[4]=Qs.x,s[8]=rn.x,s[1]=Kn.y,s[5]=Qs.y,s[9]=rn.y,s[2]=Kn.z,s[6]=Qs.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],m=n[13],_=n[2],v=n[6],d=n[10],p=n[14],S=n[3],A=n[7],b=n[11],E=n[15],T=s[0],g=s[4],M=s[8],D=s[12],R=s[1],N=s[5],U=s[9],W=s[13],P=s[2],X=s[6],q=s[10],k=s[14],se=s[3],$=s[7],te=s[11],ie=s[15];return r[0]=a*T+o*R+l*P+c*se,r[4]=a*g+o*N+l*X+c*$,r[8]=a*M+o*U+l*q+c*te,r[12]=a*D+o*W+l*k+c*ie,r[1]=h*T+u*R+f*P+m*se,r[5]=h*g+u*N+f*X+m*$,r[9]=h*M+u*U+f*q+m*te,r[13]=h*D+u*W+f*k+m*ie,r[2]=_*T+v*R+d*P+p*se,r[6]=_*g+v*N+d*X+p*$,r[10]=_*M+v*U+d*q+p*te,r[14]=_*D+v*W+d*k+p*ie,r[3]=S*T+A*R+b*P+E*se,r[7]=S*g+A*N+b*X+E*$,r[11]=S*M+A*U+b*q+E*te,r[15]=S*D+A*W+b*k+E*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],m=e[14],_=e[3],v=e[7],d=e[11],p=e[15],S=l*m-c*f,A=o*m-c*u,b=o*f-l*u,E=a*m-c*h,T=a*f-l*h,g=a*u-o*h;return t*(v*S-d*A+p*b)-n*(_*S-d*E+p*T)+s*(_*A-v*E+p*g)-r*(_*b-v*T+d*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],m=e[11],_=e[12],v=e[13],d=e[14],p=e[15],S=t*o-n*a,A=t*l-s*a,b=t*c-r*a,E=n*l-s*o,T=n*c-r*o,g=s*c-r*l,M=h*v-u*_,D=h*d-f*_,R=h*p-m*_,N=u*d-f*v,U=u*p-m*v,W=f*p-m*d,P=S*W-A*U+b*N+E*R-T*D+g*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/P;return e[0]=(o*W-l*U+c*N)*X,e[1]=(s*U-n*W-r*N)*X,e[2]=(v*g-d*T+p*E)*X,e[3]=(f*T-u*g-m*E)*X,e[4]=(l*R-a*W-c*D)*X,e[5]=(t*W-s*R+r*D)*X,e[6]=(d*b-_*g-p*A)*X,e[7]=(h*g-f*b+m*A)*X,e[8]=(a*U-o*R+c*M)*X,e[9]=(n*R-t*U-r*M)*X,e[10]=(_*T-v*b+p*S)*X,e[11]=(u*b-h*T-m*S)*X,e[12]=(o*D-a*N-l*M)*X,e[13]=(t*N-n*D+s*M)*X,e[14]=(v*A-_*E-d*S)*X,e[15]=(h*E-u*A+f*S)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,m=r*h,_=r*u,v=a*h,d=a*u,p=o*u,S=l*c,A=l*h,b=l*u,E=n.x,T=n.y,g=n.z;return s[0]=(1-(v+p))*E,s[1]=(m+b)*E,s[2]=(_-A)*E,s[3]=0,s[4]=(m-b)*T,s[5]=(1-(f+p))*T,s[6]=(d+S)*T,s[7]=0,s[8]=(_+A)*g,s[9]=(d-S)*g,s[10]=(1-(f+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ci.set(s[0],s[1],s[2]).length(),o=Ci.set(s[4],s[5],s[6]).length(),l=Ci.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gn.copy(this);let c=1/a,h=1/o,u=1/l;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,t.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=pn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s),_,v;if(l)_=r/(a-r),v=a*r/(a-r);else if(o===pn)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Gi)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=pn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s),_,v;if(l)_=1/(a-r),v=a/(a-r);else if(o===pn)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===Gi)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};jr.prototype.isMatrix4=!0;var pt=jr,Ci=new B,gn=new pt,Ru=new B(0,0,0),Pu=new B(1,1,1),Kn=new B,Qs=new B,rn=new B,$l=new pt,Yl=new Cn,Gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $l.makeRotationFromQuaternion(e),this.setFromRotationMatrix($l,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yl.setFromEuler(this),this.setFromQuaternion(Yl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var ms=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Iu=0,ql=new B,Ri=new Cn,Un=new pt,js=new B,rs=new B,Lu=new B,Du=new Cn,Jl=new B(1,0,0),Zl=new B(0,1,0),Kl=new B(0,0,1),Ql={type:"added"},Nu={type:"removed"},Pi={type:"childadded",child:null},oo={type:"childremoved",child:null},kt=class i extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Gn,n=new Cn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Fe}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.premultiply(Ri),this}rotateX(e){return this.rotateOnAxis(Jl,e)}rotateY(e){return this.rotateOnAxis(Zl,e)}rotateZ(e){return this.rotateOnAxis(Kl,e)}translateOnAxis(e,t){return ql.copy(e).applyQuaternion(this.quaternion),this.position.add(ql.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jl,e)}translateY(e){return this.translateOnAxis(Zl,e)}translateZ(e){return this.translateOnAxis(Kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?js.copy(e):js.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(rs,js,this.up):Un.lookAt(js,rs,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Ri.setFromRotationMatrix(Un),this.quaternion.premultiply(Ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ql),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nu),oo.child=e,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ql),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,e,Lu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,Du,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};kt.DEFAULT_UP=new B(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uu={type:"move"},Xi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let d=t.getJointPose(v,n),p=this._getHandJoint(c,v);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},er={h:0,s:0,l:0};function lo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=$e.workingColorSpace){if(e=bu(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=lo(a,r,e+1/3),this.g=lo(a,r,e),this.b=lo(a,r,e-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=Jc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return $e.workingToColorSpace(zt.copy(this),e),Math.round(Ye(zt.r*255,0,255))*65536+Math.round(Ye(zt.g*255,0,255))*256+Math.round(Ye(zt.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(zt.copy(this),t);let n=zt.r,s=zt.g,r=zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=$t){$e.workingToColorSpace(zt.copy(this),e);let t=zt.r,n=zt.g,s=zt.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(er);let n=no(Qn.h,er.h,t),s=no(Qn.s,er.s,t),r=no(Qn.l,er.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new ke;ke.NAMES=Jc;var gs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_s=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_n=new B,Fn=new B,co=new B,On=new B,Ii=new B,Li=new B,jl=new B,ho=new B,uo=new B,fo=new B,po=new mt,mo=new mt,go=new mt,ni=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),Fn.subVectors(n,t),co.subVectors(e,t);let a=_n.dot(_n),o=_n.dot(Fn),l=_n.dot(co),c=Fn.dot(Fn),h=Fn.dot(co),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(e,t),mo.fromBufferAttribute(e,n),go.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(po,r.x),a.addScaledVector(mo,r.y),a.addScaledVector(go,r.z),a}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),Fn.subVectors(e,t),_n.cross(Fn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),_n.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ii.subVectors(s,n),Li.subVectors(r,n),ho.subVectors(e,n);let l=Ii.dot(ho),c=Li.dot(ho);if(l<=0&&c<=0)return t.copy(n);uo.subVectors(e,s);let h=Ii.dot(uo),u=Li.dot(uo);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ii,a);fo.subVectors(e,r);let m=Ii.dot(fo),_=Li.dot(fo);if(_>=0&&m<=_)return t.copy(r);let v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Li,o);let d=h*_-m*u;if(d<=0&&u-h>=0&&m-_>=0)return jl.subVectors(r,s),o=(u-h)/(u-h+(m-_)),t.copy(s).addScaledVector(jl,o);let p=1/(d+v+f);return a=v*p,o=f*p,t.copy(n).addScaledVector(Ii,a).addScaledVector(Li,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ii=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)),tr.applyMatrix4(e.matrixWorld),this.union(tr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(as),nr.subVectors(this.max,as),Di.subVectors(e.a,as),Ni.subVectors(e.b,as),Ui.subVectors(e.c,as),jn.subVectors(Ni,Di),ei.subVectors(Ui,Ni),pi.subVectors(Di,Ui);let t=[0,-jn.z,jn.y,0,-ei.z,ei.y,0,-pi.z,pi.y,jn.z,0,-jn.x,ei.z,0,-ei.x,pi.z,0,-pi.x,-jn.y,jn.x,0,-ei.y,ei.x,0,-pi.y,pi.x,0];return!_o(t,Di,Ni,Ui,nr)||(t=[1,0,0,0,1,0,0,0,1],!_o(t,Di,Ni,Ui,nr))?!1:(ir.crossVectors(jn,ei),t=[ir.x,ir.y,ir.z],_o(t,Di,Ni,Ui,nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bn=[new B,new B,new B,new B,new B,new B,new B,new B],xn=new B,tr=new ii,Di=new B,Ni=new B,Ui=new B,jn=new B,ei=new B,pi=new B,as=new B,nr=new B,ir=new B,mi=new B;function _o(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){mi.fromArray(i,r);let o=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),l=e.dot(mi),c=t.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Mt=new B,sr=new Ve,Fu=0,En=class extends An{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vc,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=e!==void 0?sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sr.fromBufferAttribute(this,t),sr.applyMatrix3(e),this.setXY(t,sr.x,sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tu(e,this.array)}};var xs=class extends En{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ys=class extends En{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends En{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ou=new ii,os=new B,xo=new B,$i=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ou.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);let t=os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(os,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(xo)),this.expandByPoint(os.copy(e.center).sub(xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bu=0,fn=new pt,yo=new kt,Fi=new B,an=new ii,ls=new ii,Rt=new B,cn=class i extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Su(e)?ys:xs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return yo.lookAt(e),yo.updateMatrix(),this.applyMatrix4(yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(an.min,ls.min),an.expandByPoint(Rt),Rt.addVectors(an.max,ls.max),an.expandByPoint(Rt)):(an.expandByPoint(ls.min),an.expandByPoint(ls.max))}an.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Rt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Rt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Rt.fromBufferAttribute(o,c),l&&(Fi.fromBufferAttribute(e,c),Rt.add(Fi)),s=Math.max(s,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new En(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new B,l[D]=new B;let h=new B,u=new B,f=new B,m=new Ve,_=new Ve,v=new Ve,d=new B,p=new B;function S(D,R,N){c[D]=c[R]=c[N]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,N),m.fromBufferAttribute(r,D),_.fromBufferAttribute(r,R),v.fromBufferAttribute(r,N),u.sub(h),f.sub(h),_.sub(m),v.sub(m);let U=1/(_.x*v.y-v.x*_.y);isFinite(U)&&(d.copy(u).multiplyScalar(v.y).addScaledVector(f,-_.y).multiplyScalar(U),p.copy(f).multiplyScalar(_.x).addScaledVector(u,-v.x).multiplyScalar(U),o[D].add(d),o[R].add(d),o[N].add(d),l[D].add(p),l[R].add(p),l[N].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let D=0,R=A.length;D<R;++D){let N=A[D],U=N.start,W=N.count;for(let P=U,X=U+W;P<X;P+=3)S(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let b=new B,E=new B,T=new B,g=new B;function M(D){T.fromBufferAttribute(s,D),g.copy(T);let R=o[D];b.copy(R),b.sub(T.multiplyScalar(T.dot(R))).normalize(),E.crossVectors(g,R);let U=E.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,U)}for(let D=0,R=n.count;D<R;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new En(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let f=0,m=e.count;f<m;f+=3){let _=e.getX(f+0),v=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,d),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),m=0,_=0;for(let v=0,d=l.length;v<d;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let p=0;p<h;p++)f[_++]=c[m++]}return new En(f,h,u)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],m=e(f,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vo=new B,zu=new B,ku=new Fe,yn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vo.subVectors(n,t).cross(zu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(vo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ku.getNormalMatrix(e),s=this.coplanarPoint(vo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hu=0,si=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=Zi,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uo,this.blendDst=Fo,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zn=new B,So=new B,rr=new B,ar=new B,Nr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){So.copy(e).add(t).multiplyScalar(.5),rr.copy(t).sub(e).normalize(),ar.copy(this.origin).sub(So);let r=e.distanceTo(t)*.5,a=-this.direction.dot(rr),o=ar.dot(this.direction),l=-ar.dot(rr),c=ar.lengthSq(),h=Math.abs(1-a*a),u,f,m,_;if(h>0)if(u=a*l-o,f=a*o-l,_=r*h,u>=0)if(f>=-_)if(f<=_){let v=1/h;u*=v,f*=v,m=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(So).addScaledVector(rr,f),m}intersectSphere(e,t){if(e.radius<0)return null;zn.subVectors(e.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,m=e.z-a.z,_=t.x-a.x,v=t.y-a.y,d=t.z-a.z,p=n.x-a.x,S=n.y-a.y,A=n.z-a.z,b=Math.abs(l),E=Math.abs(c),T=Math.abs(h),g,M,D,R,N,U,W,P,X,q,k,se;if(b>=E&&b>=T?(D=l,U=u,X=_,se=p,l>=0?(g=c,M=h,R=f,N=m,W=v,P=d,q=S,k=A):(g=h,M=c,R=m,N=f,W=d,P=v,q=A,k=S)):E>=T?(D=c,U=f,X=v,se=S,c>=0?(g=h,M=l,R=m,N=u,W=d,P=_,q=A,k=p):(g=l,M=h,R=u,N=m,W=_,P=d,q=p,k=A)):(D=h,U=m,X=d,se=A,h>=0?(g=l,M=c,R=u,N=f,W=_,P=v,q=p,k=S):(g=c,M=l,R=f,N=u,W=v,P=_,q=S,k=p)),D===0)return null;let $=g/D,te=M/D,ie=1/D,ye=R-$*U,Ie=N-te*U,Q=W-$*X,de=P-te*X,ve=q-$*se,Re=k-te*se,pe=ve*de-Re*Q,Le=ye*Re-Ie*ve,rt=Q*Ie-de*ye;if(s){if(pe<0||Le<0||rt<0)return null}else if((pe<0||Le<0||rt<0)&&(pe>0||Le>0||rt>0))return null;let Ae=pe+Le+rt;if(Ae===0)return null;let qe=ie*(pe*U+Le*X+rt*se);return(Ae>0?qe<0:qe>0)?null:this.at(qe/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ur=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ec=new pt,gi=new Nr,or=new $i,tc=new B,lr=new B,cr=new B,hr=new B,Mo=new B,ur=new B,nc=new B,dr=new B,Ge=class extends kt{constructor(e=new cn,t=new Ur){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Mo.fromBufferAttribute(u,e),a?ur.addScaledVector(Mo,h):ur.addScaledVector(Mo.sub(t),h))}t.add(ur)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(r),gi.copy(e.ray).recast(e.near),!(or.containsPoint(gi.origin)===!1&&(gi.intersectSphere(or,tc)===null||gi.origin.distanceToSquared(tc)>(e.far-e.near)**2))&&(ec.copy(r).invert(),gi.copy(e.ray).applyMatrix4(ec),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){let d=f[_],p=a[d.materialIndex],S=Math.max(d.start,m.start),A=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let b=S,E=A;b<E;b+=3){let T=o.getX(b),g=o.getX(b+1),M=o.getX(b+2);s=fr(this,p,e,n,c,h,u,T,g,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let d=_,p=v;d<p;d+=3){let S=o.getX(d),A=o.getX(d+1),b=o.getX(d+2);s=fr(this,a,e,n,c,h,u,S,A,b),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){let d=f[_],p=a[d.materialIndex],S=Math.max(d.start,m.start),A=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let b=S,E=A;b<E;b+=3){let T=b,g=b+1,M=b+2;s=fr(this,p,e,n,c,h,u,T,g,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let d=_,p=v;d<p;d+=3){let S=d,A=d+1,b=d+2;s=fr(this,a,e,n,c,h,u,S,A,b),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function Gu(i,e,t,n,s,r,a,o){let l;if(e.side===Kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ci,o),l===null)return null;dr.copy(o),dr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(dr);return c<t.near||c>t.far?null:{distance:c,point:dr.clone(),object:i}}function fr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,lr),i.getVertexPosition(l,cr),i.getVertexPosition(c,hr);let h=Gu(i,e,t,n,lr,cr,hr,nc);if(h){let u=new B;ni.getBarycoord(nc,lr,cr,hr,u),s&&(h.uv=ni.getInterpolatedAttribute(s,o,l,c,u,new Ve)),r&&(h.uv1=ni.getInterpolatedAttribute(r,o,l,c,u,new Ve)),a&&(h.normal=ni.getInterpolatedAttribute(a,o,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new B,materialIndex:0};ni.getNormal(lr,cr,hr,f.normal),h.face=f,h.barycoord=u}return h}var Fr=class extends Jt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Pt,h=Pt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=new $i,Vu=new Ve(.5,.5),pr=new B,ri=class{constructor(e=new yn,t=new yn,n=new yn,s=new yn,r=new yn,a=new yn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],m=r[7],_=r[8],v=r[9],d=r[10],p=r[11],S=r[12],A=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-a,m-h,p-_,E-S).normalize(),s[1].setComponents(c+a,m+h,p+_,E+S).normalize(),s[2].setComponents(c+o,m+u,p+v,E+A).normalize(),s[3].setComponents(c-o,m-u,p-v,E-A).normalize(),n)s[4].setComponents(l,f,d,b).normalize(),s[5].setComponents(c-l,m-f,p-d,E-b).normalize();else if(s[4].setComponents(c-l,m-f,p-d,E-b).normalize(),t===pn)s[5].setComponents(c+l,m+f,p+d,E+b).normalize();else if(t===Gi)s[5].setComponents(l,f,d,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){_i.center.set(0,0,0);let t=Vu.distanceTo(e.center);return _i.radius=.7071067811865476+t,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(pr.x=s.normal.x>0?e.max.x:e.min.x,pr.y=s.normal.y>0?e.max.y:e.min.y,pr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ic=new pt,Or=class i{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ic.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ri),n[s].setFromProjectionMatrix(ic,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ri),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var vs=class extends Jt{constructor(e=[],t=bi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ss=class extends Jt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vn=class extends Jt{constructor(e,t,n=vn,s,r,a,o=Pt,l=Pt,c,h=Hn,u=1){if(h!==Hn&&h!==$n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ms=class extends Vn{constructor(e,t=vn,n=bi,s,r,a=Pt,o=Pt,l,c=Hn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bs=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zt=class i extends cn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,m=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function _(v,d,p,S,A,b,E,T,g,M,D){let R=b/g,N=E/M,U=b/2,W=E/2,P=T/2,X=g+1,q=M+1,k=0,se=0,$=new B;for(let te=0;te<q;te++){let ie=te*N-W;for(let ye=0;ye<X;ye++){let Ie=ye*R-U;$[v]=Ie*S,$[d]=ie*A,$[p]=P,c.push($.x,$.y,$.z),$[v]=0,$[d]=0,$[p]=T>0?1:-1,h.push($.x,$.y,$.z),u.push(ye/g),u.push(1-te/M),k+=1}}for(let te=0;te<M;te++)for(let ie=0;ie<g;ie++){let ye=f+ie+X*te,Ie=f+ie+X*(te+1),Q=f+(ie+1)+X*(te+1),de=f+(ie+1)+X*te;l.push(ye,Ie,de),l.push(Ie,Q,de),se+=6}o.addGroup(m,se,D),m+=se,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Wn=class i extends cn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,m=2*u+f,_=n*2+r,v=s+1,d=new B,p=new B;for(let S=0;S<=_;S++){let A=0,b=0,E=0,T=0;if(S<=n){let D=S/n,R=D*Math.PI/2;b=-h-e*Math.cos(R),E=e*Math.sin(R),T=-e*Math.cos(R),A=D*u}else if(S<=n+r){let D=(S-n)/r;b=-h+D*t,E=e,T=0,A=u+D*f}else{let D=(S-n-r)/n,R=D*Math.PI/2;b=h+e*Math.sin(R),E=e*Math.cos(R),T=e*Math.sin(R),A=u+f+D*u}let g=Math.max(0,Math.min(1,A/m)),M=0;S===0?M=.5/s:S===_&&(M=-.5/s);for(let D=0;D<=s;D++){let R=D/s,N=R*Math.PI*2,U=Math.sin(N),W=Math.cos(N);p.x=-E*W,p.y=b,p.z=E*U,o.push(p.x,p.y,p.z),d.set(-E*W,T,E*U),d.normalize(),l.push(d.x,d.y,d.z),c.push(R+M,g)}if(S>0){let D=(S-1)*v;for(let R=0;R<s;R++){let N=D+R,U=D+R+1,W=S*v+R,P=S*v+R+1;a.push(N,U,W),a.push(U,P,W)}}}this.setIndex(a),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},xi=class i extends cn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new B,h=new Ve;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let m=n+u/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hn=class i extends cn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],_=0,v=[],d=n/2,p=0;S(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(m,2));function S(){let b=new B,E=new B,T=0,g=(t-e)/n;for(let M=0;M<=r;M++){let D=[],R=M/r,N=R*(t-e)+e;for(let U=0;U<=s;U++){let W=U/s,P=W*l+o,X=Math.sin(P),q=Math.cos(P);E.x=N*X,E.y=-R*n+d,E.z=N*q,u.push(E.x,E.y,E.z),b.set(X,g,q).normalize(),f.push(b.x,b.y,b.z),m.push(W,1-R),D.push(_++)}v.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let R=v[D][M],N=v[D+1][M],U=v[D+1][M+1],W=v[D][M+1];(e>0||D!==0)&&(h.push(R,N,W),T+=3),(t>0||D!==r-1)&&(h.push(N,U,W),T+=3)}c.addGroup(p,T,0),p+=T}function A(b){let E=_,T=new Ve,g=new B,M=0,D=b===!0?e:t,R=b===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,d*R,0),f.push(0,R,0),m.push(.5,.5),_++;let N=_;for(let U=0;U<=s;U++){let P=U/s*l+o,X=Math.cos(P),q=Math.sin(P);g.x=D*q,g.y=d*R,g.z=D*X,u.push(g.x,g.y,g.z),f.push(0,R,0),T.x=X*.5+.5,T.y=q*.5*R+.5,m.push(T.x,T.y),_++}for(let U=0;U<s;U++){let W=E+U,P=N+U;b===!0?h.push(P,P+1,W):h.push(P+1,P,W),M+=3}c.addGroup(p,M,b===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ws=class i extends hn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ts=class i extends cn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,m=[],_=[],v=[],d=[];for(let p=0;p<h;p++){let S=p*f-a;for(let A=0;A<c;A++){let b=A*u-r;_.push(b,-S,0),v.push(0,0,1),d.push(A/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let A=S+c*p,b=S+c*(p+1),E=S+1+c*(p+1),T=S+1+c*p;m.push(A,b,T),m.push(b,E,T)}this.setIndex(m),this.setAttribute("position",new lt(_,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Es=class i extends cn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new B,f=new B,m=[],_=[],v=[],d=[];for(let p=0;p<=n;p++){let S=[],A=p/n,b=a+A*o,E=e*Math.cos(b),T=Math.sqrt(e*e-E*E),g=0;p===0&&a===0?g=.5/t:p===n&&l===Math.PI&&(g=-.5/t);for(let M=0;M<=t;M++){let D=M/t,R=s+D*r;u.x=-T*Math.cos(R),u.y=E,u.z=T*Math.sin(R),_.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),d.push(D+g,1-A),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let A=h[p][S+1],b=h[p][S],E=h[p+1][S],T=h[p+1][S+1];(p!==0||a>0)&&m.push(A,b,T),(p!==n-1||l<Math.PI)&&m.push(b,E,T)}this.setIndex(m),this.setAttribute("position",new lt(_,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yi=class i extends cn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new B,m=new B,_=new B;for(let v=0;v<=n;v++){let d=a+v/n*o;for(let p=0;p<=s;p++){let S=p/s*r;m.x=(e+t*Math.cos(d))*Math.cos(S),m.y=(e+t*Math.cos(d))*Math.sin(S),m.z=t*Math.sin(d),c.push(m.x,m.y,m.z),f.x=e*Math.cos(S),f.y=e*Math.sin(S),_.subVectors(m,f).normalize(),h.push(_.x,_.y,_.z),u.push(p/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let d=1;d<=s;d++){let p=(s+1)*v+d-1,S=(s+1)*(v-1)+d-1,A=(s+1)*(v-1)+d,b=(s+1)*v+d;l.push(p,S,b),l.push(S,A,b)}this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ti(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(sc(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(sc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ht(i){let e={};for(let t=0;t<i.length;t++){let n=Ti(i[t]);for(let s in n)e[s]=n[s]}return e}function sc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var Zc={clone:Ti,merge:Ht},Xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xu,this.fragmentShader=$u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ti(e.uniforms),this.uniformsGroups=Wu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Br=class extends Rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tn=class extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var zr=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kr=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Oi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function mr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hr=class extends ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:To,endingEnd:To}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Eo:r=e,o=2*t-n;break;case Ao:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Eo:a=e,l=2*n-t;break;case Ao:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),v=_*_,d=v*_,p=-f*d+2*f*v-f*_,S=(1+f)*d+(-1.5-2*f)*v+(-.5+f)*_+1,A=(-1-m)*d+(1.5+m)*v+.5*_,b=m*d-m*v;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+S*a[c+E]+A*a[l+E]+b*a[u+E];return r}},Gr=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Vr=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wr=class extends ai{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let _=(n-t)/(s-t),v=1-_;for(let d=0;d!==o;++d)r[d]=a[c+d]*v+a[l+d]*_;return r}let f=o*2,m=e-1;for(let _=0;_!==o;++_){let v=a[c+_],d=a[l+_],p=m*f+_*2,S=u[p],A=u[p+1],b=e*f+_*2,E=h[b],T=h[b+1],g=qu(n,t,S,E,s);r[_]=Kc(g,v,A,T,d)}return r}};function Kc(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Yu(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function qu(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Kc(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Yu(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oi(t,this.TimeBufferType),this.values=Oi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oi(e.times,Array),values:Oi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),mr(e.settings)&&(n.settings={inTangents:Oi(e.settings.inTangents,Array),outTangents:Oi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hs:t=this.InterpolantFactoryMethodDiscrete;break;case Rr:t=this.InterpolantFactoryMethodLinear;break;case xr:t=this.InterpolantFactoryMethodSmooth;break;case wo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hs;case this.InterpolantFactoryMethodLinear:return Rr;case this.InterpolantFactoryMethodSmooth:return xr;case this.InterpolantFactoryMethodBezier:return wo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;mr(this.settings)&&(rc(this.settings.inTangents,e),rc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;mr(this.settings)&&(ac(this.settings.inTangents,e),ac(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ue("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Mu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,m=u+n;for(let _=0;_!==n;++_){let v=t[u+_];if(v!==t[f+_]||v!==t[m+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,mr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ac(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Rr;var oi=class extends un{constructor(e,t,n){super(e,t,n)}};oi.prototype.ValueTypeName="bool";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=hs;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};Xr.prototype.ValueTypeName="color";var $r=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};$r.prototype.ValueTypeName="number";var Yr=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},As=class extends un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Yr(this.times,this.values,this.getValueSize(),e)}};As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends un{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=hs;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var qr=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};qr.prototype.ValueTypeName="vector";var Jr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],_=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qc=new Jr,Zr=class{constructor(e){this.manager=e!==void 0?e:Qc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cs=class extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Rs=class extends Cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bo=new pt,oc=new B,lc=new B,Kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ri,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;oc.setFromMatrixPosition(e.matrixWorld),t.position.copy(oc),lc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){bo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bo,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Gi||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gr=new B,_r=new Cn,wn=new B,Ps=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gr,_r,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gr,_r,wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(gr,_r,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gr,_r,wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ti=new B,cc=new Ve,hc=new Ve,Yt=class extends Ps{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,cc,hc),t.subVectors(hc,cc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(to*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Is=class extends Ps{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Co=class extends Kr{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yi=class extends Cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new Co}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Bi=-90,zi=1,qi=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(Bi,zi,e,t);s.layers=this.layers,this.add(s);let r=new Yt(Bi,zi,e,t);r.layers=this.layers,this.add(r);let a=new Yt(Bi,zi,e,t);a.layers=this.layers,this.add(a);let o=new Yt(Bi,zi,e,t);o.layers=this.layers,this.add(o);let l=new Yt(Bi,zi,e,t);l.layers=this.layers,this.add(l);let c=new Yt(Bi,zi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Qr=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var al="\\[\\]\\.:\\/",Ju=new RegExp("["+al+"]","g"),ol="[^"+al+"]",Zu="[^"+al.replace("\\.","")+"]",Ku=/((?:WC+[\/:])*)/.source.replace("WC",ol),Qu=/(WCOD+)?/.source.replace("WCOD",Zu),ju=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ol),ed=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ol),td=new RegExp("^"+Ku+Qu+ju+ed+"$"),nd=["material","materials","bones","map"],Ro=class{constructor(e,t,n){let s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ju,"")}static parseTrackName(e){let t=td.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=Ro;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a_=new Float32Array(1);var fl=class fl{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};fl.prototype.isMatrix2=!0;var Po=fl;function ll(i,e,t,n){let s=id(n);switch(t){case Zo:return i*e;case Qo:return i*e/s.components*s.byteLength;case aa:return i*e/s.components*s.byteLength;case hi:return i*e*2/s.components*s.byteLength;case oa:return i*e*2/s.components*s.byteLength;case Ko:return i*e*3/s.components*s.byteLength;case bn:return i*e*4/s.components*s.byteLength;case la:return i*e*4/s.components*s.byteLength;case Ds:case Ns:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Us:case Fs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ha:case da:return Math.max(i,16)*Math.max(e,8)/4;case ca:case ua:return Math.max(i,8)*Math.max(e,8)/2;case fa:case pa:case ga:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ma:case Os:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case va:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ia:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Da:case Na:case Ua:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fa:case Oa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bs:case Ba:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function id(i){switch(i){case nn:case $o:return{byteLength:1,components:1};case Qi:case Yo:case Mn:return{byteLength:2,components:1};case sa:case ra:return{byteLength:2,components:4};case vn:case ia:case Sn:return{byteLength:4,components:1};case qo:case Jo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function vh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rd(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<u.length;m++){let _=u[f],v=u[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++f,u[f]=v)}u.length=f+1;for(let m=0,_=u.length;m<_;m++){let v=u[m];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,od=`#ifdef USE_ALPHAHASH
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
#endif`,ld=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ud=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dd=`#ifdef USE_AOMAP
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
#endif`,fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pd=`#ifdef USE_BATCHING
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
#endif`,md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,vd=`#ifdef USE_BUMPMAP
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Td=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ed=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ad=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rd=`#define PI 3.141592653589793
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
} // validated`,Pd=`vec3 transformedNormal = objectNormal;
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
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ud="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Od=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$d=`#ifdef USE_GRADIENTMAP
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
}`,Yd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ef=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nf=`PhysicalMaterial material;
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
#endif`,sf=`uniform sampler2D dfgLUT;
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
}`,rf=`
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
#endif`,af=`#if defined( RE_IndirectDiffuse )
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
#endif`,of=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,df=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gf=`#if defined( USE_POINTS_UV )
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
#endif`,_f=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mf=`#ifdef USE_MORPHTARGETS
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
#endif`,bf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rf=`#ifdef USE_NORMALMAP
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
#endif`,Pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,If=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Df=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ff=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xf=`float getShadowMask() {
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
}`,$f=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yf=`#ifdef USE_SKINNING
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
#endif`,qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,Zf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ep=`#ifdef USE_TRANSMISSION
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
#endif`,tp=`#ifdef USE_TRANSMISSION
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,op=`uniform sampler2D t2D;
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cp=`uniform float backgroundBlurriness;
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
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dp=`#include <common>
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
}`,fp=`#if DEPTH_PACKING == 3200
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
}`,pp=`#define DISTANCE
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
}`,mp=`#define DISTANCE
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`uniform float scale;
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
}`,yp=`uniform vec3 diffuse;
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
}`,vp=`#include <common>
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
}`,Sp=`uniform vec3 diffuse;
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
}`,Mp=`#define LAMBERT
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
}`,bp=`#define LAMBERT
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
}`,wp=`#define MATCAP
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
}`,Tp=`#define MATCAP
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
}`,Ep=`#define NORMAL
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
}`,Ap=`#define NORMAL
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
}`,Cp=`#define PHONG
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
}`,Rp=`#define PHONG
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
}`,Pp=`#define STANDARD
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
}`,Ip=`#define STANDARD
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
}`,Lp=`#define TOON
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
}`,Dp=`#define TOON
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
}`,Np=`uniform float size;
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
}`,Up=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,Op=`uniform vec3 color;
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
}`,Bp=`uniform float rotation;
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
}`,zp=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:ad,alphahash_pars_fragment:od,alphamap_fragment:ld,alphamap_pars_fragment:cd,alphatest_fragment:hd,alphatest_pars_fragment:ud,aomap_fragment:dd,aomap_pars_fragment:fd,batching_pars_vertex:pd,batching_vertex:md,begin_vertex:gd,beginnormal_vertex:_d,bsdfs:xd,iridescence_fragment:yd,bumpmap_pars_fragment:vd,clipping_planes_fragment:Sd,clipping_planes_pars_fragment:Md,clipping_planes_pars_vertex:bd,clipping_planes_vertex:wd,color_fragment:Td,color_pars_fragment:Ed,color_pars_vertex:Ad,color_vertex:Cd,common:Rd,defaultnormal_vertex:Pd,displacementmap_pars_vertex:Id,displacementmap_vertex:Ld,emissivemap_fragment:Dd,emissivemap_pars_fragment:Nd,colorspace_fragment:Ud,colorspace_pars_fragment:Fd,envmap_fragment:Od,envmap_common_pars_fragment:Bd,envmap_pars_fragment:zd,envmap_pars_vertex:kd,envmap_physical_pars_fragment:Kd,envmap_vertex:Hd,fog_vertex:Gd,fog_pars_vertex:Vd,fog_fragment:Wd,fog_pars_fragment:Xd,gradientmap_pars_fragment:$d,lightmap_pars_fragment:Yd,lights_lambert_fragment:qd,lights_lambert_pars_fragment:Jd,lights_pars_begin:Zd,lights_toon_fragment:Qd,lights_toon_pars_fragment:jd,lights_phong_fragment:ef,lights_phong_pars_fragment:tf,lights_physical_fragment:nf,lights_physical_pars_fragment:sf,lights_fragment_begin:rf,lights_fragment_maps:af,lights_fragment_end:of,lightprobes_pars_fragment:lf,logdepthbuf_fragment:cf,logdepthbuf_pars_fragment:hf,logdepthbuf_pars_vertex:uf,logdepthbuf_vertex:df,map_fragment:ff,map_pars_fragment:pf,map_particle_fragment:mf,map_particle_pars_fragment:gf,metalnessmap_fragment:_f,metalnessmap_pars_fragment:xf,morphinstance_vertex:yf,morphcolor_vertex:vf,morphnormal_vertex:Sf,morphtarget_pars_vertex:Mf,morphtarget_vertex:bf,normal_fragment_begin:wf,normal_fragment_maps:Tf,normal_pars_fragment:Ef,normal_pars_vertex:Af,normal_vertex:Cf,normalmap_pars_fragment:Rf,clearcoat_normal_fragment_begin:Pf,clearcoat_normal_fragment_maps:If,clearcoat_pars_fragment:Lf,iridescence_pars_fragment:Df,opaque_fragment:Nf,packing:Uf,premultiplied_alpha_fragment:Ff,project_vertex:Of,dithering_fragment:Bf,dithering_pars_fragment:zf,roughnessmap_fragment:kf,roughnessmap_pars_fragment:Hf,shadowmap_pars_fragment:Gf,shadowmap_pars_vertex:Vf,shadowmap_vertex:Wf,shadowmask_pars_fragment:Xf,skinbase_vertex:$f,skinning_pars_vertex:Yf,skinning_vertex:qf,skinnormal_vertex:Jf,specularmap_fragment:Zf,specularmap_pars_fragment:Kf,tonemapping_fragment:Qf,tonemapping_pars_fragment:jf,transmission_fragment:ep,transmission_pars_fragment:tp,uv_pars_fragment:np,uv_pars_vertex:ip,uv_vertex:sp,worldpos_vertex:rp,background_vert:ap,background_frag:op,backgroundCube_vert:lp,backgroundCube_frag:cp,cube_vert:hp,cube_frag:up,depth_vert:dp,depth_frag:fp,distance_vert:pp,distance_frag:mp,equirect_vert:gp,equirect_frag:_p,linedashed_vert:xp,linedashed_frag:yp,meshbasic_vert:vp,meshbasic_frag:Sp,meshlambert_vert:Mp,meshlambert_frag:bp,meshmatcap_vert:wp,meshmatcap_frag:Tp,meshnormal_vert:Ep,meshnormal_frag:Ap,meshphong_vert:Cp,meshphong_frag:Rp,meshphysical_vert:Pp,meshphysical_frag:Ip,meshtoon_vert:Lp,meshtoon_frag:Dp,points_vert:Np,points_frag:Up,shadow_vert:Fp,shadow_frag:Op,sprite_vert:Bp,sprite_frag:zp},ge={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Ln={basic:{uniforms:Ht([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Ht([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Ht([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Ht([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Ht([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new ke(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Ht([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Ht([ge.points,ge.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Ht([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Ht([ge.common,ge.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Ht([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Ht([ge.sprite,ge.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:Ht([ge.common,ge.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:Ht([ge.lights,ge.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Ln.physical={uniforms:Ht([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var ka={r:0,b:0,g:0},kp=new pt,Sh=new Fe;Sh.set(-1,0,0,0,1,0,0,0,1);function Hp(i,e,t,n,s,r){let a=new ke(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function m(S){let A=S.isScene===!0?S.background:null;if(A&&A.isTexture){let b=S.backgroundBlurriness>0;A=e.get(A,b)}return A}function _(S){let A=!1,b=m(S);b===null?d(a,o):b&&b.isColor&&(d(b,1),A=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,A){let b=m(A);b&&b.isCubeTexture?(c===void 0&&(c=new Ge(new Zt(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Ti(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kp.makeRotationFromEuler(A.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sh),c.material.toneMapped=$e.getTransfer(b.colorSpace)!==je,(h!==b||u!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ge(new Ts(2,2),new Rn({name:"BackgroundMaterial",uniforms:Ti(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=$e.getTransfer(b.colorSpace)!==je,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function d(S,A){S.getRGB(ka,rl(i)),t.buffers.color.setClear(ka.r,ka.g,ka.b,A,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,A=1){a.set(S),o=A,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,d(a,o)},render:_,addToRenderList:v,dispose:p}}function Gp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(N,U,W,P,X){let q=!1,k=u(N,P,W,U);r!==k&&(r=k,c(r.object)),q=m(N,P,W,X),q&&_(N,P,W,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,b(N,U,W,P),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,U,W,P){let X=P.wireframe===!0,q=n[U.id];q===void 0&&(q={},n[U.id]=q);let k=N.isInstancedMesh===!0?N.id:0,se=q[k];se===void 0&&(se={},q[k]=se);let $=se[W.id];$===void 0&&($={},se[W.id]=$);let te=$[X];return te===void 0&&(te=f(l()),$[X]=te),te}function f(N){let U=[],W=[],P=[];for(let X=0;X<t;X++)U[X]=0,W[X]=0,P[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:W,attributeDivisors:P,object:N,attributes:{},index:null}}function m(N,U,W,P){let X=r.attributes,q=U.attributes,k=0,se=W.getAttributes();for(let $ in se)if(se[$].location>=0){let ie=X[$],ye=q[$];if(ye===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(ye=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(ye=N.instanceColor)),ie===void 0||ie.attribute!==ye||ye&&ie.data!==ye.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function _(N,U,W,P){let X={},q=U.attributes,k=0,se=W.getAttributes();for(let $ in se)if(se[$].location>=0){let ie=q[$];ie===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor));let ye={};ye.attribute=ie,ie&&ie.data&&(ye.data=ie.data),X[$]=ye,k++}r.attributes=X,r.attributesNum=k,r.index=P}function v(){let N=r.newAttributes;for(let U=0,W=N.length;U<W;U++)N[U]=0}function d(N){p(N,0)}function p(N,U){let W=r.newAttributes,P=r.enabledAttributes,X=r.attributeDivisors;W[N]=1,P[N]===0&&(i.enableVertexAttribArray(N),P[N]=1),X[N]!==U&&(i.vertexAttribDivisor(N,U),X[N]=U)}function S(){let N=r.newAttributes,U=r.enabledAttributes;for(let W=0,P=U.length;W<P;W++)U[W]!==N[W]&&(i.disableVertexAttribArray(W),U[W]=0)}function A(N,U,W,P,X,q,k){k===!0?i.vertexAttribIPointer(N,U,W,X,q):i.vertexAttribPointer(N,U,W,P,X,q)}function b(N,U,W,P){v();let X=P.attributes,q=W.getAttributes(),k=U.defaultAttributeValues;for(let se in q){let $=q[se];if($.location>=0){let te=X[se];if(te===void 0&&(se==="instanceMatrix"&&N.instanceMatrix&&(te=N.instanceMatrix),se==="instanceColor"&&N.instanceColor&&(te=N.instanceColor)),te!==void 0){let ie=te.normalized,ye=te.itemSize,Ie=e.get(te);if(Ie===void 0)continue;let Q=Ie.buffer,de=Ie.type,ve=Ie.bytesPerElement,Re=de===i.INT||de===i.UNSIGNED_INT||te.gpuType===ia;if(te.isInterleavedBufferAttribute){let pe=te.data,Le=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,rt=te.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ae=0;Ae<$.locationSize;Ae++)p($.location+Ae,pe.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ae=0;Ae<$.locationSize;Ae++)d($.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Ae=0;Ae<$.locationSize;Ae++)A($.location+Ae,ye/$.locationSize,de,ie,Le*ve,(rt+ye/$.locationSize*Ae)*ve,Re)}else{if(te.isInstancedBufferAttribute){for(let pe=0;pe<$.locationSize;pe++)p($.location+pe,te.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let pe=0;pe<$.locationSize;pe++)d($.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let pe=0;pe<$.locationSize;pe++)A($.location+pe,ye/$.locationSize,de,ie,ye*ve,ye/$.locationSize*pe*ve,Re)}}else if(k!==void 0){let ie=k[se];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv($.location,ie);break;case 3:i.vertexAttrib3fv($.location,ie);break;case 4:i.vertexAttrib4fv($.location,ie);break;default:i.vertexAttrib1fv($.location,ie)}}}}S()}function E(){D();for(let N in n){let U=n[N];for(let W in U){let P=U[W];for(let X in P){let q=P[X];for(let k in q)h(q[k].object),delete q[k];delete P[X]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;let U=n[N.id];for(let W in U){let P=U[W];for(let X in P){let q=P[X];for(let k in q)h(q[k].object),delete q[k];delete P[X]}}delete n[N.id]}function g(N){for(let U in n){let W=n[U];for(let P in W){let X=W[P];if(X[N.id]===void 0)continue;let q=X[N.id];for(let k in q)h(q[k].object),delete q[k];delete X[N.id]}}}function M(N){for(let U in n){let W=n[U],P=N.isInstancedMesh===!0?N.id:0,X=W[P];if(X!==void 0){for(let q in X){let k=X[q];for(let se in k)h(k[se].object),delete k[se];delete X[q]}delete W[P],Object.keys(W).length===0&&delete n[U]}}}function D(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:d,disableUnusedAttributes:S}}function Vp(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let m=0;m<h;m++)f+=c[m];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Wp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==bn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==nn&&g!==Sn&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(De("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:b,maxSamples:E,samples:T}}function Xp(i){let e=this,t=null,n=0,s=!1,r=!1,a=new yn,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,m){let _=u.clippingPlanes,v=u.clipIntersection,d=u.clipShadows,p=i.get(u);if(!s||_===null||_.length===0||r&&!d)r?h(null):c();else{let S=r?0:n,A=S*4,b=p.clippingState||null;l.value=b,b=h(_,f,A,m);for(let E=0;E!==A;++E)b[E]=t[E];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,m,_){let v=u!==null?u.length:0,d=null;if(v!==0){if(d=l.value,_!==!0||d===null){let p=m+v*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(d===null||d.length<p)&&(d=new Float32Array(p));for(let A=0,b=m;A!==v;++A,b+=4)a.copy(u[A]).applyMatrix4(S,o),a.normal.toArray(d,b),d[b+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}var Gs=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new vs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zt(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:Si});r.uniforms.tEquirect.value=t;let a=new Ge(s,r),o=t.minFilter;return t.minFilter===Xn&&(t.minFilter=qt),new qi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},jc=256,$p=3,Yp=20,Mh=256,bh=16,qp=3,Jp=new B,Zp=new ke,Ga=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qi(1,10,null),this._boxMesh=new Ge(new Zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Jp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Zp));let d=new qi(n,s,h);return d.position.copy(o),d.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=_,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jc,qc(e))}_fromTexture(e,t){e.mapping===bi||e.mapping===Ki?this._setSize(e.image.length===0?jc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=eh(e,!1,!1),n=Math.log2(e)-$p;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=eh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===bi||e.mapping===Ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=nh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=th()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Kp(),this._integrationMaterial=Qp());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/bh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-qp)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Mh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function eh(i,e,t){return new Gs(i,{minFilter:Xn,generateMipmaps:e,type:Mn,colorSpace:us,depthBuffer:t})}function Vs(i,e,t){return new Rn({name:i,uniforms:e,vertexShader:He.cube_vert,fragmentShader:t,side:Kt,blending:Si,depthTest:!1,depthWrite:!1})}function Kp(){return Vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mh}u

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
	`)}function Qp(){return Vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bh}},`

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
	`)}function jp(){return Vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yp}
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
	`)}function th(){return Vs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nh(){return Vs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function em(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===ea||m===ta)if(e.has(f)){let _=e.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let v=new Gs(_.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,_=m===ea||m===ta,v=m===bi||m===Ki;if(_||v){let d=t.get(f),p=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Ga(i)),d=_?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{let S=f.image;return _&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new Ga(i)),d=_?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function o(f,m){return m===ea?f.mapping=bi:m===ta&&(f.mapping=Ki),f}function l(f){let m=0,_=6;for(let v=0;v<_;v++)f[v]!==void 0&&m++;return m===_}function c(f){let m=f.target;m.removeEventListener("dispose",c);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function h(f){let m=f.target;m.removeEventListener("dispose",h);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function tm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&cs("WebGLRenderer: "+n+" extension not supported."),s}}}function nm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let d in _.attributes)e.remove(_.attributes[d]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let v=r.get(_);v&&(e.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(_){let v=_.attributes;for(let d in v)e.update(v[d],i.ARRAY_BUFFER)}function u(_){let v=_.index,d=_.attributes.position,p=0;if(d===void 0)return;let S=v!==null?v.array.length:d.array.length/3-1,A=d.count>=65535?ys:xs,b=new A(Math.ceil(S/3)*6,1),E=b.array;if(v!==null){let g=v.array;p=v.version;for(let M=0,D=0;M<S;M+=3){let R=g[M+0],N=g[M+1],U=g[M+2];E[D++]=R,E[D++]=N,E[D++]=N,E[D++]=U,E[D++]=U,E[D++]=R}}else{p=d.version;for(let g=0,M=0;g<S;g+=3){let D=g+0,R=g+1,N=g+2;E[M++]=D,E[M++]=R,E[M++]=R,E[M++]=N,E[M++]=N,E[M++]=D}}b.version=p;let T=r.get(_);T&&e.remove(T),r.set(_,b)}function f(_){let v=r.get(_);if(v){let d=_.index;d!==null&&v.version<d.version&&u(_)}else u(_);return r.get(_)}function m(){for(let _ in s){let v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:m}}function im(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*a,m),t.update(f,n,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let v=0;for(let d=0;d<m;d++)v+=f[d];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function sm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function rm(i,e,t){let n=new WeakMap,s=new mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let D=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],A=0;m===!0&&(A=1),_===!0&&(A=2),v===!0&&(A=3);let b=o.attributes.position.count*A,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*E*4*u),g=new ps(T,b,E,u);g.type=Sn,g.needsUpdate=!0;let M=A*4;for(let R=0;R<u;R++){let N=d[R],U=p[R],W=S[R],P=b*E*4*R;for(let X=0;X<N.count;X++){let q=X*M;m===!0&&(s.fromBufferAttribute(N,X),T[P+q+0]=s.x,T[P+q+1]=s.y,T[P+q+2]=s.z,T[P+q+3]=0),_===!0&&(s.fromBufferAttribute(U,X),T[P+q+4]=s.x,T[P+q+5]=s.y,T[P+q+6]=s.z,T[P+q+7]=0),v===!0&&(s.fromBufferAttribute(W,X),T[P+q+8]=s.x,T[P+q+9]=s.y,T[P+q+10]=s.z,T[P+q+11]=W.itemSize===4?s.w:1)}}f={count:u,texture:g,size:new Ve(b,E)},n.set(o,f),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function am(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var om={[Bo]:"LINEAR_TONE_MAPPING",[zo]:"REINHARD_TONE_MAPPING",[ko]:"CINEON_TONE_MAPPING",[Ho]:"ACES_FILMIC_TONE_MAPPING",[Vo]:"AGX_TONE_MAPPING",[Wo]:"NEUTRAL_TONE_MAPPING",[Go]:"CUSTOM_TONE_MAPPING"};function lm(i,e,t,n,s,r){let a=new ln(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new cn;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));let u=new Br({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ge(h,u),m=new Is(-1,1,1,-1,0,1),_=null,v=null,d=!1,p,S=null,A=[],b=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let g=0;g<A.length;g++){let M=A[g];M.setSize&&M.setSize(E,T)}},this.setEffects=function(E){A=E,b=A.length>0&&A[0].isRenderPass===!0;let T=a.width,g=a.height;A.length>0&&o===null&&(o=new ln(T,g,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(T,g,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&A.some(D=>D.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Vn(T,g),r===!0&&(c.format=$n,c.type=wi)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let D=0;D<A.length;D++){let R=A[D];R.setSize&&R.setSize(T,g),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,T){if(d||E.toneMapping===Pn&&A.length===0)return!1;if(S=T,T!==null){let g=T.width,M=T.height;(a.width!==g||a.height!==M)&&this.setSize(g,M)}return b===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=Pn,!0},this.hasRenderPass=function(){return b},this.end=function(E,T){E.toneMapping=p,d=!0;let g=a,M=o;for(let D=0;D<A.length;D++){let R=A[D];R.enabled!==!1&&(R.render(E,M,g,T),R.needsSwap!==!1&&(g=M,M=M===o?l:o))}if(_!==E.outputColorSpace||v!==E.toneMapping){_=E.outputColorSpace,v=E.toneMapping,u.defines={},$e.getTransfer(_)===je&&(u.defines.SRGB_TRANSFER="");let D=om[v];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,E.setRenderTarget(S),E.render(f,m),S=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var wh=new Jt,Th=new Vn(1,1),Eh=new Ms(1),Ah=new ps,Ch=new Dr,Rh=new vs,ih=[],sh=[],rh=new Float32Array(16),ah=new Float32Array(9),oh=new Float32Array(4);function es(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ih[s];if(r===void 0&&(r=new Float32Array(s),ih[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wa(i,e){let t=sh[e];t===void 0&&(t=new Int32Array(e),sh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function fm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,n))return;oh.set(n),i.uniformMatrix2fv(this.addr,!1,oh),Tt(t,n)}}function pm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,n))return;ah.set(n),i.uniformMatrix3fv(this.addr,!1,ah),Tt(t,n)}}function mm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,n))return;rh.set(n),i.uniformMatrix4fv(this.addr,!1,rh),Tt(t,n)}}function gm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function vm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function Mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function Xa(i){return i.version===0&&(i.compareFunction=tl,i.needsUpdate=!0),i}function wm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xa(Th):r=wh,t.setTexture2D(e||r,s)}function Tm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ch,s)}function Em(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xa(Eh):r=Rh,t.setTextureCube(e||r,s)}function Am(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ah,s)}function Cm(i){switch(i){case 5126:return cm;case 35664:return hm;case 35665:return um;case 35666:return dm;case 35674:return fm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return gm;case 35667:case 35671:return _m;case 35668:case 35672:return xm;case 35669:case 35673:return ym;case 5125:return vm;case 36294:return Sm;case 36295:return Mm;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Am}}function Rm(i,e){i.uniform1fv(this.addr,e)}function Pm(i,e){let t=es(e,this.size,2);i.uniform2fv(this.addr,t)}function Im(i,e){let t=es(e,this.size,3);i.uniform3fv(this.addr,t)}function Lm(i,e){let t=es(e,this.size,4);i.uniform4fv(this.addr,t)}function Dm(i,e){let t=es(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Nm(i,e){let t=es(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Um(i,e){let t=es(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fm(i,e){i.uniform1iv(this.addr,e)}function Om(i,e){i.uniform2iv(this.addr,e)}function Bm(i,e){i.uniform3iv(this.addr,e)}function zm(i,e){i.uniform4iv(this.addr,e)}function km(i,e){i.uniform1uiv(this.addr,e)}function Hm(i,e){i.uniform2uiv(this.addr,e)}function Gm(i,e){i.uniform3uiv(this.addr,e)}function Vm(i,e){i.uniform4uiv(this.addr,e)}function Wm(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xa(Th):a=wh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Xm(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ch,r[a])}function $m(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xa(Eh):a=Rh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ym(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ah,r[a])}function qm(i){switch(i){case 5126:return Rm;case 35664:return Pm;case 35665:return Im;case 35666:return Lm;case 35674:return Dm;case 35675:return Nm;case 35676:return Um;case 5124:case 35670:return Fm;case 35667:case 35671:return Om;case 35668:case 35672:return Bm;case 35669:case 35673:return zm;case 5125:return km;case 36294:return Hm;case 36295:return Gm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return Xm;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return Ym}}var gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cm(t.type)}},_l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qm(t.type)}},xl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},pl=/(\w+)(\])?(\[|\.)?/g;function lh(i,e){i.seq.push(e),i.map[e.id]=e}function Jm(i,e,t){let n=i.name,s=n.length;for(pl.lastIndex=0;;){let r=pl.exec(n),a=pl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lh(t,c===void 0?new gl(o,i,e):new _l(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new xl(o),lh(t,u)),t=u}}}var ji=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Jm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ch(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zm=37297,Km=0;function Qm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var hh=new Fe;function jm(i){$e._getMatrix(hh,$e.workingColorSpace,i);let e=`mat3( ${hh.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case ds:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function uh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Qm(i.getShaderSource(e),o)}else return r}function e0(i,e){let t=jm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var t0={[Bo]:"Linear",[zo]:"Reinhard",[ko]:"Cineon",[Ho]:"ACESFilmic",[Vo]:"AgX",[Wo]:"Neutral",[Go]:"Custom"};function n0(i,e){let t=t0[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ha=new B;function i0(){$e.getLuminanceCoefficients(Ha);let i=Ha.x.toFixed(4),e=Ha.y.toFixed(4),t=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function r0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function a0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Hs(i){return i!==""}function dh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function fh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var o0=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(i){return i.replace(o0,l0)}function l0(i,e){let t=He[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yl(t)}var c0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ph(i){return i.replace(c0,h0)}function h0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var u0={[vi]:"SHADOWMAP_TYPE_PCF",[Ji]:"SHADOWMAP_TYPE_VSM"};function d0(i){return u0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f0={[Ki]:"ENVMAP_MODE_REFRACTION"};function p0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":f0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var m0={[Oo]:"ENVMAP_BLENDING_MULTIPLY",[Lc]:"ENVMAP_BLENDING_MIX",[Dc]:"ENVMAP_BLENDING_ADD"};function g0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":m0[i.combine]||"ENVMAP_BLENDING_NONE"}function _0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=d0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=p0(t),u=g0(t),f=s0(t),m=r0(r),_=s.createProgram(),v,d,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hs).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hs).join(`
`),d.length>0&&(d+=`
`)):(v=[mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),d=[mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?He.tonemapping_pars_fragment:"",t.toneMapping!==Pn?n0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,e0("linearToOutputTexel",t.outputColorSpace),i0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hs).join(`
`)),a=yl(a),a=dh(a,t),a=fh(a,t),o=yl(o),o=dh(o,t),o=fh(o,t),a=ph(a),o=ph(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",t.glslVersion===nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=p+v+a,A=p+d+o,b=ch(s,s.VERTEX_SHADER,S),E=ch(s,s.FRAGMENT_SHADER,A);s.attachShader(_,b),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(b)||"",W=s.getShaderInfoLog(E)||"",P=N.trim(),X=U.trim(),q=W.trim(),k=!0,se=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,E);else{let $=uh(s,b,"vertex"),te=uh(s,E,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+$+`
`+te)}else P!==""?De("WebGLProgram: Program Info Log:",P):(X===""||q==="")&&(se=!1);se&&(R.diagnostics={runnable:k,programLog:P,vertexShader:{log:X,prefix:v},fragmentShader:{log:q,prefix:d}})}s.deleteShader(b),s.deleteShader(E),g=new ji(s,_),M=a0(s,_)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,Zm)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Km++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=E,this}var x0=0,vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sl(e),t.set(e,n)),n}},Sl=class{constructor(e){this.id=x0++,this.code=e,this.usedTimes=0}};function y0(i){return i===hi||i===Os||i===Bs}function v0(i,e,t,n,s,r){let a=new ms,o=new vl,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,M,D,R,N,U){let W=R.fog,P=N.geometry,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=e.get(g.envMap||X,q),se=f[g.type],$=n.precision;g.precision!==null&&($=n.getMaxPrecision(g.precision),$!==g.precision&&De("WebGLProgram.getParameters:",g.precision,"not supported, using",$,"instead."));let te=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ie=te!==void 0?te.length:0,ye=0;P.morphAttributes.position!==void 0&&(ye=1),P.morphAttributes.normal!==void 0&&(ye=2),P.morphAttributes.color!==void 0&&(ye=3);let Ie,Q,de,ve;if(se){let me=Ln[se];Ie=me.vertexShader,Q=me.fragmentShader}else{Ie=g.vertexShader,Q=g.fragmentShader;let me=o.getVertexShaderStage(g),nt=o.getFragmentShaderStage(g);o.update(g,me,nt),de=me.id,ve=nt.id}let Re=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Le=N.isInstancedMesh===!0,rt=N.isBatchedMesh===!0,Ae=!!g.map,qe=!!g.matcap,Ke=!!k,Ne=Ke&&k.isPMREMTexture===!0,ft=!!g.aoMap,xt=!!g.lightMap,Dt=!!g.bumpMap&&g.wireframe===!1,st=!!g.normalMap,sn=!!g.displacementMap,vt=!!g.emissiveMap,Et=!!g.metalnessMap,en=!!g.roughnessMap,Wt=g.anisotropy>0,L=g.clearcoat>0,Ut=g.diffuseRoughness>0,at=g.dispersion>0,ne=g.retroreflectivity>0,K=g.iridescence>0,Ze=g.sheen>0,xe=g.transmission>0,Pe=Wt&&!!g.anisotropyMap,w=L&&!!g.clearcoatMap,x=L&&!!g.clearcoatNormalMap,F=L&&!!g.clearcoatRoughnessMap,j=Ut&&!!g.diffuseRoughnessMap,J=K&&!!g.iridescenceMap,Y=K&&!!g.iridescenceThicknessMap,le=Ze&&!!g.sheenColorMap,G=Ze&&!!g.sheenRoughnessMap,H=!!g.specularMap,re=!!g.specularColorMap,C=!!g.specularIntensityMap,ee=xe&&!!g.transmissionMap,Z=xe&&!!g.thicknessMap,he=!!g.gradientMap,oe=!!g.alphaMap,ce=g.alphaTest>0,Ee=!!g.alphaHash,ze=!!g.extensions,ae=Pn;g.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Ce=Ne?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Be={shaderID:se,shaderType:g.type,shaderName:g.name,vertexShader:Ie,fragmentShader:Q,defines:g.defines,customVertexShaderID:de,customFragmentShaderID:ve,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:$,batching:rt,batchingColor:rt&&N._colorsTexture!==null,instancing:Le,instancingColor:Le&&N.instanceColor!==null,instancingMorph:Le&&N.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ae,matcap:qe,envMap:Ke,envMapMode:Ke&&k.mapping,envMapPMREM:Ne,envMapMaxLod:Ne?Ce.length-1:null,envMapSize:Ne?Ce[0].width:null,aoMap:ft,lightMap:xt,bumpMap:Dt,normalMap:st,displacementMap:sn,emissiveMap:vt,normalMapObjectSpace:st&&g.normalMapType===Fc,normalMapTangentSpace:st&&g.normalMapType===za,packedNormalMap:st&&g.normalMapType===za&&y0(g.normalMap.format),metalnessMap:Et,roughnessMap:en,anisotropy:Wt,anisotropyMap:Pe,clearcoat:L,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:Ut,diffuseRoughnessMap:j,dispersion:at,retroreflection:ne,iridescence:K,iridescenceMap:J,iridescenceThicknessMap:Y,sheen:Ze,sheenColorMap:le,sheenRoughnessMap:G,specularMap:H,specularColorMap:re,specularIntensityMap:C,transmission:xe,transmissionMap:ee,thicknessMap:Z,gradientMap:he,opaque:g.transparent===!1&&g.blending===Zi&&g.alphaToCoverage===!1,alphaMap:oe,alphaTest:ce,alphaHash:Ee,combine:g.combine,mapUv:Ae&&m(g.map.channel),aoMapUv:ft&&m(g.aoMap.channel),lightMapUv:xt&&m(g.lightMap.channel),bumpMapUv:Dt&&m(g.bumpMap.channel),normalMapUv:st&&m(g.normalMap.channel),displacementMapUv:sn&&m(g.displacementMap.channel),emissiveMapUv:vt&&m(g.emissiveMap.channel),metalnessMapUv:Et&&m(g.metalnessMap.channel),roughnessMapUv:en&&m(g.roughnessMap.channel),anisotropyMapUv:Pe&&m(g.anisotropyMap.channel),clearcoatMapUv:w&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:J&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:le&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:G&&m(g.sheenRoughnessMap.channel),specularMapUv:H&&m(g.specularMap.channel),specularColorMapUv:re&&m(g.specularColorMap.channel),specularIntensityMapUv:C&&m(g.specularIntensityMap.channel),transmissionMapUv:ee&&m(g.transmissionMap.channel),thicknessMapUv:Z&&m(g.thicknessMap.channel),alphaMapUv:oe&&m(g.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(st||Wt),vertexNormals:!!P.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(Ae||oe),fog:!!W,useFog:g.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||P.attributes.normal===void 0&&st===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ye,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ae&&g.map.isVideoTexture===!0&&$e.getTransfer(g.map.colorSpace)===je,decodeVideoTextureEmissive:vt&&g.emissiveMap.isVideoTexture===!0&&$e.getTransfer(g.emissiveMap.colorSpace)===je,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Qt,flipSided:g.side===Kt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ze&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&g.extensions.multiDraw===!0||rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function v(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let D in g.defines)M.push(D),M.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(d(M,g),p(M,g),M.push(i.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function d(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function p(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){let M=f[g.type],D;if(M){let R=Ln[M];D=Zc.clone(R.uniforms)}else D=g.uniforms;return D}function A(g,M){let D=h.get(M);return D!==void 0?++D.usedTimes:(D=new _0(i,M,g,s),c.push(D),h.set(M,D)),D}function b(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:S,acquireProgram:A,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:T}}function S0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function M0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function gh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _h(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,_,v,d,p){let S=i[e];return S===void 0?(S={id:f.id,object:f,geometry:m,material:_,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:d,group:p},i[e]=S):(S.id=f.id,S.object=f,S.geometry=m,S.material=_,S.materialVariant=a(f),S.groupOrder=v,S.renderOrder=f.renderOrder,S.z=d,S.group=p),e++,S}function l(f,m,_,v,d,p,S){S.reversedDepth===!0&&(d=-d);let A=o(f,m,_,v,d,p);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):t.push(A)}function c(f,m,_,v,d,p){let S=o(f,m,_,v,d,p);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):t.unshift(S)}function h(f,m){t.length>1&&t.sort(f||M0),n.length>1&&n.sort(m||gh),s.length>1&&s.sort(m||gh)}function u(){for(let f=e,m=i.length;f<m;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function b0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new _h,i.set(n,[a])):s>=r.length?(a=new _h,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function w0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new ke};break;case"SpotLight":t={position:new B,direction:new B,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function T0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var E0=0;function A0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function C0(i){let e=new w0,t=T0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new pt,a=new pt;function o(c){let h=0,u=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let m=0,_=0,v=0,d=0,p=0,S=0,A=0,b=0,E=0,T=0,g=0,M=0,D=0,R=0;c.sort(A0);for(let U=0,W=c.length;U<W;U++){let P=c[U],X=P.color,q=P.intensity,k=P.distance,se=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===hi?se=P.shadow.map.texture:se=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=X.r*q,u+=X.g*q,f+=X.b*q;else if(P.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(P.sh.coefficients[$],q);R++}else if(P.isSunLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let te=P.shadow,ie=t.get(P);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),n.sunShadow[_]=ie,n.sunShadowMap[_]=se;let ye=te.getViewportCount();for(let Ie=0;Ie<ye;Ie++)n.sunShadowMatrix[v+Ie]=te.getMatrix(Ie),n.sunShadowCascade[v+Ie]=te._cascadeData[Ie];v+=ye,_++}n.sun[m]=$,m++}else if(P.isDirectionalLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let te=P.shadow,ie=t.get(P);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,n.directionalShadow[d]=ie,n.directionalShadowMap[d]=se,n.directionalShadowMatrix[d]=P.shadow.matrix,E++}n.directional[d]=$,d++}else if(P.isSpotLight){let $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(X).multiplyScalar(q),$.distance=k,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[S]=$;let te=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,te.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[S]=te.matrix,P.castShadow){let ie=t.get(P);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,n.spotShadow[S]=ie,n.spotShadowMap[S]=se,g++}S++}else if(P.isRectAreaLight){let $=e.get(P);$.color.copy(X).multiplyScalar(q),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[A]=$,A++}else if(P.isPointLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let te=P.shadow,ie=t.get(P);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,ie.shadowCameraNear=te.camera.near,ie.shadowCameraFar=te.camera.far,n.pointShadow[p]=ie,n.pointShadowMap[p]=se,n.pointShadowMatrix[p]=P.shadow.matrix,T++}n.point[p]=$,p++}else if(P.isHemisphereLight){let $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(q),$.groundColor.copy(P.groundColor).multiplyScalar(q),n.hemi[b]=$,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let N=n.hash;(N.sunLength!==m||N.directionalLength!==d||N.pointLength!==p||N.spotLength!==S||N.rectAreaLength!==A||N.hemiLength!==b||N.numSunShadows!==_||N.numDirectionalShadows!==E||N.numPointShadows!==T||N.numSpotShadows!==g||N.numSpotMaps!==M||N.numLightProbes!==R)&&(n.sun.length=m,n.directional.length=d,n.spot.length=S,n.rectArea.length=A,n.point.length=p,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=R,N.sunLength=m,N.directionalLength=d,N.pointLength=p,N.spotLength=S,N.rectAreaLength=A,N.hemiLength=b,N.numSunShadows=_,N.numDirectionalShadows=E,N.numPointShadows=T,N.numSpotShadows=g,N.numSpotMaps=M,N.numLightProbes=R,n.version=E0++)}function l(c,h){let u=0,f=0,m=0,_=0,v=0,d=0,p=h.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){let b=c[S];if(b.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),u++}else if(b.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),f++}else if(b.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),_++}else if(b.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),m++}else if(b.isHemisphereLight){let E=n.hemi[d];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),d++}}}return{setup:o,setupView:l,state:n}}function xh(i){let e=new C0(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function R0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new xh(i),e.set(s,[o])):r>=a.length?(o=new xh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var P0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I0=`uniform sampler2D shadow_pass;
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
}`,L0=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],D0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],yh=new pt,ks=new B,ml=new B;function N0(i,e,t){let n=new ri,s=new Ve,r=new Ve,a=new mt,o=new zr,l=new kr,c={},h=t.maxTextureSize,u={[ci]:Kt,[Kt]:ci,[Qt]:Qt},f=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:P0,fragmentShader:I0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let _=new cn;_.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ge(_,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vi;let p=this.type;this.render=function(T,g,M){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;this.type===fc&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vi);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Si),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let W=p!==this.type;W&&g.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(X=>X.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,X=T.length;P<X;P++){let q=T[P],k=q.shadow;if(k===void 0){De("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let se=k.getFrameExtents();s.multiply(se),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,k.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=$,k.map===null||W===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ji){if(q.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new ln(s.x,s.y,{format:hi,type:Mn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new Vn(s.x,s.y,Sn),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=Hn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Pt,k.map.depthTexture.magFilter=Pt}else q.isPointLight?(k.map=new Gs(s.x),k.map.depthTexture=new Ms(s.x,vn)):(k.map=new ln(s.x,s.y),k.map.depthTexture=new Vn(s.x,s.y,vn)),k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=Hn,this.type===vi?(k.map.depthTexture.compareFunction=$?el:jo,k.map.depthTexture.minFilter=qt,k.map.depthTexture.magFilter=qt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Pt,k.map.depthTexture.magFilter=Pt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let te=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();q.isPointLight!==!0&&k.updateMatrices(q,M);let ie=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let ye=0;ye<te;ye++){let Ie=k.getCamera(ye);if(q.isPointLight){let Q=k.camera,de=k.matrix,ve=q.distance||Q.far;ve!==Q.far&&(Q.far=ve,Q.updateProjectionMatrix()),ks.setFromMatrixPosition(q.matrixWorld),Q.position.copy(ks),ml.copy(Q.position),ml.add(L0[ye]),Q.up.copy(D0[ye]),Q.lookAt(ml),Q.updateMatrixWorld(),de.makeTranslation(-ks.x,-ks.y,-ks.z),yh.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(yh,Q.coordinateSystem,Q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(k.map),i.clear());let Q=k.getViewport(ye);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),U.viewport(a)}n=k.getFrustum(ye),b(g,M,Ie,q,ie,this.type)}k.isPointLightShadow!==!0&&this.type===Ji&&S(k,M),k.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(D,R,N)};function S(T,g){let M=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new ln(s.x,s.y,{format:hi,type:Mn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,M,f,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,M,m,v,null)}function A(T,g,M,D){let R=null,N=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)R=N;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=R.uuid,W=g.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let X=P[W];X===void 0&&(X=R.clone(),P[W]=X,g.addEventListener("dispose",E)),R=X}if(R.visible=g.visible,R.wireframe=g.wireframe,D===Ji?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:u[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=M}return R}function b(T,g,M,D,R,N){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===Ji)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let P=e.update(T),X=T.material;if(Array.isArray(X)){let q=P.groups;for(let k=0,se=q.length;k<se;k++){let $=q[k],te=X[$.materialIndex];if(te&&te.visible){let ie=A(T,te,D,N);T.onBeforeShadow(i,T,g,M,P,ie,$),i.renderBufferDirect(M,null,P,ie,T,$),T.onAfterShadow(i,T,g,M,P,ie,$)}}}else if(X.visible){let q=A(T,X,D,N);T.onBeforeShadow(i,T,g,M,P,q,null),i.renderBufferDirect(M,null,P,q,T,null),T.onAfterShadow(i,T,g,M,P,q,null)}}let W=T.children;for(let P=0,X=W.length;P<X;P++)b(W[P],g,M,D,R,N)}function E(T){T.target.removeEventListener("dispose",E);for(let M in c){let D=c[M],R=T.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function U0(i,e){function t(){let C=!1,ee=new mt,Z=null,he=new mt(0,0,0,0);return{setMask:function(oe){Z!==oe&&!C&&(i.colorMask(oe,oe,oe,oe),Z=oe)},setLocked:function(oe){C=oe},setClear:function(oe,ce,Ee,ze,ae){ae===!0&&(oe*=ze,ce*=ze,Ee*=ze),ee.set(oe,ce,Ee,ze),he.equals(ee)===!1&&(i.clearColor(oe,ce,Ee,ze),he.copy(ee))},reset:function(){C=!1,Z=null,he.set(-1,0,0,0)}}}function n(){let C=!1,ee=!1,Z=null,he=null,oe=null;return{setReversed:function(ce){if(ee!==ce){let Ee=e.get("EXT_clip_control");ce?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),ee=ce;let ze=oe;oe=null,this.setClear(ze)}},getReversed:function(){return ee},setTest:function(ce){ce?pe(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(ce){Z!==ce&&!C&&(i.depthMask(ce),Z=ce)},setFunc:function(ce){if(ee&&(ce=Yc[ce]),he!==ce){switch(ce){case vr:i.depthFunc(i.NEVER);break;case Sr:i.depthFunc(i.ALWAYS);break;case Mr:i.depthFunc(i.LESS);break;case Hi:i.depthFunc(i.LEQUAL);break;case br:i.depthFunc(i.EQUAL);break;case wr:i.depthFunc(i.GEQUAL);break;case Tr:i.depthFunc(i.GREATER);break;case Er:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=ce}},setLocked:function(ce){C=ce},setClear:function(ce){oe!==ce&&(oe=ce,ee&&(ce=1-ce),i.clearDepth(ce))},reset:function(){C=!1,Z=null,he=null,oe=null,ee=!1}}}function s(){let C=!1,ee=null,Z=null,he=null,oe=null,ce=null,Ee=null,ze=null,ae=null;return{setTest:function(Ce){C||(Ce?pe(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(Ce){ee!==Ce&&!C&&(i.stencilMask(Ce),ee=Ce)},setFunc:function(Ce,Be,me){(Z!==Ce||he!==Be||oe!==me)&&(i.stencilFunc(Ce,Be,me),Z=Ce,he=Be,oe=me)},setOp:function(Ce,Be,me){(ce!==Ce||Ee!==Be||ze!==me)&&(i.stencilOp(Ce,Be,me),ce=Ce,Ee=Be,ze=me)},setLocked:function(Ce){C=Ce},setClear:function(Ce){ae!==Ce&&(i.clearStencil(Ce),ae=Ce)},reset:function(){C=!1,ee=null,Z=null,he=null,oe=null,ce=null,Ee=null,ze=null,ae=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},m=new WeakMap,_=[],v=null,d=!1,p=null,S=null,A=null,b=null,E=null,T=null,g=null,M=new ke(0,0,0),D=0,R=!1,N=null,U=null,W=null,P=null,X=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,se=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec($)[1]),k=se>=1):$.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),k=se>=2);let te=null,ie={},ye=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),Q=new mt().fromArray(ye),de=new mt().fromArray(Ie);function ve(C,ee,Z,he){let oe=new Uint8Array(4),ce=i.createTexture();i.bindTexture(C,ce),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<Z;Ee++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(ee+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return ce}let Re={};Re[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(Hi),Dt(!1),st(Io),pe(i.CULL_FACE),ft(Si);function pe(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Le(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function rt(C,ee){return f[C]!==ee?(i.bindFramebuffer(C,ee),f[C]=ee,C===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ee),C===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ae(C,ee){let Z=_,he=!1;if(C){Z=m.get(ee),Z===void 0&&(Z=[],m.set(ee,Z));let oe=C.textures;if(Z.length!==oe.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Ee=oe.length;ce<Ee;ce++)Z[ce]=i.COLOR_ATTACHMENT0+ce;Z.length=oe.length,he=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,he=!0);he&&i.drawBuffers(Z)}function qe(C){return v!==C?(i.useProgram(C),v=C,!0):!1}let Ke={[Mi]:i.FUNC_ADD,[mc]:i.FUNC_SUBTRACT,[gc]:i.FUNC_REVERSE_SUBTRACT};Ke[_c]=i.MIN,Ke[xc]=i.MAX;let Ne={[yc]:i.ZERO,[vc]:i.ONE,[Sc]:i.SRC_COLOR,[Uo]:i.SRC_ALPHA,[Ac]:i.SRC_ALPHA_SATURATE,[Tc]:i.DST_COLOR,[bc]:i.DST_ALPHA,[Mc]:i.ONE_MINUS_SRC_COLOR,[Fo]:i.ONE_MINUS_SRC_ALPHA,[Ec]:i.ONE_MINUS_DST_COLOR,[wc]:i.ONE_MINUS_DST_ALPHA,[Cc]:i.CONSTANT_COLOR,[Rc]:i.ONE_MINUS_CONSTANT_COLOR,[Pc]:i.CONSTANT_ALPHA,[Ic]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(C,ee,Z,he,oe,ce,Ee,ze,ae,Ce){if(C===Si){d===!0&&(Le(i.BLEND),d=!1);return}if(d===!1&&(pe(i.BLEND),d=!0),C!==pc){if(C!==p||Ce!==R){if((S!==Mi||E!==Mi)&&(i.blendEquation(i.FUNC_ADD),S=Mi,E=Mi),Ce)switch(C){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFunc(i.ONE,i.ONE);break;case Do:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case No:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ue("WebGLState: Invalid blending: ",C);break}else switch(C){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Do:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case No:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",C);break}A=null,b=null,T=null,g=null,M.set(0,0,0),D=0,p=C,R=Ce}return}oe=oe||ee,ce=ce||Z,Ee=Ee||he,(ee!==S||oe!==E)&&(i.blendEquationSeparate(Ke[ee],Ke[oe]),S=ee,E=oe),(Z!==A||he!==b||ce!==T||Ee!==g)&&(i.blendFuncSeparate(Ne[Z],Ne[he],Ne[ce],Ne[Ee]),A=Z,b=he,T=ce,g=Ee),(ze.equals(M)===!1||ae!==D)&&(i.blendColor(ze.r,ze.g,ze.b,ae),M.copy(ze),D=ae),p=C,R=!1}function xt(C,ee){C.side===Qt?Le(i.CULL_FACE):pe(i.CULL_FACE);let Z=C.side===Kt;ee&&(Z=!Z),Dt(Z),C.blending===Zi&&C.transparent===!1?ft(Si):ft(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let he=C.stencilWrite;o.setTest(he),he&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),vt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function st(C){C!==uc?(pe(i.CULL_FACE),C!==U&&(C===Io?i.cullFace(i.BACK):C===dc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),U=C}function sn(C){C!==W&&(k&&i.lineWidth(C),W=C)}function vt(C,ee,Z){C?(pe(i.POLYGON_OFFSET_FILL),(P!==ee||X!==Z)&&(P=ee,X=Z,a.getReversed()&&(ee=-ee,Z=-Z),i.polygonOffset(ee,Z))):Le(i.POLYGON_OFFSET_FILL)}function Et(C){C?pe(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function en(C){C===void 0&&(C=i.TEXTURE0+q-1),te!==C&&(i.activeTexture(C),te=C)}function Wt(C,ee,Z){Z===void 0&&(te===null?Z=i.TEXTURE0+q-1:Z=te);let he=ie[Z];he===void 0&&(he={type:void 0,texture:void 0},ie[Z]=he),(he.type!==C||he.texture!==ee)&&(te!==Z&&(i.activeTexture(Z),te=Z),i.bindTexture(C,ee||Re[C]),he.type=C,he.texture=ee)}function L(){let C=ie[te];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Ut(){try{i.compressedTexImage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function ne(){try{i.texSubImage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function K(){try{i.texSubImage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function Ze(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function xe(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function Pe(){try{i.texStorage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function w(){try{i.texStorage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function x(){try{i.texImage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function F(){try{i.texImage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function j(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function J(C,ee){u[C]!==ee&&(i.pixelStorei(C,ee),u[C]=ee)}function Y(C){Q.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Q.copy(C))}function le(C){de.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),de.copy(C))}function G(C,ee){let Z=c.get(ee);Z===void 0&&(Z=new WeakMap,c.set(ee,Z));let he=Z.get(C);he===void 0&&(he=i.getUniformBlockIndex(ee,C.name),i.uniformBlockBinding(ee,he,he),Z.set(C,he))}function H(C,ee,Z){let oe=c.get(ee).get(C);l[oe]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,oe,Z),l[oe]=Z)}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},te=null,ie={},f={},l={},m=new WeakMap,_=[],v=null,d=!1,p=null,S=null,A=null,b=null,E=null,T=null,g=null,M=new ke(0,0,0),D=0,R=!1,N=null,U=null,W=null,P=null,X=null,Q.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Le,bindFramebuffer:rt,drawBuffers:Ae,useProgram:qe,setBlending:ft,setMaterial:xt,setFlipSided:Dt,setCullFace:st,setLineWidth:sn,setPolygonOffset:vt,setScissorTest:Et,activeTexture:en,bindTexture:Wt,unbindTexture:L,compressedTexImage2D:Ut,compressedTexImage3D:at,texImage2D:x,texImage3D:F,pixelStorei:J,getParameter:j,updateUBOMapping:G,uniformBlockBinding:H,texStorage2D:Pe,texStorage3D:w,texSubImage2D:ne,texSubImage3D:K,compressedTexSubImage2D:Ze,compressedTexSubImage3D:xe,scissor:Y,viewport:le,reset:re}}function F0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,h=new WeakMap,u=new Set,f,m=new WeakMap,_=new Set,v=new FinalizationRegistry(w=>_.delete(w)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,x){return d?new OffscreenCanvas(w,x):fs("canvas")}function S(w,x,F){let j=1,J=Pe(w);if((J.width>F||J.height>F)&&(j=F/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Y=Math.floor(j*J.width),le=Math.floor(j*J.height);f===void 0&&(f=p(Y,le));let G=x?p(Y,le):f;return G.width=Y,G.height=le,G.getContext("2d").drawImage(w,0,0,Y,le),De("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+le+")."),G}else return"data"in w&&De("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),w;return w}function A(w){return w.generateMipmaps}function b(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(w,x,F,j,J,Y=!1){if(w!==null){if(i[w]!==void 0)return i[w];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let le;j&&(le=e.get("EXT_texture_norm16"),le||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=x;if(x===i.RED&&(F===i.FLOAT&&(G=i.R32F),F===i.HALF_FLOAT&&(G=i.R16F),F===i.UNSIGNED_BYTE&&(G=i.R8),F===i.UNSIGNED_SHORT&&le&&(G=le.R16_EXT),F===i.SHORT&&le&&(G=le.R16_SNORM_EXT)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.R8UI),F===i.UNSIGNED_SHORT&&(G=i.R16UI),F===i.UNSIGNED_INT&&(G=i.R32UI),F===i.BYTE&&(G=i.R8I),F===i.SHORT&&(G=i.R16I),F===i.INT&&(G=i.R32I)),x===i.RG&&(F===i.FLOAT&&(G=i.RG32F),F===i.HALF_FLOAT&&(G=i.RG16F),F===i.UNSIGNED_BYTE&&(G=i.RG8),F===i.UNSIGNED_SHORT&&le&&(G=le.RG16_EXT),F===i.SHORT&&le&&(G=le.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RG8UI),F===i.UNSIGNED_SHORT&&(G=i.RG16UI),F===i.UNSIGNED_INT&&(G=i.RG32UI),F===i.BYTE&&(G=i.RG8I),F===i.SHORT&&(G=i.RG16I),F===i.INT&&(G=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RGB8UI),F===i.UNSIGNED_SHORT&&(G=i.RGB16UI),F===i.UNSIGNED_INT&&(G=i.RGB32UI),F===i.BYTE&&(G=i.RGB8I),F===i.SHORT&&(G=i.RGB16I),F===i.INT&&(G=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),F===i.UNSIGNED_INT&&(G=i.RGBA32UI),F===i.BYTE&&(G=i.RGBA8I),F===i.SHORT&&(G=i.RGBA16I),F===i.INT&&(G=i.RGBA32I)),x===i.RGB&&(F===i.UNSIGNED_SHORT&&le&&(G=le.RGB16_EXT),F===i.SHORT&&le&&(G=le.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),x===i.RGBA){let H=Y?ds:$e.getTransfer(J);F===i.FLOAT&&(G=i.RGBA32F),F===i.HALF_FLOAT&&(G=i.RGBA16F),F===i.UNSIGNED_BYTE&&(G=H===je?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&le&&(G=le.RGBA16_EXT),F===i.SHORT&&le&&(G=le.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function g(w,x){let F;return w?x===null||x===vn||x===wi?F=i.DEPTH24_STENCIL8:x===Sn?F=i.DEPTH32F_STENCIL8:x===Qi&&(F=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===vn||x===wi?F=i.DEPTH_COMPONENT24:x===Sn?F=i.DEPTH_COMPONENT32F:x===Qi&&(F=i.DEPTH_COMPONENT16),F}function M(w,x){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==Pt&&w.minFilter!==qt?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function D(w){let x=new WeakRef(w);n.get(w).__ref=x,_.add(x),v.register(w,x,x)}function R(w){let x=n.get(w).__ref;x!==void 0&&(_.delete(x),v.unregister(x))}function N(w){W(w.target)}function U(w){P(w.target)}function W(w){w.removeEventListener("dispose",N),R(w),q(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function P(w){w.removeEventListener("dispose",U),R(w),se(w)}function X(){for(let w of _){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?P(x):W(x))}_.clear(),u.clear()}function q(w){let x=n.get(w);if(x.__webglInit===void 0)return;let F=w.source,j=m.get(F);if(j){let J=j[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&k(w),Object.keys(j).length===0&&m.delete(F)}n.remove(w)}function k(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let F=w.source,j=m.get(F);delete j[x.__cacheKey],a.memory.textures--}function se(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=w.depthTexture;if(F&&F.renderTarget===w&&W(F),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let Y=0;Y<x.__webglFramebuffer[J].length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[J][Y]);else i.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)i.deleteFramebuffer(x.__webglFramebuffer[J]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let j=w.textures;for(let J=0,Y=j.length;J<Y;J++){let le=n.get(j[J]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(j[J])}n.remove(w)}let $=0;function te(){$=0}function ie(){return $}function ye(w){$=w}function Ie(){let w=$;return w>=s.maxTextures&&De("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,w}function Q(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function de(w,x){let F=n.get(w);if(w.isVideoTexture&&Ze(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){let j=w.image;if(j===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(F,w,x);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function ve(w,x){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){xt(F,w,x);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function Re(w,x){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){xt(F,w,x);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function pe(w,x){let F=n.get(w);if(w.version>0&&F.__version!==w.version){Dt(F,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}let Le={[Ar]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Cr]:i.MIRRORED_REPEAT},rt={[Pt]:i.NEAREST,[Nc]:i.NEAREST_MIPMAP_NEAREST,[Ls]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[na]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},Ae={[Bc]:i.NEVER,[tl]:i.ALWAYS,[zc]:i.LESS,[jo]:i.LEQUAL,[kc]:i.EQUAL,[el]:i.GEQUAL,[Hc]:i.GREATER,[Gc]:i.NOTEQUAL};function qe(w,x){if(x.type===Sn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===qt||x.magFilter===na||x.magFilter===Ls||x.magFilter===Xn||x.minFilter===qt||x.minFilter===na||x.minFilter===Ls||x.minFilter===Xn)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Le[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Le[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Le[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,rt[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,rt[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ae[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Pt||x.minFilter!==Ls&&x.minFilter!==Xn||x.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ke(w,x){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",N),D(x));let j=x.source,J=m.get(j);J===void 0&&(J={},m.set(j,J));let Y=Q(x);if(Y!==w.__cacheKey){J[Y]===void 0&&(J[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),J[Y].usedTimes++;let le=J[w.__cacheKey];le!==void 0&&(J[w.__cacheKey].usedTimes--,le.usedTimes===0&&k(x)),w.__cacheKey=Y,w.__webglTexture=J[Y].texture}return F}function Ne(w,x,F){return Math.floor(Math.floor(w/F)/x)}function ft(w,x,F,j){let Y=w.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,F,j,x.data);else{Y.sort((C,ee)=>C.start-ee.start);let le=0;for(let C=1;C<Y.length;C++){let ee=Y[le],Z=Y[C],he=ee.start+ee.count,oe=Ne(Z.start,x.width,4),ce=Ne(ee.start,x.width,4);Z.start<=he+1&&oe===ce&&Ne(Z.start+Z.count-1,x.width,4)===oe?ee.count=Math.max(ee.count,Z.start+Z.count-ee.start):(++le,Y[le]=Z)}Y.length=le+1;let G=t.getParameter(i.UNPACK_ROW_LENGTH),H=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let C=0,ee=Y.length;C<ee;C++){let Z=Y[C],he=Math.floor(Z.start/4),oe=Math.ceil(Z.count/4),ce=he%x.width,Ee=Math.floor(he/x.width),ze=oe,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,ce,Ee,ze,ae,F,j,x.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,G),t.pixelStorei(i.UNPACK_SKIP_PIXELS,H),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function xt(w,x,F){let j=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=i.TEXTURE_3D);let J=Ke(w,x),Y=x.source;t.bindTexture(j,w.__webglTexture,i.TEXTURE0+F);let le=n.get(Y);if(Y.version!==le.__version||J===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ae=$e.getPrimaries($e.workingColorSpace),Ce=x.colorSpace===Yn?null:$e.getPrimaries(x.colorSpace),Be=x.colorSpace===Yn||ae===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let H=S(x.image,!1,s.maxTextureSize);H=xe(x,H);let re=r.convert(x.format,x.colorSpace),C=r.convert(x.type),ee=T(x.internalFormat,re,C,x.normalized,x.colorSpace,x.isVideoTexture);qe(j,x);let Z,he=x.mipmaps,oe=x.isVideoTexture!==!0,ce=le.__version===void 0||J===!0,Ee=Y.dataReady,ze=M(x,H);if(x.isDepthTexture)ee=g(x.format===$n,x.type),ce&&(oe?t.texStorage2D(i.TEXTURE_2D,1,ee,H.width,H.height):t.texImage2D(i.TEXTURE_2D,0,ee,H.width,H.height,0,re,C,null));else if(x.isDataTexture)if(he.length>0){oe&&ce&&t.texStorage2D(i.TEXTURE_2D,ze,ee,he[0].width,he[0].height);for(let ae=0,Ce=he.length;ae<Ce;ae++)Z=he[ae],oe?Ee&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,re,C,Z.data):t.texImage2D(i.TEXTURE_2D,ae,ee,Z.width,Z.height,0,re,C,Z.data);x.generateMipmaps=!1}else oe?(ce&&t.texStorage2D(i.TEXTURE_2D,ze,ee,H.width,H.height),Ee&&ft(x,H,re,C)):t.texImage2D(i.TEXTURE_2D,0,ee,H.width,H.height,0,re,C,H.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){oe&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,ee,he[0].width,he[0].height,H.depth);for(let ae=0,Ce=he.length;ae<Ce;ae++)if(Z=he[ae],x.format!==bn)if(re!==null)if(oe){if(Ee)if(x.layerUpdates.size>0){let Be=ll(Z.width,Z.height,x.format,x.type);for(let me of x.layerUpdates){let nt=Z.data.subarray(me*Be/Z.data.BYTES_PER_ELEMENT,(me+1)*Be/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,me,Z.width,Z.height,1,re,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,H.depth,re,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,ee,Z.width,Z.height,H.depth,0,Z.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,H.depth,re,C,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,ee,Z.width,Z.height,H.depth,0,re,C,Z.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{oe&&ce&&t.texStorage2D(i.TEXTURE_2D,ze,ee,he[0].width,he[0].height);for(let ae=0,Ce=he.length;ae<Ce;ae++)Z=he[ae],x.format!==bn?re!==null?oe?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,re,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,ee,Z.width,Z.height,0,Z.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Ee&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,re,C,Z.data):t.texImage2D(i.TEXTURE_2D,ae,ee,Z.width,Z.height,0,re,C,Z.data)}else if(x.isDataArrayTexture)if(oe){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,ee,H.width,H.height,H.depth),Ee)if(x.layerUpdates.size>0){let ae=ll(H.width,H.height,x.format,x.type);for(let Ce of x.layerUpdates){let Be=H.data.subarray(Ce*ae/H.data.BYTES_PER_ELEMENT,(Ce+1)*ae/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ce,H.width,H.height,1,re,C,Be)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,re,C,H.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,H.width,H.height,H.depth,0,re,C,H.data);else if(x.isData3DTexture)oe?(ce&&t.texStorage3D(i.TEXTURE_3D,ze,ee,H.width,H.height,H.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,re,C,H.data)):t.texImage3D(i.TEXTURE_3D,0,ee,H.width,H.height,H.depth,0,re,C,H.data);else if(x.isFramebufferTexture){if(ce)if(oe)t.texStorage2D(i.TEXTURE_2D,ze,ee,H.width,H.height);else{let ae=H.width,Ce=H.height;for(let Be=0;Be<ze;Be++)t.texImage2D(i.TEXTURE_2D,Be,ee,ae,Ce,0,re,C,null),ae>>=1,Ce>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let ae=i.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),H.parentNode!==ae){ae.appendChild(H),u.add(x),ae.onpaint=Ce=>{let Be=Ce.changedElements;for(let me of u)Be.includes(me.image)&&(me.needsUpdate=!0)},ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,H);else{let Be=i.RGBA,me=i.RGBA,nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Be,me,nt,H)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(oe&&ce){let ae=Pe(he[0]);t.texStorage2D(i.TEXTURE_2D,ze,ee,ae.width,ae.height)}for(let ae=0,Ce=he.length;ae<Ce;ae++)Z=he[ae],oe?Ee&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,re,C,Z):t.texImage2D(i.TEXTURE_2D,ae,ee,re,C,Z);x.generateMipmaps=!1}else if(oe){if(ce){let ae=Pe(H);t.texStorage2D(i.TEXTURE_2D,ze,ee,ae.width,ae.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,C,H)}else t.texImage2D(i.TEXTURE_2D,0,ee,re,C,H);A(x)&&x.mipmapsAutoUpdate===!0&&b(j),le.__version=Y.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Dt(w,x,F){if(x.image.length!==6)return;let j=Ke(w,x),J=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+F);let Y=n.get(J);if(J.version!==Y.__version||j===!0){t.activeTexture(i.TEXTURE0+F);let le=$e.getPrimaries($e.workingColorSpace),G=x.colorSpace===Yn?null:$e.getPrimaries(x.colorSpace),H=x.colorSpace===Yn||le===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let re=x.isCompressedTexture||x.image[0].isCompressedTexture,C=x.image[0]&&x.image[0].isDataTexture,ee=[];for(let me=0;me<6;me++)!re&&!C?ee[me]=S(x.image[me],!0,s.maxCubemapSize):ee[me]=C?x.image[me].image:x.image[me],ee[me]=xe(x,ee[me]);let Z=ee[0],he=r.convert(x.format,x.colorSpace),oe=r.convert(x.type),ce=T(x.internalFormat,he,oe,x.normalized,x.colorSpace),Ee=x.isVideoTexture!==!0,ze=Y.__version===void 0||j===!0,ae=J.dataReady,Ce=M(x,Z);qe(i.TEXTURE_CUBE_MAP,x);let Be;if(x.isDepthTexture){if(ce=g(x.format===$n,x.type),ze)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ce,Z.width,Z.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ce,Z.width,Z.height,0,he,oe,null)}else if(re){Ee&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ce,Z.width,Z.height);for(let me=0;me<6;me++){Be=ee[me].mipmaps;for(let nt=0;nt<Be.length;nt++){let At=Be[nt];x.format!==bn?he!==null?Ee?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt,0,0,At.width,At.height,he,At.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt,ce,At.width,At.height,0,At.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt,0,0,At.width,At.height,he,oe,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt,ce,At.width,At.height,0,he,oe,At.data)}}}else{if(Be=x.mipmaps,Ee&&ze){Be.length>0&&Ce++;let me=Pe(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ce,me.width,me.height)}for(let me=0;me<6;me++)if(C){Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ee[me].width,ee[me].height,he,oe,ee[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ce,ee[me].width,ee[me].height,0,he,oe,ee[me].data);for(let nt=0;nt<Be.length;nt++){let Jn=Be[nt].image[me].image;Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt+1,0,0,Jn.width,Jn.height,he,oe,Jn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt+1,ce,Jn.width,Jn.height,0,he,oe,Jn.data)}}else{Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,he,oe,ee[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ce,he,oe,ee[me]);for(let nt=0;nt<Be.length;nt++){let At=Be[nt];Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt+1,0,0,he,oe,At.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt+1,ce,he,oe,At.image[me])}}}A(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Y.__version=J.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function st(w,x,F,j,J,Y){let le=r.convert(F.format,F.colorSpace),G=r.convert(F.type),H=T(F.internalFormat,le,G,F.normalized,F.colorSpace),re=n.get(x),C=n.get(F);if(C.__renderTarget=x,!re.__hasExternalTextures){let ee=Math.max(1,x.width>>Y),Z=Math.max(1,x.height>>Y);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,Y,H,ee,Z,x.depth,0,le,G,null):t.texImage2D(J,Y,H,ee,Z,0,le,G,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),K(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,J,C.__webglTexture,0,ne(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,J,C.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function sn(w,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let j=x.depthTexture,J=j&&j.isDepthTexture?j.type:null,Y=g(x.stencilBuffer,J),le=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;K(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(x),Y,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(x),Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,w)}else{let j=x.textures;for(let J=0;J<j.length;J++){let Y=j[J],le=r.convert(Y.format,Y.colorSpace),G=r.convert(Y.type),H=T(Y.internalFormat,le,G,Y.normalized,Y.colorSpace);K(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(x),H,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(x),H,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,H,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(w,x,F){let j=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(x.depthTexture);J.__renderTarget=x;let Y=j?x.depthTexture.image[0]:x.depthTexture.image;(!J.__webglTexture||Y.width!==x.width||Y.height!==x.height)&&(Y.width=x.width,Y.height=x.height,x.depthTexture.needsUpdate=!0),j?pe(x.depthTexture,0):de(x.depthTexture,0);let le=J.__webglTexture,G=ne(x),H=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,re=x.depthTexture.format===$n?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Hn)K(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,H,le,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,re,H,le,0);else if(x.depthTexture.format===$n)K(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,H,le,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,re,H,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(w){let x=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let j=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=j}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let j=0;j<6;j++)vt(x.__webglFramebuffer[j],w,j);else w.texture.mipmaps.length>0?vt(x.__webglFramebuffer[0],w,0):vt(x.__webglFramebuffer,w,0);else if(F){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=i.createRenderbuffer(),sn(x.__webglDepthbuffer[j],w,!1);else{let J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),sn(x.__webglDepthbuffer,w,!1);else{let J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function en(w,x,F){let j=n.get(w);x!==void 0&&st(j.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Et(w)}function Wt(w){let x=w.texture,F=n.get(w),j=n.get(x);w.addEventListener("dispose",U),D(w);let J=w.textures,Y=w.isWebGLCubeRenderTarget===!0,le=J.length>1;if(le||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=x.version,a.memory.textures++),Y){F.__webglFramebuffer=[];for(let G=0;G<6;G++)if(x.mipmaps.length>0){F.__webglFramebuffer[G]=[];for(let H=0;H<x.mipmaps.length;H++)F.__webglFramebuffer[G][H]=i.createFramebuffer()}else F.__webglFramebuffer[G]=i.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let G=0;G<x.mipmaps.length;G++)F.__webglFramebuffer[G]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(le)for(let G=0,H=J.length;G<H;G++){let re=n.get(J[G]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&K(w)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let G=0;G<J.length;G++){let H=J[G];F.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[G]);let re=r.convert(H.format,H.colorSpace),C=r.convert(H.type),ee=T(H.internalFormat,re,C,H.normalized,H.colorSpace,w.isXRRenderTarget===!0),Z=ne(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,ee,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,F.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),sn(F.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),qe(i.TEXTURE_CUBE_MAP,x);for(let G=0;G<6;G++)if(x.mipmaps.length>0)for(let H=0;H<x.mipmaps.length;H++)st(F.__webglFramebuffer[G][H],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,H);else st(F.__webglFramebuffer[G],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);A(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(le){for(let G=0,H=J.length;G<H;G++){let re=J[G],C=n.get(re),ee=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ee=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,C.__webglTexture),qe(ee,re),st(F.__webglFramebuffer,w,re,i.COLOR_ATTACHMENT0+G,ee,0),A(re)&&b(ee)}t.unbindTexture()}else{let G=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(G=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,j.__webglTexture),qe(G,x),x.mipmaps.length>0)for(let H=0;H<x.mipmaps.length;H++)st(F.__webglFramebuffer[H],w,x,i.COLOR_ATTACHMENT0,G,H);else st(F.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,G,0);A(x)?b(G):x.mipmaps.length>0&&i.texParameteri(G,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Et(w)}function L(w){let x=w.textures;for(let F=0,j=x.length;F<j;F++){let J=x[F];if(A(J)&&J.mipmapsAutoUpdate===!0){let Y=E(w),le=n.get(J).__webglTexture;t.bindTexture(Y,le),b(Y),t.unbindTexture()}}}let Ut=[];function at(w){if(w.samples>0){if(K(w)===!1){let x=w.textures,F=w.width,j=w.height,J=i.COLOR_BUFFER_BIT,Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(w),G=x.length>1;if(G)for(let re=0;re<x.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let re=0;re<x.length;re++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[re]);let C=n.get(x[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,F,j,0,0,F,j,J,i.NEAREST),l===!0&&(Ut.length=0,Ut.push(i.COLOR_ATTACHMENT0+re),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Ut.push(Y),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let re=0;re<x.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,le.__webglColorRenderbuffer[re]);let C=n.get(x[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ne(w){return Math.min(s.maxSamples,w.samples)}function K(w){let x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ze(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function xe(w,x){let F=w.colorSpace,j=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==us&&F!==Yn&&($e.getTransfer(F)===je?(j!==bn||J!==nn)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",F)),x}function Pe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=te,this.getTextureUnits=ie,this.setTextureUnits=ye,this.setTexture2D=de,this.setTexture2DArray=ve,this.setTexture3D=Re,this.setTextureCube=pe,this.rebindTextures=en,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=st,this.useMultisampledRTT=K,this.dispose=X}function O0(i,e){function t(n,s=Yn){let r,a=$e.getTransfer(s);if(n===nn)return i.UNSIGNED_BYTE;if(n===sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ra)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$o)return i.BYTE;if(n===Yo)return i.SHORT;if(n===Qi)return i.UNSIGNED_SHORT;if(n===ia)return i.INT;if(n===vn)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===Zo)return i.ALPHA;if(n===Ko)return i.RGB;if(n===bn)return i.RGBA;if(n===Hn)return i.DEPTH_COMPONENT;if(n===$n)return i.DEPTH_STENCIL;if(n===Qo)return i.RED;if(n===aa)return i.RED_INTEGER;if(n===hi)return i.RG;if(n===oa)return i.RG_INTEGER;if(n===la)return i.RGBA_INTEGER;if(n===Ds||n===Ns||n===Us||n===Fs)if(a===je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ns)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ca||n===ha||n===ua||n===da)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fa||n===pa||n===ma||n===ga||n===_a||n===Os||n===xa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fa||n===pa)return a===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ma)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ga)return r.COMPRESSED_R11_EAC;if(n===_a)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Os)return r.COMPRESSED_RG11_EAC;if(n===xa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ya||n===va||n===Sa||n===Ma||n===ba||n===wa||n===Ta||n===Ea||n===Aa||n===Ca||n===Ra||n===Pa||n===Ia||n===La)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ya)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===va)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ma)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ba)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ta)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ea)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Aa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ca)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ra)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ia)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===La)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Da||n===Na||n===Ua)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Da)return a===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fa||n===Oa||n===Bs||n===Ba)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var B0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z0=`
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

}`,Ml=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rn({vertexShader:B0,fragmentShader:z0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bl=class extends An{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,_=null,v=typeof XRWebGLBinding<"u",d=new Ml,p={},S=t.getContextAttributes(),A=null,b=null,E=[],T=[],g=new Ve,M=null,D=null,R=new Yt;R.viewport=new mt;let N=new Yt;N.viewport=new mt;let U=[R,N],W=new Qr,P=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let de=E[Q];return de===void 0&&(de=new Xi,E[Q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Q){let de=E[Q];return de===void 0&&(de=new Xi,E[Q]=de),de.getGripSpace()},this.getHand=function(Q){let de=E[Q];return de===void 0&&(de=new Xi,E[Q]=de),de.getHandSpace()};function q(Q){let de=T.indexOf(Q.inputSource);if(de===-1)return;let ve=E[de];ve!==void 0&&(ve.update(Q.inputSource,Q.frame,c||a),ve.dispatchEvent({type:Q.type,data:Q.inputSource}))}function k(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",se);for(let Q=0;Q<E.length;Q++){let de=T[Q];de!==null&&(T[Q]=null,E[Q].disconnect(de))}P=null,X=null,d.reset();for(let Q in p)delete p[Q];if(e.setRenderTarget(A),m=null,f=null,u=null,s=null,b=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),D!==null){let Q=D.camera;Q.fov=D.fov,Q.zoom=D.zoom,Q.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",k),s.addEventListener("inputsourceschange",se),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Re=null,pe=null;S.depth&&(pe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=S.stencil?$n:Hn,Re=S.stencil?wi:vn);let Le={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new ln(f.textureWidth,f.textureHeight,{format:bn,type:nn,depthTexture:new Vn(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ve={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new ln(m.framebufferWidth,m.framebufferHeight,{format:bn,type:nn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function se(Q){for(let de=0;de<Q.removed.length;de++){let ve=Q.removed[de],Re=T.indexOf(ve);Re>=0&&(T[Re]=null,E[Re].disconnect(ve))}for(let de=0;de<Q.added.length;de++){let ve=Q.added[de],Re=T.indexOf(ve);if(Re===-1){for(let Le=0;Le<E.length;Le++)if(Le>=T.length){T.push(ve),Re=Le;break}else if(T[Le]===null){T[Le]=ve,Re=Le;break}if(Re===-1)break}let pe=E[Re];pe&&pe.connect(ve)}}function $(Q,de){de===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(de.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let de=Q.near,ve=Q.far;d.texture!==null&&(d.depthNear>0&&(de=d.depthNear),d.depthFar>0&&(ve=d.depthFar)),W.near=N.near=R.near=de,W.far=N.far=R.far=ve,(P!==W.near||X!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),P=W.near,X=W.far),W.layers.mask=Q.layers.mask|6,R.layers.mask=W.layers.mask&-5,N.layers.mask=W.layers.mask&-3;let Re=Q.parent,pe=W.cameras;$(W,Re);for(let Le=0;Le<pe.length;Le++)$(pe[Le],Re);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Q.isPerspectiveCamera&&(D={camera:Q,fov:Q.fov,zoom:Q.zoom}),te(Q,W,Re)};function te(Q,de,ve){ve===null?Q.matrix.copy(de.matrixWorld):(Q.matrix.copy(ve.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(de.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Pr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(W)},this.getCameraTexture=function(Q){return p[Q]};let ie=null;function ye(Q,de){if(h=de.getViewerPose(c||a),_=de,h!==null){let ve=h.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let Re=!1;ve.length!==W.cameras.length&&(W.cameras.length=0,Re=!0);for(let Ae=0;Ae<ve.length;Ae++){let qe=ve[Ae],Ke=null;if(m!==null)Ke=m.getViewport(qe);else{let ft=u.getViewSubImage(f,qe);Ke=ft.viewport,Ae===0&&(e.setRenderTargetTextures(b,ft.colorTexture,ft.depthStencilTexture),e.setRenderTarget(b))}let Ne=U[Ae];Ne===void 0&&(Ne=new Yt,Ne.layers.enable(Ae),Ne.viewport=new mt,U[Ae]=Ne),Ne.matrix.fromArray(qe.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(qe.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Ae===0&&(W.matrix.copy(Ne.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Re===!0&&W.cameras.push(Ne)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ae=u.getDepthInformation(ve[0]);Ae&&Ae.isValid&&Ae.texture&&d.init(Ae,s.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Ae=0;Ae<ve.length;Ae++){let qe=ve[Ae].camera;if(qe){let Ke=p[qe];Ke||(Ke=new bs,p[qe]=Ke);let Ne=u.getCameraImage(qe);Ke.sourceTexture=Ne}}}}for(let ve=0;ve<E.length;ve++){let Re=T[ve],pe=E[ve];Re!==null&&pe!==void 0&&pe.update(Re,de,c||a)}ie&&ie(Q,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),_=null}let Ie=new vh;Ie.setAnimationLoop(ye),this.setAnimationLoop=function(Q){ie=Q},this.dispose=function(){}}},k0=new pt,Ph=new Fe;Ph.set(-1,0,0,0,1,0,0,0,1);function H0(i,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,rl(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,S,A,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),u(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),f(d,p),p.isMeshPhysicalMaterial&&m(d,p,b)):p.isMeshMatcapMaterial?(r(d,p),_(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),v(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,S,A):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Kt&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Kt&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let S=e.get(p),A=S.envMap,b=S.envMapRotation;A&&(d.envMap.value=A,d.envMapRotation.value.setFromMatrix4(k0.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Ph),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,S,A){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*S,d.scale.value=A*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function u(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,S){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=S.texture,d.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,p){p.matcap&&(d.matcap.value=p.matcap)}function v(d,p){let S=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(S.matrixWorld),d.nearDistance.value=S.shadow.camera.near,d.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G0(i,e,t,n){let s={},r={};function a(S,A){let b=A.program;n.uniformBlockBinding(S,b,s[S.id])}function o(S,A){let b=s[S.id];b===void 0&&(_(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",d));let E=A.program;n.updateUBOMapping(S,E);let T=e.render.frame;r[S.id]!==T&&(c(S),r[S.id]=T)}function l(S){let A=i.createBuffer(),b=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(S){let A=s[S.id],b=S.uniforms,E=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,g=b.length;T<g;T++){let M=b[T];if(Array.isArray(M))for(let D=0,R=M.length;D<R;D++)h(M[D],T,D,E);else h(M,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,A,b,E){if(f(S,A,b,E)===!0){let T=S.__offset,g=S.value;if(Array.isArray(g)){let M=0;for(let D=0;D<g.length;D++){let R=g[D],N=v(R,!0);u(R,S.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,S.__data)}}function u(S,A,b){typeof S=="number"||typeof S=="boolean"?A[b]=S:S.isMatrix3?(A[b]=S.elements[0],A[b+1]=S.elements[1],A[b+2]=S.elements[2],A[b+3]=0,A[b+4]=S.elements[3],A[b+5]=S.elements[4],A[b+6]=S.elements[5],A[b+7]=0,A[b+8]=S.elements[6],A[b+9]=S.elements[7],A[b+10]=S.elements[8],A[b+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-b),b):S.toArray(A,b)}function f(S,A,b,E){let T=S.value,g=A+"_"+b;if(Array.isArray(T)){E[g]===void 0&&(E[g]=[]);let M=E[g],D=!1;for(let R=0;R<T.length;R++)m(T[R],M,R)===!0&&(D=!0);return D}return m(T,E,g)}function m(S,A,b){if(A[b]===void 0)return typeof S=="number"||typeof S=="boolean"?A[b]=S:ArrayBuffer.isView(S)?A[b]=S.slice():A[b]=S.clone(),!0;{let E=A[b];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return A[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(E.equals(S)===!1)return E.copy(S),!0}}return!1}function _(S){let A=S.uniforms,b=0,E=16;for(let g=0,M=A.length;g<M;g++){let D=Array.isArray(A[g])?A[g]:[A[g]];for(let R=0,N=D.length;R<N;R++){let U=D[R],W=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(A[g])||Array.isArray(U.value),X=b;for(let k=0,se=W.length;k<se;k++){let $=W[k],te=v($,P),ie=b%E,ye=ie%te.boundary,Ie=ie+ye;b+=ye,Ie!==0&&E-Ie<te.storage&&(b+=E-Ie),k===0&&(X=b),b+=te.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((b-X)/Float32Array.BYTES_PER_ELEMENT),U.__offset=X}}let T=b%E;return T>0&&(b+=E-T),S.__size=b,S.__cache={},this}function v(S,A){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):De("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function d(S){let A=S.target;A.removeEventListener("dispose",d),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}var V0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),In=null;function W0(){return In===null&&(In=new Fr(V0,16,16,hi,Mn),In.name="DFG_LUT",In.minFilter=qt,In.magFilter=qt,In.wrapS=Tn,In.wrapT=Tn,In.generateMipmaps=!1,In.needsUpdate=!0),In}var Va=class{constructor(e={}){let{canvas:t=Wc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:m=nn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let v=m,d=new Set([la,oa,aa]),p=new Set([nn,vn,Qi,wi,sa,ra]),S=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},E=null,T=null,g=[],M=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,U=null,W=null,P=null,X=null;this._outputColorSpace=$t;let q=0,k=0,se=null,$=-1,te=null,ie=new mt,ye=new mt,Ie=null,Q=new ke(0),de=0,ve=t.width,Re=t.height,pe=1,Le=null,rt=null,Ae=new mt(0,0,ve,Re),qe=new mt(0,0,ve,Re),Ke=!1,Ne=new ri,ft=new Or,xt=!1,Dt=!1,st=new pt,sn=new B,vt=new mt,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},en=!1;function Wt(){return se===null?pe:1}let L=n;function Ut(y,I){return t.getContext(y,I)}let at,ne,K,Ze,xe,Pe,w,x,F,j,J,Y,le,G,H,re,C,ee,Z,he,oe,ce,Ee;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",me,!1),L===null){let I="webgl2";if(L=Ut(I,y),L===null)throw Ut(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(y){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ue("WebGLRenderer: "+y.message),y}function ze(){at=new tm(L),at.init(),oe=new O0(L,at),ne=new Wp(L,at,e,oe),K=new U0(L,at),ne.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),W=L.createFramebuffer(),P=L.createFramebuffer(),X=L.createFramebuffer(),Ze=new sm(L),xe=new S0,Pe=new F0(L,at,K,xe,ne,oe,Ze),w=new em(R),x=new rd(L),ce=new Gp(L,x),F=new nm(L,x,Ze,ce),j=new am(L,F,x,ce,Ze),ee=new rm(L,ne,Pe),H=new Xp(xe),J=new v0(R,w,at,ne,ce,H),Y=new H0(R,xe),le=new b0,G=new R0(at),C=new Hp(R,w,K,j,_,l),re=new N0(R,j,ne),Ee=new G0(L,Ze,ne,K),Z=new Vp(L,at,Ze),he=new im(L,at,Ze),Ze.programs=J.programs,R.capabilities=ne,R.extensions=at,R.properties=xe,R.renderLists=le,R.shadowMap=re,R.state=K,R.info=Ze}v!==nn&&(D=new lm(v,t.width,t.height,o,s,r));let ae=new bl(R,L);this.xr=ae,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let y=at.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=at.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(y){y!==void 0&&(pe=y,this.setSize(ve,Re,!1))},this.getSize=function(y){return y.set(ve,Re)},this.setSize=function(y,I,V=!0){if(ae.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=y,Re=I,t.width=Math.floor(y*pe),t.height=Math.floor(I*pe),V===!0&&(t.style.width=y+"px",t.style.height=I+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(ve*pe,Re*pe).floor()},this.setDrawingBufferSize=function(y,I,V){ve=y,Re=I,pe=V,t.width=Math.floor(y*V),t.height=Math.floor(I*V),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(v===nn){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ie)},this.getViewport=function(y){return y.copy(Ae)},this.setViewport=function(y,I,V,O){y.isVector4?Ae.set(y.x,y.y,y.z,y.w):Ae.set(y,I,V,O),K.viewport(ie.copy(Ae).multiplyScalar(Wt()).round())},this.getScissor=function(y){return y.copy(qe)},this.setScissor=function(y,I,V,O){y.isVector4?qe.set(y.x,y.y,y.z,y.w):qe.set(y,I,V,O),K.scissor(ye.copy(qe).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(y){K.setScissorTest(Ke=y)},this.setOpaqueSort=function(y){Le=y},this.setTransparentSort=function(y){rt=y},this.getClearColor=function(y){return y.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,V=!0){let O=0;if(y){let z=!1;if(se!==null){let fe=se.texture.format;z=d.has(fe)}if(z){let fe=se.texture.type,Me=p.has(fe),ue=C.getClearColor(),_e=C.getClearAlpha(),Te=ue.r,Oe=ue.g,We=ue.b;Me?(S[0]=Te,S[1]=Oe,S[2]=We,S[3]=_e,L.clearBufferuiv(L.COLOR,0,S)):(A[0]=Te,A[1]=Oe,A[2]=We,A[3]=_e,L.clearBufferiv(L.COLOR,0,A))}else O|=L.COLOR_BUFFER_BIT}I&&(O|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),U=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",me,!1),C.dispose(),le.dispose(),G.dispose(),Pe.dispose(),xe.dispose(),w.dispose(),j.dispose(),F.dispose(),ce.dispose(),Ee.dispose(),J.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Ll),ae.removeEventListener("sessionend",Dl),ui.stop()};function Ce(y){y.preventDefault(),il("WebGLRenderer: Context Lost."),N=!0}function Be(){il("WebGLRenderer: Context Restored."),N=!1;let y=Ze.autoReset,I=re.enabled,V=re.autoUpdate,O=re.needsUpdate,z=re.type;ze(),Ze.autoReset=y,re.enabled=I,re.autoUpdate=V,re.needsUpdate=O,re.type=z}function me(y){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function nt(y){let I=y.target;I.removeEventListener("dispose",nt),At(I)}function At(y){Jn(y),xe.remove(y)}function Jn(y){let I=xe.get(y).programs;I!==void 0&&(I.forEach(function(V){J.releaseProgram(V)}),y.isShaderMaterial&&J.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,V,O,z,fe){I===null&&(I=Et);let Me=z.isMesh&&z.matrixWorld.determinantAffine()<0,ue=xu(y,I,V,O,z);K.setMaterial(O,Me);let _e=V.index,Te=1;if(O.wireframe===!0){if(_e=F.getWireframeAttribute(V),_e===void 0)return;Te=2}let Oe=V.drawRange,We=V.attributes.position,be=Oe.start*Te,Xe=(Oe.start+Oe.count)*Te;fe!==null&&(be=Math.max(be,fe.start*Te),Xe=Math.min(Xe,(fe.start+fe.count)*Te)),_e!==null?(be=Math.max(be,0),Xe=Math.min(Xe,_e.count)):We!=null&&(be=Math.max(be,0),Xe=Math.min(Xe,We.count));let St=Xe-be;if(St<0||St===1/0)return;ce.setup(z,O,ue,V,_e);let ct,ot=Z;if(_e!==null&&(ct=x.get(_e),ot=he,ot.setIndex(ct)),z.isMesh)O.wireframe===!0?(K.setLineWidth(O.wireframeLinewidth*Wt()),ot.setMode(L.LINES)):ot.setMode(L.TRIANGLES);else if(z.isLine){let Ft=O.linewidth;Ft===void 0&&(Ft=1),K.setLineWidth(Ft*Wt()),z.isLineSegments?ot.setMode(L.LINES):z.isLineLoop?ot.setMode(L.LINE_LOOP):ot.setMode(L.LINE_STRIP)}else z.isPoints?ot.setMode(L.POINTS):z.isSprite&&ot.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(at.get("WEBGL_multi_draw"))ot.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ft=z._multiDrawStarts,we=z._multiDrawCounts,Xt=z._multiDrawCount,Qe=_e?x.get(_e).bytesPerElement:1,di=xe.get(O).currentProgram.getUniforms();for(let Ot=0;Ot<Xt;Ot++)di.setValue(L,"_gl_DrawID",Ot),ot.render(Ft[Ot]/Qe,we[Ot])}else if(z.isInstancedMesh)ot.renderInstances(be,St,z.count);else if(V.isInstancedBufferGeometry){let Ft=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,we=Math.min(V.instanceCount,Ft);ot.renderInstances(be,St,we)}else ot.render(be,St)};function Il(y,I,V,O){U!==null&&y.isNodeMaterial&&U.setObject(O,y),xt===!0&&H.setState(y,V,!1),y.transparent===!0&&y.side===Qt&&y.forceSinglePass===!1?(y.side=Kt,y.needsUpdate=!0,ss(y,I,O),y.side=ci,y.needsUpdate=!0,ss(y,I,O),y.side=Qt):ss(y,I,O)}this.compile=function(y,I,V=null){V===null&&(V=y),U!==null&&U.renderStart(y,I,V),T=G.get(V),T.init(I),M.push(T),V.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),y!==V&&y.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Dt=this.localClippingEnabled,xt=H.init(this.clippingPlanes,Dt),xt===!0&&H.setGlobalState(this.clippingPlanes,I),U!==null&&re.render(T.state.shadowsArray,V,I);let O=new Set;return y.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let fe=z.material;if(fe)if(Array.isArray(fe))for(let Me=0;Me<fe.length;Me++){let ue=fe[Me];Il(ue,V,I,z),O.add(ue)}else Il(fe,V,I,z),O.add(fe)}),T=M.pop(),U!==null&&U.renderEnd(),O},this.compileAsync=function(y,I,V=null){let O=this.compile(y,I,V);return new Promise(z=>{function fe(){if(O.forEach(function(Me){let _e=xe.get(Me).currentProgram;(_e===void 0||_e.isReady())&&O.delete(Me)}),O.size===0){z(y);return}setTimeout(fe,10)}at.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let ja=null;function gu(y){ja&&ja(y)}function Ll(){ui.stop()}function Dl(){ui.start()}let ui=new vh;ui.setAnimationLoop(gu),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(y){ja=y,ae.setAnimationLoop(y),y===null?ui.stop():ui.start()},ae.addEventListener("sessionstart",Ll),ae.addEventListener("sessionend",Dl),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(y,I);let V=ae.enabled===!0&&ae.isPresenting===!0,O=D!==null&&(se===null||V)&&D.begin(R,se);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(I),I=ae.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,I,se),T=G.get(y,M.length),T.init(I),T.state.textureUnits=Pe.getTextureUnits(),M.push(T),st.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?ft.setFromArrayCamera(I):Ne.setFromProjectionMatrix(st,pn,I.reversedDepth),Dt=this.localClippingEnabled,xt=H.init(this.clippingPlanes,Dt),E=le.get(y,g.length),E.init(),g.push(E),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Me=R.xr.getDepthSensingMesh();Me!==null&&eo(Me,I,-1/0,R.sortObjects)}eo(y,I,0,R.sortObjects),E.finish(),U!==null&&U.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(Le,rt),en=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,en&&C.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),xt===!0&&H.beginShadows();let z=T.state.shadowsArray;if(re.render(z,y,I),xt===!0&&H.endShadows(),(O&&D.hasRenderPass())===!1){let Me=E.opaque,ue=E.transmissive;if(T.setupLights(),I.isArrayCamera){let _e=I.cameras;if(ue.length>0)for(let Te=0,Oe=_e.length;Te<Oe;Te++){let We=_e[Te];Ul(Me,ue,y,We)}en&&C.render(y);for(let Te=0,Oe=_e.length;Te<Oe;Te++){let We=_e[Te];Nl(E,y,We,We.viewport)}}else ue.length>0&&Ul(Me,ue,y,I),en&&C.render(y),Nl(E,y,I)}se!==null&&k===0&&(Pe.updateMultisampleRenderTarget(se),Pe.updateRenderTargetMipmap(se)),O&&D.end(R),y.isScene===!0&&y.onAfterRender(R,y,I),ce.resetDefaultState(),$=-1,te=null,M.pop(),M.length>0?(T=M[M.length-1],Pe.setTextureUnits(T.state.textureUnits),xt===!0&&H.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,U!==null&&U.renderEnd()};function eo(y,I,V,O){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let Me=I.isArrayCamera?ft:Ne;if(!y.frustumCulled||y.intersectsFrustum(Me)){O&&vt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(st);let ue=j.update(y),_e=y.material;_e.visible&&E.push(y,ue,_e,V,vt.z,null,I)}}else if(y.isMesh||y.isLine||y.isPoints){let Me=I.isArrayCamera?ft:Ne;if(!y.frustumCulled||y.intersectsFrustum(Me)){let ue=j.update(y),_e=y.material;if(O&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),vt.copy(y.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),vt.copy(ue.boundingSphere.center)),vt.applyMatrix4(y.matrixWorld).applyMatrix4(st)),Array.isArray(_e)){let Te=ue.groups;for(let Oe=0,We=Te.length;Oe<We;Oe++){let be=Te[Oe],Xe=_e[be.materialIndex];Xe&&Xe.visible&&E.push(y,ue,Xe,V,vt.z,be,I)}}else _e.visible&&E.push(y,ue,_e,V,vt.z,null,I)}}}let fe=y.children;for(let Me=0,ue=fe.length;Me<ue;Me++)eo(fe[Me],I,V,O)}function Nl(y,I,V,O){let{opaque:z,transmissive:fe,transparent:Me}=y;T.setupLightsView(V),xt===!0&&H.setGlobalState(R.clippingPlanes,V),O&&K.viewport(ie.copy(O)),z.length>0&&Zs(z,I,V),fe.length>0&&Zs(fe,I,V),Me.length>0&&Zs(Me,I,V),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Ul(y,I,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[O.id]===void 0){let be=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[O.id]=new ln(1,1,{generateMipmaps:!0,type:be?Mn:nn,minFilter:Xn,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let fe=T.state.transmissionRenderTarget[O.id],Me=O.viewport||ie;fe.setSize(Me.z*R.transmissionResolutionScale,Me.w*R.transmissionResolutionScale);let ue=R.getRenderTarget(),_e=R.getActiveCubeFace(),Te=R.getActiveMipmapLevel();R.setRenderTarget(fe),R.getClearColor(Q),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),en&&C.render(V);let Oe=R.toneMapping;R.toneMapping=Pn;let We=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),T.setupLightsView(O),xt===!0&&H.setGlobalState(R.clippingPlanes,O),Zs(y,V,O),Pe.updateMultisampleRenderTarget(fe),Pe.updateRenderTargetMipmap(fe),at.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Xe=0,St=I.length;Xe<St;Xe++){let ct=I[Xe],{object:ot,geometry:Ft,material:we,group:Xt}=ct;if(we.side===Qt&&ot.layers.test(O.layers)){let Qe=we.side;we.side=Kt,we.needsUpdate=!0,Fl(ot,V,O,Ft,we,Xt),we.side=Qe,we.needsUpdate=!0,be=!0}}be===!0&&(Pe.updateMultisampleRenderTarget(fe),Pe.updateRenderTargetMipmap(fe))}R.setRenderTarget(ue,_e,Te),R.setClearColor(Q,de),We!==void 0&&(O.viewport=We),R.toneMapping=Oe}function Zs(y,I,V){let O=I.isScene===!0?I.overrideMaterial:null;for(let z=0,fe=y.length;z<fe;z++){let Me=y[z],{object:ue,geometry:_e,group:Te}=Me,Oe=Me.material;Oe.allowOverride===!0&&O!==null&&(Oe=O),ue.layers.test(V.layers)&&Fl(ue,I,V,_e,Oe,Te)}}function Fl(y,I,V,O,z,fe){U!==null&&z.isNodeMaterial&&U.setObject(y,z),y.onBeforeRender(R,I,V,O,z,fe),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),z.onBeforeRender(R,I,V,O,y,fe),z.transparent===!0&&z.side===Qt&&z.forceSinglePass===!1?(z.side=Kt,z.needsUpdate=!0,R.renderBufferDirect(V,I,O,z,y,fe),z.side=ci,z.needsUpdate=!0,R.renderBufferDirect(V,I,O,z,y,fe),z.side=Qt):R.renderBufferDirect(V,I,O,z,y,fe),y.onAfterRender(R,I,V,O,z,fe)}function Ol(y){let I=0;for(let V of y)V.texture!==null&&I++;return I}function ss(y,I,V){I.isScene!==!0&&(I=Et);let O=xe.get(y),z=T.state.lights,fe=T.state.shadowsArray,Me=z.state.version,ue=J.getParameters(y,z.state,fe,I,V,T.state.lightProbeGridArray),_e=J.getProgramCacheKey(ue),Te=O.programs;O.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let Oe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;O.envMap=w.get(y.envMap||O.environment,Oe),O.envMapRotation=O.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Te===void 0&&(y.addEventListener("dispose",nt),Te=new Map,O.programs=Te,O.programVariants=new Map);let We=Te.get(_e);if(We!==void 0){if(O.currentProgram===We&&O.lightsStateVersion===Me)return zl(y,ue),We}else ue.uniforms=J.getUniforms(y),U!==null&&y.isNodeMaterial&&U.build(y,V,ue),y.onBeforeCompile(ue,R),We=J.acquireProgram(ue,_e),Te.set(_e,We),O.uniforms=ue.uniforms;let be=O.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(be.clippingPlanes=H.uniform),zl(y,ue),O.needsLights=vu(y),O.lightsStateVersion=Me,O.needsLights&&(be.ambientLightColor.value=z.state.ambient,be.lightProbe.value=z.state.probe,be.sunLights.value=z.state.sun,be.sunLightShadows.value=z.state.sunShadow,be.directionalLights.value=z.state.directional,be.directionalLightShadows.value=z.state.directionalShadow,be.spotLights.value=z.state.spot,be.spotLightShadows.value=z.state.spotShadow,be.rectAreaLights.value=z.state.rectArea,be.ltc_1.value=z.state.rectAreaLTC1,be.ltc_2.value=z.state.rectAreaLTC2,be.pointLights.value=z.state.point,be.pointLightShadows.value=z.state.pointShadow,be.hemisphereLights.value=z.state.hemi,be.sunShadowMatrix.value=z.state.sunShadowMatrix,be.sunShadowCascade.value=z.state.sunShadowCascade,be.directionalShadowMatrix.value=z.state.directionalShadowMatrix,be.spotLightMatrix.value=z.state.spotLightMatrix,be.spotLightMap.value=z.state.spotLightMap,be.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=Ol(T.state.lightProbeGridArray),O.currentProgram=We,O.uniformsList=null,We}function _u(y,I,V,O,z){let fe=xe.get(y),Me=fe.currentProgram.id+","+O+","+z,ue=fe.programVariants.get(Me);return ue===void 0?(ue=ss(y,I,V),fe.programVariants.set(Me,ue)):(fe.currentProgram=ue,fe.uniformsList=null,fe.outputColorSpace=O,fe.toneMapping=z),ue}function Bl(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=ji.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function zl(y,I){let V=xe.get(y);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function xu(y,I,V,O,z){I.isScene!==!0&&(I=Et),Pe.resetTextureUnits();let fe=I.fog,Me=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,ue=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:$e.workingColorSpace,_e=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Te=w.get(O.envMap||Me,_e),Oe=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,We=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),be=!!V.morphAttributes.position,Xe=!!V.morphAttributes.normal,St=!!V.morphAttributes.color,ct=Pn;O.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ct=R.toneMapping);let ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ft=ot!==void 0?ot.length:0,we=xe.get(O),Xt=T.state.lights;if(xt===!0&&(Dt===!0||y!==te)){let _t=y===te&&O.id===$;H.setState(O,y,_t)}let Qe=!1,di=!1;O.version===we.__version?we.needsLights&&we.lightsStateVersion!==Xt.state.version||z.isBatchedMesh&&we.batching===!1||!z.isBatchedMesh&&we.batching===!0||z.isBatchedMesh&&we.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&we.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&we.instancing===!1||!z.isInstancedMesh&&we.instancing===!0||z.isSkinnedMesh&&we.skinning===!1||!z.isSkinnedMesh&&we.skinning===!0||z.isInstancedMesh&&we.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&we.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&we.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&we.instancingMorph===!1&&z.morphTexture!==null||we.envMap!==Te||O.fog===!0&&we.fog!==fe||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==H.numPlanes||we.numIntersection!==H.numIntersection)||we.vertexAlphas!==Oe||we.vertexTangents!==We||we.morphTargets!==be||we.morphNormals!==Xe||we.morphColors!==St||we.morphTargetsCount!==Ft||we.numLightProbeGrids!==Ol(T.state.lightProbeGridArray)?Qe=!0:(we.outputColorSpace!==ue||we.toneMapping!==ct)&&(di=!0):(Qe=!0,we.__version=O.version);let Ot=we.currentProgram;(Qe===!0||di===!0)&&(Ot=di===!0?_u(O,I,z,ue,ct):ss(O,I,z),U&&O.isNodeMaterial&&U.onUpdateProgram(O,Ot,we));let Ks=!1,Zn=!1,fi=!1,Je=Ot.getUniforms(),Nt=we.uniforms;if(K.useProgram(Ot.program)&&(Ks=!0,Zn=!0,fi=!0),O.id!==$&&($=O.id,Zn=!0),Ks||te!==y){K.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Je.setValue(L,"projectionMatrix",y.projectionMatrix),Je.setValue(L,"viewMatrix",y.matrixWorldInverse);let Ct=Je.map.cameraPosition;Ct!==void 0&&Ct.setValue(L,sn.setFromMatrixPosition(y.matrixWorld)),ne.logarithmicDepthBuffer&&Je.setValue(L,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Je.setValue(L,"isOrthographic",y.isOrthographicCamera===!0),te!==y&&(te=y,Zn=!0,fi=!0)}if(we.needsLights&&(Xt.state.sunShadowMap.length>0&&Je.setValue(L,"sunShadowMap",Xt.state.sunShadowMap,Pe),Xt.state.directionalShadowMap.length>0&&Je.setValue(L,"directionalShadowMap",Xt.state.directionalShadowMap,Pe),Xt.state.spotShadowMap.length>0&&Je.setValue(L,"spotShadowMap",Xt.state.spotShadowMap,Pe),Xt.state.pointShadowMap.length>0&&Je.setValue(L,"pointShadowMap",Xt.state.pointShadowMap,Pe)),z.isSkinnedMesh){Je.setOptional(L,z,"bindMatrix"),Je.setOptional(L,z,"bindMatrixInverse");let _t=z.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),Je.setValue(L,"boneTexture",_t.boneTexture,Pe))}z.isBatchedMesh&&(Je.setOptional(L,z,"batchingTexture"),Je.setValue(L,"batchingTexture",z._matricesTexture,Pe),Je.setOptional(L,z,"batchingIdTexture"),Je.setValue(L,"batchingIdTexture",z._indirectTexture,Pe),Je.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Je.setValue(L,"batchingColorTexture",z._colorsTexture,Pe));let mn=V.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&ee.update(z,V,Ot),(Zn||we.receiveShadow!==z.receiveShadow)&&(we.receiveShadow=z.receiveShadow,Je.setValue(L,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(Nt.envMapIntensity.value=I.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=W0()),Zn){if(Je.setValue(L,"toneMappingExposure",R.toneMappingExposure),we.needsLights&&yu(Nt,fi),fe&&O.fog===!0&&Y.refreshFogUniforms(Nt,fe),Y.refreshMaterialUniforms(Nt,O,pe,Re,T.state.transmissionRenderTarget[y.id]),we.needsLights&&we.numLightProbeGrids>0){let _t=b,Ct=0;for(let Nn of T.state.lightProbeGridArray)Nn.texture!==null&&(_t.textures[Ct]=Nn.texture,_t.min[Ct]=Nn.boundingBox.min,_t.max[Ct]=Nn.boundingBox.max,_t.resolution[Ct]=Nn.resolution,Ct++);for(let Nn in _t)_t[Nn].length=Ct;Nt.probesSH.value=_t.textures,Nt.probesMin.value=_t.min,Nt.probesMax.value=_t.max,Nt.probesResolution.value=_t.resolution}ji.upload(L,Bl(we),Nt,Pe)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(ji.upload(L,Bl(we),Nt,Pe),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Je.setValue(L,"center",z.center),Je.setValue(L,"modelViewMatrix",z.modelViewMatrix),Je.setValue(L,"normalMatrix",z.normalMatrix),Je.setValue(L,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){let _t=O.uniformsGroups;for(let Ct=0,Nn=_t.length;Ct<Nn;Ct++){let Hl=_t[Ct];Ee.update(Hl,Ot),Ee.bind(Hl,Ot)}}return Ot}function yu(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function vu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(y,I,V){let O=xe.get(y);O.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),xe.get(y.texture).__webglTexture=I,xe.get(y.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){let V=xe.get(y);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,V=0){se=y,q=I,k=V;let O=null,z=!1,fe=!1;if(y){let ue=xe.get(y);if(ue.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(L.FRAMEBUFFER,ue.__webglFramebuffer),ie.copy(y.viewport),ye.copy(y.scissor),Ie=y.scissorTest,K.viewport(ie),K.scissor(ye),K.setScissorTest(Ie),$=-1;return}else if(ue.__webglFramebuffer===void 0)Pe.setupRenderTarget(y);else if(ue.__hasExternalTextures)Pe.rebindTextures(y,xe.get(y.texture).__webglTexture,xe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Oe=y.depthTexture;if(ue.__boundDepthTexture!==Oe){if(Oe!==null&&xe.has(Oe)&&(y.width!==Oe.image.width||y.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(y)}}let _e=y.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(fe=!0);let Te=xe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Te[I])?O=Te[I][V]:O=Te[I],z=!0):y.samples>0&&Pe.useMultisampledRTT(y)===!1?O=xe.get(y).__webglMultisampledFramebuffer:Array.isArray(Te)?O=Te[V]:O=Te,ie.copy(y.viewport),ye.copy(y.scissor),Ie=y.scissorTest}else ie.copy(Ae).multiplyScalar(pe).floor(),ye.copy(qe).multiplyScalar(pe).floor(),Ie=Ke;if(V!==0&&(O=W),K.bindFramebuffer(L.FRAMEBUFFER,O)&&K.drawBuffers(y,O),K.viewport(ie),K.scissor(ye),K.setScissorTest(Ie),z){let ue=xe.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,ue.__webglTexture,V)}else if(fe){let ue=I;for(let _e=0;_e<y.textures.length;_e++){let Te=xe.get(y.textures[_e]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+_e,Te.__webglTexture,V,ue)}}else if(y!==null&&V!==0){let ue=xe.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ue.__webglTexture,V)}$=-1};function kl(y){let I=xe.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=ne.textureFormatReadable(y.format),I.__typeReadable=ne.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,V,O,z,fe,Me,ue=0){if(!(y&&y.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=xe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me],Array.isArray(_e)&&(_e=_e[0])),_e){K.bindFramebuffer(L.FRAMEBUFFER,_e);try{let Te=y.textures[ue],Oe=Te.format,We=Te.type;y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ue);let be=kl(Te);if(be.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-O&&V>=0&&V<=y.height-z&&L.readPixels(I,V,O,z,oe.convert(Oe),oe.convert(We),fe)}finally{let Te=se!==null?xe.get(se).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(y,I,V,O,z,fe,Me,ue=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=xe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me],Array.isArray(_e)&&(_e=_e[0])),_e)if(I>=0&&I<=y.width-O&&V>=0&&V<=y.height-z){K.bindFramebuffer(L.FRAMEBUFFER,_e);let Te=y.textures[ue],Oe=Te.format,We=Te.type;y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ue);let be=kl(Te);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Xe),L.bufferData(L.PIXEL_PACK_BUFFER,fe.byteLength,L.STREAM_READ),L.readPixels(I,V,O,z,oe.convert(Oe),oe.convert(We),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let St=se!==null?xe.get(se).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,St);let ct=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await $c(L,ct,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Xe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,fe),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Xe),L.deleteSync(ct),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,V=0){let O=Math.pow(2,-V),z=Math.floor(y.image.width*O),fe=Math.floor(y.image.height*O),Me=I!==null?I.x:0,ue=I!==null?I.y:0;Pe.setTexture2D(y,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,Me,ue,z,fe),K.unbindTexture()},this.copyTextureToTexture=function(y,I,V=null,O=null,z=0,fe=0){let Me,ue,_e,Te,Oe,We,be,Xe,St,ct=y.isCompressedTexture?y.mipmaps[fe]:y.image;if(V!==null)Me=V.max.x-V.min.x,ue=V.max.y-V.min.y,_e=V.isBox3?V.max.z-V.min.z:1,Te=V.min.x,Oe=V.min.y,We=V.isBox3?V.min.z:0;else{let Je=Math.pow(2,-z);Me=Math.floor(ct.width*Je),ue=Math.floor(ct.height*Je),y.isDataArrayTexture?_e=ct.depth:y.isData3DTexture?_e=Math.floor(ct.depth*Je):_e=1,Te=0,Oe=0,We=0}O!==null?(be=O.x,Xe=O.y,St=O.z):(be=0,Xe=0,St=0);let ot=oe.convert(I.format),Ft=oe.convert(I.type),we;I.isData3DTexture?(Pe.setTexture3D(I,0),we=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Pe.setTexture2DArray(I,0),we=L.TEXTURE_2D_ARRAY):(Pe.setTexture2D(I,0),we=L.TEXTURE_2D),K.activeTexture(L.TEXTURE0),K.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),K.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),K.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let Xt=K.getParameter(L.UNPACK_ROW_LENGTH),Qe=K.getParameter(L.UNPACK_IMAGE_HEIGHT),di=K.getParameter(L.UNPACK_SKIP_PIXELS),Ot=K.getParameter(L.UNPACK_SKIP_ROWS),Ks=K.getParameter(L.UNPACK_SKIP_IMAGES);K.pixelStorei(L.UNPACK_ROW_LENGTH,ct.width),K.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ct.height),K.pixelStorei(L.UNPACK_SKIP_PIXELS,Te),K.pixelStorei(L.UNPACK_SKIP_ROWS,Oe),K.pixelStorei(L.UNPACK_SKIP_IMAGES,We);let Zn=y.isDataArrayTexture||y.isData3DTexture,fi=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){let Je=xe.get(y),Nt=xe.get(I),mn=xe.get(Je.__renderTarget),_t=xe.get(Nt.__renderTarget);K.bindFramebuffer(L.READ_FRAMEBUFFER,mn.__webglFramebuffer),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Ct=0;Ct<_e;Ct++)Zn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.get(y).__webglTexture,z,We+Ct),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.get(I).__webglTexture,fe,St+Ct)),L.blitFramebuffer(Te,Oe,Te+Me,Oe+ue,be,Xe,be+Me,Xe+ue,L.DEPTH_BUFFER_BIT,L.NEAREST);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||y.isRenderTargetTexture||xe.has(y)){let Je=xe.get(y),Nt=xe.get(I);K.bindFramebuffer(L.READ_FRAMEBUFFER,P),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,X);for(let mn=0;mn<_e;mn++)Zn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Je.__webglTexture,z,We+mn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Je.__webglTexture,z),fi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Nt.__webglTexture,fe,St+mn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Nt.__webglTexture,fe),z!==0?L.blitFramebuffer(Te,Oe,Te+Me,Oe+ue,be,Xe,be+Me,Xe+ue,L.COLOR_BUFFER_BIT,L.NEAREST):fi?L.copyTexSubImage3D(we,fe,be,Xe,St+mn,Te,Oe,Me,ue):L.copyTexSubImage2D(we,fe,be,Xe,Te,Oe,Me,ue);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else fi?y.isDataTexture||y.isData3DTexture?L.texSubImage3D(we,fe,be,Xe,St,Me,ue,_e,ot,Ft,ct.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(we,fe,be,Xe,St,Me,ue,_e,ot,ct.data):L.texSubImage3D(we,fe,be,Xe,St,Me,ue,_e,ot,Ft,ct):y.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,fe,be,Xe,Me,ue,ot,Ft,ct.data):y.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,fe,be,Xe,ct.width,ct.height,ot,ct.data):L.texSubImage2D(L.TEXTURE_2D,fe,be,Xe,Me,ue,ot,Ft,ct);K.pixelStorei(L.UNPACK_ROW_LENGTH,Xt),K.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qe),K.pixelStorei(L.UNPACK_SKIP_PIXELS,di),K.pixelStorei(L.UNPACK_SKIP_ROWS,Ot),K.pixelStorei(L.UNPACK_SKIP_IMAGES,Ks),fe===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&L.generateMipmap(we),K.unbindTexture()},this.initRenderTarget=function(y){xe.get(y).__webglFramebuffer===void 0&&Pe.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Pe.setTextureCube(y,0):y.isData3DTexture?Pe.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Pe.setTexture2DArray(y,0):Pe.setTexture2D(y,0),K.unbindTexture()},this.resetState=function(){q=0,k=0,se=null,K.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var et=()=>globalThis.Logic,Gt=i=>/^H\d+[GYTPQR]$/.test(i),ts=i=>!Gt(i)&&/[HD](~\d)?$/.test(i),X0={S:"\uC2A4\uD398\uC774\uB4DC",H:"\uD558\uD2B8",D:"\uB2E4\uC774\uC544",C:"\uD074\uB7FD"},$0={S:"\u2660",H:"\u2665",D:"\u2666",C:"\u2663"},Ih=i=>i.split("~")[0],tt=i=>{if(Gt(i))return`${et().monthOf(i)}\uC6D4`;let e=Ih(i);return`${X0[e.slice(-1)]} ${e.slice(0,-1)}`},Se=i=>{if(Gt(i))return`${et().monthOf(i)}\uC6D4`;let e=Ih(i);return`${e.slice(0,-1)}${$0[e.slice(-1)]}`};function Vt(i,e=[],t=7,n=""){let s=et();return s.shuffle(s.fullDeck().filter(r=>!e.includes(r)),s.seeded(t)).slice(0,i).map(r=>r+n)}function It(i,e=[],t=7){let n=et();return n.shuffle(n.hwatuDeck().filter(s=>!e.includes(s)),n.seeded(t)).slice(0,i)}function $a(i){let e=i.start(),t={};Object.keys(i.piles).forEach(s=>{e[s]||(e[s]=[]),t[s]=0});let n={};return Object.entries(i.props?i.props():{}).forEach(([s,r])=>{n[s]={...Y0,...r}}),{piles:e,tilt:t,face:{...i.startFace?i.startFace():{}},yaw:{},offset:{},free:i.startFree?i.startFree():{},props:n}}var Y0={x:0,y:0,z:0,rx:0,ry:0,rz:0,s:1,vis:1},qn=i=>({1:{rx:0,rz:0},6:{rx:Math.PI,rz:0},2:{rx:-Math.PI/2,rz:0},5:{rx:Math.PI/2,rz:0},3:{rx:0,rz:Math.PI/2},4:{rx:0,rz:-Math.PI/2}})[i];function Ws(i){let e=(t,n)=>Math.abs(((t-n)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI)<1e-6;return[1,2,3,4,5,6].find(t=>e(i.rx,qn(t).rx)&&e(i.rz,qn(t).rz))}var El=(i,e)=>Object.keys(i.piles).find(t=>i.piles[t].includes(e));function wl(i,e){let t=El(i,e);return t&&i.piles[t].splice(i.piles[t].indexOf(e),1),delete i.free[e],t}var Tl=i=>{let e=new Set;return i.filter(t=>e.has(t.id)?!1:e.add(t.id))};function Ya(i,e){switch(e.type){case"move":{let t=i.piles[e.from].splice(0,e.n);return t.forEach(n=>{i.yaw[n]=e.yaw||0,e.face!==void 0&&(i.face[n]=e.face)}),i.piles[e.to].unshift(...t),{dur:e.fast?600:e.n===1?950:1100,cards:t.map((n,s)=>({id:n,lift:e.fast?.2:.3,tiltZ:.2,delay:s*30}))}}case"pile":{let t=i.piles[e.from];return t.forEach(n=>{i.yaw[n]=e.yaw||0}),i.piles[e.to]=[...t,...i.piles[e.to]],i.piles[e.from]=[],{dur:1300,cards:t.map(n=>({id:n,lift:.4}))}}case"flip":{let t=i.piles[e.pile].splice(0,e.n);t.forEach(s=>{i.face[s]=!i.face[s]});let n=t.slice();return i.piles[e.pile].unshift(...t.reverse()),{dur:1300,pivot:"cards",delta:Math.PI,cards:n.map(s=>({id:s,lift:.36}))}}case"flipCard":return e.ids.forEach(t=>{i.face[t]=!i.face[t]}),{dur:1e3,cards:e.ids.map((t,n)=>({id:t,lift:.3,delay:n*(e.stagger??140)}))};case"insert":{let t=i.piles[e.pile],n=t.shift();return e.at==="bottom"?t.push(n):t.splice(e.at,0,n),{dur:e.fast?650:1600,cards:Tl([{id:n,zArc:e.fast?.55:.75},...t.map(s=>({id:s}))])}}case"toBottom":{let t=i.piles[e.pile],n=t.splice(0,e.n);return t.push(...n),{dur:e.fast?650:1200,cards:Tl([...n.map((s,r)=>({id:s,zArc:.9,delay:r*30})),...t.map(s=>({id:s}))])}}case"shift":return e.ids.forEach(t=>{let n=i.offset[t]||(i.offset[t]={dy:0,dz:0});n.dz+=e.dz||0,n.dy+=e.dy||0}),{dur:900,cards:e.ids.map(t=>({id:t}))};case"take":{let t=wl(i,e.id);i.yaw[e.id]=0;let n=i.piles[e.to];n.splice(e.at??0,0,e.id);let s=[...t?i.piles[t]:[],...n].map(r=>({id:r}));return{dur:1700,cards:Tl([{id:e.id,lift:.3,slideOut:e.slideOut??.95},...s])}}case"collect":{let t=e.ids.slice();return t.forEach(n=>{wl(i,n),i.yaw[n]=0,e.face!==void 0&&(i.face[n]=e.face)}),i.piles[e.to].unshift(...t),{dur:900,cards:t.slice().reverse().map((n,s)=>({id:n,lift:.25,delay:s*(e.stagger??60)}))}}case"tilt":{let t=e.angle-i.tilt[e.pile];return i.tilt[e.pile]=e.angle,{dur:1400,pivot:e.pile,delta:t,cards:i.piles[e.pile].map(n=>({id:n}))}}case"riffle":{e.from.forEach(n=>{i.piles[n]=[]}),i.piles[e.to]=e.order.slice();let t=e.order.length;return{dur:520,cards:e.order.map((n,s)=>({id:n,lift:.14,delay:(t-1-s)*110}))}}case"place":return e.cards.forEach(t=>{wl(i,t.id),i.free[t.id]={x:t.x,y:t.y??.016/2,z:t.z,rotY:t.rotY||0},t.face!==void 0&&(i.face[t.id]=!!t.face)}),{dur:e.dur||900,cards:e.cards.map((t,n)=>({id:t.id,lift:e.lift??.25,delay:n*(e.stagger??120)}))};case"prop":{let t=Object.keys(e.set);return t.forEach(n=>{if(!i.props[n])throw new Error(`\uC5C6\uB294 \uC18C\uD488 ${n}`);Object.assign(i.props[n],e.set[n])}),{dur:e.dur||900,view:e.view,cards:[],props:t.map((n,s)=>({id:n,lift:e.lift??0,delay:s*(e.stagger??0)}))}}case"view":return{dur:1e3,view:e.name,cards:[]};default:return{dur:e.ms||1e3,cards:[]}}}function it(i){let e=$a(i),t=[];return{s:e,events:t,add(n){return Ya(e,n),t.push(n),n}}}var Dn=(i,{x0:e,dx:t,z:n=0,face:s,y0:r=.016/2})=>i.map((a,o)=>({id:a,x:e+o*t,z:n,y:r+o*.016*.7,face:s})),Lh=(i,e,t=0)=>{let n=i/12*Math.PI*2-Math.PI/2;return{x:Math.cos(n)*e,z:t+Math.sin(n)*e}};var Xs=(i,e)=>Object.assign(document.createElement("canvas"),{width:i,height:e}),dt={coin:.011,die:.085,cup:.16,ball:.055,band:.012,note:.004,hand:.035,pencil:.018,clip:.003,bill:.002,rope:.014,cloth:.003,glass:.16};function Dh(i,e){let t=Xs(256,256),n=t.getContext("2d"),s=e?"#d8b25a":"#d6d2c8",r=e?"#8f6d22":"#7f7a70";return n.fillStyle=s,n.fillRect(0,0,256,256),n.strokeStyle=r,n.lineWidth=6,n.setLineDash([6,6]),n.beginPath(),n.arc(128,128,104,0,Math.PI*2),n.stroke(),n.setLineDash([]),n.fillStyle=r,i==="t"?(n.font='700 84px "Gowun Batang", serif',n.textAlign="center",n.textBaseline="middle",n.fillText(e?"500":"100",128,134)):(n.beginPath(),n.arc(128,96,32,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(66,196),n.quadraticCurveTo(128,112,190,196),n.closePath(),n.fill()),t}var q0={1:[[64,64]],2:[[34,34],[94,94]],3:[[34,34],[64,64],[94,94]],4:[[34,34],[94,34],[34,94],[94,94]],5:[[34,34],[94,34],[64,64],[34,94],[94,94]],6:[[34,30],[94,30],[34,64],[94,64],[34,98],[94,98]]};function J0(i){let e=Xs(128,128),t=e.getContext("2d");return t.fillStyle="#fbf8f1",t.fillRect(0,0,128,128),t.fillStyle=i===1?"#c8263a":"#2b2320",q0[i].forEach(([n,s])=>{t.beginPath(),t.arc(n,s,i===1?17:12,0,Math.PI*2),t.fill()}),e}function Z0(i,e,t){let n=Xs(Math.round(512*e/t),512),s=n.getContext("2d");s.fillStyle="#fbf5e4",s.fillRect(0,0,n.width,n.height),s.strokeStyle="#e4d8b8",s.lineWidth=8,s.strokeRect(4,4,n.width-8,n.height-8);let r=String(i).split(`
`);s.fillStyle="#2b2320",s.textAlign="center",s.textBaseline="middle";let a=Math.min(300,420/r.length);s.font=`700 ${a}px "Gowun Batang", serif`;let o=Math.max(...r.map(l=>s.measureText(l).width));return o>n.width*.85&&(a*=n.width*.85/o),s.font=`700 ${a}px "Gowun Batang", serif`,r.forEach((l,c)=>s.fillText(l,n.width/2,n.height/2+(c-(r.length-1)/2)*a*1.15)),n}function K0(i="1000",e="#9fc3d8"){let t=Xs(512,240),n=t.getContext("2d");return n.fillStyle=e,n.fillRect(0,0,512,240),n.strokeStyle="#5f8aa3",n.lineWidth=8,n.strokeRect(8,8,496,224),n.fillStyle="rgba(255,255,255,0.4)",n.beginPath(),n.arc(370,120,64,0,Math.PI*2),n.fill(),n.fillStyle="#2b2f3a",n.font='700 72px "Gowun Batang", serif',n.fillText(i,60,146),t}function Q0(i,e,t){let n=new on,s=new on;t==="L"&&(s.scale.x=-1),n.add(s);let r=new Ge(new Zt(.3,.07,.3),i);r.position.z=.02,s.add(r);let a=new Ge(new Wn(.075,.12,6,12),i);a.rotation.x=Math.PI/2,a.position.z=.24,s.add(a);let o=new on;[[-.105,.15],[-.035,.18],[.035,.17],[.1,.13]].forEach(([f,m])=>{let _=new Ge(new Wn(.028,m,6,10),i);_.rotation.x=Math.PI/2,_.position.set(f,0,-.13-m/2),o.add(_)});let l=new Ge(new Wn(.032,.12,6,10),e);l.rotation.set(Math.PI/2,0,-.9),l.position.set(-.2,0,-.02),o.add(l);let c=new on,h=new Ge(new Wn(.06,.2,6,12),i);h.rotation.z=Math.PI/2,h.position.set(0,.04,-.15),c.add(h);let u=new Ge(new Wn(.032,.1,6,10),e);return u.rotation.set(Math.PI/2,0,.5),u.position.set(-.12,.08,-.09),c.add(u),s.add(o,c),n.userData.open=o,n.userData.closed=c,n}function Nh(i,e,t){let n=a=>e(new tn({roughness:.55,...a})),s=new on,r=a=>(a.castShadow=!0,a.receiveShadow=!0,s.add(a),a);switch(i.kind){case"coin":{let a=n({color:i.gold?"#b8913a":"#a9a49a",metalness:.6,roughness:.35});r(new Ge(e(new hn(.13,.13,.022,40)),[a,n({map:t(Dh("h",i.gold)),metalness:.4,roughness:.4}),n({map:t(Dh("t",i.gold)),metalness:.4,roughness:.4})]));break}case"die":{let a=[3,4,1,6,2,5].map(o=>n({map:t(J0(o)),roughness:.4}));r(new Ge(e(new Zt(.17,.17,.17)),a));break}case"cup":{let a=n({color:i.color||"#b8322a",side:Qt,roughness:.45});r(new Ge(e(new hn(.12,.17,.32,32,1,!0)),a));let o=r(new Ge(e(new xi(.12,32)),n({color:"#8e221b",side:Qt})));o.rotation.x=-Math.PI/2,o.position.y=.16;let l=r(new Ge(e(new yi(.152,.006,6,40)),n({color:"#e0a81c",metalness:.4})));l.rotation.x=Math.PI/2,l.position.y=-.05;break}case"ball":r(new Ge(e(new Es(.055,24,16)),n({color:i.color||"#d23a2e",roughness:.8})));break;case"band":r(new Ge(e(new yi(i.r||.11,.012,10,48)),n({color:i.color||"#e8892b",roughness:.7})));break;case"note":{let a=i.w||.46,o=i.h||.28,l=n({color:"#efe6cf"});r(new Ge(e(new Zt(a,.008,o)),[l,l,n({map:t(Z0(i.txt||"",a,o)),roughness:.8}),l,l,l]));break}case"hand":{let a=Q0(n({color:"#e5b48a",roughness:.75}),n({color:"#d9a77c",roughness:.75}),i.side);a.traverse(o=>{o.isMesh&&(o.castShadow=!0,e(o.geometry))}),s.add(a),s.userData=a.userData;break}case"pencil":{let a=r(new Ge(e(new hn(.018,.018,.5,6)),n({color:"#f2c230"})));a.rotation.z=Math.PI/2;let o=r(new Ge(e(new ws(.018,.07,6)),n({color:"#e9cfa3"})));o.rotation.z=Math.PI/2,o.position.x=-.285;let l=r(new Ge(e(new hn(.019,.019,.05,12)),n({color:"#e58a9a"})));l.rotation.z=Math.PI/2,l.position.x=.275;break}case"clip":{let a=r(new Ge(e(new yi(.035,.005,8,28)),n({color:"#c9ccd2",metalness:.8,roughness:.3})));a.scale.set(1,2.3,1),a.rotation.x=-Math.PI/2;break}case"glass":{let a=n({color:"#dcebf5",transparent:!0,opacity:.28,roughness:.05,metalness:.1,side:Qt,depthWrite:!1}),o=r(new Ge(e(new hn(.15,.12,.32,32,1,!0)),a));o.castShadow=!1;let l=r(new Ge(e(new hn(.12,.12,.012,32)),a));if(l.position.y=-.154,i.water){let c=r(new Ge(e(new hn(.14,.12,.24,32)),n({color:"#5aa0dc",transparent:!0,opacity:.35,roughness:.1,depthWrite:!1})));c.position.y=-.03,c.castShadow=!1}break}case"rope":{let a=i.len||.8,o=r(new Ge(e(new hn(.014,.014,a,10)),n({color:"#d9c49a",roughness:.9})));o.rotation.z=Math.PI/2,s.userData.rope=o,s.userData.ropeBase=a,s.userData.curLen=a;break}case"cloth":{let a=i.w||.55,o=Xs(256,256),l=o.getContext("2d");l.fillStyle=i.color||"#2f6fa8",l.fillRect(0,0,256,256),l.strokeStyle="rgba(255,255,255,0.35)",l.lineWidth=8,[85,171].forEach(h=>{l.beginPath(),l.moveTo(h,0),l.lineTo(h,256),l.moveTo(0,h),l.lineTo(256,h),l.stroke()});let c=n({map:t(o),roughness:.95,side:Qt});r(new Ge(e(new Zt(a,.006,a)),c));break}case"bill":{let a=n({color:i.color||"#9fc3d8"});r(new Ge(e(new Zt(.7,.004,.33)),[a,a,n({map:t(K0(i.txt,i.color))}),a,a,a]));break}default:throw new Error(`\uBAA8\uB974\uB294 \uC18C\uD488 ${i.kind}`)}return i.mark&&s.traverse(a=>{if(!a.isMesh)return;let o=l=>{let c=e(l.clone());return c.emissive.set("#6a4a12"),c.emissiveIntensity=.55,c};a.material=Array.isArray(a.material)?a.material.map(o):o(a.material)}),s}var gt=Math.PI,bt=()=>et(),jt=({props:i,plan:e,...t})=>({piles:{},start:()=>({}),props:i,minR:1.3,marks:[],labels:[],plan:()=>{let n=[];return e({set:(r,a,o={})=>n.push({type:"prop",set:a,say:r,...o}),hold:(r,a=2e3)=>n.push({type:"hold",ms:a,say:r}),view:(r,a)=>n.push({type:"view",name:r,say:a})}),n},...t}),Lt=(i,e,t,n={})=>({kind:"note",txt:i,x:e,y:dt.note,z:t,vis:0,...n}),j0=(i,e={})=>Object.fromEntries(i.map(t=>[t,{vis:1,...e}]));function eg(){let i=bt().kruskalDeck(bt().seeded(20261102),28,5),e=bt().kruskalPath(i,1),t=bt().kruskalPath(i,4),n=i[e[e.length-1]],s=(r,a)=>({id:i[r],x:-.99+r%7*.33,z:-.95+Math.floor(r/7)*.58,y:.016*(.5+r*.6)+(a?.1:0),face:!0});return{piles:{deck:{x:0,z:1.7}},start:()=>({deck:i.slice()}),views:["top","diag","side"],fit:1.6,fitV:1.9,lookAt:[0,0,-.1],marks:[n],labels:[{id:n,text:`\uB3C4\uCC29 ${Se(n)}`}],intro:"\uCE74\uB4DC 28\uC7A5\uC744 \uC55E\uBA74\uC73C\uB85C \uC77C\uACF1 \uC7A5\uC529 \uB124 \uC904 \uD3BC\uCE69\uB2C8\uB2E4",plan:r=>{let a=it(r);return a.add({type:"place",cards:i.map((o,l)=>s(l)),stagger:50,dur:600,say:"\uCE74\uB4DC 28\uC7A5\uC744 \uC55E\uBA74\uC73C\uB85C \uC77C\uACF1 \uC7A5\uC529 \uB124 \uC904 \uD3BC\uCE69\uB2C8\uB2E4"}),a.add({type:"hold",ms:2200,say:"A\uB294 1, \uC22B\uC790\uB294 \uADF8\uB300\uB85C, J\xB7Q\xB7K\uB294 5\uB85C \uC149\uB2C8\uB2E4"}),e.forEach((o,l)=>a.add({type:"place",cards:[s(o,!0)],dur:600,gap:300,say:l===0?"\uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC740 1\uBC88\uC9F8 \uCE74\uB4DC\uC5D0\uC11C \uCD9C\uBC1C\uD574 \uAC12\uB9CC\uD07C \uC55E\uC73C\uB85C \uC149\uB2C8\uB2E4":`\uAC12\uB9CC\uD07C \uC55E\uC73C\uB85C: ${o+1}\uBC88\uC9F8 \uCE74\uB4DC (${Se(i[o])})`})),a.add({type:"hold",ms:2e3,say:`\uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC740 ${Se(n)}\uC5D0 \uB3C4\uCC29\uD588\uC2B5\uB2C8\uB2E4`}),a.add({type:"place",cards:e.map(o=>s(o)),stagger:40,dur:500,say:"\uB4E4\uC5B4 \uC62C\uB9B0 \uCE74\uB4DC\uB97C \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),t.forEach((o,l)=>a.add({type:"place",cards:[s(o,!0)],dur:600,gap:300,say:l===0?"\uB450 \uBC88\uC9F8 \uC0AC\uB78C\uC740 4\uBC88\uC9F8 \uCE74\uB4DC\uC5D0\uC11C \uCD9C\uBC1C\uD569\uB2C8\uB2E4":`\uAC12\uB9CC\uD07C \uC55E\uC73C\uB85C: ${o+1}\uBC88\uC9F8 \uCE74\uB4DC (${Se(i[o])})`})),a.add({type:"hold",ms:3e3,say:`\uB2E4\uB978 \uACF3\uC5D0\uC11C \uCD9C\uBC1C\uD574\uB3C4 \uAC19\uC740 ${Se(n)}\uC5D0 \uB3C4\uCC29\uD569\uB2C8\uB2E4`}),a.events},check:r=>r.free[n]&&r.free[n].y>.05&&Object.keys(r.free).length===28}}function tg(){let i=["6C","QH","KS"],e=(t,n={})=>({id:i[t],x:-.7+t*.7,z:.1,face:!1,...n});return{piles:{deck:{x:0,z:1.6},out:{x:1.4,z:-.9}},start:()=>({deck:i.slice()}),props:()=>({pred:Lt("\uC608\uC5B8: \u2665Q",0,-.85,{w:.6,h:.3,vis:1})}),fit:1.4,marks:["QH"],labels:[{id:"QH",text:"\uC608\uC5B8\uD55C \u2665Q"}],intro:"\uC608\uC5B8\uC740 \uD558\uD2B8 \uD038\uC785\uB2C8\uB2E4. \uCE74\uB4DC \uC138 \uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4",plan:t=>{let n=it(t);return n.add({type:"place",cards:[0,1,2].map(s=>e(s)),stagger:200,say:"\uC608\uC5B8\uC740 \uD558\uD2B8 \uD038\uC785\uB2C8\uB2E4. \uCE74\uB4DC \uC138 \uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"}),n.add({type:"place",cards:[e(0,{z:.35}),e(1,{z:.35})],stagger:150,say:'"\uB450 \uC7A5\uC744 \uACE0\uB974\uC138\uC694." \uAD00\uAC1D\uC774 6\u2663\uC640 \u2665Q\uB97C \uACE0\uB985\uB2C8\uB2E4'}),n.add({type:"take",id:"KS",to:"out",say:"\uACE0\uB978 \uB450 \uC7A5\uC5D0 \uC608\uC5B8 \uCE74\uB4DC\uAC00 \uC788\uC73C\uB2C8, \uACE0\uB974\uC9C0 \uC54A\uC740 K\u2660\uB97C \uCE58\uC6C1\uB2C8\uB2E4"}),n.add({type:"hold",ms:1800,say:'"\uC774\uBC88\uC5D0\uB294 \uD55C \uC7A5\uC744 \uACE0\uB974\uC138\uC694." \uAD00\uAC1D\uC774 6\u2663\uB97C \uACE0\uB985\uB2C8\uB2E4'}),n.add({type:"take",id:"6C",to:"out",say:"\uACE0\uB978 \uCE74\uB4DC\uAC00 \uC608\uC5B8\uC774 \uC544\uB2C8\uB2C8 \uADF8 \uCE74\uB4DC\uB97C \uCE58\uC6C1\uB2C8\uB2E4"}),n.add({type:"flipCard",ids:["QH"],say:"\uB0A8\uC740 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),n.add({type:"hold",ms:2800,say:"\uC608\uC5B8\uD55C \uD558\uD2B8 \uD038\uC785\uB2C8\uB2E4. \uC5B4\uB5A4 \uC120\uD0DD\uC744 \uD574\uB3C4 \uC5EC\uAE30\uC5D0 \uB3C4\uCC29\uD569\uB2C8\uB2E4"}),n.events},check:t=>t.face.QH===!0&&t.piles.out.length===2}}function ng(){let i=["3S","10H","KD","7S","6C"],e=bt().cheneyEncode(i);return{piles:{deck:{x:0,z:1.6},hide:{x:0,z:-.85}},start:()=>({deck:i.slice()}),fit:1.55,marks:[e.hidden],labels:[{id:e.hidden,text:`\uC228\uAE34 \uCE74\uB4DC ${Se(e.hidden)}`},{id:e.shown[0],text:"\uCCAB \uCE74\uB4DC",plain:!0}],intro:"\uAD00\uAC1D\uC774 \uACE0\uB978 \uB2E4\uC12F \uC7A5\uC785\uB2C8\uB2E4. \uC870\uC218\uAC00 \uD55C \uC7A5\uC744 \uC228\uAE30\uACE0 \uB124 \uC7A5\uC744 \uB298\uC5B4\uB193\uC2B5\uB2C8\uB2E4",plan:t=>{let n=it(t);return n.add({type:"place",cards:i.map((s,r)=>({id:s,x:-1+r*.5,z:.2,face:!0})),stagger:150,say:"\uAD00\uAC1D\uC774 \uACE0\uB978 \uB2E4\uC12F \uC7A5\uC785\uB2C8\uB2E4"}),n.add({type:"hold",ms:2200,say:`\uAC19\uC740 \uBB34\uB2AC \uB450 \uC7A5(${Se(e.shown[0])}, ${Se(e.hidden)}) \uC911 \uD558\uB098\uB97C \uC228\uAE30\uACE0, \uD558\uB098\uB97C \uCCAB \uCE74\uB4DC\uB85C \uC501\uB2C8\uB2E4`}),n.add({type:"take",id:e.hidden,to:"hide",say:`\uC870\uC218\uB294 ${Se(e.hidden)}\uB97C \uB4B7\uBA74\uC73C\uB85C \uC228\uAE41\uB2C8\uB2E4`}),n.add({type:"flipCard",ids:[e.hidden],say:`\uC870\uC218\uB294 ${Se(e.hidden)}\uB97C \uB4B7\uBA74\uC73C\uB85C \uC228\uAE41\uB2C8\uB2E4`}),n.add({type:"place",cards:e.shown.map((s,r)=>({id:s,x:-.75+r*.5,z:.35,face:!0})),stagger:220,say:"\uB098\uBA38\uC9C0 \uB124 \uC7A5\uC744 \uC815\uD574\uC9C4 \uC21C\uC11C\uB85C \uB298\uC5B4\uB193\uC2B5\uB2C8\uB2E4"}),n.add({type:"hold",ms:2600,say:`\uCCAB \uCE74\uB4DC ${Se(e.shown[0])}: \uC228\uAE34 \uCE74\uB4DC\uC758 \uBB34\uB2AC\uC774\uC790 \uAE30\uC900 \uC22B\uC790\uC785\uB2C8\uB2E4`}),n.add({type:"hold",ms:2800,say:`\uB098\uBA38\uC9C0 \uC138 \uC7A5\uC758 \uD06C\uAE30 \uC21C\uC11C\uAC00 ${e.distance}\uC744 \uB73B\uD569\uB2C8\uB2E4. \uAE30\uC900\uC5D0\uC11C ${e.distance}\uB9CC\uD07C \uC138\uBA74\u2026`}),n.add({type:"flipCard",ids:[e.hidden],say:"\uC228\uAE34 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),n.add({type:"hold",ms:2800,say:`${tt(e.hidden)}\uC785\uB2C8\uB2E4`}),n.events},check:t=>t.face[e.hidden]===!0&&bt().cheneyDecode(e.shown)===e.hidden}}function ig(){let i=bt().RANKS.map(s=>`${s}S`),e=i.map((s,r)=>[s,r+1]),t=bt().spellStack(e),n=s=>({x:-1.05+s%7*.35,z:s<7?.3:1.15,y:.016*(.5+s*.6),face:!0});return{piles:{hand:{x:0,y:.3,z:-.75}},start:()=>({hand:t.slice()}),fit:1.45,fitV:1.6,lookAt:[0,.05,.2],marks:[],labels:[],intro:"\uC2A4\uD398\uC774\uB4DC 13\uC7A5\uC744 \uBBF8\uB9AC \uC815\uD55C \uC21C\uC11C\uB85C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4",plan:s=>{let r=it(s);return r.add({type:"hold",ms:1800,say:"\uC2A4\uD398\uC774\uB4DC 13\uC7A5\uC744 \uBBF8\uB9AC \uC815\uD55C \uC21C\uC11C\uB85C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4"}),e.forEach(([,a],o)=>{let l=r.s.piles.hand.length;if(a<=3)for(let h=0;h<a;h++)r.add({type:"insert",pile:"hand",at:"bottom",fast:!0,gap:90,say:`"${["\uD558\uB098","\uB458","\uC14B"][h]}" \uD55C \uC7A5\uC529 \uC544\uB798\uB85C`});else a%l&&r.add({type:"toBottom",pile:"hand",n:a%l,fast:!0,say:`${a}\uAE4C\uC9C0 \uC138\uBA70 \uD55C \uC7A5\uC529 \uC544\uB798\uB85C (\uB0A8\uC740 ${l}\uC7A5\uC744 \uB3CC\uB824 \uC149\uB2C8\uB2E4)`});let c=r.s.piles.hand[0];r.add({type:"place",cards:[{id:c,...n(o)}],dur:700,gap:250,say:`\uB2E4\uC74C \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74 ${Se(c)}`})}),r.add({type:"hold",ms:3e3,say:"A\uBD80\uD130 K\uAE4C\uC9C0 \uC21C\uC11C\uB300\uB85C \uB098\uC654\uC2B5\uB2C8\uB2E4"}),r.events},check:s=>i.every((r,a)=>s.free[r]&&s.free[r].x===n(a).x&&s.free[r].z===n(a).z&&s.face[r])}}function Uh({first:i,second:e,unit:t}){let n=(s,r)=>s.map((a,o)=>{let l=o-(s.length-1)/2;return{id:a,x:l*.32,z:r+Math.abs(l)*.04,y:.016*(.5+o),rotY:-l*.12,face:!0}});return{piles:{hand:{x:0,z:1.5},pocket:{x:1.25,y:.05,z:.85},away:{x:-1.25,y:.05,z:.85}},start:()=>({hand:i.slice(),pocket:e.slice()}),fit:1.75,marks:[],labels:[],intro:`${t} \uB2E4\uC12F \uC7A5\uC744 \uBCF4\uC5EC \uC8FC\uACE0, \uB098\uC911\uC5D0 \uBCF4\uC5EC \uC904 \uB124 \uC7A5\uC740 \uC624\uB978\uCABD \uC8FC\uBA38\uB2C8\uC5D0 \uC228\uACA8 \uB461\uB2C8\uB2E4`,plan:s=>{let r=it(s);return r.add({type:"hold",ms:2e3,say:"\uB098\uC911\uC5D0 \uBCF4\uC5EC \uC904 \uB124 \uC7A5\uC740 \uC624\uB978\uCABD \uC8FC\uBA38\uB2C8\uC5D0 \uC228\uACA8 \uB461\uB2C8\uB2E4"}),r.add({type:"place",cards:n(i,0),stagger:120,say:`${t} \uB2E4\uC12F \uC7A5\uC744 \uD3BC\uCCD0 \uBCF4\uC5EC \uC8FC\uACE0, \uAD00\uAC1D\uC774 \uD55C \uC7A5\uC744 \uB9C8\uC74C\uC18D\uC73C\uB85C \uACE0\uB985\uB2C8\uB2E4`}),r.add({type:"hold",ms:2600,say:"\uAD00\uAC1D\uC740 \uC790\uAE30\uAC00 \uACE0\uB978 \uD55C \uC7A5\uB9CC \uAE30\uC5B5\uD569\uB2C8\uB2E4"}),r.add({type:"collect",ids:i.slice(),to:"away",face:!1,say:'"\uD55C \uC7A5\uC744 \uBE7C\uACA0\uC2B5\uB2C8\uB2E4." \uB2E4\uC12F \uC7A5\uC744 \uBAA8\uB450 \uC8FC\uBA38\uB2C8\uC5D0 \uB123\uC2B5\uB2C8\uB2E4'}),r.add({type:"place",cards:n(e,0),stagger:140,say:"\uAEBC\uB0B4\uB294 \uAC83\uC740 \uC228\uACA8 \uB454 \uB2E4\uB978 \uB124 \uC7A5\uC785\uB2C8\uB2E4"}),r.add({type:"hold",ms:3e3,say:"\uAD00\uAC1D\uC758 \uAC83\uB9CC \uC0AC\uB77C\uC9C4 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC9C0\uB9CC, \uB2E4\uC12F \uC7A5\uC774 \uBAA8\uB450 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4"}),r.events},check:s=>e.every(r=>s.free[r]&&s.face[r])&&i.every(r=>s.piles.away.includes(r))}}function sg(){let i=bt().BINARY_BITS,e=i.map((o,l)=>bt().monthsWithBit(o).map(c=>`H${c}${bt().HWATU_KINDS[c][l]}`)),t=7,n=`H${t}${bt().HWATU_KINDS[t][3]}`,s=e.flat(),r=e.map((o,l)=>bt().monthsWithBit(i[l]).includes(t)?l:-1).filter(o=>o>=0),a=(o,l,c)=>({id:e[o][l],x:-.85+l*.34,z:-.9+o*.55,y:.016*(.5+l*.6)+(c?.1:0),face:!0});return{piles:{deck:{x:0,z:1.7},ans:{x:1.35,z:1}},start:()=>({deck:s.slice(),ans:[n]}),views:["top","diag","side"],fit:1.65,fitV:1.95,lookAt:[.15,0,-.1],marks:r.map(o=>e[o][0]),labels:[],intro:"\uCCAB \uD328\uAC00 1, 2, 4, 8\uC6D4\uC778 \uBB36\uC74C \uB124 \uAC1C\uC785\uB2C8\uB2E4",plan:o=>{let l=it(o);return e.forEach((c,h)=>l.add({type:"place",cards:c.map((u,f)=>a(h,f)),stagger:80,dur:600,say:`${i[h]}\uC6D4 \uBB36\uC74C: \uCCAB \uD328\uAC00 ${i[h]}\uC6D4\uC785\uB2C8\uB2E4`})),l.add({type:"hold",ms:2200,say:`\uAD00\uAC1D\uC774 \uC0DD\uAC01\uD55C \uB2EC(\uC608: ${t}\uC6D4)\uC774 \uC788\uB294 \uBB36\uC74C\uC744 \uCC28\uB840\uB85C \uBB3B\uC2B5\uB2C8\uB2E4`}),r.forEach(c=>l.add({type:"place",cards:[a(c,0,!0)],dur:700,say:`${i[c]}\uC6D4 \uBB36\uC74C\uC5D0 \uC788\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uCCAB \uD328 ${i[c]}\uC744 \uB354\uD569\uB2C8\uB2E4`})),l.add({type:"hold",ms:2400,say:`${r.map(c=>i[c]).join(" + ")} = ${t}`}),l.add({type:"flipCard",ids:[n],say:`\uC0DD\uAC01\uD55C \uB2EC\uC740 ${t}\uC6D4\uC785\uB2C8\uB2E4`}),l.add({type:"hold",ms:2600,say:`\uC0DD\uAC01\uD55C \uB2EC\uC740 ${t}\uC6D4\uC785\uB2C8\uB2E4`}),l.events},check:o=>o.face[n]===!0&&r.reduce((l,c)=>l+i[c],0)===t}}function rg(){let i=["H1G","H3G","H12G","H8G","H11G"],e=n=>({id:i[n],x:-1+n*.5,z:.2,face:!1}),t=(n,s)=>({id:n,x:-.9+s*.6,z:-.85,face:!0});return{piles:{deck:{x:0,z:1.6}},start:()=>({deck:i.slice()}),props:()=>({pred:Lt("\uC608\uC5B8: \uBE44\uAD11",1,-.85,{w:.6,h:.3,vis:1})}),fit:1.5,marks:["H12G"],labels:[{id:"H12G",text:"\uBE44\uAD11"}],intro:"\uAD11 \uB2E4\uC12F \uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uBE44\uAD11\uC758 \uC790\uB9AC\uB9CC \uC555\uB2C8\uB2E4",plan:n=>{let s=it(n);return s.add({type:"place",cards:i.map((r,a)=>e(a)),stagger:150,say:"\uAD11 \uB2E4\uC12F \uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uBE44\uAD11\uC758 \uC790\uB9AC\uB9CC \uC555\uB2C8\uB2E4"}),["H1G","H8G","H3G"].forEach((r,a)=>s.add({type:"place",cards:[t(r,a)],say:`"\uD55C \uC7A5\uC744 \uACE0\uB974\uC138\uC694." ${tt(r)} \uAD11\uC744 \uACE0\uB974\uBA74 "\uADF8 \uD328\uB294 \uCE58\uC6C1\uB2C8\uB2E4"`})),s.add({type:"hold",ms:2200,say:'"\uC774\uBC88\uC5D0\uB3C4 \uACE0\uB974\uC138\uC694." \uAD00\uAC1D\uC774 \uBE44\uAD11\uC744 \uACE0\uB974\uBA74 "\uC774 \uD328\uB97C \uB0A8\uAE30\uACA0\uC2B5\uB2C8\uB2E4"'}),s.add({type:"place",cards:[t("H11G",3)],say:"\uB0A8\uAE30\uAE30\uB85C \uD55C \uBE44\uAD11\uB9CC \uB450\uACE0 \uB098\uBA38\uC9C0\uB97C \uCE58\uC6C1\uB2C8\uB2E4"}),s.add({type:"flipCard",ids:["H12G"],say:"\uB0A8\uC740 \uD328\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),s.add({type:"hold",ms:2800,say:"\uC608\uC5B8\uACFC \uAC19\uC740 \uBE44\uAD11\uC785\uB2C8\uB2E4. \uACE0\uB978 \uD328\uB97C \uC4F8\uC9C0 \uCE58\uC6B8\uC9C0\uB294 \uB9C8\uC220\uC0AC\uAC00 \uC815\uD569\uB2C8\uB2E4"}),s.events},check:n=>n.face.H12G===!0&&["H1G","H8G","H3G","H11G"].every(s=>n.free[s].z===-.85)}}var is=(i,e,t,n,s={})=>({kind:"hand",side:i,x:e,y:t,z:n,...s}),Fh=(i,e,t=!0,n={})=>({kind:"coin",x:i,y:dt.coin,z:e,rx:t?0:gt,...n}),ag=()=>jt({props:()=>({L:is("L",-.45,.3,.15),R:is("R",.6,.48,.1,{rz:gt}),coin:{kind:"coin",x:-.45,y:.44,z:-.2,rx:gt/2}}),fit:.82,lookAt:[.07,.32,0],views:["diag","side","top"],marks:["coin"],labels:[{id:"coin",text:"\uB3D9\uC804"}],intro:"\uC67C\uC190 \uC190\uB05D\uC5D0 \uB3D9\uC804\uC744 \uC138\uC6CC \uB4ED\uB2C8\uB2E4",plan:i=>{i.hold("\uC67C\uC190 \uC190\uB05D\uC5D0 \uB3D9\uC804\uC744 \uC138\uC6CC \uB4ED\uB2C8\uB2E4",1800),i.set("\uC624\uB978\uC190\uC774 \uB2E4\uAC00\uC640 \uB3D9\uC804\uC744 \uB36E\uC2B5\uB2C8\uB2E4",{R:{x:-.43,y:.56,z:-.08}},{dur:1100}),i.set("\uB36E\uB294 \uC21C\uAC04 \uC67C\uC190\uC774 \uB3D9\uC804\uC744 \uB193\uC544 \uC190\uBC14\uB2E5 \uC548\uC73C\uB85C \uB5A8\uC5B4\uB728\uB9BD\uB2C8\uB2E4",{coin:{y:.35,z:.1,rx:0},R:{closed:1}},{dur:700}),i.set("\uC624\uB978\uC190\uC740 \uB3D9\uC804\uC744 \uC954 \uCC99 \uB5A0\uB098\uACE0, \uB9C8\uC220\uC0AC\uC758 \uB208\uB3C4 \uC624\uB978\uC190\uC744 \uB530\uB77C\uAC11\uB2C8\uB2E4",{R:{x:.55,y:.5,z:.05}},{dur:1200}),i.set("\uC67C\uC190\uC740 \uB3D9\uC804\uC744 \uC954 \uCC44 \uD798\uC744 \uBE7C\uACE0 \uB0B4\uB9BD\uB2C8\uB2E4",{L:{y:.22,closed:1},coin:{y:.27}},{dur:900}),i.hold("\uAD00\uAC1D\uC740 \uC624\uB978\uC190\uC5D0 \uB3D9\uC804\uC774 \uC788\uB2E4\uACE0 \uBBFF\uC2B5\uB2C8\uB2E4",2200),i.set("\uC624\uB978\uC190\uC744 \uD3B4\uBA74 \uBE44\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",{R:{closed:0,rz:0}},{dur:1e3}),i.hold("\uC624\uB978\uC190\uC744 \uD3B4\uBA74 \uBE44\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",1600),i.set("\uB3D9\uC804\uC740 \uCC98\uC74C\uBD80\uD130 \uC67C\uC190\uC5D0 \uC788\uC5C8\uC2B5\uB2C8\uB2E4",{L:{closed:0,y:.3},coin:{y:.35}},{dur:900}),i.hold("\uB3D9\uC804\uC740 \uCC98\uC74C\uBD80\uD130 \uC67C\uC190\uC5D0 \uC788\uC5C8\uC2B5\uB2C8\uB2E4",2400)},check:i=>i.props.coin.x===i.props.L.x&&i.props.R.closed===0&&i.props.L.closed===0}),og=()=>jt({props:()=>({R:is("R",0,.3,0),coin:{kind:"coin",x:0,y:.35,z:-.12,gold:!0}}),fit:.55,lookAt:[0,.27,0],views:["diag","below","side"],marks:["coin"],labels:[{id:"coin",text:"500\uC6D0"}],intro:"\uC190\uBC14\uB2E5 \uC704\uC5D0 \uB3D9\uC804\uC744 \uC62C\uB9BD\uB2C8\uB2E4",plan:i=>{i.hold("\uC190\uBC14\uB2E5 \uC704\uC5D0 \uB3D9\uC804\uC744 \uC62C\uB9BD\uB2C8\uB2E4",1800),i.set("\uAC00\uC6B4\uB370 \uC190\uAC00\uB77D\uC73C\uB85C \uB3D9\uC804\uC744 \uC190\uBC14\uB2E5 \uAC00\uC6B4\uB370\uB85C \uBC00\uC5B4 \uB123\uC2B5\uB2C8\uB2E4",{coin:{z:.03}},{dur:1e3}),i.set("\uC190\uC744 \uC0B4\uC9DD \uC624\uBBC0\uB824 \uC5C4\uC9C0 \uCABD\uACFC \uC0C8\uB07C \uCABD \uB450\uB369 \uC0AC\uC774\uC5D0 \uB07C\uC6CC \uC7A1\uC2B5\uB2C8\uB2E4",{R:{closed:1}},{dur:900}),i.set("\uC190\uC744 \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4",{R:{rz:gt,closed:0},coin:{y:.25,rz:gt}},{dur:1300}),i.view("below","\uC544\uB798\uC5D0\uC11C \uBCF4\uBA74 \uB3D9\uC804\uC774 \uC190\uBC14\uB2E5\uC5D0 \uBD99\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"),i.hold("\uC544\uB798\uC5D0\uC11C \uBCF4\uBA74 \uB3D9\uC804\uC774 \uC190\uBC14\uB2E5\uC5D0 \uBD99\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",2400),i.view("diag","\uAD00\uAC1D \uCABD\uC5D0\uC11C\uB294 \uC190\uB4F1\uB9CC \uBCF4\uC785\uB2C8\uB2E4. \uC190\uAC00\uB77D\uC740 \uC0B4\uC9DD \uAD7D\uD799\uB2C8\uB2E4"),i.hold("\uAD00\uAC1D \uCABD\uC5D0\uC11C\uB294 \uC190\uB4F1\uB9CC \uBCF4\uC785\uB2C8\uB2E4. \uC190\uAC00\uB77D\uC740 \uC0B4\uC9DD \uAD7D\uD799\uB2C8\uB2E4",2200),i.set("\uB450\uB369\uC758 \uD798\uC744 \uBE7C\uBA74 \uB3D9\uC804\uC774 \uB5A8\uC5B4\uC838 \uB098\uC635\uB2C8\uB2E4",{coin:{y:dt.coin,x:.08,z:.1,rz:0}},{dur:800}),i.hold("\uB450\uB369\uC758 \uD798\uC744 \uBE7C\uBA74 \uB3D9\uC804\uC774 \uB5A8\uC5B4\uC838 \uB098\uC635\uB2C8\uB2E4",2200)},check:i=>i.props.coin.y===dt.coin&&i.props.R.rz===gt});function lg(){let i=[!0,!1,!1,!0,!1,!0,!1],e=[1,4,4,6,2],t=3,n=i.filter(Boolean).length,s=i.slice();e.forEach(l=>{s[l]=!s[l]});let r=s.filter((l,c)=>l&&c!==t).length,a=bt().coveredIsHeads(n,e.length,r),o={H:is("R",1.5,.35,.3,{rz:gt})};return i.forEach((l,c)=>{o[`c${c}`]=Fh(-.84+c*.28,0,l)}),jt({props:()=>JSON.parse(JSON.stringify(o)),fit:.98,views:["top","diag","side"],marks:[`c${t}`],intro:`\uB3D9\uC804 7\uAC1C, \uC55E\uBA74\uC740 ${n}\uAC1C(${n%2?"\uD640\uC218":"\uC9DD\uC218"})\uC785\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uB3CC\uC544\uC12D\uB2C8\uB2E4`,plan:l=>{l.hold(`\uB3D9\uC804 7\uAC1C, \uC55E\uBA74\uC740 ${n}\uAC1C(${n%2?"\uD640\uC218":"\uC9DD\uC218"})\uC785\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uB3CC\uC544\uC12D\uB2C8\uB2E4`,2400);let c=i.map(h=>h?0:gt);e.forEach((h,u)=>{c[h]+=gt,l.set(`"\uB4A4\uC9D1\uC5C8\uC5B4\uC694" ${u+1}\uBC88: \uB9C8\uC220\uC0AC\uB294 \uD640\uC9DD\uB9CC \uBC14\uAFD4 \uAE30\uC5B5\uD569\uB2C8\uB2E4 (${(n+u+1)%2?"\uD640":"\uC9DD"})`,{[`c${h}`]:{rx:c[h]}},{dur:700,lift:.18,gap:500})}),l.set("\uAD00\uAC1D\uC774 \uB3D9\uC804 \uD558\uB098\uB97C \uC190\uC73C\uB85C \uB36E\uC2B5\uB2C8\uB2E4",{H:{x:-.84+t*.28,y:.09,z:.05}},{dur:1100}),l.hold(`\uBCF4\uC774\uB294 \uC55E\uBA74\uC740 ${r}\uAC1C(${r%2?"\uD640":"\uC9DD"}). \uAE30\uB300\uD55C \uD640\uC9DD\uC740 ${(n+e.length)%2?"\uD640":"\uC9DD"}`,2800),l.hold(`\uADF8\uB798\uC11C \uB36E\uC778 \uB3D9\uC804\uC740 ${a?"\uC55E\uBA74":"\uB4B7\uBA74"}\uC785\uB2C8\uB2E4`,2200),l.set("\uC190\uC744 \uCE58\uC6B0\uBA74\u2026",{H:{x:1.5,y:.35,z:.3}},{dur:1e3}),l.hold(`${a?"\uC55E\uBA74":"\uB4B7\uBA74"}\uC785\uB2C8\uB2E4`,2400)},check:l=>(h=>Math.round(h.rx/gt)%2===0)(l.props[`c${t}`])===a})}function cg(){let i=[!1,!0,!1,!1,!0,!1,!1,!0,!1,!1],e=[0,4,6],t={};return i.forEach((n,s)=>{t[`c${s}`]=Fh(-.4+s%5*.3,-.25+Math.floor(s/5)*.32,n)}),jt({props:()=>JSON.parse(JSON.stringify(t)),fit:1.2,lookAt:[-.05,0,0],views:["top","diag","side"],marks:e.map(n=>`c${n}`),intro:"\uB3D9\uC804 10\uAC1C, \uC55E\uBA74\uC740 3\uAC1C\uC785\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uB208\uC744 \uAC10\uC2B5\uB2C8\uB2E4",plan:n=>{n.hold("\uB3D9\uC804 10\uAC1C, \uC55E\uBA74\uC740 3\uAC1C\uC785\uB2C8\uB2E4. \uB9C8\uC220\uC0AC\uB294 \uB208\uC744 \uAC10\uC2B5\uB2C8\uB2E4",2400),e.forEach((a,o)=>n.set("\uC55E\uBA74 \uC218\uC640 \uAC19\uC740 3\uAC1C\uB97C \uC544\uBB34\uAC70\uB098 \uC67C\uCABD\uC73C\uB85C \uC62E\uAE41\uB2C8\uB2E4",{[`c${a}`]:{x:-.95,z:-.3+o*.3}},{dur:800,lift:.1})),n.set("\uC62E\uAE34 3\uAC1C\uB97C \uBAA8\uB450 \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4",Object.fromEntries(e.map(a=>[`c${a}`,{rx:i[a]?gt:0}])),{dur:900,lift:.18,stagger:200});let s=e.filter(a=>!i[a]).length,r=i.filter((a,o)=>a&&!e.includes(o)).length;n.hold(`\uB208\uC744 \uB728\uBA74 \uC67C\uCABD \uC55E\uBA74 ${s}\uAC1C, \uC624\uB978\uCABD \uC55E\uBA74 ${r}\uAC1C\uB85C \uAC19\uC2B5\uB2C8\uB2E4`,3200)},check:n=>{let s=l=>Math.round(l.rx/gt)%2===0,r=Object.keys(n.props),a=r.filter(l=>n.props[l].x<-.7),o=r.filter(l=>n.props[l].x>=-.7);return a.length===3&&a.filter(l=>s(n.props[l])).length===o.filter(l=>s(n.props[l])).length}})}function qa({lines:i,intro:e,env:t,final:n,fit:s=1.15}){let r={};return i.forEach(([a],o)=>{r[`n${o}`]=Lt(a,0,-.75+o*.32,{w:1.1,h:.26})}),t&&(r.env=Lt("\uC608\uC5B8",1,-.75,{w:.42,h:.28,vis:1}),r.pred=Lt(t,1,-.75,{w:.42,h:.28})),jt({props:()=>JSON.parse(JSON.stringify(r)),fit:t?1.45:s,fitV:.25+i.length*.2,lookAt:[t?.25:0,0,-.75+(i.length-1)*.16],views:["top","diag"],marks:n?[`n${i.length-1}`,...t?["pred"]:[]]:[],intro:e,plan:a=>{a.hold(e,2e3),i.forEach(([,o],l)=>a.set(o,{[`n${l}`]:{vis:1}},{dur:700,lift:.08,gap:900})),t&&a.set("\uC608\uC5B8\uC744 \uD3BC\uCE58\uBA74\u2026",{env:{vis:0},pred:{vis:1}},{dur:900,lift:.1}),a.hold(n||"\uB05D",2800)},check:a=>i.every((o,l)=>a.props[`n${l}`].vis===1)&&(!t||a.props.pred.vis===1)})}function hg(){let i=bt().trick1089(732);return qa({intro:"\uC608\uC5B8\uC744 \uC801\uC5B4 \uB450\uACE0, \uAD00\uAC1D\uC774 \uC138 \uC790\uB9AC \uC218\uB97C \uC815\uD569\uB2C8\uB2E4",env:"1089",lines:[["732","\uCCAB \uC790\uB9AC\uC640 \uB05D \uC790\uB9AC\uAC00 \uB2E4\uB978 \uC138 \uC790\uB9AC \uC218: 732"],[`${i.a} \u2212 ${i.b} = ${i.diff}`,"\uB4A4\uC9D1\uC740 \uC218\uC640 \uBE44\uAD50\uD574 \uD070 \uC218\uC5D0\uC11C \uC791\uC740 \uC218\uB97C \uBE8D\uB2C8\uB2E4"],[`${i.diff} + ${i.diffRev} = ${i.sum}`,"\uADF8 \uB2F5\uC744 \uB4A4\uC9D1\uC5B4 \uB354\uD569\uB2C8\uB2E4"]],final:"\uC608\uC5B8\uACFC \uAC19\uC740 1089\uC785\uB2C8\uB2E4"})}function ug(){let r=bt().birthdayCode(8,15);return qa({intro:"\uAD00\uAC1D\uC774 \uACC4\uC0B0\uAE30\uB85C \uC0DD\uC77C\uC744 \uACC4\uC0B0\uD569\uB2C8\uB2E4. \uC608: 8\uC6D4 15\uC77C",lines:[["8 \xD7 5 = 40","\uD0DC\uC5B4\uB09C \uB2EC \xD7 5"],["(40 + 6) \xD7 4 = 184","6\uC744 \uB354\uD558\uACE0 4\uB97C \uACF1\uD569\uB2C8\uB2E4"],["(184 + 9) \xD7 5 = 965","9\uB97C \uB354\uD558\uACE0 5\uB97C \uACF1\uD569\uB2C8\uB2E4"],[`965 + 15 = ${r}`,`\uD0DC\uC5B4\uB09C \uB0A0\uC744 \uB354\uD574 ${r}\uB9CC \uC54C\uB824 \uC90D\uB2C8\uB2E4`],[`${r} \u2212 165 = ${r-165}`,"\uB9C8\uC220\uC0AC\uB294 165\uB97C \uBE8D\uB2C8\uB2E4"],["8\uC6D4 15\uC77C","\uC55E\uC790\uB9AC\uB294 \uB2EC, \uB4A4 \uB450 \uC790\uB9AC\uB294 \uB0A0\uC785\uB2C8\uB2E4"]],final:"\uC0DD\uC77C\uC740 8\uC6D4 15\uC77C\uC785\uB2C8\uB2E4"})}function dg(){return qa({intro:"\uAD00\uAC1D\uC774 \uB9C8\uC74C\uC18D\uC73C\uB85C \uC22B\uC790 \uD558\uB098\uB97C \uC0DD\uAC01\uD569\uB2C8\uB2E4. \uC608: 7",env:"5",lines:[["7 \xD7 2 = 14","2\uB97C \uACF1\uD558\uC138\uC694"],["14 + 10 = 24","10\uC744 \uB354\uD558\uC138\uC694"],[`24 \xF7 2 = ${24/2}`,"2\uB85C \uB098\uB204\uC138\uC694"],[`${24/2} \u2212 7 = 5`,"\uCC98\uC74C \uC0DD\uAC01\uD55C \uC218\uB97C \uBE7C\uC138\uC694"]],final:"\uCC98\uC74C \uC218\uAC00 \uC0AC\uB77C\uC838\uC11C \uB2F5\uC740 \uC5B8\uC81C\uB098 10\uC758 \uC808\uBC18, 5\uC785\uB2C8\uB2E4"})}function fg(){return qa({intro:"\uAD00\uAC1D\uC774 \uC218\uB97C \uC801\uACE0, \uAC19\uC740 \uC22B\uC790\uB97C \uC11E\uC740 \uC218\uC640\uC758 \uCC28\uB97C \uAD6C\uD569\uB2C8\uB2E4",lines:[["5284 \u2212 4825 = 459","\uC11E\uC740 \uC218\uC640\uC758 \uCC28\uB294 \uC5B8\uC81C\uB098 9\uC758 \uBC30\uC218\uC785\uB2C8\uB2E4"],["4 \xB7 \u25CB \xB7 9","0\uC774 \uC544\uB2CC \uC22B\uC790 \uD558\uB098(5)\uB97C \uC228\uAE30\uACE0 \uB098\uBA38\uC9C0\uB97C \uBD88\uB7EC \uC90D\uB2C8\uB2E4"],["4 + 9 = 13 \u2192 1 + 3 = 4","\uBD88\uB7EC \uC900 \uC22B\uC790\uB97C \uB354\uD574 \uD55C \uC790\uB9AC\uB85C \uC904\uC785\uB2C8\uB2E4"],["9 \u2212 4 = 5","9\uC5D0\uC11C \uBE7C\uBA74 \uC228\uAE34 \uC22B\uC790\uC785\uB2C8\uB2E4"]],final:"\uC228\uAE34 \uC22B\uC790\uB294 5\uC785\uB2C8\uB2E4"})}function pg(){let t=[0,1,2,7,8,9,14,15,16].map(s=>9+s),n={};for(let s=0;s<28;s++){let r=3+s;n[`d${r}`]={kind:"note",txt:String(r),w:.24,h:.2,x:-.84+s%7*.28,y:dt.note,z:-.5+Math.floor(s/7)*.24}}return n.sum=Lt("17 \xD7 9 = 153",0,.62,{w:.9,h:.24}),jt({props:()=>JSON.parse(JSON.stringify(n)),fit:1.05,fitV:.85,lookAt:[0,0,.05],views:["top","diag"],marks:["d17","sum"],intro:"\uB2EC\uB825\uC5D0\uC11C \uAD00\uAC1D\uC774 3\xD73 \uB124\uBAA8\uB97C \uACE0\uB985\uB2C8\uB2E4",plan:s=>{s.hold("\uB2EC\uB825\uC5D0\uC11C \uAD00\uAC1D\uC774 3\xD73 \uB124\uBAA8\uB97C \uACE0\uB985\uB2C8\uB2E4",2e3),s.set("\uC774 \uC544\uD649 \uB0A0\uC9DC\uC785\uB2C8\uB2E4",Object.fromEntries(t.map(r=>[`d${r}`,{y:.05}])),{dur:800,stagger:60}),s.hold("\uB9C8\uC220\uC0AC\uB294 \uAC00\uC6B4\uB370 \uB0A0\uC9DC(17\uC77C)\uB9CC \uBD05\uB2C8\uB2E4",2400),s.set("\uAC00\uC6B4\uB370 \xD7 9\uAC00 \uC544\uD649 \uB0A0\uC9DC\uC758 \uD569\uC785\uB2C8\uB2E4",{sum:{vis:1}},{dur:800,lift:.08}),s.hold("\uD569\uC740 153\uC785\uB2C8\uB2E4. \uACC4\uC0B0\uAE30\uB85C \uB354\uD574\uB3C4 \uAC19\uC2B5\uB2C8\uB2E4",3e3)},check:s=>t.every(r=>s.props[`d${r}`].y===.05)&&s.props.sum.vis===1})}function mg(){let e=bt().magicSquare(52),t=[[0,0],[1,2],[2,3],[3,1]],n={};e.forEach((r,a)=>r.forEach((o,l)=>{n[`q${a}${l}`]=Lt(String(o),-.48+l*.32,-.48+a*.32,{w:.28,h:.28})})),n.n=Lt("52",.95,-.48,{w:.34,h:.3,vis:1});let s=[...t,...e.flatMap((r,a)=>r.map((o,l)=>[a,l])).filter(([r,a])=>!t.some(([o,l])=>o===r&&l===a))];return jt({props:()=>JSON.parse(JSON.stringify(n)),fit:1.2,fitV:.85,lookAt:[.2,0,0],views:["top","diag"],marks:t.map(([r,a])=>`q${r}${a}`),intro:"\uAD00\uAC1D\uC774 \uBD80\uB978 \uC22B\uC790\uB294 52\uC785\uB2C8\uB2E4",plan:r=>{r.hold("\uAD00\uAC1D\uC774 \uBD80\uB978 \uC22B\uC790\uB294 52\uC785\uB2C8\uB2E4",2e3),s.forEach(([a,o],l)=>r.set(l<4?`\uAE08\uC0C9 \uB124 \uCE78\uB9CC \uACC4\uC0B0\uD569\uB2C8\uB2E4: ${["N\u221220","N\u221221","N\u221218","N\u221219"][l]} = ${e[a][o]}`:"\uB098\uBA38\uC9C0 \uCE78\uC740 \uC678\uC6CC \uB454 1~12\uB97C \uCC44\uC6C1\uB2C8\uB2E4",{[`q${a}${o}`]:{vis:1}},{dur:500,lift:.06,gap:l<4?700:120})),r.hold("\uAC00\uB85C, \uC138\uB85C, \uB300\uAC01\uC120, \uB124 \uADC0\uD241\uC774\uC758 \uD569\uC774 \uBAA8\uB450 52\uC785\uB2C8\uB2E4",3200)},check:r=>Object.keys(r.props).every(a=>r.props[a].vis===1)})}function gg(){let i=bt().ageCards(),e=[1,2,8,16],t={};return i.forEach((n,s)=>{t[`a${s}`]=Lt(`${n[0]}
${n.slice(1,4).join(" ")} \u2026`,-.6+s%3*.6,-.35+Math.floor(s/3)*.45,{w:.5,h:.36,vis:1})}),t.age=Lt("27",0,.55,{w:.4,h:.3}),jt({props:()=>JSON.parse(JSON.stringify(t)),fit:1,fitV:.85,views:["top","diag"],marks:["age"],intro:"1~63\uC774 \uB098\uB258\uC5B4 \uC801\uD78C \uCE74\uB4DC \uC5EC\uC12F \uC7A5\uC785\uB2C8\uB2E4",plan:n=>{n.hold("1~63\uC774 \uB098\uB258\uC5B4 \uC801\uD78C \uCE74\uB4DC \uC5EC\uC12F \uC7A5\uC785\uB2C8\uB2E4. \uCCAB \uC22B\uC790\uB294 1, 2, 4, 8, 16, 32\uC785\uB2C8\uB2E4",2600),n.set("\uAD00\uAC1D\uC774 \uB098\uC774\uAC00 \uC801\uD78C \uCE74\uB4DC\uB97C \uACE8\uB77C \uC55E\uC73C\uB85C \uB0C5\uB2C8\uB2E4",Object.fromEntries(i.map((s,r)=>[r,s[0]]).filter(([,s])=>e.includes(s)).map(([s])=>[`a${s}`,{y:.06,z:t[`a${s}`].z+.06}])),{dur:900,stagger:150}),n.hold(`\uACE0\uB978 \uCE74\uB4DC\uC758 \uCCAB \uC22B\uC790\uB97C \uB354\uD569\uB2C8\uB2E4: ${e.join(" + ")}`,2600),n.set(`\uB098\uC774\uB294 ${e.reduce((s,r)=>s+r,0)}\uC0B4\uC785\uB2C8\uB2E4`,{age:{vis:1}},{dur:800,lift:.08}),n.hold(`\uB098\uC774\uB294 ${e.reduce((s,r)=>s+r,0)}\uC0B4\uC785\uB2C8\uB2E4`,2600)},check:n=>n.props.age.vis===1&&e.reduce((s,r)=>s+r,0)===27})}var ns=(i,e,t,n={})=>({kind:"die",x:e,y:dt.die,z:t,...qn(i),...n});function _g(){let i=[5,3,2],e=bt().diceHiddenSum(i[0]);return jt({props:()=>({d0:ns(i[0],-.6,.3),d1:ns(i[1],0,.45),d2:ns(i[2],.6,.25),h0:Lt(`${7-i[0]}`,-.55,.55,{w:.34,h:.22}),h1:Lt(`${i[1]} + ${7-i[1]}`,0,.55,{w:.4,h:.22}),h2:Lt(`${i[2]} + ${7-i[2]}`,.55,.55,{w:.4,h:.22}),total:Lt(`21 \u2212 ${i[0]} = ${e}`,0,-.55,{w:.8,h:.26})}),fit:1.05,lookAt:[0,.15,0],views:["diag","side","top"],marks:["d0","total"],labels:[{id:"d0",text:`\uB9E8 \uC704 ${i[0]}`}],intro:"\uAD00\uAC1D\uC774 \uC8FC\uC0AC\uC704 \uC138 \uAC1C\uB97C \uAD74\uB838\uC2B5\uB2C8\uB2E4",plan:t=>{t.hold("\uAD00\uAC1D\uC774 \uC8FC\uC0AC\uC704 \uC138 \uAC1C\uB97C \uAD74\uB838\uC2B5\uB2C8\uB2E4",1600),t.set("\uD0D1\uC73C\uB85C \uC313\uC2B5\uB2C8\uB2E4",{d2:{x:0,z:0}},{dur:800,lift:.15}),t.set("\uD0D1\uC73C\uB85C \uC313\uC2B5\uB2C8\uB2E4",{d1:{x:0,z:0,y:dt.die*3}},{dur:800,lift:.15}),t.set("\uD0D1\uC73C\uB85C \uC313\uC2B5\uB2C8\uB2E4",{d0:{x:0,z:0,y:dt.die*5}},{dur:800,lift:.15}),t.hold(`\uBCF4\uC774\uB294 \uAC83\uC740 \uB9E8 \uC704 ${i[0]}\uBFD0\uC785\uB2C8\uB2E4. \uB9DE\uB2FF\uC740 \uB2E4\uC12F \uBA74\uC740 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4`,2400),t.set("\uB9C8\uC8FC \uBCF4\uB294 \uBA74\uC758 \uD569\uC740 7\uC774\uBBC0\uB85C \uC228\uC740 \uD569\uC740 21 \u2212 \uB9E8 \uC704",{total:{vis:1}},{dur:800,lift:.08}),t.hold(`\uC228\uC740 \uB2E4\uC12F \uBA74\uC758 \uD569\uC740 ${e}\uC785\uB2C8\uB2E4`,2400),t.set("\uD0D1\uC744 \uD5C8\uBB3C\uC5B4 \uC228\uC740 \uBA74\uC744 \uB354\uD574 \uBD05\uB2C8\uB2E4",{d0:{x:-.55,y:dt.die,z:.25},d1:{x:0,y:dt.die,z:.25},d2:{x:.55,z:.25}},{dur:1e3,lift:.15,stagger:150}),t.set(`${7-i[0]} + ${i[1]} + ${7-i[1]} + ${i[2]} + ${7-i[2]} = ${e}`,j0(["h0","h1","h2"]),{dur:800,stagger:150}),t.hold(`${7-i[0]} + ${i[1]} + ${7-i[1]} + ${i[2]} + ${7-i[2]} = ${e}`,3e3)},check:t=>Ws(t.props.d0)===i[0]&&t.props.total.vis===1&&7-i[0]+7+7===e})}function xg(){let i=[4,2,6],e=3,t=i.reduce((n,s)=>n+s,0)+(7-i[0])+e;return jt({props:()=>({d0:ns(i[0],-.45,0),d1:ns(i[1],0,0),d2:ns(i[2],.45,0),s1:Lt(`${i.join(" + ")} = ${i.reduce((n,s)=>n+s,0)}`,-.5,-.55,{w:.7,h:.22}),s2:Lt(`+ \uBC14\uB2E5 ${7-i[0]}`,.35,-.55,{w:.55,h:.22}),s3:Lt(`+ \uB2E4\uC2DC \uAD74\uB9B0 ${e} = ${t}`,-.1,-.85,{w:.95,h:.22}),m:Lt(`${e} + ${i[1]} + ${i[2]} + 7 = ${t}`,0,.6,{w:1.1,h:.26})}),fit:1.05,fitV:.95,views:["diag","top","side"],marks:["m"],labels:[{id:"d0",text:"\uAD00\uAC1D\uC774 \uACE0\uB978 \uC8FC\uC0AC\uC704"}],intro:"\uB9C8\uC220\uC0AC\uAC00 \uB3CC\uC544\uC120 \uC0AC\uC774 \uAD00\uAC1D\uC774 \uC8FC\uC0AC\uC704 \uC138 \uAC1C\uB97C \uAD74\uB9BD\uB2C8\uB2E4",plan:n=>{n.set("\uAD00\uAC1D\uC774 \uC138 \uC717\uBA74\uC744 \uB354\uD569\uB2C8\uB2E4",{s1:{vis:1}},{dur:700}),n.set(`\uC544\uBB34 \uC8FC\uC0AC\uC704\uB098 \uB4E4\uC5B4 \uBC14\uB2E5 \uBA74(${7-i[0]})\uB3C4 \uB354\uD569\uB2C8\uB2E4`,{d0:{y:.35,...qn(7-i[0]),rx:qn(7-i[0]).rx}},{dur:1100}),n.set(`\uC544\uBB34 \uC8FC\uC0AC\uC704\uB098 \uB4E4\uC5B4 \uBC14\uB2E5 \uBA74(${7-i[0]})\uB3C4 \uB354\uD569\uB2C8\uB2E4`,{s2:{vis:1}},{dur:600});let s=qn(e);n.set("\uADF8 \uC8FC\uC0AC\uC704\uB97C \uB2E4\uC2DC \uAD74\uB9BD\uB2C8\uB2E4",{d0:{y:dt.die,rx:s.rx+4*gt,rz:s.rz+2*gt,x:-.5}},{dur:1300,lift:.3}),n.set("\uC0C8 \uC717\uBA74\uB3C4 \uB354\uD574 \uD569\uACC4\uB9CC \uAE30\uC5B5\uD569\uB2C8\uB2E4",{s3:{vis:1}},{dur:700}),n.hold("\uB9C8\uC220\uC0AC\uB294 \uB3CC\uC544\uC11C\uC11C \uC9C0\uAE08 \uBCF4\uC774\uB294 \uC138 \uC717\uBA74\uC5D0 7\uC744 \uB354\uD569\uB2C8\uB2E4",2400),n.set(`${e} + ${i[1]} + ${i[2]} + 7 = ${t}`,{m:{vis:1}},{dur:800,lift:.08}),n.hold(`\uD569\uACC4\uB294 ${t}\uC785\uB2C8\uB2E4`,2800)},check:n=>Ws(n.props.d0)+Ws(n.props.d1)+Ws(n.props.d2)+7===t})}var yg=()=>jt({props:()=>({H:is("R",0,.38,0,{rx:gt/2}),B:{kind:"band",r:.075,x:-.07,y:.52,z:0,rx:gt/2}}),fit:.45,lookAt:[0,.48,0],views:["diag","side","top"],marks:["B"],labels:[{id:"B",text:"\uACE0\uBB34\uC904"}],intro:"\uAC80\uC9C0\uC640 \uAC00\uC6B4\uB370 \uC190\uAC00\uB77D \uBC11\uB3D9\uC5D0 \uACE0\uBB34\uC904\uC744 \uAC81\uB2C8\uB2E4",plan:i=>{i.hold("\uAC80\uC9C0\uC640 \uAC00\uC6B4\uB370 \uC190\uAC00\uB77D \uBC11\uB3D9\uC5D0 \uACE0\uBB34\uC904\uC744 \uAC81\uB2C8\uB2E4",2200),i.view("top","\uC8FC\uBA39\uC744 \uC958 \uB54C \uACE0\uBB34\uC904\uC744 \uC190\uBC14\uB2E5 \uCABD\uC73C\uB85C \uB2F9\uACA8 \uB298\uB9BD\uB2C8\uB2E4"),i.set("\uC8FC\uBA39\uC744 \uC958 \uB54C \uACE0\uBB34\uC904\uC744 \uC190\uBC14\uB2E5 \uCABD\uC73C\uB85C \uB2F9\uACA8 \uB298\uB9BD\uB2C8\uB2E4",{B:{x:0,z:.08,s:1.6}},{dur:1e3}),i.set("\uB124 \uC190\uAC00\uB77D \uB05D\uC744 \uBAA8\uB450 \uACE0\uBB34\uC904 \uC548\uC5D0 \uB123\uC73C\uBA70 \uC8FC\uBA39\uC744 \uC961\uB2C8\uB2E4",{H:{closed:1},B:{y:.46}},{dur:1e3}),i.view("diag","\uC190\uB4F1 \uCABD\uC5D0\uC11C\uB294 \uB450 \uC190\uAC00\uB77D\uC5D0\uB9CC \uAC78\uB9B0 \uAC83\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4"),i.hold("\uC190\uB4F1 \uCABD\uC5D0\uC11C\uB294 \uB450 \uC190\uAC00\uB77D\uC5D0\uB9CC \uAC78\uB9B0 \uAC83\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4",2200),i.set("\uC190\uAC00\uB77D\uC744 \uD3B4\uBA74 \uACE0\uBB34\uC904\uC774 \uC57D\uC9C0\uC640 \uC0C8\uB07C\uC190\uAC00\uB77D\uC73C\uB85C \uAC74\uB108\uAC11\uB2C8\uB2E4",{H:{closed:0},B:{x:.07,y:.52,z:0,s:1}},{dur:800,lift:.04}),i.hold("\uC190\uAC00\uB77D\uC744 \uD3B4\uBA74 \uACE0\uBB34\uC904\uC774 \uC57D\uC9C0\uC640 \uC0C8\uB07C\uC190\uAC00\uB77D\uC73C\uB85C \uAC74\uB108\uAC11\uB2C8\uB2E4",2600)},check:i=>i.props.B.x>0&&i.props.H.closed===0}),vg=()=>jt({props:()=>({P:{kind:"pencil",x:0,y:.42,z:0},H:is("R",.32,.38,.05,{closed:1,ry:-gt/2})}),fit:.6,lookAt:[.05,.4,0],views:["side","diag","top"],intro:"\uC5F0\uD544 \uB05D\uC5D0\uC11C 3\uBD84\uC758 1\uCBE4\uC744 \uC5C4\uC9C0\uC640 \uAC80\uC9C0\uB85C \uB290\uC2A8\uD558\uAC8C \uC7A1\uC2B5\uB2C8\uB2E4",plan:i=>{i.hold("\uC5F0\uD544 \uB05D\uC5D0\uC11C 3\uBD84\uC758 1\uCBE4\uC744 \uC5C4\uC9C0\uC640 \uAC80\uC9C0\uB85C \uB290\uC2A8\uD558\uAC8C \uC7A1\uC2B5\uB2C8\uB2E4",2200);for(let e=0;e<10;e++){let t=e%2===0;i.set("\uC190\uBAA9\uC73C\uB85C \uC704\uC544\uB798\uB85C \uC791\uAC8C \uD754\uB4E4\uBA74 \uC5F0\uD544\uC774 \uC190\uAC00\uB77D \uC0AC\uC774\uC5D0\uC11C \uC2DC\uC18C\uCC98\uB7FC \uD754\uB4E4\uB9BD\uB2C8\uB2E4",{H:{y:t?.42:.34},P:{y:t?.44:.4,rz:t?-.32:.32}},{dur:200,gap:0})}i.set("\uBA48\uCD94\uBA74 \uD3C9\uBC94\uD55C \uC5F0\uD544\uC785\uB2C8\uB2E4",{H:{y:.38},P:{y:.42,rz:0}},{dur:600}),i.hold("\uD754\uB4E4\uB9AC\uB294 \uB05D\uACFC \uC190\uC758 \uC6C0\uC9C1\uC784\uC774 \uACB9\uCCD0 \uB208\uC5D0\uB294 \uC5F0\uD544\uC774 \uD718\uC5B4 \uBCF4\uC785\uB2C8\uB2E4",2800)},check:i=>i.props.P.rz===0});function Sg(){let i=[-.45,0,.45],e=dt.cup;return jt({props:()=>({c0:{kind:"cup",x:i[0],y:e,z:0},c1:{kind:"cup",x:i[1],y:e,z:0,rx:gt},c2:{kind:"cup",x:i[2],y:e,z:0}}),fit:1,lookAt:[0,.12,0],views:["diag","side","top"],intro:"\uAC00\uC6B4\uB370 \uCEF5\uB9CC \uBC14\uB85C \uC11C \uC788\uACE0 \uC591\uCABD\uC740 \uC5CE\uC5B4\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC5CE\uC5B4\uC9C4 \uCEF5\uC740 2\uAC1C(\uC9DD\uC218)",plan:t=>{let n=[0,gt,0],s=(a,o,l)=>{n[a]+=gt,n[o]+=gt,t.set(l,{[`c${a}`]:{rx:n[a]},[`c${o}`]:{rx:n[o]}},{dur:900,lift:.3,gap:500})};t.hold("\uAC00\uC6B4\uB370 \uCEF5\uB9CC \uBC14\uB85C \uC11C \uC788\uACE0 \uC591\uCABD\uC740 \uC5CE\uC5B4\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC5CE\uC5B4\uC9C4 \uCEF5\uC740 2\uAC1C(\uC9DD\uC218)",2600),bt().cupsSolution([!1,!0,!1]).forEach(([a,o],l)=>s(a,o,`${l+1}\uBC88\uC9F8: ${a+1}\uBC88\uACFC ${o+1}\uBC88 \uCEF5\uC744 \uD568\uAED8 \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4`)),t.hold("\uC138 \uBC88 \uB9CC\uC5D0 \uBAA8\uB450 \uBC14\uB85C \uC130\uC2B5\uB2C8\uB2E4",2e3),n[1]+=gt,t.set('"\uCC98\uC74C\uCC98\uB7FC \uB193\uACA0\uC2B5\uB2C8\uB2E4" \uD558\uBA70 \uAC00\uC6B4\uB370 \uCEF5\uB9CC \uC5CE\uC2B5\uB2C8\uB2E4. \uC5CE\uC5B4\uC9C4 \uCEF5\uC740 1\uAC1C(\uD640\uC218)',{c1:{rx:n[1]}},{dur:900,lift:.3}),t.hold("\uAD00\uAC1D \uCC28\uB840\uC785\uB2C8\uB2E4. \uCC98\uC74C\uACFC \uAC19\uC544 \uBCF4\uC774\uC9C0\uB9CC \uBC18\uB300\uC785\uB2C8\uB2E4",2400),s(0,1,"\uAD00\uAC1D\uC774 \uB450 \uAC1C\uB97C \uB4A4\uC9D1\uC5B4\uB3C4 \uC5CE\uC5B4\uC9C4 \uCEF5\uC740 \uC5EC\uC804\uD788 \uD640\uC218"),s(1,2,"\uB610 \uB4A4\uC9D1\uC5B4\uB3C4 \uD640\uC218"),s(0,2,"\uC138 \uBC88\uC9F8\uC5D0\uB3C4 \uD640\uC218. \uBAA8\uB450 \uBC14\uB85C \uC138\uC6B8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4"),t.hold("\uB450 \uAC1C\uC529 \uB4A4\uC9D1\uC73C\uBA74 \uC5CE\uC5B4\uC9C4 \uCEF5 \uC218\uC758 \uD640\uC9DD\uC740 \uBC14\uB00C\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4",3e3)},check:t=>["c0","c1","c2"].filter(n=>Math.round(t.props[n].rx/gt)%2===0).length%2===1})}function Mg(){let i=[-.5,0,.5],e=dt.cup;return jt({props:()=>({c0:{kind:"cup",x:i[0],y:e,z:0},c1:{kind:"cup",x:i[1],y:e,z:0},c2:{kind:"cup",x:i[2],y:e,z:0},b1:{kind:"ball",x:.35,y:dt.ball,z:.45},b2:{kind:"ball",x:0,y:dt.ball,z:0}}),fit:1.05,lookAt:[0,.25,0],views:["diag","side","below"],marks:["b2"],labels:[{id:"b2",text:"\uC228\uAE34 \uACF5"},{id:"b1",text:"\uBCF4\uC774\uB294 \uACF5",plain:!0}],intro:"\uAC00\uC6B4\uB370 \uCEF5 \uC548\uC5D0\uB294 \uACF5 \uD558\uB098\uAC00 \uBBF8\uB9AC \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",plan:t=>{t.hold("\uAC00\uC6B4\uB370 \uCEF5 \uC548\uC5D0\uB294 \uACF5 \uD558\uB098\uAC00 \uBBF8\uB9AC \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",2400),t.set("\uBCF4\uC774\uB294 \uACF5\uC744 \uAC00\uC6B4\uB370 \uCEF5 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4",{b1:{x:0,y:.32+dt.ball,z:0}},{dur:1e3,lift:.2}),t.set("\uC624\uB978\uCABD \uCEF5\uC744 \uADF8 \uC704\uC5D0 \uACB9\uCCD0 \uB36E\uC2B5\uB2C8\uB2E4",{c2:{x:0,y:e+.11}},{dur:1100,lift:.3}),t.view("side","\uC606\uC5D0\uC11C \uBCF4\uBA74 \uACF5\uC740 \uB450 \uCEF5 \uC0AC\uC774\uC5D0 \uAC07\uD600 \uC788\uC2B5\uB2C8\uB2E4"),t.hold("\uC606\uC5D0\uC11C \uBCF4\uBA74 \uACF5\uC740 \uB450 \uCEF5 \uC0AC\uC774\uC5D0 \uAC07\uD600 \uC788\uC2B5\uB2C8\uB2E4",2400),t.view("diag","\uD1A1 \uB450\uB4DC\uB9AC\uACE0 \uB450 \uCEF5\uC744 \uD568\uAED8 \uB4E4\uC5B4 \uC62C\uB9BD\uB2C8\uB2E4"),t.set("\uD1A1 \uB450\uB4DC\uB9AC\uACE0 \uB450 \uCEF5\uC744 \uD568\uAED8 \uB4E4\uC5B4 \uC62C\uB9BD\uB2C8\uB2E4",{c1:{y:e+.5},c2:{y:e+.61},b1:{y:.32+dt.ball+.5}},{dur:1300}),t.hold("\uC228\uACA8 \uB454 \uACF5\uC774 \uB4DC\uB7EC\uB098\uC11C, \uACF5\uC774 \uCEF5\uC744 \uB6AB\uACE0 \uB0B4\uB824\uAC04 \uAC83\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4",3e3)},check:t=>t.props.c1.y>.5&&t.props.b2.y===dt.ball&&t.props.b1.y>.8})}var bg=()=>jt({props:()=>({bill:{kind:"bill",x:0,y:dt.bill,z:0},k1:{kind:"clip",x:-.35,y:dt.clip,z:.45,s:1.6},k2:{kind:"clip",x:.35,y:dt.clip,z:.45,s:1.6}}),fit:.85,lookAt:[0,.15,0],views:["diag","top","side"],marks:["k1","k2"],intro:"\uC9C0\uD3D0 \uD55C \uC7A5\uACFC \uD074\uB9BD \uB450 \uAC1C\uC785\uB2C8\uB2E4",plan:i=>{i.hold("\uC9C0\uD3D0 \uD55C \uC7A5\uACFC \uD074\uB9BD \uB450 \uAC1C\uC785\uB2C8\uB2E4",1800),i.set("\uC9C0\uD3D0\uB97C \uC138\uC6CC S\uC790\uB85C \uC811\uC2B5\uB2C8\uB2E4",{bill:{y:.2,rx:gt/2,s:.55}},{dur:1100}),i.set("\uAC01 \uD074\uB9BD\uC774 \uC11C\uB85C \uB2E4\uB978 \uB450 \uACB9\uC744 \uBB3C\uB3C4\uB85D \uAF42\uC2B5\uB2C8\uB2E4",{k1:{x:-.08,y:.38,z:.01,rx:0},k2:{x:.08,y:.38,z:-.01,rx:0}},{dur:1e3,stagger:200,lift:.1}),i.hold("\uC704\uC5D0\uC11C \uBCF4\uBA74 S\uC790\uC758 \uBC14\uAE65 \uB450 \uACB9\uC529\uC744 \uAC01\uAC01 \uBB3C\uACE0 \uC788\uC2B5\uB2C8\uB2E4",2200),i.set("\uC591 \uB05D\uC744 \uC7A1\uACE0 \uD671 \uB2F9\uAE41\uB2C8\uB2E4",{bill:{s:1},k1:{x:-.02,y:.7,rz:1.2},k2:{x:.03,y:.75,rz:-1.2}},{dur:600}),i.set("\uD074\uB9BD\uC774 \uB5A8\uC5B4\uC9C0\uBA74 \uC11C\uB85C \uAC78\uB824 \uC788\uC2B5\uB2C8\uB2E4",{bill:{y:dt.bill,rx:0,z:-.2},k1:{x:-.04,y:.006,z:.38,rx:0,rz:0,ry:.5},k2:{x:.05,y:.014,z:.4,rx:0,rz:0,ry:-.6}},{dur:900}),i.hold("\uD074\uB9BD\uC774 \uB5A8\uC5B4\uC9C0\uBA74 \uC11C\uB85C \uAC78\uB824 \uC788\uC2B5\uB2C8\uB2E4",2800)},check:i=>Math.abs(i.props.k1.x-i.props.k2.x)<.1&&i.props.bill.s===1}),Oh={kruskal3d:eg,magchoice:tg,fivecard:ng,countstack:ig,princess:()=>Uh({first:["KS","QH","JC","KD","QC"],second:["KC","QD","JS","QS"],unit:"\uADF8\uB9BC \uCE74\uB4DC"}),hwvanish:()=>Uh({first:["H2Y","H4Y","H6Y","H9Y","H10Y"],second:["H5Y","H7Y","H8Y","H12Y"],unit:"\uC5F4\uB057 \uD328"}),hwthinkmonth:sg,hwfivegwang:rg,frenchdrop:ag,classicpalm:og,coinparity:lg,coinsplit:cg,num1089:hg,birthday:ug,alwaysfive:dg,missingdigit:fg,calendar:pg,magicsquare:mg,agecards:gg,dicestack:_g,dicesum:xg,bandjump:yg,rubberpencil:vg,threecups:Sg,cupsball:Mg,linkingclips:bg};var zh=Math.PI/180,Al=i=>i.k==="card",$s=i=>({x:i.x||0,z:i.z||0,y:i.hide?-.6:i.y??.016/2,rotY:-(i.r||0)*zh,face:!!i.face});function Ys(i){let e={x:i.x||0,y:i.y??dt[i.k],z:i.z||0,rx:0,ry:-(i.r||0)*zh,rz:0,s:i.s||1,vis:i.hide?0:1};return i.k==="coin"&&i.face===!1&&(e.rx=Math.PI),i.k==="coin"&&i.stand&&(e.rx=Math.PI/2),i.k==="die"&&Object.assign(e,qn(i.v||1)),i.k==="cup"&&i.down===!1&&(e.rx=Math.PI),i.k==="glass"&&i.flip&&(e.rx=Math.PI),i.k==="hand"&&(e.closed=i.closed?1:0,i.palm==="down"&&(e.rz=Math.PI),i.palm==="front"&&(e.rx=Math.PI/2)),(i.k==="band"||i.k==="clip")&&(e.rx=i.k==="band"?Math.PI/2:0),i.k==="rope"&&(e.len=i.len||.8),e}var Bh=(i,e)=>JSON.stringify(i)===JSON.stringify(e);function kh(i){let{start:e,steps:t}=i,n=Object.keys(e),s=n.filter(d=>Al(e[d])),r=n.filter(d=>!Al(e[d])),a=d=>Al(e[d])?e[d].id:d,o=[e,...t.map(d=>d.state)].flatMap(d=>n.filter(p=>!d[p].hide).map(p=>d[p])),l={card:[.32,.44],note:null,hand:[.2,.3],coin:[.13,.13],die:[.09,.09],cup:[.17,.17],ball:[.06,.06],band:[.12,.12],pencil:[.3,.05],clip:[.05,.08],bill:[.35,.17],cloth:[.3,.3],glass:[.16,.16]},c=d=>d.k==="note"?[(d.w||.46)/2,(d.h||.28)/2]:d.k==="rope"?[(d.len||.8)/2,.05]:d.k==="cloth"?[(d.w||.55)/2,(d.w||.55)/2]:l[d.k]||[.2,.2],h=o.flatMap(d=>[(d.x||0)-c(d)[0],(d.x||0)+c(d)[0]]),u=o.flatMap(d=>[(d.z||0)-c(d)[1],(d.z||0)+c(d)[1]]),f=o.map(d=>d.y||0),m=(Math.min(...h)+Math.max(...h))/2,_=(Math.min(...u)+Math.max(...u))/2,v=d=>e[d];return{piles:{},start:()=>({}),startFree:()=>Object.fromEntries(s.map(d=>{let p=$s(v(d));return[e[d].id,{x:p.x,y:p.y,z:p.z,rotY:p.rotY}]})),startFace:()=>Object.fromEntries(s.map(d=>[e[d].id,!!e[d].face])),props:()=>Object.fromEntries(r.map(d=>{let p=e[d];return[d,{kind:p.k,side:p.side,gold:p.gold,txt:p.txt,w:p.w,h:p.h,len:p.len,color:p.color,water:p.water,r:p.k==="band"?p.ring:void 0,...Ys(p)}]})),minR:1.3,fit:(Math.max(...h)-Math.min(...h))/2+.18,fitV:(Math.max(...u)-Math.min(...u))/2+.22,lookAt:[m,Math.min(.3,Math.max(...f)*.45),_],views:i.views||["diag","top","side"],marks:(i.marks||[]).map(a),labels:(i.labels3d||[]).map(d=>({...d,id:a(d.id)})),intro:t[0]?t[0].say:"",plan:()=>{let d=[],p=e;return t.forEach(S=>{let A=S.state,b=s.filter(T=>!Bh($s(p[T]),$s(A[T]))),E=r.filter(T=>!Bh(Ys(p[T]),Ys(A[T])));b.length&&d.push({type:"place",cards:b.map(T=>({id:e[T].id,...$s(A[T])})),stagger:b.length>6?50:120,dur:800,say:S.say}),E.length&&d.push({type:"prop",set:Object.fromEntries(E.map(T=>[T,Ys(A[T])])),dur:900,say:S.say,lift:0}),d.push({type:"hold",ms:S.ms||Math.max(1500,(S.say||"").length*55),say:S.say}),p=A}),d},check:d=>{let p=t[t.length-1].state,S=s.every(b=>{let E=$s(p[b]),T=d.free[e[b].id];return T&&Math.abs(T.x-E.x)<1e-9&&Math.abs(T.z-E.z)<1e-9&&!!d.face[e[b].id]===E.face}),A=r.every(b=>{let E=Ys(p[b]),T=d.props[b];return Math.abs(T.x-E.x)<1e-9&&Math.abs(T.z-E.z)<1e-9&&T.vis===E.vis});return S&&A}}}var Hh=["AS","7D","KC","3H","JS","9C","QD","5H","2S","10D","6C","8H","4D","QS"],wg=["9C","4H","KD","2S","JH","6C","QS","3D","8H","5S","10C","7D","AH","JD"],Tg=["5C","JD","8S","3H","KS","6D","10S","4C","AH","7H","2D","QS"],Eg=["QD","3C","9H","6S","JC","2H","KD","5S","10H","7C","4S","AD","JH","8S"],nu=["3H","8S","QD","2C","7H","KS","5D","9C","JH","4S","10D","6C"],Ag=["2C","9S","KD","4H","JC","7D","AS","3H","QS","5C","10H","8D","6S","KC","2D","9H","JS","4C","QD","7H","10S"],ht=(i,e)=>Gt(i)?{\uB294:"\uC740",\uAC00:"\uC774",\uB97C:"\uC744",\uB77C\uACE0:"\uC774\uB77C\uACE0"}[e]:e,dn=i=>Gt(i)?"\uD328":"\uCE74\uB4DC";function iu(i,e=4){let t=et(),n=[],s=t.overhandPeelTop(i,e),r=Se(i[0]),a=i.length;s.forEach((c,h)=>{n.push({type:"move",from:"right",to:"left",n:a-c.right.length,say:h===0?`\u2460 \uB9E8 \uC704 \uD55C \uC7A5(${r})\uB9CC \uBA3C\uC800 \uC67C\uCABD\uC5D0 \uB5A8\uC5B4\uB728\uB9BD\uB2C8\uB2E4`:"\u2461 \uB098\uBA38\uC9C0\uB294 \uBA87 \uC7A5\uC529 \uB369\uC5B4\uB9AC\uC9F8 \uADF8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4"}),a=c.right.length}),n.push({type:"hold",ms:1800,say:`${r}\uC740 \uC774\uC81C \uB9E8 \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`}),n.push({type:"pile",from:"left",to:"right",say:"\u2462 \uC774 \uB371\uC744 \uB2E4\uC2DC \uB4E4\uACE0 \uD55C \uBC88 \uB354 \uC11E\uC2B5\uB2C8\uB2E4"});let o=s[s.length-1].left,l=t.overhandRunToLast(o,1,e);return a=o.length,l.forEach((c,h)=>{n.push({type:"move",from:"right",to:"left",n:a-c.right.length,say:h===l.length-1?`\u2464 \uB05D\uC5D0 \uB0A8\uACA8 \uB454 \uD55C \uC7A5(${r})\uC744 \uB9C8\uC9C0\uB9C9\uC73C\uB85C \uC5B9\uC2B5\uB2C8\uB2E4`:"\u2463 \uC774\uBC88\uC5D0\uB3C4 \uB369\uC5B4\uB9AC\uC9F8 \uB0B4\uB9AC\uACE0, \uB9E8 \uB05D \uD55C \uC7A5\uC740 \uB0A8\uACA8 \uB461\uB2C8\uB2E4"}),a=c.right.length}),n.push({type:"flip",pile:"left",n:1,say:"\u2465 \uB9E8 \uC704 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC5B4 \uBCFC\uAE4C\uC694?"}),n.push({type:"hold",ms:2800,say:`${r}\uC774 \uB9E8 \uC704\uB85C \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4`}),n}var Cg=i=>({piles:{right:{x:.52},left:{x:-.52}},start:()=>({right:i.slice(),left:[]}),marks:[i[0]],labels:[{id:i[0],text:Se(i[0])}],intro:`\uB9E8 \uC704 ${Se(i[0])}(\uAE08\uC0C9 \uD14C\uB450\uB9AC)\uC774 \uC5B4\uB514\uB85C \uAC00\uB294\uC9C0 \uC9C0\uCF1C\uBCF4\uC138\uC694`,plan:()=>iu(i),check:e=>e.piles.left[0]===i[0]&&e.face[i[0]]===!0}),Rg=({deck:i,sel:e,other:t,at:n=7,selName:s=Se(e)})=>({piles:{deck:{x:0}},start:()=>({deck:i.slice()}),marks:[e],labels:[{id:e,text:Se(e)},{id:t,text:Se(t),plain:!0}],intro:`\uAD00\uAC1D\uC774 \uACE0\uB978 ${s}${ht(e,"\uB294")} \uC704\uC5D0\uC11C \uB458\uC9F8\uC785\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0\uB294 \uB2E4\uB978 \uCE74\uB4DC ${Se(t)}${ht(t,"\uAC00")} \uC788\uC2B5\uB2C8\uB2E4`,plan:()=>[{type:"hold",ms:1800,say:`\uAD00\uAC1D\uC774 \uACE0\uB978 ${s}${ht(e,"\uB294")} \uC704\uC5D0\uC11C \uB458\uC9F8\uC785\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0\uB294 \uB2E4\uB978 \uD328 ${Se(t)}${ht(t,"\uAC00")} \uC788\uC2B5\uB2C8\uB2E4`},{type:"view",name:"side",say:"\uB9E8 \uC704 \uB450 \uC7A5\uC758 \uB05D\uC744 \uC815\uD655\uD788 \uB9DE\uCDB0 \uD55C \uB369\uC5B4\uB9AC\uB85C \uC7A1\uC2B5\uB2C8\uB2E4"},{type:"flip",pile:"deck",n:2,say:`\uB450 \uC7A5\uC744 \uD55C \uC7A5\uCC98\uB7FC \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4. \uAD00\uAC1D\uC5D0\uAC8C\uB294 ${s}${ht(e,"\uAC00")} \uBCF4\uC785\uB2C8\uB2E4`},{type:"hold",ms:2200,say:"\uC606\uC5D0\uC11C \uBCF4\uBA74 \uB450 \uC7A5\uC774\uC9C0\uB9CC, \uC815\uBA74\uC5D0\uC11C\uB294 \uD55C \uC7A5\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4"},{type:"flip",pile:"deck",n:2,say:`\uB450 \uC7A5\uC744 \uD568\uAED8 \uB2E4\uC2DC \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4. \uC774\uC81C \uB9E8 \uC704\uB294 ${Se(t)}\uC785\uB2C8\uB2E4`},{type:"view",name:"diag",say:`\uAD00\uAC1D\uC740 \uB9E8 \uC704\uAC00 \uC5EC\uC804\uD788 ${s}${ht(e,"\uB77C\uACE0")} \uBBFF\uC2B5\uB2C8\uB2E4`},{type:"insert",pile:"deck",at:n,say:`\uB9E8 \uC704 \uD55C \uC7A5(\uC0AC\uC2E4\uC740 ${Se(t)})\uC744 \uAC00\uC6B4\uB370\uC5D0 \uAF42\uC2B5\uB2C8\uB2E4`},{type:"hold",ms:1400,say:"\uC190\uAC00\uB77D\uC744 \uD55C \uBC88 \uD295\uAE30\uBA74\u2026"},{type:"flip",pile:"deck",n:1,say:`\uB9E8 \uC704\uB97C \uB4A4\uC9D1\uC73C\uBA74 ${s}${ht(e,"\uAC00")} \uC62C\uB77C\uC640 \uC788\uC2B5\uB2C8\uB2E4`},{type:"hold",ms:2800,say:`${s}${ht(e,"\uAC00")} \uAC00\uC6B4\uB370\uC5D0\uC11C \uB9E8 \uC704\uB85C \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4`}],check:r=>r.piles.deck[0]===e&&r.face[e]===!0&&r.piles.deck.indexOf(t)===n}),Pg=({deck:i,bottom:e,second:t})=>({piles:{hand:{x:-.3,y:.55},table:{x:.58,z:.4}},fit:1.12,start:()=>({hand:i.slice(),table:[]}),lookAt:[.1,.3,0],views:["diag","side","below"],marks:[e],labels:[{id:e,text:Se(e)},{id:t,text:Se(t),plain:!0}],intro:"\uB4B7\uBA74\uC774 \uC704\uB85C \uC624\uAC8C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uB9E8 \uC544\uB798\uB97C \uAE30\uC5B5\uD558\uC138\uC694",plan:()=>[{type:"view",name:"below",say:`\uC544\uB798\uC5D0\uC11C \uBCF4\uBA74 \uB9E8 \uC544\uB798\uB294 ${tt(e)}\uC785\uB2C8\uB2E4`},{type:"hold",ms:1800,say:"\uAD00\uAC1D\uC5D0\uAC8C \uC774 \uD328\uB97C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"},{type:"shift",ids:[e],dz:-.18,say:"\uC57D\uC9C0\uB85C \uB9E8 \uC544\uB798 \uD55C \uC7A5\uB9CC \uBAB8 \uCABD\uC73C\uB85C \uC0B4\uC9DD \uB2F9\uAE41\uB2C8\uB2E4"},{type:"hold",ms:1800,say:`\uC55E\uCABD\uC5D0 \uB458\uC9F8 \uC7A5(${Se(t)})\uC758 \uB05D\uC774 \uB4DC\uB7EC\uB0A9\uB2C8\uB2E4`},{type:"take",id:t,to:"table",say:"\uC624\uB978\uC190\uC740 \uB4DC\uB7EC\uB09C \uB458\uC9F8 \uC7A5\uC744 \uBE7C\uB0B4 \uD14C\uC774\uBE14\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"},{type:"shift",ids:[e],dz:.18,say:"\uB2F9\uACBC\uB358 \uB9E8 \uC544\uB798 \uC7A5\uC740 \uC81C\uC790\uB9AC\uB85C \uBC00\uC5B4 \uB123\uC2B5\uB2C8\uB2E4"},{type:"view",name:"diag",say:`\uAD00\uAC1D\uC740 ${tt(e)}${ht(e,"\uAC00")} \uD14C\uC774\uBE14\uC5D0 \uB193\uC600\uB2E4\uACE0 \uBBFF\uC2B5\uB2C8\uB2E4`},{type:"flip",pile:"table",n:1,say:"\uD14C\uC774\uBE14\uC758 \uD328\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"},{type:"hold",ms:2800,say:`${tt(e)}${ht(e,"\uAC00")} ${tt(t)}\uB85C \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4`}],check:n=>n.piles.table[0]===t&&n.face[t]===!0&&n.piles.hand[n.piles.hand.length-1]===e}),Ig=({deck:i,bottom:e})=>({piles:{right:{x:.42,y:.5},left:{x:-.5,z:.1}},start:()=>({right:i.slice(),left:[]}),lookAt:[0,.25,0],marks:[e],labels:[{id:e,text:`${Se(e)} \uC608\uC5B8`}],intro:`\uC608\uC5B8\uC740 \uB9E8 \uC544\uB798 \uD328, ${tt(e)}\uC785\uB2C8\uB2E4`,plan:()=>[{type:"hold",ms:1600,say:"\uC624\uB978\uC190\uC740 \uC9E7\uC740 \uCABD\uC744 \uC704\uC5D0\uC11C \uC7A1\uACE0 \uC788\uC2B5\uB2C8\uB2E4"},...[3,2,3,2].map((t,n)=>({type:"move",from:"right",to:"left",n:t,fast:!0,say:n===0?"\uC67C\uC190\uC73C\uB85C \uC704\uCABD \uBA87 \uC7A5\uC744 \uB04C\uC5B4\uB0B4\uB9BD\uB2C8\uB2E4":"\uACC4\uC18D \uB0B4\uB9BD\uB2C8\uB2E4. \uC624\uB978\uC190 \uB369\uC5B4\uB9AC\uC758 \uB9E8 \uC544\uB798\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"})),{type:"hold",ms:1300,say:'\uAD00\uAC1D\uC774 "\uBA48\uCDB0"\uB77C\uACE0 \uB9D0\uD569\uB2C8\uB2E4'},{type:"tilt",pile:"right",angle:-1.25,say:"\uC624\uB978\uC190 \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uBC14\uB2E5 \uD328\uB97C \uAD00\uAC1D\uC5D0\uAC8C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"},{type:"hold",ms:2600,say:`\uC5B8\uC81C \uBA48\uCDB0\uB3C4 \uBCF4\uC774\uB294 \uAC83\uC740 \uCC98\uC74C \uBC14\uB2E5 \uD328, ${tt(e)}\uC785\uB2C8\uB2E4`},{type:"tilt",pile:"right",angle:0,say:"\uB369\uC5B4\uB9AC\uB97C \uB2E4\uC2DC \uB0B4\uB9BD\uB2C8\uB2E4"},{type:"hold",ms:2e3,say:`\uBD09\uD22C \uC18D \uC608\uC5B8\uB3C4 ${tt(e)}\uC785\uB2C8\uB2E4`}],check:t=>t.piles.right[t.piles.right.length-1]===e&&t.tilt.right===0}),Lg=({deck:i,n:e=7})=>{let t=i[0];return{piles:{deck:{x:-.5},a:{x:.45}},start:()=>({deck:i.slice()}),fit:1.15,marks:[t],labels:[{id:t,text:`\uC608\uC5B8 ${Se(t)}`}],intro:`\uB9E8 \uC704 ${Se(t)}${ht(t,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`,plan:()=>[{type:"hold",ms:1800,say:`\uB9E8 \uC704 ${Se(t)}${ht(t,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`},{type:"move",from:"deck",to:"a",n:e,say:`\uAD00\uAC1D\uC774 \uC704\uCABD \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. ${Se(t)}${ht(t,"\uB294")} \uADF8 \uB369\uC5B4\uB9AC \uB9E8 \uC704\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`},{type:"pile",from:"deck",to:"a",yaw:Math.PI/2,say:"\uB0A8\uC740 \uB369\uC5B4\uB9AC\uB97C 90\uB3C4 \uB3CC\uB824 \uADF8 \uC704\uC5D0 \uC2ED\uC790\uB85C \uC62C\uB9BD\uB2C8\uB2E4"},{type:"view",name:"side",say:"\uC7A0\uC2DC \uB2E4\uB978 \uC774\uC57C\uAE30\uB85C \uC2DC\uAC04\uC744 \uB055\uB2C8\uB2E4"},{type:"hold",ms:2400,say:`\uC2ED\uC790 \uC544\uB798\uC5D0\uB294 \uCC98\uC74C\uC758 \uB9E8 \uC704 ${Se(t)}${ht(t,"\uAC00")} \uADF8\uB300\uB85C \uC788\uC2B5\uB2C8\uB2E4`},{type:"view",name:"diag",say:"\uAD00\uAC1D\uC740 \uC5B4\uB290 \uB369\uC5B4\uB9AC\uAC00 \uC704\uC600\uB294\uC9C0 \uC78A\uC5B4\uBC84\uB9BD\uB2C8\uB2E4"},{type:"move",from:"a",to:"deck",n:i.length-e,say:"\uC2ED\uC790\uB85C \uC62C\uB9B0 \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uCE58\uC6C1\uB2C8\uB2E4"},{type:"flipCard",ids:[t],say:'"\uC798\uB9B0 \uC790\uB9AC"\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026'},{type:"hold",ms:2800,say:`\uC608\uC5B8\uD55C ${tt(t)}\uC785\uB2C8\uB2E4`}],check:n=>n.piles.a[0]===t&&n.face[t]===!0}};function Dg(){let i=et(),e=[];for(let s=0;s<6;s++)e.push({type:"move",from:"deck",to:"right",n:1,fast:!0,say:"\uC704\uC5D0\uC11C 6\uC7A5\uC744 \uD55C \uC7A5\uC529 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. \uADF8\uB7EC\uBA74 \uC774 \uB369\uC5B4\uB9AC\uB294 \uC21C\uC11C\uAC00 \uB4A4\uC9D1\uD799\uB2C8\uB2E4"});e.push({type:"pile",from:"deck",to:"left",say:"\uB0A8\uC740 6\uC7A5\uC744 \uC606\uC5D0 \uB461\uB2C8\uB2E4"});let t=i.gilbreath(nu,6,i.seeded(12));e.push({type:"riffle",from:["left","right"],to:"mix",order:t,say:"\uAD00\uAC1D\uC774 \uB450 \uB369\uC5B4\uB9AC\uB97C \uD55C \uBC88 \uB9AC\uD50C \uC154\uD50C\uD569\uB2C8\uB2E4"}),e.push({type:"hold",ms:1400,say:"\uC11E\uC778 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC9C0\uB9CC \uADDC\uCE59\uC740 \uADF8\uB300\uB85C \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4"}),e.push({type:"view",name:"top",say:"\uC704\uC5D0\uC11C\uBD80\uD130 \uB450 \uC7A5\uC529 \uC9D1\uC5B4 \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"});let n=[];for(let s=0;s<6;s++){let r=s%2===0?-.6:.6,a=(Math.floor(s/2)-1)*1;n.push({id:t[2*s],x:r-.16,z:a,face:!0}),n.push({id:t[2*s+1],x:r+.16,z:a,y:.016*1.5,face:!0})}return e.push({type:"place",cards:n,say:"\uC704\uC5D0\uC11C\uBD80\uD130 \uB450 \uC7A5\uC529 \uC9D1\uC5B4 \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"}),e.push({type:"hold",ms:3200,say:"\uC5B4\uB290 \uC30D\uC774\uB098 \uBE68\uAC15 \uD558\uB098, \uAC80\uC815 \uD558\uB098\uC785\uB2C8\uB2E4"}),e}var Ng=[-.85,-.15,.55],Ug=["\uB9E8 \uC704","\uAC00\uC6B4\uB370","\uB9E8 \uC544\uB798"];function su(i,{pick:e,places:t=[1,1,1],rowGap:n=.3,z0:s=-.95}){let r=it(i),a=r.s.piles.hand.length,o=Gt(e)?"\uD328":"\uCE74\uB4DC",l=["\uAD00\uAC1D\uC740 \uB9C8\uC74C\uC18D\uC73C\uB85C \uD55C \uC7A5\uC744 \uACE0\uB974\uACE0, \uC5B4\uB290 \uC5F4\uC5D0 \uC788\uB294\uC9C0\uB9CC \uB9D0\uD569\uB2C8\uB2E4","\uC774\uBC88\uC5D0\uB294 \uC5B4\uB290 \uC5F4\uC778\uC9C0 \uB2E4\uC2DC \uBB3B\uC2B5\uB2C8\uB2E4","\uB9C8\uC9C0\uB9C9\uC73C\uB85C \uD55C \uBC88\uB9CC \uB354 \uBB3B\uC2B5\uB2C8\uB2E4"];r.add({type:"hold",ms:1600,say:`${a}\uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB4E4\uACE0 \uC2DC\uC791\uD569\uB2C8\uB2E4. \uAE08\uC0C9 ${o}\uAC00 \uAD00\uAC1D\uC774 \uACE0\uB97C ${o}\uC785\uB2C8\uB2E4`});for(let h=0;h<3;h++){let u=r.s.piles.hand.slice(),f=u.map((p,S)=>{let A=Math.floor(S/3);return{id:p,x:Ng[S%3],z:s+A*n,y:.016/2+A*.016*1.5,face:!0}});r.add({type:"place",cards:f,stagger:150,lift:.18,dur:700,say:h===0?`\uB9E8 \uC704 ${o}\uBD80\uD130 \uC67C\uCABD, \uAC00\uC6B4\uB370, \uC624\uB978\uCABD \uC21C\uC11C\uB85C \uD55C \uC7A5\uC529 \uB3CC\uC544\uAC00\uBA70 \uB193\uC2B5\uB2C8\uB2E4`:"\uB2E4\uC2DC \uC67C\uCABD, \uAC00\uC6B4\uB370, \uC624\uB978\uCABD \uC21C\uC11C\uB85C \uD55C \uC7A5\uC529 \uB3CC\uC544\uAC00\uBA70 \uB193\uC2B5\uB2C8\uB2E4"});let m=p=>u.filter((S,A)=>A%3===p),_=[0,1,2].find(p=>m(p).includes(e));r.add({type:"hold",ms:1800,say:l[h]});let v=[0,1,2].filter(p=>p!==_);v.splice(t[h],0,_);let d=(p,S)=>p!==_?S===0?"\uB2E4\uB978 \uC5F4 \uD558\uB098\uB97C \uBA3C\uC800 \uBAA8\uC74D\uB2C8\uB2E4":"\uB098\uBA38\uC9C0 \uC5F4\uC744 \uBAA8\uC544 \uC5B9\uC2B5\uB2C8\uB2E4":t[h]===1&&t.every(A=>A===1)?"\uACE0\uB978 \uC5F4\uC744 \uADF8 \uC704\uC5D0 \uC313\uC2B5\uB2C8\uB2E4. \uACE0\uB978 \uC5F4\uC740 \uBC18\uB4DC\uC2DC \uAC00\uC6B4\uB370\uC785\uB2C8\uB2E4":`\uACE0\uB978 \uC5F4\uC744 \uBAA8\uC74D\uB2C8\uB2E4. \uC774\uBC88 \uB77C\uC6B4\uB4DC\uC5D0\uB294 ${Ug[t[h]]}\uC5D0 \uC624\uAC8C \uD569\uB2C8\uB2E4`;v.forEach((p,S)=>r.add({type:"collect",ids:m(p).slice().reverse(),to:"hand",say:d(p,S)})),r.add({type:"flip",pile:"hand",n:a,say:"\uBAA8\uC740 \uB354\uBBF8\uB97C \uB4A4\uC9D1\uC5B4 \uB2E4\uC2DC \uB4B7\uBA74\uC774 \uC704\uB85C \uC624\uAC8C \uB4ED\uB2C8\uB2E4"})}let c=r.s.piles.hand.indexOf(e)+1;for(let h=0;h<c-1;h++)r.add({type:"move",from:"hand",to:"count",n:1,fast:!0,gap:110,say:`\uC704\uC5D0\uC11C ${c-1}\uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4`});return r.add({type:"flipCard",ids:[r.s.piles.hand[0]],say:`${c}\uBC88\uC9F8 ${o}\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026`}),r.add({type:"hold",ms:2800,say:`\uAD00\uAC1D\uC774 \uACE0\uB978 ${tt(e)}\uC785\uB2C8\uB2E4`}),r.events}var Fg=i=>su(i,{pick:"9H"}),Gh=({deck:i,pick:e,places:t=[1,1,1],rowGap:n,z0:s,fit:r=1.65,fitV:a=1.5,hw:o,target:l})=>({piles:{hand:{x:1.25,z:-.15},count:{x:1.25,z:-1.1}},start:()=>({hand:i.slice()}),fit:r,fitV:a,lookAt:[.2,.1,-.05],marks:[e],labels:[{id:e,text:`\uACE0\uB978 ${o?"\uD328":"\uCE74\uB4DC"} ${Se(e)}`}],intro:`${i.length}\uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB4E4\uACE0 \uC2DC\uC791\uD569\uB2C8\uB2E4`,plan:c=>su(c,{pick:e,places:t,rowGap:n,z0:s}),check:c=>c.piles.hand[0]===e&&c.face[e]===!0&&c.piles.count.length===(l||11)-1});function Za({deck:i,sel:e,key:t,keyTop:n,intro:s,pickSay:r,cutSay:a,revealSay:o,endSay:l,hw:c}){return{piles:{deck:{x:-.55},spect:{x:.6,z:.55},cut:{x:.6,z:-.45}},start:()=>({deck:i()}),fit:1.45,marks:[e],labels:[{id:e,text:`\uAD00\uAC1D ${Se(e)}`},{id:t,text:`\uC5F4\uC1E0 ${Se(t)}`,plain:!0},...n?[{id:n,text:Se(n),plain:!0}]:[]],intro:s,plan:h=>{let u=it(h);u.add({type:"hold",ms:1800,say:s}),u.add({type:"take",id:e,to:"spect",say:r}),u.add({type:"flipCard",ids:[e],say:"\uAD00\uAC1D\uC774 \uCE74\uB4DC\uB97C \uBCF4\uACE0 \uAE30\uC5B5\uD569\uB2C8\uB2E4"}),u.add({type:"flipCard",ids:[e],say:"\uB2E4\uC2DC \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4"}),u.add({type:"take",id:e,to:"deck",slideOut:0,say:"\uADF8 \uCE74\uB4DC\uB97C \uB371 \uB9E8 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"}),u.add({type:"move",from:"deck",to:"cut",n:Math.floor(u.s.piles.deck.length/2),say:"\uC704\uCABD \uC808\uBC18\uC744 \uB4E4\uC5B4 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),u.add({type:"pile",from:"deck",to:"cut",say:a}),u.add({type:"hold",ms:1600,say:a});let f=u.s.piles.cut.slice(),m=c?.12:.13;return u.add({type:"place",cards:Dn(f,{x0:-(f.length-1)*m/2,dx:m,z:.05,face:!0}),stagger:70,say:o}),u.add({type:"hold",ms:3e3,say:l}),u.events},check:h=>{let u=Object.keys(h.free).sort((m,_)=>h.free[m].x-h.free[_].x),f=u.indexOf(t);return u[f+1]===e&&(!n||u[f+2]===n)}}}function Vh({deck:i,known:e,n:t,hw:n,intro:s}){return{views:["top","diag","side"],piles:{deck:{x:-1.8,z:1.5},pocket:{x:1.8,z:1.5},twelve:{x:-1.8,z:-1.5}},start:()=>({deck:i()}),fit:2.5,fitV:2.25,marks:[e],labels:[{id:e,text:`\uC608\uC5B8 ${Se(e)}`}],intro:s,plan:r=>{let a=it(r);a.add({type:"hold",ms:2e3,say:s}),a.add({type:"move",from:"deck",to:"pocket",n:t,say:`\uAD00\uAC1D\uC774 1~12 \uC911 \uC22B\uC790(\uC608: ${t})\uB97C \uC815\uD574 \uADF8\uB9CC\uD07C \uC704\uC5D0\uC11C \uBE7C\uC5B4 \uC228\uAE41\uB2C8\uB2E4`});for(let l=0;l<12;l++)a.add({type:"move",from:"deck",to:"twelve",n:1,fast:!0,gap:120,say:"12\uC7A5\uC744 \uD55C \uC7A5\uC529 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. \uC21C\uC11C\uAC00 \uB4A4\uC9D1\uD799\uB2C8\uB2E4"});a.add({type:"pile",from:"twelve",to:"deck",say:"\uC774 \uB354\uBBF8\uB97C \uB2E4\uC2DC \uB371 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"});let o=a.s.piles.deck.slice(0,12).map((l,c)=>({id:l,...Lh(c+1,1.2),face:!1}));return a.add({type:"place",cards:o,stagger:230,say:"\uC704\uC5D0\uC11C\uBD80\uD130 1\uC2DC, 2\uC2DC \u2026 12\uC2DC \uC790\uB9AC\uC5D0 \uCC28\uB840\uB85C \uB193\uC2B5\uB2C8\uB2E4"}),a.add({type:"view",name:"top",say:`\uC228\uAE34 \uC7A5\uC218\uC640 \uAC19\uC740 ${t}\uC2DC \uC790\uB9AC\uB97C \uBD05\uB2C8\uB2E4`}),a.add({type:"flipCard",ids:[o[t-1].id],say:`${t}\uC2DC \uC790\uB9AC \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026`}),a.add({type:"hold",ms:2800,say:`\uC608\uC5B8\uD55C ${tt(e)}\uC785\uB2C8\uB2E4`}),a.events},check:r=>r.face[e]===!0&&!!r.free[e]}}function Wh({deck:i,bases:e,top:t,sub:n,remaining:s,hw:r}){return{t:.008,piles:{deck:{x:0,z:-.95},p1:{x:r?-.65:-.75,z:.35},p2:{x:0,z:.35},p3:{x:r?.65:.75,z:.35}},start:()=>({deck:i()}),fit:1.2,fitV:1.4,lookAt:[0,.1,-.25],marks:e.map(a=>a.id),labels:[],intro:"\uB9E8 \uC704 \uCE74\uB4DC\uC758 \uAC12\uBD80\uD130 \uC138\uC5B4 \uB354\uBBF8\uB97C \uB9CC\uB4ED\uB2C8\uB2E4",plan:a=>{let o=it(a);o.add({type:"hold",ms:1600,say:r?"\uD328\uB97C \uD55C \uC7A5 \uC55E\uBA74\uC73C\uB85C \uB193\uACE0 \uADF8 \uB2EC\uBD80\uD130 12\uAE4C\uC9C0 \uC138\uBA70 \uC5B9\uC2B5\uB2C8\uB2E4":"A=1, J=11, Q=12, K=13\uC73C\uB85C \uC149\uB2C8\uB2E4"}),e.forEach((c,h)=>{let u=`p${h+1}`;o.add({type:"move",from:"deck",to:u,n:1,face:!0,say:`${Se(c.id)}\uB97C \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4`}),o.add({type:"move",from:"deck",to:u,n:c.size-1,face:!0,say:`${c.value}\uBD80\uD130 ${t}\uAE4C\uC9C0 \uC138\uBA70 ${c.size-1}\uC7A5\uC744 \uC5B9\uC2B5\uB2C8\uB2E4 (${t+1} \u2212 ${c.value} = ${c.size}\uC7A5)`}),o.add({type:"flip",pile:u,n:c.size,say:"\uB354\uBBF8\uB97C \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC5B4 \uB193\uC2B5\uB2C8\uB2E4. \uCC98\uC74C \uCE74\uB4DC\uB294 \uC774\uC81C \uB9E8 \uC704\uC5D0 \uB4B7\uBA74\uC73C\uB85C \uC788\uC2B5\uB2C8\uB2E4"})}),o.add({type:"hold",ms:2200,say:`\uC138 \uB354\uBBF8\uB97C \uACE0\uB974\uACE0 \uB098\uBA38\uC9C0\uB97C \uBC1B\uC544 \uC149\uB2C8\uB2E4. \uB0A8\uC740 \uCE74\uB4DC\uB294 ${s}\uC7A5\uC785\uB2C8\uB2E4`}),o.add({type:"flipCard",ids:[e[0].id,e[1].id],stagger:400,say:"\uB450 \uB354\uBBF8\uC758 \uB9E8 \uC704(\uCC98\uC74C \uB193\uC740 \uCE74\uB4DC)\uB97C \uB4A4\uC9D1\uC5B4 \uBD05\uB2C8\uB2E4"});let l=s-n-e[0].value-e[1].value;return o.add({type:"hold",ms:2600,say:`${s} \u2212 ${n} \u2212 ${e[0].value} \u2212 ${e[1].value} = ${l}`}),o.add({type:"flipCard",ids:[e[2].id],say:`\uB9C8\uC9C0\uB9C9 \uB354\uBBF8\uC758 \uCC98\uC74C \uCE74\uB4DC\uB294 ${l}${r?"\uC6D4":""}\uC785\uB2C8\uB2E4`}),o.add({type:"hold",ms:2600,say:`\uB9C8\uC9C0\uB9C9 \uB354\uBBF8\uC758 \uCC98\uC74C \uCE74\uB4DC\uB294 ${l}${r?"\uC6D4":""}\uC785\uB2C8\uB2E4`}),o.events},check:a=>a.piles.p3[0]===e[2].id&&a.face[e[2].id]===!0&&a.piles.deck.length===s}}function Xh({deck:i,sel:e,intro:t,endSay:n}){return{piles:{hand:{x:.5,y:.3},table:{x:-.5}},start:()=>({hand:i()}),marks:[e],labels:[{id:e,text:Se(e)}],intro:t,plan:s=>{let r=it(s);for(r.add({type:"hold",ms:1800,say:t});r.s.piles.hand.length>1;)r.add({type:"move",from:"hand",to:"table",n:1,fast:!0,gap:120,say:"\uD55C \uC7A5\uC740 \uD14C\uC774\uBE14\uC5D0 \uB0B4\uB9AC\uACE0"}),r.s.piles.hand.length>1&&r.add({type:"insert",pile:"hand",at:"bottom",fast:!0,gap:120,say:"\uB2E4\uC74C \uD55C \uC7A5\uC740 \uB9E8 \uC544\uB798\uB85C \uBCF4\uB0C5\uB2C8\uB2E4"});return r.add({type:"flipCard",ids:[r.s.piles.hand[0]],say:"\uB9C8\uC9C0\uB9C9 \uB0A8\uC740 \uD55C \uC7A5\uC744 \uB4A4\uC9D1\uC73C\uBA74\u2026"}),r.add({type:"hold",ms:2800,say:n}),r.events},check:s=>s.piles.hand.length===1&&s.piles.hand[0]===e&&s.face[e]===!0}}function Rl({deck:i,targets:e,xs:t,fit:n,intro:s,hw:r,what:a="\uC5D0\uC774\uC2A4",endSay:o=r?"\uACE0\uB3C4\uB9AC \uC138 \uC7A5\uC785\uB2C8\uB2E4":"\uB124 \uC7A5 \uBAA8\uB450 \uC5D0\uC774\uC2A4\uC785\uB2C8\uB2E4"}){let l=e.length,c={};return t.forEach((h,u)=>{c[`p${u+1}`]={x:h}}),{piles:c,start:()=>({p1:i()}),fit:n,marks:e,labels:[],intro:s,plan:h=>{let u=it(h),f=u.s.piles.p1.length;u.add({type:"hold",ms:1800,say:s}),l===4?(u.add({type:"move",from:"p1",to:"p3",n:f/2,say:"\uAD00\uAC1D\uC774 \uC704\uCABD \uC808\uBC18\uC744 \uC624\uB978\uCABD\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),u.add({type:"move",from:"p1",to:"p2",n:f/4,say:"\uC67C\uCABD \uB369\uC5B4\uB9AC\uC758 \uC704\uCABD \uC808\uBC18\uC744 \uADF8 \uC606\uC5D0"}),u.add({type:"move",from:"p3",to:"p4",n:f/4,say:`\uC624\uB978\uCABD \uB369\uC5B4\uB9AC\uC758 \uC704\uCABD \uC808\uBC18\uC744 \uB9E8 \uC624\uB978\uCABD\uC5D0. ${a}\uB294 \uB9E8 \uC624\uB978\uCABD \uB354\uBBF8\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`})):(u.add({type:"move",from:"p1",to:"p3",n:f/3,say:"\uAD00\uAC1D\uC774 \uC704\uCABD 3\uBD84\uC758 1\uC744 \uC624\uB978\uCABD \uB05D\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),u.add({type:"move",from:"p1",to:"p2",n:f/3,say:"\uB2E4\uC74C \uB369\uC5B4\uB9AC\uB97C \uAC00\uC6B4\uB370\uC5D0. \uC0C8 \uC138 \uC7A5\uC740 \uC624\uB978\uCABD \uB05D \uB354\uBBF8\uC5D0 \uC788\uC2B5\uB2C8\uB2E4"}));let m=Object.keys(c);return m.forEach((_,v)=>{let d=v===m.length-1?"\uB9C8\uC9C0\uB9C9 \uB354\uBBF8":`${v+1}\uBC88\uC9F8 \uB354\uBBF8`;u.add({type:"toBottom",pile:_,n:l-1,say:`${d}: \uC704 ${l-1}\uC7A5\uC744 \uB369\uC5B4\uB9AC\uC9F8 \uB9E8 \uC544\uB798\uB85C`}),m.filter(p=>p!==_).forEach(p=>u.add({type:"move",from:_,to:p,n:1,fast:!0,gap:150,say:`${d}: \uB2E4\uC74C ${l-1}\uC7A5\uC744 \uB2E4\uB978 \uB354\uBBF8\uC5D0 \uD55C \uC7A5\uC529`}))}),u.add({type:"flipCard",ids:m.map(_=>u.s.piles[_][0]),say:"\uAC01 \uB354\uBBF8\uC758 \uB9E8 \uC704\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),u.add({type:"hold",ms:2800,say:o}),u.events},check:h=>Object.keys(c).map(u=>h.piles[u][0]).sort().join()===e.slice().sort().join()&&e.every(u=>h.face[u])}}function $h({deck:i,next:e,intro:t,ruleSay:n,hw:s}){return{t:.007,piles:{deck:{x:-.45},cut:{x:.45},spect:{x:.45,z:1.05}},start:()=>({deck:i()}),fit:1.25,fitV:1.45,lookAt:[0,.1,.15],marks:[],labels:[],intro:t,plan:r=>{let a=it(r),o=a.s.piles.deck.slice(0,6),l=s?.3:.34;a.add({type:"place",cards:Dn(o,{x0:-.85,dx:l,z:1.05,face:!0}),stagger:160,say:n}),a.add({type:"hold",ms:2600,say:n}),a.add({type:"collect",ids:o,to:"deck",face:!1,say:"\uB2E4\uC2DC \uB371 \uC704\uC5D0 \uADF8\uB300\uB85C \uBAA8\uC74D\uB2C8\uB2E4"}),a.add({type:"move",from:"deck",to:"cut",n:17,say:"\uAD00\uAC1D\uC774 \uC704\uCABD \uB369\uC5B4\uB9AC\uB97C \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"}),a.add({type:"pile",from:"deck",to:"cut",say:"\uC544\uB798 \uB369\uC5B4\uB9AC\uB97C \uADF8 \uC704\uC5D0 \uC5B9\uC5B4 \uCEF7\uC744 \uB9C8\uCE69\uB2C8\uB2E4. \uC21C\uC11C\uB294 \uADF8\uB300\uB85C \uB3CC\uAE30\uB9CC \uD569\uB2C8\uB2E4"});let c=a.s.piles.cut[a.s.piles.cut.length-1],h=a.s.piles.cut[0];return a.add({type:"tilt",pile:"cut",angle:-1.2,say:"\uB371\uC744 \uC815\uB9AC\uD558\uB294 \uCC99 \uAE30\uC6B8\uC5EC \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB97C \uC2AC\uCA4D \uBD05\uB2C8\uB2E4"}),a.add({type:"hold",ms:2200,say:`\uB9E8 \uC544\uB798\uB294 ${tt(c)}\uC785\uB2C8\uB2E4`}),a.add({type:"tilt",pile:"cut",angle:0,say:`\uB9E8 \uC544\uB798\uB294 ${tt(c)}\uC785\uB2C8\uB2E4`}),a.add({type:"take",id:h,to:"spect",slideOut:0,say:"\uAD00\uAC1D\uC774 \uB9E8 \uC704 \uCE74\uB4DC\uB97C \uAC00\uC838\uAC11\uB2C8\uB2E4"}),a.add({type:"hold",ms:2600,say:e(c,h)}),a.add({type:"flipCard",ids:[h],say:`\uB9DE\uC2B5\uB2C8\uB2E4. ${tt(h)}\uC785\uB2C8\uB2E4`}),a.add({type:"hold",ms:2400,say:`\uB9DE\uC2B5\uB2C8\uB2E4. ${tt(h)}\uC785\uB2C8\uB2E4`}),a.events},check:r=>{let a=r.piles.spect[0],o=r.piles.cut[r.piles.cut.length-1];return r.face[a]===!0&&(s?et().nextMonth(et().monthOf(o))===et().monthOf(a):et().stebbinsNext(o)===a)}}}var Ka=["2S","9H","KC","6D","4D","JS","7C","QH","5S","8D"];function Og(i){let e=it(i),t="6D",n=o=>Dn(o,{x0:-.765,dx:.17,z:.5});e.add({type:"place",cards:n(e.s.piles.a.slice()),stagger:60,dur:600,say:"\uC55E\uB4A4\uB97C \uBC88\uAC08\uC544 \uB193\uC740 \uCE74\uB4DC 10\uC7A5\uC785\uB2C8\uB2E4. \uAD00\uAC1D\uC774 \uC55E\uBA74 \uCE74\uB4DC \uD558\uB098\uB97C \uAE30\uC5B5\uD558\uACE0 \uB4A4\uC9D1\uC5B4 \uB461\uB2C8\uB2E4"}),e.add({type:"hold",ms:2600,say:"\uAD00\uAC1D \uCE74\uB4DC 6\u2666\uB9CC \uBC88\uAC08\uC544 \uB193\uC778 \uADDC\uCE59\uC5D0\uC11C \uBC97\uC5B4\uB098 \uC788\uC2B5\uB2C8\uB2E4"}),e.add({type:"collect",ids:Ka.slice(),to:"a",say:"\uC21C\uC11C\uC640 \uBC29\uD5A5 \uADF8\uB300\uB85C \uD55C \uBB36\uC74C\uC73C\uB85C \uBAA8\uC74D\uB2C8\uB2E4"});let s="a";[3,6,2,7].forEach((o,l)=>{let c=s==="a"?"b":"a";e.add({type:"flip",pile:s,n:2,say:"\uAD00\uAC1D\uC774 \uB9E8 \uC704 \uB450 \uC7A5\uC744 \uD568\uAED8 \uB4A4\uC9D1\uACE0"}),e.add({type:"move",from:s,to:c,n:o,say:"\uC6D0\uD558\uB294 \uACF3\uC5D0\uC11C \uCEF7\uD569\uB2C8\uB2E4"}),e.add({type:"pile",from:s,to:c,say:"\uC6D0\uD558\uB294 \uACF3\uC5D0\uC11C \uCEF7\uD569\uB2C8\uB2E4"}),s=c}),e.add({type:"hold",ms:1600,say:"\uC644\uC804\uD788 \uB4A4\uC11E\uC600\uC2B5\uB2C8\uB2E4. \uD0C1\uC790 \uC544\uB798\uB85C \uAC00\uC838\uAC11\uB2C8\uB2E4"});let a=e.s.piles[s].slice();return e.add({type:"flipCard",ids:a.filter((o,l)=>l%2===1),stagger:120,say:"\uB458\uC9F8, \uB137\uC9F8, \uC5EC\uC12F\uC9F8\u2026 \uCE74\uB4DC\uB9CC \uC81C\uC790\uB9AC\uC5D0\uC11C \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4"}),e.add({type:"place",cards:n(e.s.piles[s].slice()),stagger:60,dur:600,say:"\uD3BC\uCE58\uBA74 \uAD00\uAC1D \uCE74\uB4DC\uB9CC \uBC29\uD5A5\uC774 \uB2E4\uB985\uB2C8\uB2E4"}),e.add({type:"hold",ms:3e3,say:"\uD3BC\uCE58\uBA74 \uAD00\uAC1D \uCE74\uB4DC\uB9CC \uBC29\uD5A5\uC774 \uB2E4\uB985\uB2C8\uB2E4"}),e.events}function Bg(i){let e=it(i),t="JD";e.add({type:"hold",ms:2e3,say:"\uB9E8 \uC544\uB798 \uCE74\uB4DC 2\u2660 \uD55C \uC7A5\uB9CC \uC55E\uB4A4\uB97C \uBC18\uB300\uB85C \uB123\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4"}),e.add({type:"take",id:t,to:"spect",say:"\uAD00\uAC1D\uC774 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:[t],say:"\uAD00\uAC1D\uC774 \uCE74\uB4DC\uB97C \uBCF4\uB294 \uC0AC\uC774\uC5D0"}),e.add({type:"flip",pile:"deck",n:e.s.piles.deck.length,say:"\uB9C8\uC220\uC0AC\uB294 \uB371\uC744 \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0 \uBCF4\uC774\uB294 \uAC83\uC740 2\u2660\uC758 \uB4B7\uBA74\uC785\uB2C8\uB2E4"}),e.add({type:"hold",ms:2200,say:"\uAC89\uBCF4\uAE30\uC5D0\uB294 \uADF8\uB300\uB85C\uC9C0\uB9CC \uADF8 \uC544\uB798\uB294 \uC804\uBD80 \uC55E\uBA74\uC785\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:[t],say:"\uAD00\uAC1D\uC774 \uCE74\uB4DC\uB97C \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4"}),e.add({type:"take",id:t,to:"deck",at:6,slideOut:0,say:"\uB4B7\uBA74 \uADF8\uB300\uB85C \uB371 \uAC00\uC6B4\uB370\uC5D0 \uB123\uC2B5\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:[e.s.piles.deck[0]],say:"\uD0C1\uC790 \uC544\uB798\uC5D0\uC11C \uB9E8 \uC704 \uCE74\uB4DC(2\u2660) \uD55C \uC7A5\uB9CC \uBC14\uB85C\uC7A1\uC2B5\uB2C8\uB2E4"}),e.add({type:"flip",pile:"deck",n:e.s.piles.deck.length,say:"\uB371 \uC804\uCCB4\uB97C \uB2E4\uC2DC \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4"});let n=e.s.piles.deck.slice();return e.add({type:"place",cards:Dn(n,{x0:-((n.length-1)*.13)/2,dx:.13,z:.2}),stagger:70,say:"\uD3BC\uCE58\uBA74 \uAD00\uAC1D \uCE74\uB4DC\uB9CC \uC55E\uBA74\uC785\uB2C8\uB2E4"}),e.add({type:"hold",ms:3e3,say:"\uD3BC\uCE58\uBA74 \uAD00\uAC1D \uCE74\uB4DC\uB9CC \uC55E\uBA74\uC785\uB2C8\uB2E4"}),e.events}var Ja=["JS","JH","JD","JC"],qs=["5D","9C","2H"];function zg(i){let e=it(i),t=[...qs.map((r,a)=>({id:r,x:-.75,z:.15,y:.016*(.5+a),rotY:.24,face:!0})),{id:"JS",x:-.75,z:.15,y:.016*3.5,rotY:.24,face:!0},{id:"JH",x:-.53,z:.08,y:.016*4.5,rotY:.08,face:!0},{id:"JD",x:-.31,z:.08,y:.016*5.5,rotY:-.08,face:!0},{id:"JC",x:-.09,z:.15,y:.016*6.5,rotY:-.24,face:!0}];e.add({type:"place",cards:t,stagger:60,dur:700,say:"\uC7AD \uB124 \uC7A5\uC744 \uD3BC\uCCD0 \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"}),e.add({type:"hold",ms:2e3,say:"\uC55E\uC5D0\uC11C\uB294 \uC7AD \uB124 \uC7A5\uB9CC \uBCF4\uC785\uB2C8\uB2E4"}),e.add({type:"view",name:"side",say:"\uC606\uC5D0\uC11C \uBCF4\uBA74 \uCCAB \uBC88\uC9F8 \uC7AD \uC544\uB798\uC5D0 \uC138 \uC7A5\uC774 \uACB9\uCCD0 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"}),e.add({type:"hold",ms:2200,say:"\uC606\uC5D0\uC11C \uBCF4\uBA74 \uCCAB \uBC88\uC9F8 \uC7AD \uC544\uB798\uC5D0 \uC138 \uC7A5\uC774 \uACB9\uCCD0 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"}),e.add({type:"view",name:"diag",say:"\uBD80\uCC44\uB97C \uC811\uC5B4 \uB4A4\uC9D1\uC5B4 \uB371 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"}),e.add({type:"collect",ids:[...qs,"JS","JH","JD","JC"],to:"deck",face:!1,say:"\uBD80\uCC44\uB97C \uC811\uC5B4 \uB4A4\uC9D1\uC5B4 \uB371 \uC704\uC5D0 \uC62C\uB9AC\uBA74 \uB9E8 \uC704 3\uC7A5\uC740 \uC7AD\uC774 \uC544\uB2CC \uC228\uAE34 \uCE74\uB4DC\uC785\uB2C8\uB2E4"}),[9,5,11].forEach((r,a)=>e.add({type:"insert",pile:"deck",at:r,say:['"\uCCAB \uBC88\uC9F8 \uB3C4\uB451\uC740 3\uCE35\uC73C\uB85C" \uB9E8 \uC704 \uCE74\uB4DC\uB97C \uAC00\uC6B4\uB370\uC5D0 \uB123\uC2B5\uB2C8\uB2E4','"\uB450 \uBC88\uC9F8\uB294 2\uCE35\uC73C\uB85C"','"\uC138 \uBC88\uC9F8\uB294 1\uCE35\uC73C\uB85C"'][a]}));let n=e.s.piles.deck[0];e.add({type:"flipCard",ids:[n],say:"\uB124 \uBC88\uC9F8 \uB3C4\uB451\uC740 \uC9C4\uC9DC \uC7AD\uC774\uB2C8 \uBCF4\uC5EC \uC918\uB3C4 \uB429\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:[n],say:"\uB2E4\uC2DC \uB9E8 \uC704\uC5D0 \uB461\uB2C8\uB2E4"});let s=e.s.piles.deck.slice(0,4);return e.add({type:"place",cards:s.map((r,a)=>({id:r,x:-.68+a*.45,z:.75,face:!0})),stagger:200,say:"\uB371\uC744 \uD1A1 \uB450\uB4DC\uB9AC\uACE0 \uB9E8 \uC704 \uB124 \uC7A5\uC744 \uB4A4\uC9D1\uC73C\uBA74\u2026"}),e.add({type:"hold",ms:2800,say:"\uB124 \uB3C4\uB451\uC774 \uBAA8\uB450 \uC625\uC0C1(\uB9E8 \uC704)\uC73C\uB85C \uB3C4\uB9DD\uCCD0 \uC788\uC2B5\uB2C8\uB2E4"}),e.events}function kg(i){let e=it(i);e.add({type:"hold",ms:2e3,say:"\uBE68\uAC04 \uB371\uC740 \uB9C8\uC220\uC0AC, \uD30C\uB780 \uB371\uC740 \uAD00\uAC1D\uC758 \uAC83\uC785\uB2C8\uB2E4"}),e.add({type:"hold",ms:2e3,say:"\uB371\uC744 \uBC14\uAFB8\uAE30 \uC804\uC5D0 \uBE68\uAC04 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC 3\u2660\uB97C \uC2AC\uCA4D \uAE30\uC5B5\uD569\uB2C8\uB2E4"}),e.add({type:"pile",from:"L",to:"M",say:"\uB371\uC744 \uC11C\uB85C \uBC14\uAFC9\uB2C8\uB2E4"}),e.add({type:"pile",from:"R",to:"L",say:"\uB371\uC744 \uC11C\uB85C \uBC14\uAFC9\uB2C8\uB2E4"}),e.add({type:"pile",from:"M",to:"R",say:"\uB371\uC744 \uC11C\uB85C \uBC14\uAFC9\uB2C8\uB2E4"}),e.add({type:"take",id:"8H",to:"R",say:"\uAD00\uAC1D\uC740 \uBE68\uAC04 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5(8\u2665)\uC744 \uACE8\uB77C \uAE30\uC5B5\uD558\uACE0 \uB9E8 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"}),e.add({type:"take",id:e.s.piles.L[5],to:"L",say:"\uB9C8\uC220\uC0AC\uB3C4 \uB611\uAC19\uC774 \uD558\uB294 \uCC99\uD569\uB2C8\uB2E4. \uC774 \uCE74\uB4DC\uB294 \uAE30\uC5B5\uD558\uC9C0 \uC54A\uC544\uB3C4 \uB429\uB2C8\uB2E4"}),e.add({type:"move",from:"R",to:"M",n:6,say:"\uAD00\uAC1D\uC774 \uBE68\uAC04 \uB371\uC744 \uCEF7\uD569\uB2C8\uB2E4"}),e.add({type:"pile",from:"R",to:"M",say:"\uC5F4\uC1E0 \uCE74\uB4DC 3\u2660\uAC00 8\u2665 \uBC14\uB85C \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4"}),e.add({type:"pile",from:"L",to:"R",say:"\uB371\uC744 \uB2E4\uC2DC \uBC14\uAFC9\uB2C8\uB2E4"}),e.add({type:"pile",from:"M",to:"L",say:"\uB371\uC744 \uB2E4\uC2DC \uBC14\uAFC9\uB2C8\uB2E4"});let t=e.s.piles.L.slice();return e.add({type:"place",cards:Dn(t,{x0:-((t.length-1)*.13)/2,dx:.13,z:-.95,face:!0}),stagger:70,say:"\uB9C8\uC220\uC0AC\uB294 \uBE68\uAC04 \uB371\uC744 \uD6D1\uC5B4 3\u2660 \uB2E4\uC74C \uC7A5(8\u2665)\uC744 \uCC3E\uC2B5\uB2C8\uB2E4"}),e.add({type:"take",id:"8H~2",to:"O",say:"\uAD00\uAC1D\uC740 \uD30C\uB780 \uB371\uC5D0\uC11C \uC790\uAE30 \uCE74\uB4DC\uB97C \uCC3E\uC544 \uB0B4\uB193\uC2B5\uB2C8\uB2E4"}),e.add({type:"flipCard",ids:["8H~2"],say:"\uD568\uAED8 \uB4A4\uC9D1\uC73C\uBA74\u2026"}),e.add({type:"hold",ms:2800,say:"\uB450 \uC0AC\uB78C\uC758 \uCE74\uB4DC\uAC00 \uB611\uAC19\uC774 \uD558\uD2B8 8\uC785\uB2C8\uB2E4"}),e.events}var Yh=({deck:i,n:e,seed:t,kind:n,intro:s,ruleSay:r,endSay:a,hw:o})=>{let l=h=>n==="month"?et().monthOf(h):et().suitOf(h),c=o?"\uD328":"\uCE74\uB4DC";return{piles:{deck:{x:0,z:-.25},right:{x:.55,z:.3},left:{x:-.55,z:.3},mix:{x:0,z:-.25}},start:()=>({deck:i.slice()}),fit:1.25,fitV:1.95,marks:[],labels:[],intro:s,plan:()=>{let h=et().gilbreath(i,e,et().seeded(t)),u=[{type:"hold",ms:2e3,say:r}];for(let _=0;_<e;_++)u.push({type:"move",from:"deck",to:"right",n:1,fast:!0,say:`\uC704\uC5D0\uC11C ${e}\uC7A5\uC744 \uD55C \uC7A5\uC529 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. \uC774 \uB369\uC5B4\uB9AC\uB294 \uC21C\uC11C\uAC00 \uB4A4\uC9D1\uD799\uB2C8\uB2E4`});u.push({type:"pile",from:"deck",to:"left",say:`\uB0A8\uC740 ${c}\uB97C \uC606\uC5D0 \uB461\uB2C8\uB2E4`}),u.push({type:"riffle",from:["left","right"],to:"mix",order:h,say:"\uAD00\uAC1D\uC774 \uB450 \uB369\uC5B4\uB9AC\uB97C \uD55C \uBC88 \uB9AC\uD50C \uC154\uD50C\uD569\uB2C8\uB2E4"}),u.push({type:"hold",ms:1400,say:"\uC11E\uC778 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC9C0\uB9CC \uADDC\uCE59\uC740 \uADF8\uB300\uB85C \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4"}),u.push({type:"view",name:"top",say:"\uC704\uC5D0\uC11C\uBD80\uD130 \uB124 \uC7A5\uC529 \uC9D1\uC5B4 \uD55C \uC904\uC5D0 \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"});let f=o?.5:.55,m=h.map((_,v)=>({id:_,x:(v%4-1.5)*f,z:(Math.floor(v/4)-1.5)*.72,y:.016*(.5+v*.8),face:!0}));return u.push({type:"place",cards:m,stagger:110,say:"\uC704\uC5D0\uC11C\uBD80\uD130 \uB124 \uC7A5\uC529 \uC9D1\uC5B4 \uD55C \uC904\uC5D0 \uC55E\uBA74\uC73C\uB85C \uB193\uC2B5\uB2C8\uB2E4"}),u.push({type:"hold",ms:3200,say:a}),u},check:h=>{let u=Object.keys(h.free);if(u.length!==i.length)return!1;let f={};return u.forEach(m=>{(f[h.free[m].z.toFixed(2)]=f[h.free[m].z.toFixed(2)]||[]).push(m)}),Object.values(f).every(m=>m.length===4&&new Set(m.map(l)).size===4)}}},Hg=({deck:i,sel:e,rev:t,at:n=6})=>({piles:{deck:{x:-.4},spect:{x:.6,z:.45}},start:()=>({deck:i.slice()}),startFace:()=>({[t]:!0}),fit:Gt(e)?1.5:1.3,marks:[e],labels:[{id:e,text:`\uAD00\uAC1D ${Se(e)}`},{id:t,text:Se(t),plain:!0}],intro:`\uB9E8 \uC544\uB798 ${Se(t)} \uD55C \uC7A5\uB9CC \uC55E\uB4A4\uB97C \uBC18\uB300\uB85C \uB123\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`,plan:s=>{let r=it(s),a=Gt(e)?"\uD328":"\uCE74\uB4DC";r.add({type:"hold",ms:2e3,say:`\uB9E8 \uC544\uB798 ${Se(t)} \uD55C \uC7A5\uB9CC \uC55E\uB4A4\uB97C \uBC18\uB300\uB85C \uB123\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`}),r.add({type:"take",id:e,to:"spect",say:"\uAD00\uAC1D\uC774 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4"}),r.add({type:"flipCard",ids:[e],say:`\uAD00\uAC1D\uC774 ${a}\uB97C \uBCF4\uB294 \uC0AC\uC774\uC5D0`}),r.add({type:"flip",pile:"deck",n:r.s.piles.deck.length,say:`\uB9C8\uC220\uC0AC\uB294 \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0 \uBCF4\uC774\uB294 \uAC83\uC740 ${Se(t)}\uC758 \uB4B7\uBA74\uC785\uB2C8\uB2E4`}),r.add({type:"hold",ms:2200,say:"\uAC89\uBCF4\uAE30\uC5D0\uB294 \uADF8\uB300\uB85C\uC9C0\uB9CC \uADF8 \uC544\uB798\uB294 \uC804\uBD80 \uC55E\uBA74\uC785\uB2C8\uB2E4"}),r.add({type:"flipCard",ids:[e],say:`\uAD00\uAC1D\uC774 ${a}\uB97C \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4`}),r.add({type:"take",id:e,to:"deck",at:n,slideOut:0,say:"\uB4B7\uBA74 \uADF8\uB300\uB85C \uAC00\uC6B4\uB370\uC5D0 \uB123\uC2B5\uB2C8\uB2E4"}),r.add({type:"flipCard",ids:[r.s.piles.deck[0]],say:`\uD0C1\uC790 \uC544\uB798\uC5D0\uC11C \uB9E8 \uC704(${Se(t)}) \uD55C \uC7A5\uB9CC \uBC14\uB85C\uC7A1\uC2B5\uB2C8\uB2E4`}),r.add({type:"flip",pile:"deck",n:r.s.piles.deck.length,say:"\uC804\uCCB4\uB97C \uB2E4\uC2DC \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4"});let o=r.s.piles.deck.slice(),l=Gt(e)?.17:.13;return r.add({type:"place",cards:Dn(o,{x0:-((o.length-1)*l)/2,dx:l,z:.2}),stagger:70,say:`\uD3BC\uCE58\uBA74 \uAD00\uAC1D\uC758 ${a}\uB9CC \uC55E\uBA74\uC785\uB2C8\uB2E4`}),r.add({type:"hold",ms:3e3,say:`\uD3BC\uCE58\uBA74 \uAD00\uAC1D\uC758 ${a}\uB9CC \uC55E\uBA74\uC785\uB2C8\uB2E4`}),r.events},check:s=>Object.keys(s.free).length===i.length&&Object.keys(s.free).every(r=>s.face[r]===(r===e))}),Gg=({thieves:i,hidden:e,rest:t,word:n,endSay:s})=>({piles:{deck:{x:.75,z:-.3}},start:()=>({deck:[...e,...i,...t]}),fit:1.45,marks:i,labels:[],intro:`${n} \uB124 \uC7A5\uC774 \uC624\uB298\uC758 \uB3C4\uB451\uC785\uB2C8\uB2E4`,plan:r=>{let a=it(r),o=[...e.map((h,u)=>({id:h,x:-.75,z:.15,y:.016*(.5+u),rotY:.24,face:!0})),...i.map((h,u)=>({id:h,x:-.75+u*.22,z:u===0||u===3?.15:.08,y:.016*(3.5+u),rotY:[.24,.08,-.08,-.24][u],face:!0}))];a.add({type:"place",cards:o,stagger:60,dur:700,say:`${n} \uB124 \uC7A5\uC744 \uD3BC\uCCD0 \uBCF4\uC5EC \uC90D\uB2C8\uB2E4`}),a.add({type:"hold",ms:2e3,say:`\uC55E\uC5D0\uC11C\uB294 ${n} \uB124 \uC7A5\uB9CC \uBCF4\uC785\uB2C8\uB2E4`}),a.add({type:"view",name:"side",say:`\uC606\uC5D0\uC11C \uBCF4\uBA74 \uCCAB \uBC88\uC9F8 ${n} \uC544\uB798\uC5D0 \uC138 \uC7A5\uC774 \uACB9\uCCD0 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4`}),a.add({type:"hold",ms:2200,say:`\uC606\uC5D0\uC11C \uBCF4\uBA74 \uCCAB \uBC88\uC9F8 ${n} \uC544\uB798\uC5D0 \uC138 \uC7A5\uC774 \uACB9\uCCD0 \uC228\uC5B4 \uC788\uC2B5\uB2C8\uB2E4`}),a.add({type:"view",name:"diag",say:"\uBD80\uCC44\uB97C \uC811\uC5B4 \uB4A4\uC9D1\uC5B4 \uC704\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4"}),a.add({type:"collect",ids:[...e,...i],to:"deck",face:!1,say:`\uBD80\uCC44\uB97C \uC811\uC5B4 \uB4A4\uC9D1\uC5B4 \uC62C\uB9AC\uBA74 \uB9E8 \uC704 3\uC7A5\uC740 ${n}\uC774 \uC544\uB2CC \uC228\uAE34 \uD328\uC785\uB2C8\uB2E4`}),[9,5,11].forEach((h,u)=>a.add({type:"insert",pile:"deck",at:h,say:['"\uCCAB \uBC88\uC9F8 \uB3C4\uB451\uC740 3\uCE35\uC73C\uB85C" \uB9E8 \uC704 \uD55C \uC7A5\uC744 \uAC00\uC6B4\uB370\uC5D0 \uB123\uC2B5\uB2C8\uB2E4','"\uB450 \uBC88\uC9F8\uB294 2\uCE35\uC73C\uB85C"','"\uC138 \uBC88\uC9F8\uB294 1\uCE35\uC73C\uB85C"'][u]}));let l=a.s.piles.deck[0];a.add({type:"flipCard",ids:[l],say:`\uB124 \uBC88\uC9F8 \uB3C4\uB451\uC740 \uC9C4\uC9DC ${n}\uC774\uB2C8 \uBCF4\uC5EC \uC918\uB3C4 \uB429\uB2C8\uB2E4`}),a.add({type:"flipCard",ids:[l],say:"\uB2E4\uC2DC \uB9E8 \uC704\uC5D0 \uB461\uB2C8\uB2E4"});let c=a.s.piles.deck.slice(0,4);return a.add({type:"place",cards:c.map((h,u)=>({id:h,x:-.68+u*.45,z:.75,face:!0})),stagger:200,say:"\uD1A1 \uB450\uB4DC\uB9AC\uACE0 \uB9E8 \uC704 \uB124 \uC7A5\uC744 \uB4A4\uC9D1\uC73C\uBA74\u2026"}),a.add({type:"hold",ms:2800,say:s}),a.events},check:r=>i.every(a=>r.free[a]&&r.face[a])&&e.every(a=>r.piles.deck.includes(a))}),Vg=({items:i})=>{let e=()=>et().spellStack(i.map(([n,s])=>[n,s.length])),t=n=>({x:-1.25+n%6*.5,z:n<6?.2:1.2});return{piles:{hand:{x:0,y:.25,z:-.9}},start:()=>({hand:e()}),fit:2,fitV:1.7,lookAt:[0,.05,.25],marks:[],labels:[],intro:"\uC5F4\uB450 \uB2EC\uC758 \uD654\uD22C 12\uC7A5\uC744 \uBBF8\uB9AC \uC815\uD55C \uC21C\uC11C\uB85C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4",plan:n=>{let s=it(n);return s.add({type:"hold",ms:2e3,say:"\uC5F4\uB450 \uB2EC\uC758 \uD654\uD22C 12\uC7A5\uC744 \uBBF8\uB9AC \uC815\uD55C \uC21C\uC11C\uB85C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4"}),i.forEach(([,r],a)=>{r.split("").forEach((l,c)=>s.add({type:"insert",pile:"hand",at:"bottom",fast:!0,gap:90,say:`"${r.slice(0,c+1)}" \uD55C \uAE00\uC790\uC5D0 \uD55C \uC7A5\uC529 \uB9E8 \uC544\uB798\uB85C`}));let o=s.s.piles.hand[0];s.add({type:"place",cards:[{id:o,...t(a),face:!0}],dur:800,gap:300,say:`\uB2E4\uC74C \uD328\uB97C \uB4A4\uC9D1\uC73C\uBA74 ${tt(o)} ${r}`})}),s.add({type:"hold",ms:3e3,say:"\uC774\uB984\uC744 \uBD80\uB97C \uB54C\uB9C8\uB2E4 \uADF8 \uB2EC\uC758 \uD328\uAC00 \uB098\uC654\uC2B5\uB2C8\uB2E4"}),s.events},check:n=>i.every(([s],r)=>n.free[s]&&n.face[s]&&n.free[s].x===t(r).x&&n.free[s].z===t(r).z)}},qh=({deck:i,n:e})=>{let t=i[9],n=Math.floor(e/10)+e%10;return{piles:{deck:{x:-.8},dealt:{x:.1},counted:{x:.95}},start:()=>({deck:i.slice()}),fit:1.5,marks:[t],labels:[{id:t,text:`\uC608\uC5B8 ${Se(t)}`}],intro:`\uC704\uC5D0\uC11C 10\uBC88\uC9F8 ${dn(t)} ${Se(t)}${ht(t,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`,plan:s=>{let r=it(s);r.add({type:"hold",ms:2e3,say:`\uC704\uC5D0\uC11C 10\uBC88\uC9F8 ${dn(t)} ${Se(t)}${ht(t,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`}),r.add({type:"hold",ms:1600,say:`\uAD00\uAC1D\uC774 10~19 \uC911\uC5D0\uC11C \uACE0\uB978 \uC22B\uC790\uB294 ${e}\uC785\uB2C8\uB2E4`});for(let a=0;a<e;a++)r.add({type:"move",from:"deck",to:"dealt",n:1,fast:!0,gap:90,say:`${e}\uC7A5\uC744 \uD55C \uC7A5\uC529 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. \uC21C\uC11C\uAC00 \uB4A4\uC9D1\uD799\uB2C8\uB2E4`});r.add({type:"hold",ms:2200,say:`${e}\uC758 \uB450 \uC790\uB9AC\uB97C \uB354\uD558\uBA74 ${Math.floor(e/10)} + ${e%10} = ${n}\uC785\uB2C8\uB2E4`});for(let a=0;a<n-1;a++)r.add({type:"move",from:"dealt",to:"counted",n:1,fast:!0,gap:200,say:`\uB0B4\uB824\uB193\uC740 \uB354\uBBF8\uC5D0\uC11C ${n}\uC7A5\uC744 \uC149\uB2C8\uB2E4`});return r.add({type:"flipCard",ids:[t],say:`${n}\uBC88\uC9F8 ${dn(t)}\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026`}),r.add({type:"hold",ms:2800,say:`\uC608\uC5B8\uD55C ${tt(t)}\uC785\uB2C8\uB2E4`}),r.events},check:s=>s.piles.dealt[0]===t&&s.face[t]===!0&&s.piles.counted.length===n-1}},Jh=({deck:i,a:e,b:t})=>{let n=i[0];return{piles:{deck:{x:-.35},aside:{x:.7,z:.25}},start:()=>({deck:i.slice()}),fit:1.2,marks:[n],labels:[{id:n,text:`\uC608\uC5B8 ${Se(n)}`}],intro:`\uB9E8 \uC704 ${dn(n)} ${Se(n)}${ht(n,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`,plan:()=>[{type:"hold",ms:2e3,say:`\uB9E8 \uC704 ${dn(n)} ${Se(n)}${ht(n,"\uB97C")} \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4`},{type:"flip",pile:"deck",n:e,say:"\uAD00\uAC1D\uC774 \uC704\uCABD\uC744 \uC870\uAE08 \uC798\uB77C \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC5B4 \uC5B9\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:2e3,say:`${Se(n)}${ht(n,"\uB294")} \uC55E\uBA74 \uB369\uC5B4\uB9AC\uC758 \uB9E8 \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`},{type:"flip",pile:"deck",n:t,say:"\uC774\uBC88\uC5D0\uB294 \uB354 \uAE4A\uC774 \uC798\uB77C \uB2E4\uC2DC \uD1B5\uC9F8\uB85C \uB4A4\uC9D1\uC5B4 \uC5B9\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:2400,say:`\uCC98\uC74C \uB369\uC5B4\uB9AC\uB294 \uC6D0\uB798 \uBC29\uD5A5\uC73C\uB85C \uB3CC\uC544\uAC00\uACE0, ${Se(n)}${ht(n,"\uB294")} \uC55E\uBA74 ${dn(n)}\uB4E4 \uBC14\uB85C \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`},{type:"move",from:"deck",to:"aside",n:t-e,say:`\uC55E\uBA74\uC774 \uBCF4\uC774\uB294 ${dn(n)}\uB97C \uBAA8\uB450 \uAC77\uC5B4 \uB0C5\uB2C8\uB2E4`},{type:"flipCard",ids:[n],say:`\uCC98\uC74C \uB098\uC624\uB294 \uB4B7\uBA74 ${dn(n)}\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026`},{type:"hold",ms:2800,say:`\uC608\uC5B8\uD55C ${tt(n)}\uC785\uB2C8\uB2E4`}],check:s=>s.piles.deck[0]===n&&s.face[n]===!0&&s.piles.aside.length===t-e&&s.piles.aside.every(r=>s.face[r])}},Wg=({deck:i,a:e=5,b:t=5})=>{let n=i[0];return{piles:{deck:{x:0,z:.75,y:.2},R:{x:.85,z:-.25},L:{x:-.85,z:-.25},M:{x:0,z:-.25}},start:()=>({deck:i.slice()}),fit:1.45,marks:[n],labels:[{id:n,text:Se(n)}],intro:`\uB9E8 \uC704 ${Se(n)}\uB97C \uAE30\uC5B5\uD574 \uB450\uC138\uC694`,plan:()=>[{type:"hold",ms:1800,say:`\uB9E8 \uC704 ${Se(n)}\uB97C \uAE30\uC5B5\uD574 \uB450\uC138\uC694`},{type:"move",from:"deck",to:"R",n:e,say:"\u2460 \uB9E8 \uC704 \uB369\uC5B4\uB9AC\uB97C \uC624\uB978\uCABD\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"},{type:"move",from:"deck",to:"L",n:t,say:"\u2461 \uB2E4\uC74C \uB369\uC5B4\uB9AC\uB97C \uC67C\uCABD\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"},{type:"pile",from:"deck",to:"M",say:"\u2462 \uC190\uC5D0 \uB0A8\uC740 \uBC14\uB2E5 \uB369\uC5B4\uB9AC\uB97C \uAC00\uC6B4\uB370\uC5D0 \uB193\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:1400,say:"\uB369\uC5B4\uB9AC \uC138 \uAC1C\uAC00 \uC5EC\uAE30\uC800\uAE30 \uB193\uC600\uC2B5\uB2C8\uB2E4"},{type:"pile",from:"L",to:"M",say:"\uC67C\uCABD \uB354\uBBF8\uB97C \uAC00\uC6B4\uB370 \uB354\uBBF8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4"},{type:"pile",from:"R",to:"M",say:"\uC624\uB978\uCABD \uB354\uBBF8\uB97C \uB9E8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:1600,say:"\uC11E\uC778 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC9C0\uB9CC \uC21C\uC11C\uB294 \uCC98\uC74C \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"},{type:"flipCard",ids:[n],say:"\uB9E8 \uC704\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"},{type:"hold",ms:2600,say:`\uCC98\uC74C \uB9E8 \uC704\uC758 ${tt(n)} \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4`}],check:s=>s.piles.M.join()===i.join()&&s.face[n]===!0}},Zh=({deck:i,sel:e,at:t=6})=>({piles:{deck:{x:-.3},spect:{x:.7,z:.5}},start:()=>({deck:i.slice()}),fit:1.25,marks:[e],labels:[{id:e,text:`\uAD00\uAC1D ${Se(e)}`}],intro:"\uAD00\uAC1D\uC774 \uD55C \uC7A5\uC744 \uACE0\uB985\uB2C8\uB2E4",plan:n=>{let s=it(n),r=Gt(e),a=dn(e),o=r?"\uD654\uD22C":"\uB371";s.add({type:"take",id:e,to:"spect",say:`\uAD00\uAC1D\uC774 ${o} \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4`}),s.add({type:"flipCard",ids:[e],say:`\uAD00\uAC1D\uC774 ${a}\uB97C \uBCF4\uACE0 \uAE30\uC5B5\uD569\uB2C8\uB2E4`}),s.add({type:"flipCard",ids:[e],say:"\uB2E4\uC2DC \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4"}),s.add({type:"take",id:e,to:"deck",at:t,slideOut:0,say:`\uAD00\uAC1D ${a}\uB97C ${o} \uAC00\uC6B4\uB370\uC5D0 \uB3CC\uB824\uB193\uC2B5\uB2C8\uB2E4`});let l=s.s.piles.deck.slice(0,t);return s.add({type:"view",name:"side",say:`${a}\uB97C \uBC00\uC5B4 \uB123\uB294 \uC21C\uAC04 \uADF8 \uC704 \uB369\uC5B4\uB9AC \uC544\uB798\uC5D0 \uC0C8\uB07C\uC190\uAC00\uB77D \uC0B4\uC744 \uB07C\uC6C1\uB2C8\uB2E4`}),s.add({type:"shift",ids:l,dy:.05,say:"\uB4A4\uCABD\uC5D0\uB9CC \uC791\uC740 \uD2C8(\uBE0C\uB808\uC774\uD06C)\uC774 \uC0DD\uAE41\uB2C8\uB2E4"}),s.add({type:"hold",ms:2200,say:`\uC55E\uC5D0\uC11C \uBCF4\uBA74 ${r?"\uD654\uD22C\uB294":"\uB371\uC740"} \uAC00\uC9C0\uB7F0\uD569\uB2C8\uB2E4`}),s.add({type:"shift",ids:l,dy:-.05,say:"\uD2C8 \uC704 \uB369\uC5B4\uB9AC\uB9CC \uC624\uB978\uC190\uC73C\uB85C \uC9D1\uC2B5\uB2C8\uB2E4"}),s.add({type:"view",name:"diag",say:"\uD2C8 \uC704 \uB369\uC5B4\uB9AC\uB9CC \uC624\uB978\uC190\uC73C\uB85C \uC9D1\uC2B5\uB2C8\uB2E4"}),s.add({type:"toBottom",pile:"deck",n:t,say:"\uADF8 \uB369\uC5B4\uB9AC\uB97C \uC544\uB798\uB85C \uC62E\uAE41\uB2C8\uB2E4. \uD3C9\uBC94\uD55C \uCEF7\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4"}),s.add({type:"flipCard",ids:[e],say:"\uB9E8 \uC704\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),s.add({type:"hold",ms:2800,say:`\uAD00\uAC1D\uC774 \uACE0\uB978 ${tt(e)}\uC785\uB2C8\uB2E4`}),s.events},check:n=>n.piles.deck[0]===e&&n.face[e]===!0}),Kh=({deck:i,isA:e=ts,aName:t="\uBE68\uAC15",bName:n="\uAC80\uC815",unit:s="\uCE74\uB4DC"})=>{let r=i.filter((c,h)=>h%2===0),a=i.filter((c,h)=>h%2===1),o=r.filter(e).length,l=`${t} 10\uC7A5, ${n} 10\uC7A5\uC744 \uC11E\uC5C8\uC2B5\uB2C8\uB2E4. \uAE08\uC0C9 \uD14C\uB450\uB9AC\uB294 \uB098\uC911\uC5D0 \uC140 ${s}\uC785\uB2C8\uB2E4`;return{piles:{deck:{x:0,z:-.9},A:{x:-.6,z:.2},B:{x:.6,z:.2}},start:()=>({deck:i.slice()}),views:["diag","top","side"],fit:1.45,fitV:1.6,lookAt:[0,0,.2],marks:[...r.filter(e),...a.filter(c=>!e(c))],labels:[],intro:l,plan:c=>{let h=it(c);return h.add({type:"hold",ms:2200,say:l}),i.forEach((u,f)=>h.add({type:"move",from:"deck",to:f%2===0?"A":"B",n:1,fast:!0,gap:80,say:"\uD55C \uC7A5\uC529 \uBC88\uAC08\uC544 \uB450 \uB354\uBBF8\uB85C \uB098\uB215\uB2C8\uB2E4"})),h.add({type:"hold",ms:2400,say:`\uC608\uC5B8: \uC67C\uCABD \uB354\uBBF8\uC758 ${t} \uC218\uC640 \uC624\uB978\uCABD \uB354\uBBF8\uC758 ${n} \uC218\uAC00 \uAC19\uC2B5\uB2C8\uB2E4`}),h.add({type:"view",name:"top",say:"\uB450 \uB354\uBBF8\uB97C \uD3BC\uCCD0 \uC149\uB2C8\uB2E4"}),h.add({type:"place",cards:Dn(h.s.piles.A.slice(),{x0:-.9,dx:.2,z:-.35,face:!0}),stagger:70,say:"\uC67C\uCABD \uB354\uBBF8\uB97C \uC704 \uC904\uC5D0 \uD3BC\uCE69\uB2C8\uB2E4"}),h.add({type:"place",cards:Dn(h.s.piles.B.slice(),{x0:-.9,dx:.2,z:.75,face:!0}),stagger:70,say:"\uC624\uB978\uCABD \uB354\uBBF8\uB97C \uC544\uB798 \uC904\uC5D0 \uD3BC\uCE69\uB2C8\uB2E4"}),h.add({type:"hold",ms:3200,say:`\uC704 \uC904\uC758 ${t} ${o}\uC7A5, \uC544\uB798 \uC904\uC758 ${n} ${o}\uC7A5. \uC5B8\uC81C\uB098 \uAC19\uC2B5\uB2C8\uB2E4`}),h.events},check:c=>{let h=Object.keys(c.free).filter(f=>c.free[f].z===-.35),u=Object.keys(c.free).filter(f=>c.free[f].z===.75);return h.length===10&&u.length===10&&h.filter(e).length===u.filter(f=>!e(f)).length}}},Xg=({ids:i,sel:e,dx:t=.17})=>{let n=dn(e);return{piles:{a:{x:-.45,y:.25},b:{x:.45,y:.25}},start:()=>({a:i.slice()}),startFace:()=>Object.fromEntries(i.map((s,r)=>[s,r%2===1!=(s===e)])),fit:1.45,marks:[e],labels:[{id:e,text:`\uAD00\uAC1D ${Se(e)}`}],intro:`\uC55E\uB4A4\uB97C \uBC88\uAC08\uC544 \uB193\uC740 ${n} 10\uC7A5\uC785\uB2C8\uB2E4`,plan:s=>{let r=it(s),a=c=>Dn(c,{x0:-t*4.5,dx:t,z:.5});r.add({type:"place",cards:a(r.s.piles.a.slice()),stagger:60,dur:600,say:`\uC55E\uB4A4\uB97C \uBC88\uAC08\uC544 \uB193\uC740 ${n} 10\uC7A5\uC785\uB2C8\uB2E4. \uAD00\uAC1D\uC774 \uC55E\uBA74 ${n} \uD558\uB098\uB97C \uAE30\uC5B5\uD558\uACE0 \uB4A4\uC9D1\uC5B4 \uB461\uB2C8\uB2E4`}),r.add({type:"hold",ms:2600,say:`\uAD00\uAC1D\uC758 ${Se(e)}\uB9CC \uBC88\uAC08\uC544 \uB193\uC778 \uADDC\uCE59\uC5D0\uC11C \uBC97\uC5B4\uB098 \uC788\uC2B5\uB2C8\uB2E4`}),r.add({type:"collect",ids:i.slice(),to:"a",say:"\uC21C\uC11C\uC640 \uBC29\uD5A5 \uADF8\uB300\uB85C \uD55C \uBB36\uC74C\uC73C\uB85C \uBAA8\uC74D\uB2C8\uB2E4"});let o="a";[3,6,2,7].forEach(c=>{let h=o==="a"?"b":"a";r.add({type:"flip",pile:o,n:2,say:"\uAD00\uAC1D\uC774 \uB9E8 \uC704 \uB450 \uC7A5\uC744 \uD568\uAED8 \uB4A4\uC9D1\uACE0"}),r.add({type:"move",from:o,to:h,n:c,say:"\uC6D0\uD558\uB294 \uACF3\uC5D0\uC11C \uCEF7\uD569\uB2C8\uB2E4"}),r.add({type:"pile",from:o,to:h,say:"\uC6D0\uD558\uB294 \uACF3\uC5D0\uC11C \uCEF7\uD569\uB2C8\uB2E4"}),o=h}),r.add({type:"hold",ms:1600,say:"\uC644\uC804\uD788 \uB4A4\uC11E\uC600\uC2B5\uB2C8\uB2E4. \uD0C1\uC790 \uC544\uB798\uB85C \uAC00\uC838\uAC11\uB2C8\uB2E4"});let l=r.s.piles[o].slice();return r.add({type:"flipCard",ids:l.filter((c,h)=>h%2===1),stagger:120,say:`\uB458\uC9F8, \uB137\uC9F8, \uC5EC\uC12F\uC9F8\u2026 ${n}\uB9CC \uC81C\uC790\uB9AC\uC5D0\uC11C \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4`}),r.add({type:"place",cards:a(r.s.piles[o].slice()),stagger:60,dur:600,say:`\uD3BC\uCE58\uBA74 \uAD00\uAC1D\uC758 ${n}\uB9CC \uBC29\uD5A5\uC774 \uB2E4\uB985\uB2C8\uB2E4`}),r.add({type:"hold",ms:3e3,say:`\uD3BC\uCE58\uBA74 \uAD00\uAC1D\uC758 ${n}\uB9CC \uBC29\uD5A5\uC774 \uB2E4\uB985\uB2C8\uB2E4`}),r.events},check:s=>{let r=i.filter(a=>a!==e).map(a=>!!s.face[a]);return r.every(a=>a===r[0])&&!!s.face[e]!==r[0]&&Object.keys(s.free).length===10}}},Qh=({pairs:i,chosen:e,rows:t,rowIdx:n})=>{let s=()=>et(),r=Gt(i[0][0]),a=r?.62:.72,o=r?.86:.98,l=(c,h)=>({x:(h-2)*a,z:(c-1.5)*o});return{piles:{deck:{x:0,z:2}},start:()=>({deck:i.flat()}),views:["top","diag","side"],fit:1.75,fitV:2.05,marks:i[e],labels:[],intro:`\uAC19\uC740 ${r?"\uB2EC":"\uC22B\uC790"} \uB450 \uC7A5\uC529 10\uC30D\uC744 \uCC28\uB840\uB85C \uC313\uC558\uC2B5\uB2C8\uB2E4. \uAE08\uC0C9\uC740 \uAD00\uAC1D\uC774 \uAE30\uC5B5\uD55C \uC9DD\uC785\uB2C8\uB2E4`,plan:c=>{let h=it(c),u=s().mutusLayout(i);h.add({type:"hold",ms:2400,say:`\uAC19\uC740 ${r?"\uB2EC":"\uC22B\uC790"} \uB450 \uC7A5\uC529 10\uC30D\uC744 \uCC28\uB840\uB85C \uC313\uC558\uC2B5\uB2C8\uB2E4. \uAE08\uC0C9\uC740 \uAD00\uAC1D\uC774 \uAE30\uC5B5\uD55C \uC9DD\uC785\uB2C8\uB2E4`});let f=h.s.piles.deck.slice(),m={};u.forEach((v,d)=>v.forEach((p,S)=>{m[p]=l(d,S)})),h.add({type:"place",cards:f.map(v=>({id:v,...m[v],face:!0})),stagger:200,dur:700,say:"\uC8FC\uBB38 MUTUS \xB7 DEDIT \xB7 NOMEN \xB7 COCIS\uC758 \uAC19\uC740 \uAE00\uC790 \uC790\uB9AC\uC5D0 \uC9DD\uC744 \uB193\uC2B5\uB2C8\uB2E4"}),h.add({type:"hold",ms:2600,say:`\uAD00\uAC1D: "${t}"`});let _=s().mutusFind(u,...n);return h.add({type:"place",cards:_.map(v=>({id:v,...m[v],y:.18,face:!0})),stagger:300,say:`\uB450 \uC904\uC5D0 \uD568\uAED8 \uC788\uB294 \uAE00\uC790 \uC790\uB9AC\uC758 ${r?"\uD328":"\uCE74\uB4DC"}\uAC00 \uC9DD\uC785\uB2C8\uB2E4`}),h.add({type:"flipCard",ids:f.filter(v=>!_.includes(v)),stagger:40,say:"\uB098\uBA38\uC9C0\uB97C \uB4A4\uC9D1\uC73C\uBA74 \uC9DD\uB9CC \uB0A8\uC2B5\uB2C8\uB2E4"}),h.add({type:"hold",ms:3e3,say:`\uAD00\uAC1D\uC774 \uAE30\uC5B5\uD55C \uC9DD\uC740 ${tt(_[0])} \uB450 \uC7A5\uC785\uB2C8\uB2E4`}),h.events},check:c=>i[e].every(h=>c.free[h]&&c.free[h].y===.18&&c.face[h])&&Object.keys(c.free).length===20&&Object.keys(c.free).filter(h=>c.face[h]).length===2}},jh=({t:i,a:e,b:t})=>({piles:{hand:{x:0,y:.45,z:.35},table:{x:.85,z:-.2}},start:()=>({hand:[e,i],table:[t]}),startFace:()=>({}),fit:1.3,views:["diag","side","below"],marks:[i],labels:[{id:i,text:Se(i)}],intro:`\uC624\uB978\uC190\uC5D0 \uB450 \uC7A5\uC744 \uACB9\uCCD0 \uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC544\uB798\uAC00 ${Se(i)}\uC785\uB2C8\uB2E4`,plan:n=>{let s=it(n);return s.add({type:"hold",ms:1600,say:`\uC624\uB978\uC190\uC5D0 \uB450 \uC7A5\uC744 \uACB9\uCCD0 \uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC544\uB798\uAC00 ${Se(i)}\uC785\uB2C8\uB2E4`}),s.add({type:"tilt",pile:"hand",angle:-1.15,say:`\uC190\uC744 \uAE30\uC6B8\uC5EC \uC544\uB798 ${dn(i)}, ${tt(i)}${ht(i,"\uB97C")} \uBCF4\uC5EC \uC90D\uB2C8\uB2E4`}),s.add({type:"hold",ms:1800,say:`\uAD00\uAC1D\uC740 ${tt(i)}${ht(i,"\uB97C")} \uB208\uC73C\uB85C \uB530\uB77C\uAC11\uB2C8\uB2E4`}),s.add({type:"tilt",pile:"hand",angle:0,say:"\uC190\uC744 \uB0B4\uB9BD\uB2C8\uB2E4"}),s.add({type:"place",cards:[{id:e,x:0,z:-.2,face:!1}],dur:700,say:`\uC544\uB798 ${dn(i)}\uAC00 \uC544\uB2C8\uB77C \uC704 ${dn(i)}\uB97C \uBA3C\uC800 \uAC00\uC6B4\uB370\uC5D0 \uB5A8\uC5B4\uB728\uB9BD\uB2C8\uB2E4`}),s.add({type:"place",cards:[{id:i,x:-.85,z:-.2,face:!1}],dur:700,say:`\uB0A8\uC740 ${tt(i)}${ht(i,"\uB294")} \uC67C\uCABD\uC5D0 \uB193\uC2B5\uB2C8\uB2E4`}),s.add({type:"hold",ms:1800,say:`\uAD00\uAC1D\uC740 \uCC98\uC74C \uB5A8\uC5B4\uC9C4 \uAC00\uC6B4\uB370\uAC00 ${tt(i)}${ht(i,"\uB77C\uACE0")} \uBBFF\uC2B5\uB2C8\uB2E4`}),s.add({type:"flipCard",ids:[e],say:"\uAC00\uC6B4\uB370\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"}),s.add({type:"flipCard",ids:[i],stagger:0,say:`${tt(i)}${ht(i,"\uB294")} \uC67C\uCABD\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`}),s.add({type:"hold",ms:2600,say:`${tt(i)}${ht(i,"\uB294")} \uC67C\uCABD\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`}),s.events},check:n=>n.free[e]&&n.free[e].x===0&&n.face[e]&&n.free[i].x===-.85&&n.face[i]}),$g=["H2T","H5P","H9Y","H12T","H1P","H8G","H4T","H7P","H10Y","H3Q","H6T","H11P","H2P","H9T","H5Y","H12Y","H7T","H1T","H10P","H4P","H6P"],Yg=[0,1,2,3].flatMap(i=>[3,6,9,12].map(e=>`H${e}${{3:"GTPQ",6:"YTPQ",9:"YTPQ",12:"GYTP"}[e][i]}`)),qg=["AS","5H","9C","KD","3S","JH","6C","2D","8S","QH","4C","10D","7S","2H","JC","5D"],Jg=[["H1G","\uC1A1\uD559"],["H2Y","\uB9E4\uC870"],["H3G","\uBC9A\uAF43"],["H4Y","\uD751\uC2F8\uB9AC"],["H5Y","\uB09C\uCD08"],["H6Y","\uBAA8\uB780"],["H7Y","\uD64D\uC2F8\uB9AC"],["H8G","\uACF5\uC0B0"],["H9Y","\uAD6D\uD654"],["H10Y","\uB2E8\uD48D"],["H11G","\uC624\uB3D9"],["H12G","\uBE44"]],Cl=["H12G","H12Y","H12T","H12P"],Zg=[["H1G","H1T"],["H2Y","H2T"],["H3G","H3T"],["H4Y","H4T"],["H5Y","H5T"],["H6Y","H6T"],["H7Y","H7T"],["H8G","H8Y"],["H9Y","H9T"],["H10Y","H10T"]],Kg=[["AS","AH"],["2C","2D"],["3S","3H"],["4C","4D"],["5S","5H"],["6C","6D"],["7S","7H"],["8C","8D"],["9S","9H"],["10C","10D"]],eu=["H1G","H3G","H8G","H11G"],Pl=i=>{let e;return()=>e||(e=i())},tu=Pl(()=>et().shuffle(et().fullDeck(),et().seeded(51)).slice(0,27)),Qg={hwsandwich:()=>Za({deck:()=>{let i=It(12,["H6Y","H1G","H3G"],41);return["H1G",...i.slice(0,6),"H6Y",...i.slice(6),"H3G"]},sel:"H6Y",key:"H3G",keyTop:"H1G",hw:!0,intro:"\uC1A1\uD559 \uAD11\uC740 \uB9E8 \uC704, \uBC9A\uAF43 \uAD11\uC740 \uB9E8 \uC544\uB798\uC5D0 \uB450\uC5C8\uC2B5\uB2C8\uB2E4",pickSay:"\uAD00\uAC1D\uC774 \uD654\uD22C \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4",cutSay:"\uC544\uB798\uCABD \uC808\uBC18\uC744 \uC5B9\uC73C\uBA74 \uBC9A\uAF43 \uAD11\uC774 \uAD00\uAC1D \uD328 \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4",revealSay:"\uD3BC\uCE58\uBA74 \uB450 \uAD11\uC774 \uAD00\uAC1D\uC758 \uD328\uB97C \uB04C\uC5B4\uC548\uACE0 \uC788\uC2B5\uB2C8\uB2E4",endSay:"\uBC9A\uAF43 \uAD11, 6\uC6D4 \uBAA8\uB780, \uC1A1\uD559 \uAD11\uC774 \uB098\uB780\uD788 \uBD99\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"}),hwcrosscut:()=>Lg({deck:["H11G",...It(13,["H11G"],42)]}),hwfour:()=>Rl({deck:()=>[...Cl,...It(20,Cl,43)],targets:Cl,xs:[-.9,-.3,.3,.9],fit:1.45,hw:!0,what:"\uBE44",intro:"\uD654\uD22C \uB9E8 \uC704 4\uC7A5\uC774 12\uC6D4 \uBE44\uC785\uB2C8\uB2E4",endSay:"\uB124 \uB354\uBBF8 \uB9E8 \uC704\uAC00 \uBAA8\uB450 12\uC6D4 \uBE44\uC785\uB2C8\uB2E4"}),hwdeal21:()=>Gh({deck:$g,pick:"H8G",hw:!0}),hwseasons:()=>Yh({deck:Yg,n:7,seed:44,kind:"month",hw:!0,intro:"3\uC6D4, 6\uC6D4, 9\uC6D4, 12\uC6D4\uC774 \uCC28\uB840\uB85C \uB124 \uBC88 \uBC18\uBCF5\uB429\uB2C8\uB2E4",ruleSay:"\uBC9A\uAF43(3\uC6D4), \uBAA8\uB780(6\uC6D4), \uAD6D\uD654(9\uC6D4), \uBE44(12\uC6D4) \uC21C\uC11C\uAC00 \uB124 \uBC88 \uBC18\uBCF5\uB429\uB2C8\uB2E4",endSay:"\uC5B4\uB290 \uC904\uC5D0\uB098 3\uC6D4, 6\uC6D4, 9\uC6D4, 12\uC6D4\uC774 \uD55C \uC7A5\uC529 \uC788\uC2B5\uB2C8\uB2E4"}),hwspell:()=>Vg({items:Jg}),hwrise:()=>Rg({deck:["H7P","H2Y",...It(12,["H7P","H2Y"],45)],sel:"H2Y",other:"H7P"}),hwglide:()=>Pg({deck:[...It(10,["H5Y","H12G"],46),"H5Y","H12G"],bottom:"H12G",second:"H5Y"}),hwreturn:()=>Cg(["H1G",...It(13,["H1G"],47)]),hwhindu:()=>Ig({deck:[...It(13,["H8G"],48),"H8G"],bottom:"H8G"}),hwreversed:()=>{let i=It(12,["H9Y","H4P"],49);return Hg({deck:[...i.slice(0,6),"H9Y",...i.slice(6),"H4P"],sel:"H9Y",rev:"H4P"})},hwthieves:()=>Gg({thieves:eu,hidden:["H5P","H9P","H10P"],rest:It(12,[...eu,"H5P","H9P","H10P"],50),word:"\uAD11",endSay:"\uAD11 \uB124 \uC7A5\uC774 \uBAA8\uB450 \uB9E8 \uC704\uB85C \uBAA8\uC600\uC2B5\uB2C8\uB2E4"}),deal27:()=>Gh({deck:tu(),pick:tu()[4],places:et().gergonnePlaces(20),rowGap:.24,z0:-1,fit:1.95,fitV:1.75,target:20}),tennineteen:()=>{let i=Vt(19,["7S"],53);return qh({deck:[...i.slice(0,9),"7S",...i.slice(9)],n:15})},cutdeeper:()=>Jh({deck:["QD",...Vt(13,["QD"],55)],a:3,b:7}),foursuits:()=>Yh({deck:qg,n:6,seed:45,kind:"suit",intro:"\uC2A4\uD398\uC774\uB4DC, \uD558\uD2B8, \uD074\uB7FD, \uB2E4\uC774\uC544\uAC00 \uCC28\uB840\uB85C \uB124 \uBC88 \uBC18\uBCF5\uB429\uB2C8\uB2E4",ruleSay:"\u2660 \u2665 \u2663 \u2666 \uC21C\uC11C\uAC00 \uB124 \uBC88 \uBC18\uBCF5\uB429\uB2C8\uB2E4",endSay:"\uC5B4\uB290 \uC904\uC5D0\uB098 \uB124 \uBB34\uB2AC\uAC00 \uD55C \uC7A5\uC529 \uC788\uC2B5\uB2C8\uB2E4"}),falsecut:()=>Wg({deck:["AS",...Vt(14,["AS"],56)]}),breakcontrol:()=>{let i=Vt(13,["6H"],57);return Zh({deck:[...i.slice(0,8),"6H",...i.slice(8)],sel:"6H"})},hwpairs:()=>Qh({pairs:Zg,chosen:8,rows:"\uC14B\uC9F8 \uC904\uACFC \uB137\uC9F8 \uC904\uC5D0 \uC788\uC5B4\uC694",rowIdx:[2,3]}),pairs:()=>Qh({pairs:Kg,chosen:2,rows:"\uCCAB\uC9F8 \uC904\uACFC \uB458\uC9F8 \uC904\uC5D0 \uC788\uC5B4\uC694",rowIdx:[0,1]}),hwhummer:()=>Xg({ids:["H1P","H5T","H8Y","H3P","H11G","H6P","H9T","H2P","H12Y","H7P"],sel:"H11G",dx:.15}),hwcutdeeper:()=>Jh({deck:["H7Y",...It(13,["H7Y"],63)],a:3,b:7}),hwtennineteen:()=>{let i=It(19,["H3G"],64);return qh({deck:[...i.slice(0,9),"H3G",...i.slice(9)],n:13})},hwbalance:()=>{let i=["H1P","H2P","H3P","H4P","H5P","H6P","H7P","H8P","H9P","H10P"],e=["H1G","H2Y","H3T","H4Y","H5T","H6Y","H7T","H8G","H9Y","H10Y"];return Kh({deck:et().shuffle([...i,...e],et().seeded(62)),isA:t=>et().isPi(t),aName:"\uD53C",bName:"\uB057",unit:"\uD328"})},hwbreak:()=>{let i=It(13,["H10Y"],65);return Zh({deck:[...i.slice(0,8),"H10Y",...i.slice(8)],sel:"H10Y"})},hwmonte:()=>jh({t:"H12G",a:"H3P",b:"H5P"}),monte:()=>jh({t:"QH",a:"2S",b:"7C"}),balance:()=>{let i=["AH","3H","5H","7H","9H","2D","4D","6D","8D","10D"],e=["AS","3S","5S","7S","9S","2C","4C","6C","8C","10C"];return Kh({deck:et().shuffle([...i,...e],et().seeded(52))})}},Ei={overhand:{piles:{right:{x:.52},left:{x:-.52}},start:()=>({right:Hh.slice(),left:[]}),marks:["AS"],labels:[{id:"AS",text:"A\u2660"}],intro:"\uB9E8 \uC704 \uCE74\uB4DC A\u2660(\uAE08\uC0C9 \uD14C\uB450\uB9AC)\uC774 \uC5B4\uB514\uB85C \uAC00\uB294\uC9C0 \uC9C0\uCF1C\uBCF4\uC138\uC694",plan:()=>iu(Hh),check:i=>i.piles.left[0]==="AS"&&i.face.AS===!0},ambitious:{piles:{deck:{x:0}},start:()=>({deck:wg.slice()}),marks:["4H"],labels:[{id:"4H",text:"4\u2665"},{id:"9C",text:"9\u2663",plain:!0}],intro:"\uAD00\uAC1D\uC774 \uACE0\uB978 4\u2665\uB294 \uC704\uC5D0\uC11C \uB458\uC9F8\uC785\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0\uB294 \uB2E4\uB978 \uCE74\uB4DC 9\u2663\uAC00 \uC788\uC2B5\uB2C8\uB2E4",plan:()=>[{type:"hold",ms:1800,say:"\uAD00\uAC1D\uC774 \uACE0\uB978 4\u2665\uB294 \uC704\uC5D0\uC11C \uB458\uC9F8\uC785\uB2C8\uB2E4. \uB9E8 \uC704\uC5D0\uB294 \uB2E4\uB978 \uCE74\uB4DC 9\u2663\uAC00 \uC788\uC2B5\uB2C8\uB2E4"},{type:"view",name:"side",say:"\uB9E8 \uC704 \uB450 \uC7A5\uC758 \uB05D\uC744 \uC815\uD655\uD788 \uB9DE\uCDB0 \uD55C \uB369\uC5B4\uB9AC\uB85C \uC7A1\uC2B5\uB2C8\uB2E4"},{type:"flip",pile:"deck",n:2,say:"\uB450 \uC7A5\uC744 \uD55C \uC7A5\uCC98\uB7FC \uB4A4\uC9D1\uC2B5\uB2C8\uB2E4. \uAD00\uAC1D\uC5D0\uAC8C\uB294 4\u2665\uAC00 \uBCF4\uC785\uB2C8\uB2E4"},{type:"hold",ms:2200,say:"\uC606\uC5D0\uC11C \uBCF4\uBA74 \uB450 \uC7A5\uC774\uC9C0\uB9CC, \uC815\uBA74\uC5D0\uC11C\uB294 \uD55C \uC7A5\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4"},{type:"flip",pile:"deck",n:2,say:"\uB450 \uC7A5\uC744 \uD568\uAED8 \uB2E4\uC2DC \uB4B7\uBA74\uC73C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4. \uC774\uC81C \uB9E8 \uC704\uB294 9\u2663\uC785\uB2C8\uB2E4"},{type:"view",name:"diag",say:"\uAD00\uAC1D\uC740 \uB9E8 \uC704 \uCE74\uB4DC\uAC00 \uC5EC\uC804\uD788 4\u2665\uB77C\uACE0 \uBBFF\uC2B5\uB2C8\uB2E4"},{type:"insert",pile:"deck",at:7,say:"\uB9E8 \uC704 \uCE74\uB4DC(\uC0AC\uC2E4\uC740 9\u2663)\uB97C \uB371 \uAC00\uC6B4\uB370\uC5D0 \uAF42\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:1400,say:"\uC190\uAC00\uB77D\uC744 \uD55C \uBC88 \uD295\uAE30\uBA74\u2026"},{type:"flip",pile:"deck",n:1,say:"\uB9E8 \uC704 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74 4\u2665\uAC00 \uC62C\uB77C\uC640 \uC788\uC2B5\uB2C8\uB2E4"},{type:"hold",ms:2800,say:"4\u2665\uAC00 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uB9E8 \uC704\uB85C \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4"}],check:i=>i.piles.deck[0]==="4H"&&i.face["4H"]===!0&&i.piles.deck.indexOf("9C")===7},glide:{piles:{hand:{x:-.3,y:.55},table:{x:.58,z:.4}},fit:1.12,start:()=>({hand:Tg.slice(),table:[]}),lookAt:[.1,.3,0],views:["diag","side","below"],marks:["QS"],labels:[{id:"QS",text:"Q\u2660"},{id:"2D",text:"2\u2666",plain:!0}],intro:"\uB371\uC744 \uB4B7\uBA74\uC774 \uC704\uB85C \uC624\uAC8C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB97C \uAE30\uC5B5\uD558\uC138\uC694",plan:()=>[{type:"view",name:"below",say:"\uC544\uB798\uC5D0\uC11C \uBCF4\uBA74 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uC2A4\uD398\uC774\uB4DC \uD038\uC785\uB2C8\uB2E4"},{type:"hold",ms:1800,say:"\uAD00\uAC1D\uC5D0\uAC8C \uC774 \uCE74\uB4DC\uB97C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"},{type:"shift",ids:["QS"],dz:-.18,say:"\uC57D\uC9C0\uB85C \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB9CC \uBAB8 \uCABD\uC73C\uB85C \uC0B4\uC9DD \uB2F9\uAE41\uB2C8\uB2E4"},{type:"hold",ms:1800,say:"\uC55E\uCABD\uC5D0 \uB458\uC9F8 \uC7A5(2\u2666)\uC758 \uB05D\uC774 \uB4DC\uB7EC\uB0A9\uB2C8\uB2E4"},{type:"take",id:"2D",to:"table",say:"\uC624\uB978\uC190\uC740 \uB4DC\uB7EC\uB09C \uB458\uC9F8 \uC7A5\uC744 \uBE7C\uB0B4 \uD14C\uC774\uBE14\uC5D0 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4"},{type:"shift",ids:["QS"],dz:.18,say:"\uB2F9\uACBC\uB358 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uC81C\uC790\uB9AC\uB85C \uBC00\uC5B4 \uB123\uC2B5\uB2C8\uB2E4"},{type:"view",name:"diag",say:"\uAD00\uAC1D\uC740 \uC2A4\uD398\uC774\uB4DC \uD038\uC774 \uD14C\uC774\uBE14\uC5D0 \uB193\uC600\uB2E4\uACE0 \uBBFF\uC2B5\uB2C8\uB2E4"},{type:"flip",pile:"table",n:1,say:"\uD14C\uC774\uBE14\uC758 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026"},{type:"hold",ms:2800,say:"\uC2A4\uD398\uC774\uB4DC \uD038\uC774 \uB2E4\uC774\uC544 2\uB85C \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4"}],check:i=>i.piles.table[0]==="2D"&&i.face["2D"]===!0&&i.piles.hand[i.piles.hand.length-1]==="QS"},hindu:{piles:{right:{x:.42,y:.5},left:{x:-.5,z:.1}},start:()=>({right:Eg.slice(),left:[]}),lookAt:[0,.25,0],marks:["8S"],labels:[{id:"8S",text:"8\u2660 \uC608\uC5B8"}],intro:"\uC608\uC5B8\uC740 \uC774 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC, \uC2A4\uD398\uC774\uB4DC 8\uC785\uB2C8\uB2E4",plan:()=>[{type:"hold",ms:1600,say:"\uC624\uB978\uC190\uC740 \uB371\uC758 \uC9E7\uC740 \uCABD\uC744 \uC704\uC5D0\uC11C \uC7A1\uACE0 \uC788\uC2B5\uB2C8\uB2E4"},{type:"move",from:"right",to:"left",n:3,fast:!0,say:"\uC67C\uC190\uC73C\uB85C \uC704\uCABD \uBA87 \uC7A5\uC744 \uB04C\uC5B4\uB0B4\uB9BD\uB2C8\uB2E4"},{type:"move",from:"right",to:"left",n:2,fast:!0,say:"\uACC4\uC18D \uB0B4\uB9BD\uB2C8\uB2E4. \uC624\uB978\uC190 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"},{type:"move",from:"right",to:"left",n:3,fast:!0,say:"\uACC4\uC18D \uB0B4\uB9BD\uB2C8\uB2E4. \uC624\uB978\uC190 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"},{type:"move",from:"right",to:"left",n:2,fast:!0,say:"\uACC4\uC18D \uB0B4\uB9BD\uB2C8\uB2E4. \uC624\uB978\uC190 \uB371\uC758 \uB9E8 \uC544\uB798 \uCE74\uB4DC\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4"},{type:"hold",ms:1300,say:'\uAD00\uAC1D\uC774 "\uBA48\uCDB0"\uB77C\uACE0 \uB9D0\uD569\uB2C8\uB2E4'},{type:"tilt",pile:"right",angle:-1.25,say:"\uC624\uB978\uC190 \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uBC14\uB2E5 \uCE74\uB4DC\uB97C \uAD00\uAC1D\uC5D0\uAC8C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"},{type:"hold",ms:2600,say:"\uC5B8\uC81C \uBA48\uCDB0\uB3C4 \uBCF4\uC774\uB294 \uCE74\uB4DC\uB294 \uCC98\uC74C \uBC14\uB2E5 \uCE74\uB4DC, \uC2A4\uD398\uC774\uB4DC 8\uC785\uB2C8\uB2E4"},{type:"tilt",pile:"right",angle:0,say:"\uB369\uC5B4\uB9AC\uB97C \uB2E4\uC2DC \uB0B4\uB9BD\uB2C8\uB2E4"},{type:"hold",ms:2e3,say:"\uBD09\uD22C \uC18D \uC608\uC5B8\uB3C4 \uC2A4\uD398\uC774\uB4DC 8\uC785\uB2C8\uB2E4"}],check:i=>i.piles.right[i.piles.right.length-1]==="8S"&&i.tilt.right===0},riffle:{piles:{deck:{x:0,z:-.25},right:{x:.55,z:.3},left:{x:-.55,z:.3},mix:{x:0,z:-.25}},start:()=>({deck:nu.slice()}),fit:1.15,fitV:1.5,marks:[],labels:[],intro:"\uBE68\uAC15\uACFC \uAC80\uC815\uC774 \uBC88\uAC08\uC544 \uB193\uC778 \uCE74\uB4DC 12\uC7A5\uC785\uB2C8\uB2E4",plan:Dg,check:i=>{let e=Object.keys(i.free);if(e.length!==12)return!1;let t=e.sort((n,s)=>i.free[n].z-i.free[s].z||i.free[n].x-i.free[s].x);for(let n=0;n<12;n+=2)if(ts(t[n])===ts(t[n+1]))return!1;return!0}},deal21:{piles:{hand:{x:1.25,z:-.15},count:{x:1.25,z:-1.1}},start:()=>({hand:Ag.slice()}),fit:1.65,fitV:1.5,lookAt:[.2,.1,-.05],marks:["9H"],labels:[{id:"9H",text:"\uACE0\uB978 \uCE74\uB4DC 9\u2665"}],intro:"21\uC7A5\uC744 \uB4B7\uBA74\uC73C\uB85C \uB4E4\uACE0 \uC2DC\uC791\uD569\uB2C8\uB2E4",plan:Fg,check:i=>i.piles.hand[0]==="9H"&&i.face["9H"]===!0&&i.piles.count.length===10},keycard:Za({deck:()=>{let i=Vt(12,["QH","7C"],21);return[...i.slice(0,6),"QH",...i.slice(6),"7C"]},sel:"QH",key:"7C",intro:"\uB9E8 \uC544\uB798 \uCE74\uB4DC 7\u2663\uB97C \uC5F4\uC1E0 \uCE74\uB4DC\uB85C \uAE30\uC5B5\uD569\uB2C8\uB2E4",pickSay:"\uAD00\uAC1D\uC774 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4",cutSay:"\uC544\uB798\uCABD \uC808\uBC18\uC744 \uADF8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4. \uC5F4\uC1E0 \uCE74\uB4DC 7\u2663\uAC00 \uAD00\uAC1D \uCE74\uB4DC \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4",revealSay:"\uC55E\uBA74\uC774 \uBCF4\uC774\uAC8C \uD3BC\uCE58\uBA74 \uC5F4\uC1E0 \uCE74\uB4DC \uBC14\uB85C \uB2E4\uC74C\uC774 \uAD00\uAC1D \uCE74\uB4DC\uC785\uB2C8\uB2E4",endSay:"7\u2663 \uB2E4\uC74C \uC7A5, \uD558\uD2B8 \uD038\uC774 \uAD00\uAC1D\uC758 \uCE74\uB4DC\uC785\uB2C8\uB2E4"}),sandwich:Za({deck:()=>{let i=Vt(11,["10H","JC","JS"],22);return["JC",...i.slice(0,6),"10H",...i.slice(6),"JS"]},sel:"10H",key:"JS",keyTop:"JC",intro:"\uAC80\uC740 \uC7AD J\u2663\uB294 \uB9E8 \uC704, J\u2660\uB294 \uB9E8 \uC544\uB798\uC5D0 \uB450\uC5C8\uC2B5\uB2C8\uB2E4",pickSay:"\uAD00\uAC1D\uC774 \uB371 \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4",cutSay:"\uC544\uB798\uCABD \uC808\uBC18\uC744 \uC5B9\uC73C\uBA74 J\u2660\uAC00 \uAD00\uAC1D \uCE74\uB4DC \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4",revealSay:"\uD3BC\uCE58\uBA74 \uB450 \uC7AD\uC774 \uAD00\uAC1D \uCE74\uB4DC\uB97C \uB04C\uC5B4\uC548\uACE0 \uC788\uC2B5\uB2C8\uB2E4",endSay:"J\u2660, \uD558\uD2B8 10, J\u2663\uAC00 \uB098\uB780\uD788 \uBD99\uC5B4 \uC788\uC2B5\uB2C8\uB2E4"}),hwkey:Za({deck:()=>{let i=It(12,["H9Y","H1G"],23);return[...i.slice(0,6),"H9Y",...i.slice(6),"H1G"]},sel:"H9Y",key:"H1G",hw:!0,intro:"\uB9E8 \uC544\uB798 \uD328, 1\uC6D4 \uC1A1\uD559 \uAD11\uC744 \uC9DD\uAFCD \uD328\uB85C \uAE30\uC5B5\uD569\uB2C8\uB2E4",pickSay:"\uAD00\uAC1D\uC774 \uD654\uD22C \uAC00\uC6B4\uB370\uC5D0\uC11C \uD55C \uC7A5\uC744 \uBF51\uC2B5\uB2C8\uB2E4",cutSay:"\uC544\uB798\uCABD \uC808\uBC18\uC744 \uADF8 \uC704\uC5D0 \uC5B9\uC2B5\uB2C8\uB2E4. \uC9DD\uAFCD \uD328\uAC00 \uAD00\uAC1D \uD328 \uC704\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4",revealSay:"\uC55E\uBA74\uC774 \uBCF4\uC774\uAC8C \uD3BC\uCE58\uBA74 \uC9DD\uAFCD \uD328 \uBC14\uB85C \uB2E4\uC74C\uC774 \uAD00\uAC1D\uC758 \uD328\uC785\uB2C8\uB2E4",endSay:"1\uC6D4 \uAD11 \uB2E4\uC74C \uC7A5, 9\uC6D4 \uAD6D\uD654\uAC00 \uAD00\uAC1D\uC758 \uD328\uC785\uB2C8\uB2E4"}),crosscut:{piles:{deck:{x:-.5},a:{x:.45}},start:()=>({deck:["7D",...Vt(13,["7D"],24)]}),fit:1.15,marks:["7D"],labels:[{id:"7D",text:"\uC608\uC5B8 7\u2666"}],intro:"\uB9E8 \uC704 \uCE74\uB4DC 7\u2666\uB97C \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4",plan:()=>[{type:"hold",ms:1800,say:"\uB9E8 \uC704 \uCE74\uB4DC 7\u2666\uB97C \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4"},{type:"move",from:"deck",to:"a",n:7,say:"\uAD00\uAC1D\uC774 \uC704\uCABD \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uB0B4\uB824\uB193\uC2B5\uB2C8\uB2E4. 7\u2666\uB294 \uADF8 \uB369\uC5B4\uB9AC \uB9E8 \uC704\uC5D0 \uC788\uC2B5\uB2C8\uB2E4"},{type:"pile",from:"deck",to:"a",yaw:Math.PI/2,say:"\uB0A8\uC740 \uB369\uC5B4\uB9AC\uB97C 90\uB3C4 \uB3CC\uB824 \uADF8 \uC704\uC5D0 \uC2ED\uC790\uB85C \uC62C\uB9BD\uB2C8\uB2E4"},{type:"view",name:"side",say:"\uC7A0\uC2DC \uB2E4\uB978 \uC774\uC57C\uAE30\uB85C \uC2DC\uAC04\uC744 \uB055\uB2C8\uB2E4"},{type:"hold",ms:2400,say:"\uC2ED\uC790 \uC544\uB798\uC5D0\uB294 \uCC98\uC74C\uC758 \uB9E8 \uC704 \uCE74\uB4DC 7\u2666\uAC00 \uADF8\uB300\uB85C \uC788\uC2B5\uB2C8\uB2E4"},{type:"view",name:"diag",say:"\uAD00\uAC1D\uC740 \uC5B4\uB290 \uB369\uC5B4\uB9AC\uAC00 \uC704\uC600\uB294\uC9C0 \uC78A\uC5B4\uBC84\uB9BD\uB2C8\uB2E4"},{type:"move",from:"a",to:"deck",n:7,say:"\uC2ED\uC790\uB85C \uC62C\uB9B0 \uB369\uC5B4\uB9AC\uB97C \uB4E4\uC5B4 \uCE58\uC6C1\uB2C8\uB2E4"},{type:"flipCard",ids:["7D"],say:'"\uC798\uB9B0 \uC790\uB9AC"\uC758 \uCE74\uB4DC\uB97C \uB4A4\uC9D1\uC73C\uBA74\u2026'},{type:"hold",ms:2800,say:"\uC608\uC5B8\uD55C \uB2E4\uC774\uC544 7\uC785\uB2C8\uB2E4"}],check:i=>i.piles.a[0]==="7D"&&i.face["7D"]===!0},fouraces:Rl({deck:()=>["AS","AH","AD","AC",...Vt(20,["AS","AH","AD","AC"],25)],targets:["AS","AH","AD","AC"],xs:[-1.05,-.35,.35,1.05],fit:1.7,intro:"\uB371 \uB9E8 \uC704 4\uC7A5\uC774 \uC5D0\uC774\uC2A4\uC785\uB2C8\uB2E4"}),godori:Rl({deck:()=>["H2Y","H4Y","H8Y",...It(15,["H2Y","H4Y","H8Y"],26)],targets:["H2Y","H4Y","H8Y"],xs:[-.7,0,.7],fit:1.1,intro:"\uD654\uD22C \uB9E8 \uC704 3\uC7A5\uC774 \uACE0\uB3C4\uB9AC \uC0C8 \uC138 \uB9C8\uB9AC\uC785\uB2C8\uB2E4",hw:!0}),reversed:{piles:{deck:{x:-.4},spect:{x:.6,z:.45}},start:()=>{let i=Vt(12,["JD","2S"],27);return{deck:[...i.slice(0,6),"JD",...i.slice(6),"2S"]}},startFace:()=>({"2S":!0}),fit:1.3,marks:["JD"],labels:[{id:"JD",text:"\uAD00\uAC1D J\u2666"},{id:"2S",text:"2\u2660",plain:!0}],intro:"\uB9E8 \uC544\uB798 \uCE74\uB4DC 2\u2660 \uD55C \uC7A5\uB9CC \uC55E\uB4A4\uB97C \uBC18\uB300\uB85C \uB123\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4",plan:Bg,check:i=>Object.keys(i.free).length===14&&Object.keys(i.free).every(e=>i.face[e]===(e==="JD"))},clock:Vh({deck:()=>{let i=Vt(17,["JS"],28);return[...i.slice(0,12),"JS",...i.slice(12)]},known:"JS",n:5,intro:"\uC704\uC5D0\uC11C 13\uBC88\uC9F8 \uCE74\uB4DC J\u2660\uB97C \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB461\uB2C8\uB2E4"}),hwclock:Vh({deck:()=>{let i=It(20,["H8G"],29);return[...i.slice(0,12),"H8G",...i.slice(12)]},known:"H8G",n:9,hw:!0,intro:"\uC704\uC5D0\uC11C 13\uBC88\uC9F8 \uD328, 8\uC6D4 \uACF5\uC0B0 \uAD11\uC744 \uC608\uC5B8\uC73C\uB85C \uC801\uC5B4 \uB461\uB2C8\uB2E4"}),thirteen:Wh({deck:()=>{let e=Vt(49,["5H","9D","8C"],30);return["5H",...e.slice(0,8),"9D",...e.slice(8,12),"8C",...e.slice(12,17),...e.slice(17)]},bases:[{id:"5H",value:5,size:9},{id:"9D",value:9,size:5},{id:"8C",value:8,size:6}],top:13,sub:10,remaining:32}),monthpiles:Wh({deck:()=>{let e=It(45,["H3T","H8Y","H6T"],31);return["H3T",...e.slice(0,9),"H8Y",...e.slice(9,13),"H6T",...e.slice(13,19),...e.slice(19)]},bases:[{id:"H3T",value:3,size:10},{id:"H8Y",value:8,size:5},{id:"H6T",value:6,size:7}],top:12,sub:9,remaining:26,hw:!0}),lastcard:Xh({deck:()=>[...Vt(15,["10C"],32),"10C"],sel:"10C",intro:"\uAD00\uAC1D \uCE74\uB4DC 10\u2663\uB294 16\uC7A5 \uBB36\uC74C\uC758 \uB9E8 \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4",endSay:"\uB05D\uAE4C\uC9C0 \uB0A8\uC740 \uCE74\uB4DC\uB294 \uAD00\uAC1D\uC758 \uD074\uB7FD 10\uC785\uB2C8\uB2E4"}),lastgwang:Xh({deck:()=>[...It(15,["H12G"],33),"H12G"],sel:"H12G",intro:"\uBE44\uAD11\uC740 16\uC7A5 \uBB36\uC74C\uC758 \uB9E8 \uC544\uB798\uC5D0 \uC788\uC2B5\uB2C8\uB2E4",endSay:"\uB05D\uAE4C\uC9C0 \uC0B4\uC544\uB0A8\uC740 \uD328\uB294 \uBE44\uAD11\uC785\uB2C8\uB2E4"}),doasido:{piles:{L:{x:-.65},R:{x:.65},M:{x:0,z:.6},O:{x:0,z:.75}},start:()=>{let i=Vt(10,["8H","3S"],34),e=Vt(11,["8H"],35,"~2");return{L:[...i.slice(0,5),"8H",...i.slice(5),"3S"],R:[...e.slice(0,6),"8H~2",...e.slice(6)]}},blue:i=>i.endsWith("~2"),fit:1.5,fitV:1.5,marks:["8H","8H~2"],labels:[{id:"8H",text:"\uAD00\uAC1D 8\u2665"},{id:"3S",text:"\uC5F4\uC1E0 3\u2660",plain:!0}],intro:"\uBE68\uAC04 \uB371\uC740 \uB9C8\uC220\uC0AC, \uD30C\uB780 \uB371\uC740 \uAD00\uAC1D\uC758 \uAC83\uC785\uB2C8\uB2E4",plan:kg,check:i=>{let e=Object.keys(i.free).sort((t,n)=>i.free[t].x-i.free[n].x);return e[e.indexOf("3S")+1]==="8H"&&i.face["8H~2"]===!0}},stebbins:$h({deck:()=>et().stebbinsDeck(),next:(i,e)=>`\uBC14\uB2E5 ${Se(i)}\uC5D0 3\uC744 \uB354\uD558\uACE0 \uB2E4\uC74C \uBB34\uB2AC\uB85C: \uB9E8 \uC704\uB294 ${Se(e)}`,intro:"\uB371\uC740 \uC22B\uC790 +3, \uBB34\uB2AC \uD074\xB7\uD558\xB7\uC2A4\xB7\uB2E4 \uC21C\uC11C\uB85C \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4",ruleSay:"\uC22B\uC790\uB294 3\uC529 \uCEE4\uC9C0\uACE0 \uBB34\uB2AC\uB294 \uD074\uB7FD, \uD558\uD2B8, \uC2A4\uD398\uC774\uB4DC, \uB2E4\uC774\uC544 \uC21C\uC11C\uB85C \uB3D5\uB2C8\uB2E4"}),monthcycle:$h({deck:()=>et().cycleDeck(),next:(i,e)=>`\uBC14\uB2E5\uC774 ${Se(i)}\uC774\uB2C8 \uB9E8 \uC704\uB294 \uADF8\uB2E4\uC74C \uB2EC, ${Se(e)}`,intro:"\uD654\uD22C\uB294 1\uC6D4\uBD80\uD130 12\uC6D4\uAE4C\uC9C0 \uB124 \uBC14\uD034 \uC21C\uC11C\uB85C \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4",ruleSay:"1\uC6D4, 2\uC6D4, 3\uC6D4 \u2026 \uC21C\uC11C\uB85C \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4",hw:!0}),hummer:{piles:{a:{x:-.45,y:.25},b:{x:.45,y:.25}},start:()=>({a:Ka.slice()}),startFace:()=>Object.fromEntries(Ka.map((i,e)=>[i,e%2===1&&i!=="6D"])),fit:1.45,marks:["6D"],labels:[{id:"6D",text:"\uAD00\uAC1D 6\u2666"}],intro:"\uC55E\uB4A4\uB97C \uBC88\uAC08\uC544 \uB193\uC740 \uCE74\uB4DC 10\uC7A5\uC785\uB2C8\uB2E4",plan:Og,check:i=>{let e=Ka.filter(t=>t!=="6D").map(t=>!!i.face[t]);return e.every(t=>t===e[0])&&!!i.face["6D"]!==e[0]&&Object.keys(i.free).length===10}},burglars:{piles:{deck:{x:.75,z:-.3}},start:()=>({deck:[...qs,...Ja,...Vt(12,[...Ja,...qs],36)]}),fit:1.45,marks:Ja,labels:[],intro:"\uC7AD \uB124 \uC7A5\uC774 \uC624\uB298\uC758 \uB3C4\uB451\uC785\uB2C8\uB2E4",plan:zg,check:i=>Ja.every(e=>i.free[e]&&i.face[e])&&qs.every(e=>i.piles.deck.includes(e))}};Object.entries({...Qg,...Oh}).forEach(([i,e])=>{Object.defineProperty(Ei,i,{get:Pl(e),enumerable:!0})});(globalThis.TRICKS||[]).filter(i=>i.kf).forEach(i=>{Object.defineProperty(Ei,i.proto3d,{get:Pl(()=>kh(i.kf)),enumerable:!0})});var ru=i=>[...Object.values(i.start()).flat(),...Object.keys(i.startFree?i.startFree():{})];var au=.63,ou=.54,lu=.88,Qa={diag:{az:0,el:.62},side:{az:0,el:.2},top:{az:0,el:1.45},below:{az:0,el:-.5}},jg={diag:"\uBE44\uC2A4\uB4EC\uD788",side:"\uC606\uC5D0\uC11C",top:"\uC704\uC5D0\uC11C",below:"\uC544\uB798\uC5D0\uC11C"},tS=i=>(Ei[i].views||["diag","side","top"]).map(e=>[e,jg[e]]);function*e_(i){let e=Ei[i],t=$a(e);for(let n of e.plan(e))Ya(t,n),yield{ev:n,state:t}}function nS(i){let e=null;for(let t of e_(i))e=t.state;return{state:e,ok:Ei[i].check(e)}}function pu(i,e,t){let n=i.y-e.y,s=i.z-e.z;return i.y=e.y+n*Math.cos(t)-s*Math.sin(t),i.z=e.z+n*Math.sin(t)+s*Math.cos(t),i}function mu(i,e,t){let n=i.piles[t],s=i.t||.016;return new B(n.x??0,(n.y??0)+e.piles[t].length*s/2,n.z??0)}function cu(i,e,t){let n=e.face[t]?Math.PI:0;if(e.free[t]){let f=e.free[t];return{pos:new B(f.x,f.y,f.z),rotX:n,rotY:f.rotY||0}}let s=El(e,t),r=i.piles[s],a=e.piles[s],o=i.t||.016,l=a.length-1-a.indexOf(t),c=e.offset[t]||{dy:0,dz:0},h=new B(r.x??0,(r.y??0)+o/2+l*o+c.dy,(r.z??0)+c.dz),u=e.tilt[s];return u&&pu(h,mu(i,e,s),u),{pos:h,rotX:n+u,rotY:e.yaw[t]||0}}var Js=(i,e)=>Object.assign(document.createElement("canvas"),{width:i,height:e});function hu(i,e,t,n,s){let r=new Path2D(globalThis.CardUI.PIPS[e]);i.save(),i.translate(t-s/2,n-s/2),i.scale(s/24,s/24),i.fill(r),i.restore()}function t_(i){let e=Js(200,280),t=e.getContext("2d"),n=i.split("~")[0],s=n.slice(0,-1),r=n.slice(-1);t.fillStyle="#fbf6ea",t.fillRect(0,0,200,280),t.strokeStyle="#d9cfb8",t.lineWidth=5,t.strokeRect(2.5,2.5,195,275),t.fillStyle=ts(n)?"#c21f30":"#1d1a24",t.textAlign="center",t.textBaseline="top",t.font='700 40px "Gowun Batang", serif';let a=()=>{t.fillText(s,30,12),hu(t,r,30,70,26)};return a(),t.save(),t.translate(200,280),t.rotate(Math.PI),a(),t.restore(),"JQK".includes(s)?(t.textBaseline="middle",t.font='700 118px "Gowun Batang", serif',t.fillText(s,100,146)):hu(t,r,100,140,92),e}function n_(i){return new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(i.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '))}`})}async function i_(i){let[,e,t]=/^H(\d+)([A-Z])$/.exec(i),n=Js(200,326),s=n.getContext("2d");s.fillStyle="#fbf6ea",s.fillRect(0,0,200,326);let r=await n_(globalThis.CardUI.hwatuArt(Number(e),t));return r&&s.drawImage(r,0,3,200,320),s.fillStyle="rgba(251,246,234,0.92)",s.fillRect(8,8,e.length>1?50:34,40),s.fillStyle="#1d1a24",s.font='700 32px "Gowun Batang", serif',s.textBaseline="top",s.fillText(e,14,12),n}function uu(i,e,t=200,n=280){let s=Js(t,n),r=s.getContext("2d");r.fillStyle="#fbf6ea",r.fillRect(0,0,t,n);let a=r.createLinearGradient(0,0,0,n);a.addColorStop(0,i),a.addColorStop(1,e),r.fillStyle=a,r.fillRect(11,11,t-22,n-22),r.save(),r.beginPath(),r.rect(11,11,t-22,n-22),r.clip(),r.strokeStyle="rgba(255,255,255,0.16)",r.lineWidth=2.5;for(let o=-n;o<t+n;o+=11)r.beginPath(),r.moveTo(o,0),r.lineTo(o+n,n),r.moveTo(o+n,0),r.lineTo(o,n),r.stroke();return r.restore(),s}function s_(){let i=Js(200,326),e=i.getContext("2d"),t=e.createLinearGradient(0,0,200,326);return t.addColorStop(0,"#b3202f"),t.addColorStop(1,"#7c1320"),e.fillStyle=t,e.fillRect(0,0,200,326),e.strokeStyle="rgba(255,255,255,0.18)",e.lineWidth=3,e.strokeRect(10,10,180,306),i}function r_(){let i=Js(512,512),e=i.getContext("2d"),t=e.createRadialGradient(256,256,10,256,256,256);return t.addColorStop(0,"#1c7a67"),t.addColorStop(.35,"#13584b"),t.addColorStop(1,"#0a3d36"),e.fillStyle=t,e.fillRect(0,0,512,512),i}var du=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,fu=i=>Math.min(1,Math.max(0,i));async function iS(i,e,{onSay:t=()=>{},onView:n=()=>{},slow:s=!1}={}){let r=Ei[e],a=r.t||.016;try{await document.fonts.load('700 40px "Gowun Batang"')}catch{}let o=ru(r),l={};await Promise.all(o.filter(Gt).map(async ne=>{l[ne]=await i_(ne)}));let c=new Va({antialias:!0});c.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),c.shadowMap.enabled=!0,c.shadowMap.type=vi,i.appendChild(c.domElement);let h=new _s;h.background=new ke("#0a3d36"),h.fog=new gs("#0a3d36",5,11);let u=new Yt(36,1,.05,40);h.add(new Rs("#fff6e6","#6e7a72",1.6));let f=new Yi("#ffffff",2.2);f.position.set(1.3,3.4,1.8),f.castShadow=!0,f.shadow.mapSize.set(1024,1024),Object.assign(f.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:.5,far:10}),f.shadow.bias=-4e-4,f.shadow.normalBias=.02,h.add(f);let m=new Yi("#fff6e6",1.3);m.position.set(.6,-3,2.2),h.add(m);let _=[],v=ne=>(_.push(ne),ne),d=ne=>{let K=v(new Ss(ne));return K.colorSpace=$t,K.anisotropy=Math.min(8,c.capabilities.getMaxAnisotropy()),K},p=new Ge(v(new xi(20,96)),v(new tn({map:d(r_()),roughness:.95})));p.rotation.x=-Math.PI/2,p.receiveShadow=!0,h.add(p);let S=v(new Zt(au,a,lu)),A=v(new Zt(ou,a,lu)),b={red:v(new tn({map:d(uu("#8e1c2e","#6f1524")),roughness:.55})),blue:v(new tn({map:d(uu("#27508f","#1b3a6b")),roughness:.55})),hwatu:v(new tn({map:d(s_()),roughness:.5}))},E=v(new tn({color:"#efe6d2",roughness:.8})),T=v(new tn({color:"#5a0f18",roughness:.7})),g=v(new tn({color:"#dcb76f",emissive:"#5a3f10",emissiveIntensity:.5,roughness:.4})),M={};o.forEach(ne=>{let K=Gt(ne),Ze=v(new tn({map:d(K?l[ne]:t_(ne)),roughness:.55})),xe=r.marks.includes(ne)?g:K?T:E,Pe=K?b.hwatu:r.blue&&r.blue(ne)?b.blue:b.red,w=new Ge(K?A:S,[xe,xe,Pe,Ze,xe,xe]);w.castShadow=!0,w.receiveShadow=!0,h.add(w),M[ne]=w});let D=r.props?r.props():{},R=Object.keys(D),N={};R.forEach(ne=>{let K=Nh({...D[ne],mark:(r.marks||[]).includes(ne)},v,d);h.add(K),N[ne]=K});let U=(ne,K)=>{ne.position.set(K.x,K.y,K.z),ne.rotation.set(K.rx,K.ry,K.rz),ne.scale.setScalar(Math.max(1e-4,K.s*K.vis)),ne.visible=K.vis>.001,ne.userData.rope&&K.len&&(ne.userData.rope.scale.y=K.len/ne.userData.ropeBase,ne.userData.curLen=K.len),ne.userData.open&&(ne.userData.open.visible=!K.closed,ne.userData.closed.visible=!!K.closed)},W=ne=>M[ne]||N[ne],P=r.labels.map(ne=>{let K=document.createElement("span");return K.className=`gl-label${ne.plain?" plain":""}`,i.appendChild(K),{...ne,el:K}}),X=(r.views||["diag"])[0],q={...Qa[X]},k={...Qa[X]},se=ne=>{Object.assign(q,Qa[ne]||Qa.diag),n(ne)},$,te,ie,ye,Ie,Q=!0,de=s?1.8:1;function ve(){$=$a(r),te=r.plan(r),o.forEach(ne=>{let K=cu(r,$,ne);M[ne].position.copy(K.pos),M[ne].rotation.set(K.rotX,K.rotY,0)}),R.forEach(ne=>U(N[ne],$.props[ne])),ie=0,ye=null,Ie=1400*de,se(X),t(r.intro)}function Re(ne){t(ne.say);let K={};o.forEach(j=>{K[j]={pos:M[j].position.clone(),rotX:M[j].rotation.x,rotY:M[j].rotation.y}});let Ze=null,xe=Ya($,ne);xe.view&&se(xe.view),xe.pivot==="cards"?(Ze=new B,xe.cards.forEach(j=>Ze.add(K[j.id].pos)),Ze.multiplyScalar(1/xe.cards.length)):xe.pivot&&(Ze=mu(r,$,xe.pivot));let Pe=xe.dur*de,w=xe.cards.map(j=>({...j,m:M[j.id],from:K[j.id],to:cu(r,$,j.id),delay:(j.delay||0)*de})),x=(xe.props||[]).map(j=>{let J=N[j.id],Y=J.visible?1:0;return{...j,g:J,delay:(j.delay||0)*de,to:{...$.props[j.id]},from:{x:J.position.x,y:J.position.y,z:J.position.z,rx:J.rotation.x,ry:J.rotation.y,rz:J.rotation.z,sv:J.scale.x*Y,closed:J.userData.closed?J.userData.closed.visible:0,len:J.userData.curLen}}}),F=new B;return{t:0,update(j){let J=j>=Pe;return x.forEach(Y=>{let le=fu((j-Y.delay)/Pe);le<1&&(J=!1);let G=du(le),H=(C,ee)=>C+(ee-C)*G,re=H(Y.from.sv,Y.to.s*Y.to.vis);U(Y.g,{x:H(Y.from.x,Y.to.x),y:H(Y.from.y,Y.to.y)+Math.sin(Math.PI*G)*(Y.lift||0),z:H(Y.from.z,Y.to.z),rx:H(Y.from.rx,Y.to.rx),ry:H(Y.from.ry,Y.to.ry),rz:H(Y.from.rz,Y.to.rz),s:1,vis:re,closed:G<.5?Y.from.closed:Y.to.closed,len:Y.to.len?H(Y.from.len,Y.to.len):void 0})}),w.forEach(Y=>{let le=fu((j-Y.delay)/Pe);le<1&&(J=!1);let G=du(le),H=Y.m;if(Ze){let re=G*xe.delta;H.position.copy(pu(F.copy(Y.from.pos),Ze,re)),H.position.y+=Math.sin(Math.PI*G)*(Y.lift||0),H.rotation.x=Y.from.rotX+re}else if(Y.slideOut){let re=F.copy(Y.from.pos);if(re.z+=Y.slideOut,G<.4)H.position.lerpVectors(Y.from.pos,re,G/.4);else{let C=(G-.4)/.6;H.position.lerpVectors(re,Y.to.pos,C),H.position.y+=Math.sin(Math.PI*C)*(Y.lift||0)}H.rotation.x=Y.from.rotX+(Y.to.rotX-Y.from.rotX)*G,H.rotation.y=Y.from.rotY+(Y.to.rotY-Y.from.rotY)*G}else H.position.lerpVectors(Y.from.pos,Y.to.pos,G),H.position.y+=Math.sin(Math.PI*G)*(Y.lift||0),H.position.z+=Math.sin(Math.PI*G)*(Y.zArc||0),H.rotation.x=Y.from.rotX+(Y.to.rotX-Y.from.rotX)*G,H.rotation.y=Y.from.rotY+(Y.to.rotY-Y.from.rotY)*G,H.rotation.z=Math.sin(Math.PI*G)*(Y.tiltZ||0)}),J},finish(){x.forEach(j=>U(j.g,j.to)),w.forEach(j=>{j.m.position.copy(j.to.pos),j.m.rotation.set(j.to.rotX,j.to.rotY,0)})}}}function pe(ne){if(Q){if(Ie>0){Ie-=ne;return}ye||(ye=Re(te[ie])),ye.t+=ne,ye.update(ye.t)&&(ye.finish(),ye=null,Ie=(te[ie].gap??450)*de,ie+=1,ie>=te.length&&ve())}}let Le=new B(...r.lookAt||[0,.12,0]),rt=3.2,Ae=1,qe=1;function Ke(ne){let K=Math.min(1,ne*.005);k.az+=(q.az-k.az)*K,k.el+=(q.el-k.el)*K,u.position.set(Le.x+rt*Math.cos(k.el)*Math.sin(k.az),Le.y+rt*Math.sin(k.el),Le.z+rt*Math.cos(k.el)*Math.cos(k.az)),u.lookAt(Le)}let Ne=c.domElement,ft=null,xt=ne=>{ft={x:ne.clientX,y:ne.clientY},Ne.setPointerCapture(ne.pointerId)},Dt=ne=>{ft&&(q.az-=(ne.clientX-ft.x)*.009,q.el=Math.min(1.5,Math.max(-.9,q.el+(ne.clientY-ft.y)*.007)),ft={x:ne.clientX,y:ne.clientY})},st=()=>{ft=null};Ne.addEventListener("pointerdown",xt),Ne.addEventListener("pointermove",Dt),Ne.addEventListener("pointerup",st),Ne.addEventListener("pointercancel",st);function sn(){Ae=i.clientWidth||1,qe=i.clientHeight||1,c.setSize(Ae,qe,!1),u.aspect=Ae/qe;let ne=Math.tan(u.fov*Math.PI/360);rt=Math.max(r.minR||2.4,(r.fit||1.02)/(ne*u.aspect),(r.fitV||0)/ne),h.fog.near=rt+1.5,h.fog.far=rt+9,u.updateProjectionMatrix()}let vt=new ResizeObserver(sn);vt.observe(i),sn();let Et=new B;function en(){P.forEach(ne=>{let K=W(ne.id),Ze=(K.position.x<Le.x?1:-1)*(ne.plain?-1:1);Et.copy(K.position),Et.x+=Ze*(N[ne.id]?.16:(Gt(ne.id)?ou:au)/2+.03),Et.project(u);let xe=(Et.x*.5+.5)*Ae,Pe=(-Et.y*.5+.5)*qe,w=Ze>0?`\u25C2 ${ne.text}`:`${ne.text} \u25B8`;ne.el.textContent!==w&&(ne.el.textContent=w),ne.el.style.transform=`translate(${xe.toFixed(1)}px, ${Pe.toFixed(1)}px) translate(${Ze>0?"0":"-100%"}, -50%)`})}function Wt(){c.render(h,u),en()}let L=performance.now(),Ut=0;function at(ne){let K=Math.min(64,ne-L);L=ne,pe(K),Ke(K),Wt(),Ut=requestAnimationFrame(at)}return ve(),Ke(1e3),Ut=requestAnimationFrame(at),{advance(ne){for(let K=ne;K>0;K-=32)pe(Math.min(32,K));Ke(1e3),Wt()},get position(){return{index:ie,total:te.length}},get canvas(){return Ne},setView:se,setSlow(ne){de=ne?1.8:1},toggle(){return Q=!Q,Q},restart(){ve(),Q=!0},destroy(){cancelAnimationFrame(Ut),vt.disconnect(),Ne.removeEventListener("pointerdown",xt),Ne.removeEventListener("pointermove",Dt),Ne.removeEventListener("pointerup",st),Ne.removeEventListener("pointercancel",st),_.forEach(ne=>ne.dispose()),c.dispose(),P.forEach(ne=>ne.el.remove()),Ne.remove()}}}export{Ei as SCENARIOS,iS as mount,e_ as run,nS as simulate,tS as viewsOf};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
