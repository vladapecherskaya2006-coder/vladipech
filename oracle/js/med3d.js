(()=>{var rc=0,Mo=1,ac=2;var _s=1,oc=2,zi=3,$n=0,Ft=1,Tt=2,ui=0,Gi=1,Ms=2,So=3,bo=4,lc=5;var di=100,cc=101,hc=102,uc=103,dc=104,fc=200,pc=201,mc=202,gc=203,Ao=204,wo=205,xc=206,vc=207,yc=208,_c=209,Mc=210,Sc=211,bc=212,Ac=213,wc=214,fr=0,pr=1,mr=2,Li=3,gr=4,xr=5,vr=6,yr=7,Eo=0,Ec=1,Tc=2,An=0,To=1,Ro=2,Co=3,Io=4,Po=5,Lo=6,No=7;var Do=300,Bn=301,ei=302,Ss=303,bs=304,_r=1e3,vn=1001,Mr=1002,ct=1003,qr=1004;var Uo=1005;var Et=1006,Rc=1007;var fi=1008;var Ht=1009,Fo=1010,Oo=1011,Vi=1012,Yr=1013,dn=1014,Wt=1015,fn=1016,Zr=1017,Jr=1018,pi=1020,Bo=35902,zo=35899,Go=1021,Vo=1022,pn=1023,_n=1026,wn=1027,Kr=1028,Qr=1029,ti=1030,jr=1031;var $r=1033,As=33776,ws=33777,Es=33778,Ts=33779,ea=35840,ta=35841,na=35842,ia=35843,sa=36196,ra=37492,aa=37496,oa=37488,la=37489,Rs=37490,ca=37491,ha=37808,ua=37809,da=37810,fa=37811,pa=37812,ma=37813,ga=37814,xa=37815,va=37816,ya=37817,_a=37818,Ma=37819,Sa=37820,ba=37821,Aa=36492,wa=36494,Ea=36495,Ta=36283,Ra=36284,Cs=36285,Ca=36286;var $i=2300,Sr=2301,ur=2302,po=2303,mo=2400,go=2401,xo=2402;var Cc=3200;var ko=0,Ic=1,zn="",Gt="srgb",Yn="srgb-linear",es="linear",Ke="srgb";var dr=7680;var Pc=519,Lc=512,Nc=513,Dc=514,Ho=515,Uc=516,Fc=517,Wo=518,Xo=519,Oc=35044;var qo="300 es",Kt=2e3,ts=2001;function Nh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Dh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Dh.Float16Array=Float16Array);function Uh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bc(){let i=ns("canvas");return i.style.display="block",i}var Pl={},Ni=null;function Yo(...i){let e="THREE."+i.shift();Ni?Ni("log",e,...i):console.log(e,...i)}function zc(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pe(...i){i=zc(i);let e="THREE."+i.shift();if(Ni)Ni("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ce(...i){i=zc(i);let e="THREE."+i.shift();if(Ni)Ni("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function yn(...i){let e=i.join(" ");e in Pl||(Pl[e]=!0,Pe(...i))}function Gc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Vc={[fr]:fr,[mr]:vr,[gr]:gr,[Li]:xr,[pr]:pr,[vr]:mr,[yr]:yr,[xr]:Li},Mn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wa=Math.PI/180,br=180/Math.PI;function Is(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function ke(i,e,t){return Math.max(e,Math.min(t,i))}function Fh(i,e){return(i%e+e)%e}function Xa(i,e,t){return(1-t)*i+t*e}function Ia(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Zo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Oh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Zo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Bh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Zo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var $o=class $o{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$o.prototype.isVector2=!0;var Ue=$o,Qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],m=n[s+3],f=r[a+0],g=r[a+1],x=r[a+2],b=r[a+3];if(m!==b||l!==f||c!==g||d!==x){let p=l*f+c*g+d*x+m*b;p<0&&(f=-f,g=-g,x=-x,b=-b,p=-p);let u=1-o;if(p<.9995){let v=Math.acos(p),E=Math.sin(v);u=Math.sin(u*v)/E,o=Math.sin(o*v)/E,l=l*u+f*o,c=c*u+g*o,d=d*u+x*o,m=m*u+b*o}else{l=l*u+f*o,c=c*u+g*o,d=d*u+x*o,m=m*u+b*o;let v=1/Math.sqrt(l*l+c*c+d*d+m*m);l*=v,c*=v,d*=v,m*=v}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],m=r[a],f=r[a+1],g=r[a+2],x=r[a+3];return e[t]=o*x+d*m+l*g-c*f,e[t+1]=l*x+d*f+c*m-o*g,e[t+2]=c*x+d*g+o*f-l*m,e[t+3]=d*x-o*m-l*f-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),m=o(r/2),f=l(n/2),g=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=f*d*m+c*g*x,this._y=c*g*m-f*d*x,this._z=c*d*x+f*g*m,this._w=c*d*m-f*g*x;break;case"YXZ":this._x=f*d*m+c*g*x,this._y=c*g*m-f*d*x,this._z=c*d*x-f*g*m,this._w=c*d*m+f*g*x;break;case"ZXY":this._x=f*d*m-c*g*x,this._y=c*g*m+f*d*x,this._z=c*d*x+f*g*m,this._w=c*d*m-f*g*x;break;case"ZYX":this._x=f*d*m-c*g*x,this._y=c*g*m+f*d*x,this._z=c*d*x-f*g*m,this._w=c*d*m+f*g*x;break;case"YZX":this._x=f*d*m+c*g*x,this._y=c*g*m+f*d*x,this._z=c*d*x-f*g*m,this._w=c*d*m-f*g*x;break;case"XZY":this._x=f*d*m-c*g*x,this._y=c*g*m-f*d*x,this._z=c*d*x+f*g*m,this._w=c*d*m+f*g*x;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],m=t[10],f=n+o+m;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(d-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>m){let g=2*Math.sqrt(1+n-o-m);this._w=(d-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>m){let g=2*Math.sqrt(1+o-n-m);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+d)/g}else{let g=2*Math.sqrt(1+m-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},el=class el{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ll.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ll.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*c+a*m-o*d,this.y=n+l*d+o*c-r*m,this.z=s+l*m+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qa.copy(this).projectOnVector(e),this.sub(qa)}reflect(e){return this.sub(qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};el.prototype.isVector3=!0;var F=el,qa=new F,Ll=new Qt,tl=class tl{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],m=n[7],f=n[2],g=n[5],x=n[8],b=s[0],p=s[3],u=s[6],v=s[1],E=s[4],A=s[7],T=s[2],y=s[5],h=s[8];return r[0]=a*b+o*v+l*T,r[3]=a*p+o*E+l*y,r[6]=a*u+o*A+l*h,r[1]=c*b+d*v+m*T,r[4]=c*p+d*E+m*y,r[7]=c*u+d*A+m*h,r[2]=f*b+g*v+x*T,r[5]=f*p+g*E+x*y,r[8]=f*u+g*A+x*h,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],m=d*a-o*c,f=o*l-d*r,g=c*r-a*l,x=t*m+n*f+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=m*b,e[1]=(s*c-d*n)*b,e[2]=(o*n-s*a)*b,e[3]=f*b,e[4]=(d*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=g*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ya.makeScale(e,t)),this}rotate(e){return yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ya.makeRotation(-e)),this}translate(e,t){return yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};tl.prototype.isMatrix3=!0;var Le=tl,Ya=new Le,Nl=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dl=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zh(){let i={enabled:!0,workingColorSpace:Yn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ke&&(s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ke&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?es:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yn]:{primaries:e,whitePoint:n,transfer:es,toXYZ:Nl,fromXYZ:Dl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:Ke,toXYZ:Nl,fromXYZ:Dl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var Xe=zh();function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xi,Ar=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xi===void 0&&(xi=ns("canvas")),xi.width=e.width,xi.height=e.height;let s=xi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Dn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Dn(t[n]/255)*255):t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gh=0,Di=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=Is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Za(s[a].image)):r.push(Za(s[a]))}else r=Za(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Za(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ar.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var Vh=0,Ja=new F,Lt=class i extends Mn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vn,s=vn,r=Et,a=fi,o=pn,l=Ht,c=i.DEFAULT_ANISOTROPY,d=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=Is(),this.name="",this.source=new Di(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ja).x}get height(){return this.source.getSize(Ja).y}get depth(){return this.source.getSize(Ja).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Do)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _r:e.x=e.x-Math.floor(e.x);break;case vn:e.x=e.x<0?0:1;break;case Mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _r:e.y=e.y-Math.floor(e.y);break;case vn:e.y=e.y<0?0:1;break;case Mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Do;Lt.DEFAULT_ANISOTROPY=1;var nl=class nl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ke(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],m=l[8],f=l[1],g=l[5],x=l[9],b=l[2],p=l[6],u=l[10];if(Math.abs(d-f)<.01&&Math.abs(m-b)<.01&&Math.abs(x-p)<.01){if(Math.abs(d+f)<.1&&Math.abs(m+b)<.1&&Math.abs(x+p)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,A=(g+1)/2,T=(u+1)/2,y=(d+f)/4,h=(m+b)/4,S=(x+p)/4;return E>A&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=y/n,r=h/n):A>T?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=y/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=h/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-x)*(p-x)+(m-b)*(m-b)+(f-d)*(f-d));return Math.abs(v)<.001&&(v=1),this.x=(p-x)/v,this.y=(m-b)/v,this.z=(f-d)/v,this.w=Math.acos((c+g+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this.w=ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this.w=ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nl.prototype.isVector4=!0;var it=nl,wr=class extends Mn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Lt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Di(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends wr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},is=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ct,this.minFilter=ct,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Er=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ct,this.minFilter=ct,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xr=class Xr{constructor(e,t,n,s,r,a,o,l,c,d,m,f,g,x,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,m,f,g,x,b,p)}set(e,t,n,s,r,a,o,l,c,d,m,f,g,x,b,p){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=d,u[10]=m,u[14]=f,u[3]=g,u[7]=x,u[11]=b,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xr().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/vi.setFromMatrixColumn(e,0).length(),r=1/vi.setFromMatrixColumn(e,1).length(),a=1/vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let f=a*d,g=a*m,x=o*d,b=o*m;t[0]=l*d,t[4]=-l*m,t[8]=c,t[1]=g+x*c,t[5]=f-b*c,t[9]=-o*l,t[2]=b-f*c,t[6]=x+g*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*d,g=l*m,x=c*d,b=c*m;t[0]=f+b*o,t[4]=x*o-g,t[8]=a*c,t[1]=a*m,t[5]=a*d,t[9]=-o,t[2]=g*o-x,t[6]=b+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*d,g=l*m,x=c*d,b=c*m;t[0]=f-b*o,t[4]=-a*m,t[8]=x+g*o,t[1]=g+x*o,t[5]=a*d,t[9]=b-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*d,g=a*m,x=o*d,b=o*m;t[0]=l*d,t[4]=x*c-g,t[8]=f*c+b,t[1]=l*m,t[5]=b*c+f,t[9]=g*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,g=a*c,x=o*l,b=o*c;t[0]=l*d,t[4]=b-f*m,t[8]=x*m+g,t[1]=m,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=g*m+x,t[10]=f-b*m}else if(e.order==="XZY"){let f=a*l,g=a*c,x=o*l,b=o*c;t[0]=l*d,t[4]=-m,t[8]=c*d,t[1]=f*m+b,t[5]=a*d,t[9]=g*m-x,t[2]=x*m-g,t[6]=o*d,t[10]=b*m+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kh,e,Hh)}lookAt(e,t,n){let s=this.elements;return Bt.subVectors(e,t),Bt.lengthSq()===0&&(Bt.z=1),Bt.normalize(),Hn.crossVectors(n,Bt),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Bt.x+=1e-4:Bt.z+=1e-4,Bt.normalize(),Hn.crossVectors(n,Bt)),Hn.normalize(),Os.crossVectors(Bt,Hn),s[0]=Hn.x,s[4]=Os.x,s[8]=Bt.x,s[1]=Hn.y,s[5]=Os.y,s[9]=Bt.y,s[2]=Hn.z,s[6]=Os.z,s[10]=Bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],m=n[5],f=n[9],g=n[13],x=n[2],b=n[6],p=n[10],u=n[14],v=n[3],E=n[7],A=n[11],T=n[15],y=s[0],h=s[4],S=s[8],I=s[12],R=s[1],N=s[5],U=s[9],L=s[13],O=s[2],H=s[6],Z=s[10],V=s[14],Q=s[3],W=s[7],j=s[11],ge=s[15];return r[0]=a*y+o*R+l*O+c*Q,r[4]=a*h+o*N+l*H+c*W,r[8]=a*S+o*U+l*Z+c*j,r[12]=a*I+o*L+l*V+c*ge,r[1]=d*y+m*R+f*O+g*Q,r[5]=d*h+m*N+f*H+g*W,r[9]=d*S+m*U+f*Z+g*j,r[13]=d*I+m*L+f*V+g*ge,r[2]=x*y+b*R+p*O+u*Q,r[6]=x*h+b*N+p*H+u*W,r[10]=x*S+b*U+p*Z+u*j,r[14]=x*I+b*L+p*V+u*ge,r[3]=v*y+E*R+A*O+T*Q,r[7]=v*h+E*N+A*H+T*W,r[11]=v*S+E*U+A*Z+T*j,r[15]=v*I+E*L+A*V+T*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],m=e[6],f=e[10],g=e[14],x=e[3],b=e[7],p=e[11],u=e[15],v=l*g-c*f,E=o*g-c*m,A=o*f-l*m,T=a*g-c*d,y=a*f-l*d,h=a*m-o*d;return t*(b*v-p*E+u*A)-n*(x*v-p*T+u*y)+s*(x*E-b*T+u*h)-r*(x*A-b*y+p*h)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],m=e[9],f=e[10],g=e[11],x=e[12],b=e[13],p=e[14],u=e[15],v=t*o-n*a,E=t*l-s*a,A=t*c-r*a,T=n*l-s*o,y=n*c-r*o,h=s*c-r*l,S=d*b-m*x,I=d*p-f*x,R=d*u-g*x,N=m*p-f*b,U=m*u-g*b,L=f*u-g*p,O=v*L-E*U+A*N+T*R-y*I+h*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/O;return e[0]=(o*L-l*U+c*N)*H,e[1]=(s*U-n*L-r*N)*H,e[2]=(b*h-p*y+u*T)*H,e[3]=(f*y-m*h-g*T)*H,e[4]=(l*R-a*L-c*I)*H,e[5]=(t*L-s*R+r*I)*H,e[6]=(p*A-x*h-u*E)*H,e[7]=(d*h-f*A+g*E)*H,e[8]=(a*U-o*R+c*S)*H,e[9]=(n*R-t*U-r*S)*H,e[10]=(x*y-b*A+u*v)*H,e[11]=(m*A-d*y-g*v)*H,e[12]=(o*I-a*N-l*S)*H,e[13]=(t*N-n*I+s*S)*H,e[14]=(b*E-x*T-p*v)*H,e[15]=(d*T-m*E+f*v)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,m=o+o,f=r*c,g=r*d,x=r*m,b=a*d,p=a*m,u=o*m,v=l*c,E=l*d,A=l*m,T=n.x,y=n.y,h=n.z;return s[0]=(1-(b+u))*T,s[1]=(g+A)*T,s[2]=(x-E)*T,s[3]=0,s[4]=(g-A)*y,s[5]=(1-(f+u))*y,s[6]=(p+v)*y,s[7]=0,s[8]=(x+E)*h,s[9]=(p-v)*h,s[10]=(1-(f+b))*h,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=vi.set(s[0],s[1],s[2]).length(),o=vi.set(s[4],s[5],s[6]).length(),l=vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),rn.copy(this);let c=1/a,d=1/o,m=1/l;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=d,rn.elements[5]*=d,rn.elements[6]*=d,rn.elements[8]*=m,rn.elements[9]*=m,rn.elements[10]*=m,t.setFromRotationMatrix(rn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Kt,l=!1){let c=this.elements,d=2*r/(t-e),m=2*r/(n-s),f=(t+e)/(t-e),g=(n+s)/(n-s),x,b;if(l)x=r/(a-r),b=a*r/(a-r);else if(o===Kt)x=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ts)x=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Kt,l=!1){let c=this.elements,d=2/(t-e),m=2/(n-s),f=-(t+e)/(t-e),g=-(n+s)/(n-s),x,b;if(l)x=1/(a-r),b=a/(a-r);else if(o===Kt)x=-2/(a-r),b=-(a+r)/(a-r);else if(o===ts)x=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Xr.prototype.isMatrix4=!0;var je=Xr,vi=new F,rn=new je,kh=new F(0,0,0),Hh=new F(1,1,1),Hn=new F,Os=new F,Bt=new F,Ul=new je,Fl=new Qt,Sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],m=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ul.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ul,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fl.setFromEuler(this),this.setFromQuaternion(Fl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wh=0,Ol=new F,yi=new Qt,Cn=new je,Bs=new F,Yi=new F,Xh=new F,qh=new Qt,Bl=new F(1,0,0),zl=new F(0,1,0),Gl=new F(0,0,1),Vl={type:"added"},Yh={type:"removed"},_i={type:"childadded",child:null},Ka={type:"childremoved",child:null},Qa=!0,ja=!0,hn=class i extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Sn,n=new Qt,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new Le}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=Qa,this.matrixWorldAutoUpdate=ja,this.matrixWorldNeedsUpdate=!1,this.layers=new ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.multiply(yi),this}rotateOnWorldAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.premultiply(yi),this}rotateX(e){return this.rotateOnAxis(Bl,e)}rotateY(e){return this.rotateOnAxis(zl,e)}rotateZ(e){return this.rotateOnAxis(Gl,e)}translateOnAxis(e,t){return Ol.copy(e).applyQuaternion(this.quaternion),this.position.add(Ol.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bl,e)}translateY(e){return this.translateOnAxis(zl,e)}translateZ(e){return this.translateOnAxis(Gl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bs.copy(e):Bs.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(Yi,Bs,this.up):Cn.lookAt(Bs,Yi,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),yi.setFromRotationMatrix(Cn),this.quaternion.premultiply(yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ce("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vl),_i.child=e,this.dispatchEvent(_i),_i.child=null):Ce("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yh),Ka.child=e,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vl),_i.child=e,this.dispatchEvent(_i),_i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,e,Xh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,qh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),m=a(e.shapes),f=a(e.skeletons),g=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ja}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ja=e}};hn.DEFAULT_UP=new F(0,1,0);var Ut=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zh={type:"move"},Ui=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let p=t.getJointPose(b,n),u=this._getHandJoint(c,b);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let d=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],f=d.position.distanceTo(m.position),g=.02,x=.005;c.inputState.pinching&&f>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},an={h:0,s:0,l:0},ri={h:0,s:0,l:0};function $a(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Xe.workingColorSpace){if(e=Fh(e,1),t=ke(t,0,1),n=ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=$a(a,r,e+1/3),this.g=$a(a,r,e),this.b=$a(a,r,e-1/3)}return Xe.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=kc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Xe.workingToColorSpace(Pt.copy(this),e),Math.round(ke(Pt.r*255,0,255))*65536+Math.round(ke(Pt.g*255,0,255))*256+Math.round(ke(Pt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(Pt.copy(this),t);let n=Pt.r,s=Pt.g,r=Pt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=d<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=Gt){Xe.workingToColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,s=Pt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(an),this.setHSL(an.h+e,an.s+t,an.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(an),e.getHSL(ri),an.s===0&&(an.h=ri.h),ri.s===0&&(ri.h=an.h);let n=Xa(an.h,ri.h,t),s=Xa(an.s,ri.s,t),r=Xa(an.l,ri.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new qe;qe.NAMES=kc;var Zn=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},on=new F,In=new F,eo=new F,Pn=new F,Mi=new F,Si=new F,kl=new F,to=new F,no=new F,io=new F,so=new it,ro=new it,ao=new it,rs=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),on.subVectors(e,t),s.cross(on);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){on.subVectors(s,t),In.subVectors(n,t),eo.subVectors(e,t);let a=on.dot(on),o=on.dot(In),l=on.dot(eo),c=In.dot(In),d=In.dot(eo),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let f=1/m,g=(c*l-o*d)*f,x=(a*d-o*l)*f;return r.set(1-g-x,x,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(a,Pn.y),l.addScaledVector(o,Pn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return so.setScalar(0),ro.setScalar(0),ao.setScalar(0),so.fromBufferAttribute(e,t),ro.fromBufferAttribute(e,n),ao.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(so,r.x),a.addScaledVector(ro,r.y),a.addScaledVector(ao,r.z),a}static isFrontFacing(e,t,n,s){return on.subVectors(n,t),In.subVectors(e,t),on.cross(In).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),In.subVectors(this.a,this.b),on.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Mi.subVectors(s,n),Si.subVectors(r,n),to.subVectors(e,n);let l=Mi.dot(to),c=Si.dot(to);if(l<=0&&c<=0)return t.copy(n);no.subVectors(e,s);let d=Mi.dot(no),m=Si.dot(no);if(d>=0&&m<=d)return t.copy(s);let f=l*m-d*c;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(Mi,a);io.subVectors(e,r);let g=Mi.dot(io),x=Si.dot(io);if(x>=0&&g<=x)return t.copy(r);let b=g*c-l*x;if(b<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Si,o);let p=d*x-g*m;if(p<=0&&m-d>=0&&g-x>=0)return kl.subVectors(r,s),o=(m-d)/(m-d+(g-x)),t.copy(s).addScaledVector(kl,o);let u=1/(p+b+f);return a=b*u,o=f*u,t.copy(n).addScaledVector(Mi,a).addScaledVector(Si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zs.copy(n.boundingBox)),zs.applyMatrix4(e.matrixWorld),this.union(zs)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Zi),Gs.subVectors(this.max,Zi),bi.subVectors(e.a,Zi),Ai.subVectors(e.b,Zi),wi.subVectors(e.c,Zi),!oo(Jh,bi,Ai,wi,Gs)))return!1;Wn.subVectors(Ai,bi),Xn.subVectors(wi,Ai),ai.subVectors(bi,wi);let t=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-ai.z,ai.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,ai.z,0,-ai.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-ai.y,ai.x,0];return oo(t,bi,Ai,wi,Gs)?(Vs.crossVectors(Wn,Xn),t=[Vs.x,Vs.y,Vs.z],oo(t,bi,Ai,wi,Gs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ln=[new F,new F,new F,new F,new F,new F,new F,new F],ln=new F,zs=new bn,bi=new F,Ai=new F,wi=new F,Wn=new F,Xn=new F,ai=new F,Zi=new F,Gs=new F,Vs=new F,oi=new F,Jh=[1,0,0,0,1,0,0,0,1];function oo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){oi.fromArray(i,r);let o=s.x*Math.abs(oi.x)+s.y*Math.abs(oi.y)+s.z*Math.abs(oi.z),l=e.dot(oi),c=t.dot(oi),d=n.dot(oi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var mt=new F,ks=new Ue,Kh=0,dt=class extends Mn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oc,this.updateRanges=[],this.gpuType=Wt,this.version=0,this._normalizationScale=e!==void 0?Zo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ks.fromBufferAttribute(this,t),ks.applyMatrix3(e),this.setXY(t,ks.x,ks.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Oh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bh(e,this.array)}};var as=class extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var os=class extends dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qh=new bn,Ji=new F,lo=new F,Un=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ji.subVectors(e,this.center);let t=Ji.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ji,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ji.copy(e.center).add(lo)),this.expandByPoint(Ji.copy(e.center).sub(lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jh=0,Jt=new je,co=new hn,Ei=new F,zt=new bn,Ki=new bn,gn=new F,Hs=new F,Ws=new F,bt=class i extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nh(e)?os:as)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Le().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ei).negate(),this.translate(Ei.x,Ei.y,Ei.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zt.setFromBufferAttribute(r),this.morphTargetsRelative?(Hs.addVectors(this.boundingBox.min,zt.min),Ws.addVectors(this.boundingBox.max,zt.max),this.boundingBox.expandByPoint(Hs),this.boundingBox.expandByPoint(Ws)):(this.boundingBox.expandByPoint(zt.min),this.boundingBox.expandByPoint(zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(zt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ki.setFromBufferAttribute(o),this.morphTargetsRelative?(Hs.addVectors(zt.min,Ki.min),Ws.addVectors(zt.max,Ki.max),zt.expandByPoint(Hs),zt.expandByPoint(Ws)):(zt.expandByPoint(Ki.min),zt.expandByPoint(Ki.max))}zt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(gn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)gn.fromBufferAttribute(o,c),l&&(Ei.fromBufferAttribute(e,c),gn.add(Ei)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new F,l[I]=new F;let d=new F,m=new F,f=new F,g=new Ue,x=new Ue,b=new Ue,p=new F,u=new F;function v(I,R,N){c[I]=c[R]=c[N]=1,d.fromBufferAttribute(n,I),m.fromBufferAttribute(n,R),f.fromBufferAttribute(n,N),g.fromBufferAttribute(r,I),x.fromBufferAttribute(r,R),b.fromBufferAttribute(r,N),m.sub(d),f.sub(d),x.sub(g),b.sub(g);let U=1/(x.x*b.y-b.x*x.y);isFinite(U)&&(p.copy(m).multiplyScalar(b.y).addScaledVector(f,-x.y).multiplyScalar(U),u.copy(f).multiplyScalar(x.x).addScaledVector(m,-b.x).multiplyScalar(U),o[I].add(p),o[R].add(p),o[N].add(p),l[I].add(u),l[R].add(u),l[N].add(u))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,R=E.length;I<R;++I){let N=E[I],U=N.start,L=N.count;for(let O=U,H=Math.min(e.count,U+L);O<H;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let A=new F,T=new F,y=new F,h=new F;function S(I){y.fromBufferAttribute(s,I),h.copy(y);let R=o[I];A.copy(R),A.sub(y.multiplyScalar(y.dot(R))).normalize(),A.lengthSq()===0&&(Math.abs(h.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(h,A).normalize()),T.crossVectors(h,R);let U=T.dot(l[I])<0?-1:1;a.setXYZW(I,A.x,A.y,A.z,U)}for(let I=0,R=n.count;I<R;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,d=new F,m=new F;if(e)for(let f=0,g=e.count;f<g;f+=3){let x=e.getX(f+0),b=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,p),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,p),o.add(d),l.add(d),c.add(d),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,m=o.normalized,f=new c.constructor(l.length*d),g=0,x=0;for(let b=0,p=l.length;b<p;b++){o.isInterleavedBufferAttribute?g=l[b]*o.data.stride+o.offset:g=l[b]*d;for(let u=0;u<d;u++)f[x++]=c[g++]}return new dt(f,d,m)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,m=c.length;d<m;d++){let f=c[d],g=e(f,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let m=0,f=c.length;m<f;m++){let g=c[m];d.push(g.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],m=r[c];for(let f=0,g=m.length;f<g;f++)d.push(m[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ho=new F,$h=new F,eu=new Le,cn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ho.subVectors(n,t).cross($h.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ho),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||eu.getNormalMatrix(e),s=this.coplanarPoint(ho).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tu=0,Jn=class extends Mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=Gi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=wo,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Li,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new cn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Nn=new F,uo=new F,Xs=new F,qs=new F,ls=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){uo.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),qs.copy(this.origin).sub(uo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xs),o=qs.dot(this.direction),l=-qs.dot(Xs),c=qs.lengthSq(),d=Math.abs(1-a*a),m,f,g,x;if(d>0)if(m=a*l-o,f=a*o-l,x=r*d,m>=0)if(f>=-x)if(f<=x){let b=1/d;m*=b,f*=b,g=m*(m+a*f+2*o)+f*(a*m+f+2*l)+c}else f=r,m=Math.max(0,-(a*f+o)),g=-m*m+f*(f+2*l)+c;else f=-r,m=Math.max(0,-(a*f+o)),g=-m*m+f*(f+2*l)+c;else f<=-x?(m=Math.max(0,-(-a*r+o)),f=m>0?-r:Math.min(Math.max(-r,-l),r),g=-m*m+f*(f+2*l)+c):f<=x?(m=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(m=Math.max(0,-(a*r+o)),f=m>0?r:Math.min(Math.max(-r,-l),r),g=-m*m+f*(f+2*l)+c);else f=a>0?-r:r,m=Math.max(0,-(a*f+o)),g=-m*m+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(uo).addScaledVector(Xs,f),g}intersectSphere(e,t){if(e.radius<0)return null;Nn.subVectors(e.center,this.origin);let n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-f.z)*m,l=(e.max.z-f.z)*m):(o=(e.max.z-f.z)*m,l=(e.min.z-f.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,m=e.x-a.x,f=e.y-a.y,g=e.z-a.z,x=t.x-a.x,b=t.y-a.y,p=t.z-a.z,u=n.x-a.x,v=n.y-a.y,E=n.z-a.z,A=Math.abs(l),T=Math.abs(c),y=Math.abs(d),h,S,I,R,N,U,L,O,H,Z,V,Q;if(A>=T&&A>=y?(I=l,U=m,H=x,Q=u,l>=0?(h=c,S=d,R=f,N=g,L=b,O=p,Z=v,V=E):(h=d,S=c,R=g,N=f,L=p,O=b,Z=E,V=v)):T>=y?(I=c,U=f,H=b,Q=v,c>=0?(h=d,S=l,R=g,N=m,L=p,O=x,Z=E,V=u):(h=l,S=d,R=m,N=g,L=x,O=p,Z=u,V=E)):(I=d,U=g,H=p,Q=E,d>=0?(h=l,S=c,R=m,N=f,L=x,O=b,Z=u,V=v):(h=c,S=l,R=f,N=m,L=b,O=x,Z=v,V=u)),I===0)return null;let W=h/I,j=S/I,ge=1/I,xe=R-W*U,Ve=N-j*U,J=L-W*H,fe=O-j*H,ye=Z-W*Q,we=V-j*Q,pe=ye*fe-we*J,De=xe*we-Ve*ye,ft=J*Ve-fe*xe;if(s){if(pe<0||De<0||ft<0)return null}else if((pe<0||De<0||ft<0)&&(pe>0||De>0||ft>0))return null;let Ee=pe+De+ft;if(Ee===0)return null;let Qe=ge*(pe*U+De*H+ft*Q);return(Ee>0?Qe<0:Qe>0)?null:this.at(Qe/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tr=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hl=new je,li=new ls,Ys=new Un,Wl=new F,Zs=new F,Js=new F,Ks=new F,Xl=new F,ql=new F,Yl=new F,Qs=new Ue,js=new Ue,$s=new Ue,fo=new it,er=new it,Zl=new F,tr=new F,Ze=class extends hn{constructor(e=new bt,t=new Tr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){er.setScalar(0);for(let c=0,d=a.length;c<d;c++){let m=l[c];m!==0&&(fo.fromBufferAttribute(a[c],t),o?er.addScaledVector(fo,m):er.addScaledVector(fo.sub(n),m))}n.add(er)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(r),li.copy(e.ray).recast(e.near),!(Ys.containsPoint(li.origin)===!1&&(li.intersectSphere(Ys,Wl)===null||li.origin.distanceToSquared(Wl)>(e.far-e.near)**2))&&(Hl.copy(r).invert(),li.copy(e.ray).applyMatrix4(Hl),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,m=r.attributes.normal,f=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,b=f.length;x<b;x++){let p=f[x],u=a[p.materialIndex],v=Math.max(p.start,g.start),E=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let A=v,T=E;A<T;A+=3){let y=o.getX(A),h=o.getX(A+1),S=o.getX(A+2);s=nr(this,u,e,n,c,d,m,y,h,S),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),b=Math.min(o.count,g.start+g.count);for(let p=x,u=b;p<u;p+=3){let v=o.getX(p),E=o.getX(p+1),A=o.getX(p+2);s=nr(this,a,e,n,c,d,m,v,E,A),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,b=f.length;x<b;x++){let p=f[x],u=a[p.materialIndex],v=Math.max(p.start,g.start),E=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let A=v,T=E;A<T;A+=3){let y=A,h=A+1,S=A+2;s=nr(this,u,e,n,c,d,m,y,h,S),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),b=Math.min(l.count,g.start+g.count);for(let p=x,u=b;p<u;p+=3){let v=p,E=p+1,A=p+2;s=nr(this,a,e,n,c,d,m,v,E,A),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function nu(i,e,t,n,s,r,a,o){let l;if(e.side===Ft?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===$n,o),l===null)return null;tr.copy(o),tr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(tr);return c<t.near||c>t.far?null:{distance:c,point:tr.clone(),object:i}}function nr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Zs),i.getVertexAttribute("position",l,Js),i.getVertexAttribute("position",c,Ks);let d=nu(i,e,t,n,Zs,Js,Ks,Zl);if(d){let m=new F;rs.getBarycoord(Zl,Zs,Js,Ks,m),s&&(i.getVertexAttribute("uv",o,Qs),i.getVertexAttribute("uv",l,js),i.getVertexAttribute("uv",c,$s),d.uv=new Ue().addScaledVector(Qs,m.x).addScaledVector(js,m.y).addScaledVector($s,m.z)),r&&(i.getVertexAttribute("uv1",o,Qs),i.getVertexAttribute("uv1",l,js),i.getVertexAttribute("uv1",c,$s),d.uv1=new Ue().addScaledVector(Qs,m.x).addScaledVector(js,m.y).addScaledVector($s,m.z)),a&&(i.getVertexAttribute("normal",o,Xl),i.getVertexAttribute("normal",l,ql),i.getVertexAttribute("normal",c,Yl),d.normal=new F().addScaledVector(Xl,m.x).addScaledVector(ql,m.y).addScaledVector(Yl,m.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};rs.getNormal(Zs,Js,Ks,f.normal),d.face=f,d.barycoord=m}return d}var cs=class extends Lt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=ct,d=ct,m,f){super(null,a,o,l,c,d,s,r,m,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=class extends dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ti=new je,Jl=new je,ir=[],Kl=new bn,iu=new je,Qi=new Ze,ji=new Un,us=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,iu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ti),Kl.copy(e.boundingBox).applyMatrix4(Ti),this.boundingBox.union(Kl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ti),ji.copy(e.boundingSphere).applyMatrix4(Ti),this.boundingSphere.union(ji)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Qi.geometry=this.geometry,Qi.material=this.material,Qi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ji.copy(this.boundingSphere),ji.applyMatrix4(n),e.ray.intersectsSphere(ji)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ti),Jl.multiplyMatrices(n,Ti),Qi.matrixWorld=Jl,Qi.raycast(e,ir);for(let a=0,o=ir.length;a<o;a++){let l=ir[a];l.instanceId=r,l.object=this,t.push(l)}ir.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cs(new Float32Array(s*this.count),s,this.count,Kr,Wt));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ci=new Un,su=new Ue(.5,.5),sr=new F,hi=class{constructor(e=new cn,t=new cn,n=new cn,s=new cn,r=new cn,a=new cn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kt,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],m=r[5],f=r[6],g=r[7],x=r[8],b=r[9],p=r[10],u=r[11],v=r[12],E=r[13],A=r[14],T=r[15];if(s[0].setComponents(c-a,g-d,u-x,T-v).normalize(),s[1].setComponents(c+a,g+d,u+x,T+v).normalize(),s[2].setComponents(c+o,g+m,u+b,T+E).normalize(),s[3].setComponents(c-o,g-m,u-b,T-E).normalize(),n)s[4].setComponents(l,f,p,A).normalize(),s[5].setComponents(c-l,g-f,u-p,T-A).normalize();else if(s[4].setComponents(c-l,g-f,u-p,T-A).normalize(),t===Kt)s[5].setComponents(c+l,g+f,u+p,T+A).normalize();else if(t===ts)s[5].setComponents(l,f,p,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){ci.center.set(0,0,0);let t=su.distanceTo(e.center);return ci.radius=.7071067811865476+t,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sr.x=s.normal.x>0?e.max.x:e.min.x,sr.y=s.normal.y>0?e.max.y:e.min.y,sr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ql=new je,Rr=class i{constructor(){this.coordinateSystem=Kt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ql.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hi),n[s].setFromProjectionMatrix(Ql,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new hi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Cr=class extends Jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jl=new je,vo=new ls,rr=new Un,ar=new F,ds=class extends hn{constructor(e=new bt,t=new Cr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(s),rr.radius+=r,e.ray.intersectsSphere(rr)===!1)return;jl.copy(s).invert(),vo.copy(e.ray).applyMatrix4(jl);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let x=f,b=g;x<b;x++){let p=c.getX(x);ar.fromBufferAttribute(m,p),$l(ar,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),g=Math.min(m.count,a.start+a.count);for(let x=f,b=g;x<b;x++)ar.fromBufferAttribute(m,x),$l(ar,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $l(i,e,t,n,s,r,a){let o=vo.distanceSqToPoint(i);if(o<t){let l=new F;vo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var fs=class extends Lt{constructor(e=[],t=Bn,n,s,r,a,o,l,c,d){super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Fn=class extends Lt{constructor(e,t,n=dn,s,r,a,o=ct,l=ct,c,d=_n,m=1){if(d!==_n&&d!==wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:m};super(f,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Di(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ps=class extends Fn{constructor(e,t=dn,n=Bn,s,r,a=ct,o=ct,l,c=_n){let d={width:e,height:e,depth:1},m=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ms=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fi=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],m=[],f=0,g=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(m,2));function x(b,p,u,v,E,A,T,y,h,S,I){let R=A/h,N=T/S,U=A/2,L=T/2,O=y/2,H=h+1,Z=S+1,V=0,Q=0,W=new F;for(let j=0;j<Z;j++){let ge=j*N-L;for(let xe=0;xe<H;xe++){let Ve=xe*R-U;W[b]=Ve*v,W[p]=ge*E,W[u]=O,c.push(W.x,W.y,W.z),W[b]=0,W[p]=0,W[u]=y>0?1:-1,d.push(W.x,W.y,W.z),m.push(xe/h),m.push(1-j/S),V+=1}}for(let j=0;j<S;j++)for(let ge=0;ge<h;ge++){let xe=f+ge+H*j,Ve=f+ge+H*(j+1),J=f+(ge+1)+H*(j+1),fe=f+(ge+1)+H*j;l.push(xe,Ve,fe),l.push(Ve,J,fe),Q+=6}o.addGroup(g,Q,I),g+=Q,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Oi=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,d=new Ue;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,f=3;m<=t;m++,f+=3){let g=n+m/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[f]/e+1)/2,d.y=(a[f+1]/e+1)/2,l.push(d.x,d.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},On=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],m=[],f=[],g=[],x=0,b=[],p=n/2,u=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(g,2));function v(){let A=new F,T=new F,y=0,h=(t-e)/n;for(let S=0;S<=r;S++){let I=[],R=S/r,N=R*(t-e)+e;for(let U=0;U<=s;U++){let L=U/s,O=L*l+o,H=Math.sin(O),Z=Math.cos(O);T.x=N*H,T.y=-R*n+p,T.z=N*Z,m.push(T.x,T.y,T.z),A.set(H,h,Z).normalize(),f.push(A.x,A.y,A.z),g.push(L,1-R),I.push(x++)}b.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let R=b[I][S],N=b[I+1][S],U=b[I+1][S+1],L=b[I][S+1];(e>0||I!==0)&&(d.push(R,N,L),y+=3),(t>0||I!==r-1)&&(d.push(N,U,L),y+=3)}c.addGroup(u,y,0),u+=y}function E(A){let T=x,y=new Ue,h=new F,S=0,I=A===!0?e:t,R=A===!0?1:-1;for(let U=1;U<=s;U++)m.push(0,p*R,0),f.push(0,R,0),g.push(.5,.5),x++;let N=x;for(let U=0;U<=s;U++){let O=U/s*l+o,H=Math.cos(O),Z=Math.sin(O);h.x=I*Z,h.y=p*R,h.z=I*H,m.push(h.x,h.y,h.z),f.push(0,R,0),y.x=H*.5+.5,y.y=Z*.5*R+.5,g.push(y.x,y.y),x++}for(let U=0;U<s;U++){let L=T+U,O=N+U;A===!0?d.push(O,O+1,L):d.push(O+1,O,L),S+=3}c.addGroup(u,S,A===!0?1:2),u+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var gs=class i extends bt{constructor(e=[new Ue(0,-.5),new Ue(.5,0),new Ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ke(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],d=1/t,m=new F,f=new Ue,g=new F,x=new F,b=new F,p=0,u=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,u=e[v+1].y-e[v].y,g.x=u*1,g.y=-p,g.z=u*0,b.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:p=e[v+1].x-e[v].x,u=e[v+1].y-e[v].y,g.x=u*1,g.y=-p,g.z=u*0,x.copy(g),g.x+=b.x,g.y+=b.y,g.z+=b.z,g.normalize(),l.push(g.x,g.y,g.z),b.copy(x)}for(let v=0;v<=t;v++){let E=n+v*d*s,A=Math.sin(E),T=Math.cos(E);for(let y=0;y<=e.length-1;y++){m.x=e[y].x*A,m.y=e[y].y,m.z=e[y].x*T,a.push(m.x,m.y,m.z),f.x=v/t,f.y=y/(e.length-1),o.push(f.x,f.y);let h=l[3*y+0]*A,S=l[3*y+1],I=l[3*y+0]*T;c.push(h,S,I)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let A=E+v*e.length,T=A,y=A+e.length,h=A+e.length+1,S=A+1;r.push(T,y,S),r.push(h,S,y)}this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var un=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,m=e/o,f=t/l,g=[],x=[],b=[],p=[];for(let u=0;u<d;u++){let v=u*f-a;for(let E=0;E<c;E++){let A=E*m-r;x.push(A,-v,0),b.push(0,0,1),p.push(E/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<o;v++){let E=v+c*u,A=v+c*(u+1),T=v+1+c*(u+1),y=v+1+c*u;g.push(E,A,y),g.push(A,T,y)}this.setIndex(g),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(b,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var xs=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],m=new F,f=new F,g=[],x=[],b=[],p=[];for(let u=0;u<=n;u++){let v=[],E=u/n,A=a+E*o,T=e*Math.cos(A),y=Math.sqrt(e*e-T*T),h=0;u===0&&a===0?h=.5/t:u===n&&l===Math.PI&&(h=-.5/t);for(let S=0;S<=t;S++){let I=S/t,R=s+I*r;m.x=-y*Math.cos(R),m.y=T,m.z=y*Math.sin(R),x.push(m.x,m.y,m.z),f.copy(m).normalize(),b.push(f.x,f.y,f.z),p.push(I+h,1-E),v.push(c++)}d.push(v)}for(let u=0;u<n;u++)for(let v=0;v<t;v++){let E=d[u][v+1],A=d[u][v],T=d[u+1][v],y=d[u+1][v+1];(u!==0||a>0)&&g.push(E,A,y),(u!==n-1||l<Math.PI)&&g.push(A,T,y)}this.setIndex(g),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(b,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function mi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ec(s))s.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ec(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Nt(i){let e={};for(let t=0;t<i.length;t++){let n=mi(i[t]);for(let s in n)e[s]=n[s]}return e}function ec(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ru(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jo(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var Hc={clone:mi,merge:Nt},au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=au,this.fragmentShader=ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mi(e.uniforms),this.uniformsGroups=ru(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new it().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ir=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Pr=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lr=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ri(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function or(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Kn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nr=class extends Kn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mo,endingEnd:mo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case go:r=e,o=2*t-n;break;case xo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case go:a=e,l=2*n-t;break;case xo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,g=this._weightNext,x=(n-t)/(s-t),b=x*x,p=b*x,u=-f*p+2*f*b-f*x,v=(1+f)*p+(-1.5-2*f)*b+(-.5+f)*x+1,E=(-1-g)*p+(1.5+g)*b+.5*x,A=g*p-g*b;for(let T=0;T!==o;++T)r[T]=u*a[d+T]+v*a[c+T]+E*a[l+T]+A*a[m+T];return r}},Dr=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(s-t),m=1-d;for(let f=0;f!==o;++f)r[f]=a[c+f]*m+a[l+f]*d;return r}},Ur=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fr=class extends Kn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,m=this.outTangents;if(!d||!m){let x=(n-t)/(s-t),b=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*b+a[l+p]*x;return r}let f=o*2,g=e-1;for(let x=0;x!==o;++x){let b=a[c+x],p=a[l+x],u=g*f+x*2,v=m[u],E=m[u+1],A=e*f+x*2,T=d[A],y=d[A+1],h=cu(n,t,v,T,s);r[x]=Wc(h,b,E,y,p)}return r}};function Wc(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function lu(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function cu(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Wc(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=lu(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var kt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ri(t,this.TimeBufferType),this.values=Ri(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ri(e.times,Array),values:Ri(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),or(e.settings)&&(n.settings={inTangents:Ri(e.settings.inTangents,Array),outTangents:Ri(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ur(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $i:t=this.InterpolantFactoryMethodDiscrete;break;case Sr:t=this.InterpolantFactoryMethodLinear;break;case ur:t=this.InterpolantFactoryMethodSmooth;break;case po:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $i;case this.InterpolantFactoryMethodLinear:return Sr;case this.InterpolantFactoryMethodSmooth:return ur;case this.InterpolantFactoryMethodBezier:return po}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;or(this.settings)&&(tc(this.settings.inTangents,e),tc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;or(this.settings)&&(nc(this.settings.inTangents,e),nc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ce("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ce("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ce("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ce("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Uh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ce("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ur,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let m=o*n,f=m-n,g=m+n;for(let x=0;x!==n;++x){let b=t[m+x];if(b!==t[f+x]||b!==t[g+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,f=a*n;for(let g=0;g!==n;++g)t[f+g]=t[m+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,or(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function nc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}kt.prototype.ValueTypeName="";kt.prototype.TimeBufferType=Float32Array;kt.prototype.ValueBufferType=Float32Array;kt.prototype.DefaultInterpolation=Sr;var Qn=class extends kt{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=$i;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends kt{constructor(e,t,n,s){super(e,t,n,s)}};Or.prototype.ValueTypeName="color";var Br=class extends kt{constructor(e,t,n,s){super(e,t,n,s)}};Br.prototype.ValueTypeName="number";var zr=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)Qt.slerpFlat(r,0,a,c-o,a,c,l);return r}},vs=class extends kt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new zr(this.times,this.values,this.getValueSize(),e)}};vs.prototype.ValueTypeName="quaternion";vs.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends kt{constructor(e,t,n){super(e,t,n)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=$i;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Gr=class extends kt{constructor(e,t,n,s){super(e,t,n,s)}};Gr.prototype.ValueTypeName="vector";var Vr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,m){return c.push(d,m),this},this.removeHandler=function(d){let m=c.indexOf(d);return m!==-1&&c.splice(m,2),this},this.getHandler=function(d){for(let m=0,f=c.length;m<f;m+=2){let g=c[m],x=c[m+1];if(g.global&&(g.lastIndex=0),g.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xc=new Vr,kr=class{constructor(e){this.manager=e!==void 0?e:Xc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=new F,cr=new Qt,xn=new F,ys=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Kt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lr,cr,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lr,cr,xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(lr,cr,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lr,cr,xn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qn=new F,ic=new Ue,sc=new Ue,St=class extends ys{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,t){return this.getViewBounds(e,ic,sc),t.subVectors(sc,ic)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Hr=class extends ys{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ci=-90,Ii=1,Bi=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new St(Ci,Ii,e,t);s.layers=this.layers,this.add(s);let r=new St(Ci,Ii,e,t);r.layers=this.layers,this.add(r);let a=new St(Ci,Ii,e,t);a.layers=this.layers,this.add(a);let o=new St(Ci,Ii,e,t);o.layers=this.layers,this.add(o);let l=new St(Ci,Ii,e,t);l.layers=this.layers,this.add(l);let c=new St(Ci,Ii,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Kt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,m=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(m,f,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Wr=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ko="\\[\\]\\.:\\/",hu=new RegExp("["+Ko+"]","g"),Qo="[^"+Ko+"]",uu="[^"+Ko.replace("\\.","")+"]",du=/((?:WC+[\/:])*)/.source.replace("WC",Qo),fu=/(WCOD+)?/.source.replace("WCOD",uu),pu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qo),mu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qo),gu=new RegExp("^"+du+fu+pu+mu+"$"),xu=["material","materials","bones","map"],hr=["__proto__","constructor","prototype"],yo=class{constructor(e,t,n){let s=n||nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hu,"")}static parseTrackName(e){let t=gu.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(hr.includes(n)||hr.includes(t.objectIndex)||hr.includes(s)||hr.includes(r)){Ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nt.Composite=yo;nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nt.prototype.GetterByBindingType=[nt.prototype._getValue_direct,nt.prototype._getValue_array,nt.prototype._getValue_arrayElement,nt.prototype._getValue_toArray];nt.prototype.SetterByBindingTypeAndVersioning=[[nt.prototype._setValue_direct,nt.prototype._setValue_direct_setNeedsUpdate,nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_array,nt.prototype._setValue_array_setNeedsUpdate,nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_arrayElement,nt.prototype._setValue_arrayElement_setNeedsUpdate,nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_fromArray,nt.prototype._setValue_fromArray_setNeedsUpdate,nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gg=new Float32Array(1);var il=class il{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};il.prototype.isMatrix2=!0;var _o=il;function jo(i,e,t,n){let s=vu(n);switch(t){case Go:return i*e;case Kr:return i*e/s.components*s.byteLength;case Qr:return i*e/s.components*s.byteLength;case ti:return i*e*2/s.components*s.byteLength;case jr:return i*e*2/s.components*s.byteLength;case Vo:return i*e*3/s.components*s.byteLength;case pn:return i*e*4/s.components*s.byteLength;case $r:return i*e*4/s.components*s.byteLength;case As:case ws:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Es:case Ts:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ta:case ia:return Math.max(i,16)*Math.max(e,8)/4;case ea:case na:return Math.max(i,8)*Math.max(e,8)/2;case sa:case ra:case oa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case aa:case Rs:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ua:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case da:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ya:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _a:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Aa:case wa:case Ea:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ta:case Ra:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Cs:case Ca:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vu(i){switch(i){case Ht:case Fo:return{byteLength:1,components:1};case Vi:case Oo:case fn:return{byteLength:2,components:1};case Zr:case Jr:return{byteLength:2,components:4};case dn:case Yr:case Wt:return{byteLength:4,components:1};case Bo:case zo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function fh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _u(i){let e=new WeakMap;function t(l,c){let d=l.array,m=l.usage,f=d.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,d,m),l.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,d){let m=c.array,f=c.updateRanges;if(i.bindBuffer(d,l),f.length===0)i.bufferSubData(d,0,m);else{f.sort(s);let g=0;for(let x=1;x<f.length;x++){let b=f[g],p=f[x];p.start<=b.start+b.count+1?b.count=Math.max(b.count,p.start+p.count-b.start):(++g,f[g]=p)}f.length=g+1;for(let x=0,b=f.length;x<b;x++){let p=f[x];i.bufferSubData(d,p.start*m.BYTES_PER_ELEMENT,m,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=e.get(l);(!m||m.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var Mu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Su=`#ifdef USE_ALPHAHASH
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
#endif`,bu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Au=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ru=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cu=`#ifdef USE_BATCHING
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
#endif`,Iu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Du=`#ifdef USE_IRIDESCENCE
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
#endif`,Uu=`#ifdef USE_BUMPMAP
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
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ku=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wu=`#define PI 3.141592653589793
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
} // validated`,Xu=`vec3 transformedNormal = objectNormal;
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
#endif`,qu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ju=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ku="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ju=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ed=`#ifdef USE_ENVMAP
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
#endif`,td=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ad=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,od=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ud=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,dd=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,md=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xd=`PhysicalMaterial material;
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
#endif`,vd=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,yd=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_d=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Md=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sd=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,bd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ad=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ed=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Td=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Id=`#if defined( USE_POINTS_UV )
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
#endif`,Pd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ld=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ud=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fd=`#ifdef USE_MORPHTARGETS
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
#endif`,Od=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hd=`#ifdef USE_NORMALMAP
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
#endif`,Wd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$d=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ef=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,sf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,af=`float getShadowMask() {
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
}`,of=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lf=`#ifdef USE_SKINNING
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
#endif`,cf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hf=`#ifdef USE_SKINNING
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
#endif`,uf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,df=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ff=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mf=`#ifdef USE_TRANSMISSION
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
#endif`,gf=`#ifdef USE_TRANSMISSION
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
#endif`,xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_f=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sf=`uniform sampler2D t2D;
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Af=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ef=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tf=`#include <common>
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
}`,Rf=`#if DEPTH_PACKING == 3200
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
}`,Cf=`#define DISTANCE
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
}`,If=`#define DISTANCE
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
}`,Pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nf=`uniform float scale;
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
}`,Df=`uniform vec3 diffuse;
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
}`,Uf=`#include <common>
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
}`,Ff=`uniform vec3 diffuse;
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
}`,Of=`#define LAMBERT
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
}`,Bf=`#define LAMBERT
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
}`,zf=`#define MATCAP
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
}`,Gf=`#define MATCAP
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
}`,Vf=`#define NORMAL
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
}`,kf=`#define NORMAL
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
}`,Hf=`#define PHONG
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
}`,Wf=`#define PHONG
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
}`,Xf=`#define STANDARD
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
}`,qf=`#define STANDARD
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
}`,Yf=`#define TOON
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
}`,Zf=`#define TOON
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
}`,Jf=`uniform float size;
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
}`,Kf=`uniform vec3 diffuse;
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
}`,Qf=`#include <common>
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
}`,jf=`uniform vec3 color;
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
}`,$f=`uniform float rotation;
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
}`,ep=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Mu,alphahash_pars_fragment:Su,alphamap_fragment:bu,alphamap_pars_fragment:Au,alphatest_fragment:wu,alphatest_pars_fragment:Eu,aomap_fragment:Tu,aomap_pars_fragment:Ru,batching_pars_vertex:Cu,batching_vertex:Iu,begin_vertex:Pu,beginnormal_vertex:Lu,bsdfs:Nu,iridescence_fragment:Du,bumpmap_pars_fragment:Uu,clipping_planes_fragment:Fu,clipping_planes_pars_fragment:Ou,clipping_planes_pars_vertex:Bu,clipping_planes_vertex:zu,color_fragment:Gu,color_pars_fragment:Vu,color_pars_vertex:ku,color_vertex:Hu,common:Wu,defaultnormal_vertex:Xu,displacementmap_pars_vertex:qu,displacementmap_vertex:Yu,emissivemap_fragment:Zu,emissivemap_pars_fragment:Ju,colorspace_fragment:Ku,colorspace_pars_fragment:Qu,envmap_fragment:ju,envmap_common_pars_fragment:$u,envmap_pars_fragment:ed,envmap_pars_vertex:td,envmap_physical_pars_fragment:dd,envmap_vertex:nd,fog_vertex:id,fog_pars_vertex:sd,fog_fragment:rd,fog_pars_fragment:ad,gradientmap_pars_fragment:od,lightmap_pars_fragment:ld,lights_lambert_fragment:cd,lights_lambert_pars_fragment:hd,lights_pars_begin:ud,lights_toon_fragment:fd,lights_toon_pars_fragment:pd,lights_phong_fragment:md,lights_phong_pars_fragment:gd,lights_physical_fragment:xd,lights_physical_pars_fragment:vd,lights_fragment_begin:yd,lights_fragment_maps:_d,lights_fragment_end:Md,lightprobes_pars_fragment:Sd,logdepthbuf_fragment:bd,logdepthbuf_pars_fragment:Ad,logdepthbuf_pars_vertex:wd,logdepthbuf_vertex:Ed,map_fragment:Td,map_pars_fragment:Rd,map_particle_fragment:Cd,map_particle_pars_fragment:Id,metalnessmap_fragment:Pd,metalnessmap_pars_fragment:Ld,morphinstance_vertex:Nd,morphcolor_vertex:Dd,morphnormal_vertex:Ud,morphtarget_pars_vertex:Fd,morphtarget_vertex:Od,normal_fragment_begin:Bd,normal_fragment_maps:zd,normal_pars_fragment:Gd,normal_pars_vertex:Vd,normal_vertex:kd,normalmap_pars_fragment:Hd,clearcoat_normal_fragment_begin:Wd,clearcoat_normal_fragment_maps:Xd,clearcoat_pars_fragment:qd,iridescence_pars_fragment:Yd,opaque_fragment:Zd,packing:Jd,premultiplied_alpha_fragment:Kd,project_vertex:Qd,dithering_fragment:jd,dithering_pars_fragment:$d,roughnessmap_fragment:ef,roughnessmap_pars_fragment:tf,shadowmap_pars_fragment:nf,shadowmap_pars_vertex:sf,shadowmap_vertex:rf,shadowmask_pars_fragment:af,skinbase_vertex:of,skinning_pars_vertex:lf,skinning_vertex:cf,skinnormal_vertex:hf,specularmap_fragment:uf,specularmap_pars_fragment:df,tonemapping_fragment:ff,tonemapping_pars_fragment:pf,transmission_fragment:mf,transmission_pars_fragment:gf,uv_pars_fragment:xf,uv_pars_vertex:vf,uv_vertex:yf,worldpos_vertex:_f,background_vert:Mf,background_frag:Sf,backgroundCube_vert:bf,backgroundCube_frag:Af,cube_vert:wf,cube_frag:Ef,depth_vert:Tf,depth_frag:Rf,distance_vert:Cf,distance_frag:If,equirect_vert:Pf,equirect_frag:Lf,linedashed_vert:Nf,linedashed_frag:Df,meshbasic_vert:Uf,meshbasic_frag:Ff,meshlambert_vert:Of,meshlambert_frag:Bf,meshmatcap_vert:zf,meshmatcap_frag:Gf,meshnormal_vert:Vf,meshnormal_frag:kf,meshphong_vert:Hf,meshphong_frag:Wf,meshphysical_vert:Xf,meshphysical_frag:qf,meshtoon_vert:Yf,meshtoon_frag:Zf,points_vert:Jf,points_frag:Kf,shadow_vert:Qf,shadow_frag:jf,sprite_vert:$f,sprite_frag:ep},Ns=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fi(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:mi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:ui});r.uniforms.tEquirect.value=t;let a=new Ze(s,r),o=t.minFilter;return t.minFilter===fi&&(t.minFilter=Et),new Bi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Na=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Bi(1,10,null),this._boxMesh=new Ze(new Fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Bn||e.mapping===ei?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Da(i,e,t){return new Ns(i,{minFilter:fi,generateMipmaps:e,type:fn,colorSpace:Yn,depthBuffer:t})}function Hi(i,e,t){return new jt({name:i,uniforms:e,vertexShader:ze.cube_vert,fragmentShader:t,side:Ft,blending:ui,depthTest:!1,depthWrite:!1})}function qc(i){return Hi(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yc(i){return Hi(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tp=256,Zc=256,np=512,al=class{constructor(e){this._cubeMapGenerator=new Na(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ia(6/r),16),tp),o=Math.min(2*a,Zc),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Da(a,!1,!1),n.texture.minFilter=Et);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ip());let f=this._blurMaterial.uniforms;return f.envMap.value=m.texture,f.falloff.value=-.5/(d*d),f.level.value=Math.log2(m.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Bn||e.mapping===ei?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ia(s),Zc),np);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Da(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ip(){return Hi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var de={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},Tn={basic:{uniforms:Nt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Nt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Nt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Nt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Nt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new qe(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Nt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Nt([de.points,de.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Nt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Nt([de.common,de.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Nt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Nt([de.sprite,de.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:Nt([de.common,de.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:Nt([de.lights,de.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Tn.physical={uniforms:Nt([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var Pa={r:0,b:0,g:0},sp=new je,ph=new Le;ph.set(-1,0,0,0,1,0,0,0,1);function rp(i,e,t,n,s,r){let a=new qe(0),o=s===!0?0:1,l,c,d=null,m=0,f=null,g=new WeakMap,x=null;function b(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){let h=y.mapping;(h===Bn||h===ei||h===Ss||h===bs)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(T):y=e.get(y)}return y}function p(T){let y=T.background,h=g.get(T);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},g.set(T,h));let S=T.backgroundBlurriness;if(h.texture!==y||h.version!==y.pmremVersion||h.blurriness!==S){let I=y.image;if(!(I&&(y.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;x===null&&(x=new al(i)),h.renderTarget=x.fromTexture(y,S,h.renderTarget),h.texture!==y&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),y.addEventListener("dispose",h.onTextureDispose),h.texture=y),h.version=y.pmremVersion,h.blurriness=S}return h.renderTarget.texture}function u(T){let y=!1,h=b(T);h===null?E(a,o):h&&h.isColor&&(E(h,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,y){let h=b(y);h&&h.isCubeTexture?(c===void 0&&(c=new Ze(new Fi(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:mi(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sp.makeRotationFromEuler(y.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ph),c.material.toneMapped=Xe.getTransfer(h.colorSpace)!==Ke,(d!==h||m!==h.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=h,m=h.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(l===void 0&&(l=new Ze(new un(2,2),new jt({name:"BackgroundMaterial",uniforms:mi(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=h,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(h.colorSpace)!==Ke,h.matrixAutoUpdate===!0&&h.updateMatrix(),l.material.uniforms.uvTransform.value.copy(h.matrix),(d!==h||m!==h.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=h,m=h.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,y){T.getRGB(Pa,Jo(i)),t.buffers.color.setClear(Pa.r,Pa.g,Pa.b,y,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),o=y,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:u,addToRenderList:v,dispose:A}}function ap(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(N,U,L,O,H){let Z=!1,V=m(N,O,L,U);r!==V&&(r=V,c(r.object)),Z=g(N,O,L,H),Z&&x(N,O,L,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,A(N,U,L,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function d(N){return i.deleteVertexArray(N)}function m(N,U,L,O){let H=O.wireframe===!0,Z=n[U.id];Z===void 0&&(Z={},n[U.id]=Z);let V=N.isInstancedMesh===!0?N.id:0,Q=Z[V];Q===void 0&&(Q={},Z[V]=Q);let W=Q[L.id];W===void 0&&(W={},Q[L.id]=W);let j=W[H];return j===void 0&&(j=f(l()),W[H]=j),j}function f(N){let U=[],L=[],O=[];for(let H=0;H<t;H++)U[H]=0,L[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:O,object:N,attributes:{},index:null}}function g(N,U,L,O){let H=r.attributes,Z=U.attributes,V=0,Q=L.getAttributes();for(let W in Q)if(Q[W].location>=0){let ge=H[W],xe=Z[W];if(xe===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(xe=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(xe=N.instanceColor)),ge===void 0||ge.attribute!==xe||xe&&ge.data!==xe.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function x(N,U,L,O){let H={},Z=U.attributes,V=0,Q=L.getAttributes();for(let W in Q)if(Q[W].location>=0){let ge=Z[W];ge===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(ge=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(ge=N.instanceColor));let xe={};xe.attribute=ge,ge&&ge.data&&(xe.data=ge.data),H[W]=xe,V++}r.attributes=H,r.attributesNum=V,r.index=O}function b(){let N=r.newAttributes;for(let U=0,L=N.length;U<L;U++)N[U]=0}function p(N){u(N,0)}function u(N,U){let L=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;L[N]=1,O[N]===0&&(i.enableVertexAttribArray(N),O[N]=1),H[N]!==U&&(i.vertexAttribDivisor(N,U),H[N]=U)}function v(){let N=r.newAttributes,U=r.enabledAttributes;for(let L=0,O=U.length;L<O;L++)U[L]!==N[L]&&(i.disableVertexAttribArray(L),U[L]=0)}function E(N,U,L,O,H,Z,V){V===!0?i.vertexAttribIPointer(N,U,L,H,Z):i.vertexAttribPointer(N,U,L,O,H,Z)}function A(N,U,L,O){b();let H=O.attributes,Z=L.getAttributes(),V=U.defaultAttributeValues;for(let Q in Z){let W=Z[Q];if(W.location>=0){let j=H[Q];if(j===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let ge=j.normalized,xe=j.itemSize,Ve=e.get(j);if(Ve===void 0)continue;let J=Ve.buffer,fe=Ve.type,ye=Ve.bytesPerElement,we=fe===i.INT||fe===i.UNSIGNED_INT||j.gpuType===Yr;if(j.isInterleavedBufferAttribute){let pe=j.data,De=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,ft=j.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ee=0;Ee<W.locationSize;Ee++)u(W.location+Ee,pe.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ee=0;Ee<W.locationSize;Ee++)p(W.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ee=0;Ee<W.locationSize;Ee++)E(W.location+Ee,xe/W.locationSize,fe,ge,De*ye,(ft+xe/W.locationSize*Ee)*ye,we)}else{if(j.isInstancedBufferAttribute){for(let pe=0;pe<W.locationSize;pe++)u(W.location+pe,j.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pe=0;pe<W.locationSize;pe++)p(W.location+pe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let pe=0;pe<W.locationSize;pe++)E(W.location+pe,xe/W.locationSize,fe,ge,xe*ye,xe/W.locationSize*pe*ye,we)}}else if(V!==void 0){let ge=V[Q];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(W.location,ge);break;case 3:i.vertexAttrib3fv(W.location,ge);break;case 4:i.vertexAttrib4fv(W.location,ge);break;default:i.vertexAttrib1fv(W.location,ge)}}}}v()}function T(){I();for(let N in n){let U=n[N];for(let L in U){let O=U[L];for(let H in O){let Z=O[H];for(let V in Z)d(Z[V].object),delete Z[V];delete O[H]}}delete n[N]}}function y(N){if(n[N.id]===void 0)return;let U=n[N.id];for(let L in U){let O=U[L];for(let H in O){let Z=O[H];for(let V in Z)d(Z[V].object),delete Z[V];delete O[H]}}delete n[N.id]}function h(N){for(let U in n){let L=n[U];for(let O in L){let H=L[O];if(H[N.id]===void 0)continue;let Z=H[N.id];for(let V in Z)d(Z[V].object),delete Z[V];delete H[N.id]}}}function S(N){for(let U in n){let L=n[U],O=N.isInstancedMesh===!0?N.id:0,H=L[O];if(H!==void 0){for(let Z in H){let V=H[Z];for(let Q in V)d(V[Q].object),delete V[Q];delete H[Z]}delete L[O],Object.keys(L).length===0&&delete n[U]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:h,initAttributes:b,enableAttribute:p,disableUnusedAttributes:v}}function op(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let f=0;for(let g=0;g<d;g++)f+=c[g];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function lp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(h){return!(h!==pn&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(h){let S=h===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==Ht&&h!==Wt&&!S&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(Pe("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:A,maxSamples:T,samples:y}}function cp(i){let e=this,t=null,n=0,s=!1,r=!1,a=new cn,o=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let g=m.length!==0||f||n!==0||s;return s=f,n=m.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){t=d(m,f,0)},this.setState=function(m,f,g){let x=m.clippingPlanes,b=m.clipIntersection,p=m.clipShadows,u=i.get(m);if(!s||x===null||x.length===0||r&&!p)r?d(null):c();else{let v=r?0:n,E=v*4,A=u.clippingState||null;l.value=A,A=d(x,f,E,g);for(let T=0;T!==E;++T)A[T]=t[T];u.clippingState=A,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(m,f,g,x){let b=m!==null?m.length:0,p=null;if(b!==0){if(p=l.value,x!==!0||p===null){let u=g+b*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<u)&&(p=new Float32Array(u));for(let E=0,A=g;E!==b;++E,A+=4)a.copy(m[E]).applyMatrix4(v,o),a.normal.toArray(p,A),p[A+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var Jc=256,hp=3,up=20,mh=256,gh=16,dp=3,fp=new F,pp=new qe,Ua=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Na(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=fp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(pp));let p=new Bi(n,s,d);return p.position.copy(o),p.update(l,e),l.autoClear=m,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=x,e.background=b,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jc,Ia(e))}_fromTexture(e,t){e.mapping===Bn||e.mapping===ei?this._setSize(e.image.length===0?Jc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Da(e,!1,!1),n=Math.log2(e)-hp;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Da(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mp(),this._integrationMaterial=gp());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/gh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-dp)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(mh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function mp(){return Hi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mh}u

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
	`)}function gp(){return Hi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gh}},`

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
	`)}function xp(){return Hi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${up}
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
	`)}function vp(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===Ss||g===bs)if(e.has(f)){let x=e.get(f).texture;return o(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let b=new Ns(x.height);return b.fromEquirectangularTexture(i,f),e.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,x=g===Ss||g===bs,b=g===Bn||g===ei;if(x||b){let p=t.get(f),u=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==u)return n===null&&(n=new Ua(i)),p=x?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return x&&v&&v.height>0||b&&v&&l(v)?(n===null&&(n=new Ua(i)),p=x?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",d),p.texture):null}}}return f}function o(f,g){return g===Ss?f.mapping=Bn:g===bs&&(f.mapping=ei),f}function l(f){let g=0,x=6;for(let b=0;b<x;b++)f[b]!==void 0&&g++;return g===x}function c(f){let g=f.target;g.removeEventListener("dispose",c);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function d(f){let g=f.target;g.removeEventListener("dispose",d);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function yp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&yn("WebGLRenderer: "+n+" extension not supported."),s}}}function _p(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let b=r.get(x);b&&(e.remove(b),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function d(x){let b=x.attributes;for(let p in b)e.update(b[p],i.ARRAY_BUFFER)}function m(x){let b=x.index,p=x.attributes.position,u=0;if(p===void 0)return;let v=b!==null?b.count:p.count-1,E=p.count>=65535?os:as,A=new E(Math.ceil(v/3)*6,1),T=A.array;if(b!==null){let h=b.array;u=b.version;for(let S=0,I=0;S<v;S+=3){let R=h[S+0],N=h[S+1],U=h[S+2];T[I++]=R,T[I++]=N,T[I++]=N,T[I++]=U,T[I++]=U,T[I++]=R}}else{u=p.version;for(let h=0,S=0;h<v;h+=3){let I=h+0,R=h+1,N=h+2;T[S++]=I,T[S++]=R,T[S++]=R,T[S++]=N,T[S++]=N,T[S++]=I}}A.version=u;let y=r.get(x);y&&e.remove(y),r.set(x,A)}function f(x){let b=r.get(x);if(b){let p=x.index;p!==null&&b.version<p.version&&m(x)}else m(x);return r.get(x)}function g(){for(let x in s){let b=s[x].deref();b!==void 0&&l(b)}}return{get:c,update:d,getWireframeAttribute:f,dispose:g}}function Mp(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,f){i.drawElements(n,f,r,m*a),t.update(f,n,1)}function c(m,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,m*a,g),t.update(f,n,g))}function d(m,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,g);let b=0;for(let p=0;p<g;p++)b+=f[p];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Sp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ce("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bp(i,e,t){let n=new WeakMap,s=new it;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=d!==void 0?d.length:0,f=n.get(o);if(f===void 0||f.count!==m){let I=function(){h.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;g===!0&&(E=1),x===!0&&(E=2),b===!0&&(E=3);let A=o.attributes.position.count*E,T=1;A>e.maxTextureSize&&(T=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let y=new Float32Array(A*T*4*m),h=new is(y,A,T,m);h.type=Wt,h.needsUpdate=!0;let S=E*4;for(let R=0;R<m;R++){let N=p[R],U=u[R],L=v[R],O=A*T*4*R;for(let H=0;H<N.count;H++){let Z=H*S;g===!0&&(s.fromBufferAttribute(N,H),y[O+Z+0]=s.x,y[O+Z+1]=s.y,y[O+Z+2]=s.z,y[O+Z+3]=0),x===!0&&(s.fromBufferAttribute(U,H),y[O+Z+4]=s.x,y[O+Z+5]=s.y,y[O+Z+6]=s.z,y[O+Z+7]=0),b===!0&&(s.fromBufferAttribute(L,H),y[O+Z+8]=s.x,y[O+Z+9]=s.y,y[O+Z+10]=s.z,y[O+Z+11]=L.itemSize===4?s.w:1)}}f={count:m,texture:h,size:new Ue(A,T)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let b=0;b<c.length;b++)g+=c[b];let x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ap(i,e,t,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,m=c.geometry,f=e.get(c,m);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return f}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var wp={[To]:"LINEAR_TONE_MAPPING",[Ro]:"REINHARD_TONE_MAPPING",[Co]:"CINEON_TONE_MAPPING",[Io]:"ACES_FILMIC_TONE_MAPPING",[Lo]:"AGX_TONE_MAPPING",[No]:"NEUTRAL_TONE_MAPPING",[Po]:"CUSTOM_TONE_MAPPING"};function Ep(i,e,t,n,s,r){let a=new Vt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new bt;d.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new lt([0,2,0,0,2,0],2));let m=new Ir({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ze(d,m),g=new Hr(-1,1,1,-1,0,1),x=null,b=null,p=!1,u,v=null,E=[],A=!1,T=performance.now();this.setSize=function(y,h){a.setSize(y,h),o!==null&&o.setSize(y,h),l!==null&&l.setSize(y,h);for(let S=0;S<E.length;S++){let I=E[S];I.setSize&&I.setSize(y,h)}},this.setEffects=function(y){E=y,A=E.length>0&&E[0].isRenderPass===!0;let h=a.width,S=a.height;E.length>0&&o===null&&(o=new Vt(h,S,{type:fn,depthBuffer:!1,stencilBuffer:!1}),l=new Vt(h,S,{type:fn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&E.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Fn(h,S),r===!0&&(c.format=wn,c.type=pi)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<E.length;R++){let N=E[R];N.setSize&&N.setSize(h,S),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(y,h){if(p||y.toneMapping===An&&E.length===0)return!1;if(v=h,h!==null){let S=h.width,I=h.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return A===!1&&y.setRenderTarget(a),u=y.toneMapping,y.toneMapping=An,!0},this.hasRenderPass=function(){return A},this.end=function(y){y.toneMapping=u,p=!0;let h=performance.now(),S=(h-T)/1e3;T=h;let I=a,R=o;for(let N=0;N<E.length;N++){let U=E[N];U.enabled!==!1&&(U.render(y,R,I,S),U.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(x!==y.outputColorSpace||b!==y.toneMapping){x=y.outputColorSpace,b=y.toneMapping,m.defines={},Xe.getTransfer(x)===Ke&&(m.defines.SRGB_TRANSFER="");let N=wp[b];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=I.texture,y.setRenderTarget(v),y.render(f,g),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),m.dispose()}}var xh=new Lt,vh=new Fn(1,1),yh=new ps(1),_h=new is,Mh=new Er,Sh=new fs,Kc=[],Qc=[],jc=new Float32Array(16),$c=new Float32Array(9),eh=new Float32Array(4);function Wi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kc[s];if(r===void 0&&(r=new Float32Array(s),Kc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oa(i,e){let t=Qc[e];t===void 0&&(t=new Int32Array(e),Qc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),yt(t,e)}}function Cp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),yt(t,e)}}function Ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),yt(t,e)}}function Pp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,n))return;eh.set(n),i.uniformMatrix2fv(this.addr,!1,eh),yt(t,n)}}function Lp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,n))return;$c.set(n),i.uniformMatrix3fv(this.addr,!1,$c),yt(t,n)}}function Np(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,n))return;jc.set(n),i.uniformMatrix4fv(this.addr,!1,jc),yt(t,n)}}function Dp(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Up(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),yt(t,e)}}function Fp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),yt(t,e)}}function Op(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),yt(t,e)}}function Bp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),yt(t,e)}}function Gp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),yt(t,e)}}function Vp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),yt(t,e)}}function Ba(i){return i.version===0&&(i.compareFunction=Xo,i.needsUpdate=!0),i}function kp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ba(vh):r=xh,t.setTexture2D(e||r,s)}function Hp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mh,s)}function Wp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ba(yh):r=Sh,t.setTextureCube(e||r,s)}function Xp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_h,s)}function qp(i){switch(i){case 5126:return Tp;case 35664:return Rp;case 35665:return Cp;case 35666:return Ip;case 35674:return Pp;case 35675:return Lp;case 35676:return Np;case 5124:case 35670:return Dp;case 35667:case 35671:return Up;case 35668:case 35672:return Fp;case 35669:case 35673:return Op;case 5125:return Bp;case 36294:return zp;case 36295:return Gp;case 36296:return Vp;case 35678:case 36198:case 36298:case 36306:case 35682:return kp;case 35679:case 36299:case 36307:return Hp;case 35680:case 36300:case 36308:case 36293:return Wp;case 36289:case 36303:case 36311:case 36292:return Xp}}function Yp(i,e){i.uniform1fv(this.addr,e)}function Zp(i,e){let t=Wi(e,this.size,2);i.uniform2fv(this.addr,t)}function Jp(i,e){let t=Wi(e,this.size,3);i.uniform3fv(this.addr,t)}function Kp(i,e){let t=Wi(e,this.size,4);i.uniform4fv(this.addr,t)}function Qp(i,e){let t=Wi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jp(i,e){let t=Wi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $p(i,e){let t=Wi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function em(i,e){i.uniform1iv(this.addr,e)}function tm(i,e){i.uniform2iv(this.addr,e)}function nm(i,e){i.uniform3iv(this.addr,e)}function im(i,e){i.uniform4iv(this.addr,e)}function sm(i,e){i.uniform1uiv(this.addr,e)}function rm(i,e){i.uniform2uiv(this.addr,e)}function am(i,e){i.uniform3uiv(this.addr,e)}function om(i,e){i.uniform4uiv(this.addr,e)}function lm(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ba(vh):a=xh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function cm(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Mh,r[a])}function hm(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ba(yh):a=Sh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function um(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||_h,r[a])}function dm(i){switch(i){case 5126:return Yp;case 35664:return Zp;case 35665:return Jp;case 35666:return Kp;case 35674:return Qp;case 35675:return jp;case 35676:return $p;case 5124:case 35670:return em;case 35667:case 35671:return tm;case 35668:case 35672:return nm;case 35669:case 35673:return im;case 5125:return sm;case 36294:return rm;case 36295:return am;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return cm;case 35680:case 36300:case 36308:case 36293:return hm;case 36289:case 36303:case 36311:case 36292:return um}}var ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qp(t.type)}},ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dm(t.type)}},cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},sl=/(\w+)(\])?(\[|\.)?/g;function th(i,e){i.seq.push(e),i.map[e.id]=e}function fm(i,e,t){let n=i.name,s=n.length;for(sl.lastIndex=0;;){let r=sl.exec(n),a=sl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){th(t,c===void 0?new ol(o,i,e):new ll(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new cl(o),th(t,m)),t=m}}}var ki=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);fm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function nh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var pm=37297,mm=0;function gm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ih=new Le;function xm(i){Xe._getMatrix(ih,Xe.workingColorSpace,i);let e=`mat3( ${ih.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case es:return[e,"LinearTransferOETF"];case Ke:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+gm(i.getShaderSource(e),o)}else return r}function vm(i,e){let t=xm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ym={[To]:"Linear",[Ro]:"Reinhard",[Co]:"Cineon",[Io]:"ACESFilmic",[Lo]:"AgX",[No]:"Neutral",[Po]:"Custom"};function _m(i,e){let t=ym[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var La=new F;function Mm(){Xe.getLuminanceCoefficients(La);let i=La.x.toFixed(4),e=La.y.toFixed(4),t=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function bm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Am(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ls(i){return i!==""}function rh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ah(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wm=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(i){return i.replace(wm,Em)}function Em(i,e){let t=ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hl(t)}var Tm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oh(i){return i.replace(Tm,Rm)}function Rm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Cm={[_s]:"SHADOWMAP_TYPE_PCF",[zi]:"SHADOWMAP_TYPE_VSM"};function Im(i){return Cm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Pm={[ei]:"ENVMAP_MODE_REFRACTION"};function Lm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Pm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nm={[Eo]:"ENVMAP_BLENDING_MULTIPLY",[Ec]:"ENVMAP_BLENDING_MIX",[Tc]:"ENVMAP_BLENDING_ADD"};function Dm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Nm[i.combine]||"ENVMAP_BLENDING_NONE"}function Um(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Im(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Lm(t),m=Dm(t),f=Sm(t),g=bm(r),x=s.createProgram(),b,p,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),p.length>0&&(p+=`
`)):(b=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),p=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==An?"#define TONE_MAPPING":"",t.toneMapping!==An?ze.tonemapping_pars_fragment:"",t.toneMapping!==An?_m("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,vm("linearToOutputTexel",t.outputColorSpace),Mm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ls).join(`
`)),a=hl(a),a=rh(a,t),a=ah(a,t),o=hl(o),o=rh(o,t),o=ah(o,t),a=oh(a),o=oh(o),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",t.glslVersion===qo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=u+b+a,E=u+p+o,A=nh(s,s.VERTEX_SHADER,v),T=nh(s,s.FRAGMENT_SHADER,E);s.attachShader(x,A),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function y(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(A)||"",L=s.getShaderInfoLog(T)||"",O=N.trim(),H=U.trim(),Z=L.trim(),V=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,T);else{let W=sh(s,A,"vertex"),j=sh(s,T,"fragment");Ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+W+`
`+j)}else O!==""?Pe("WebGLProgram: Program Info Log:",O):(H===""||Z==="")&&(Q=!1);Q&&(R.diagnostics={runnable:V,programLog:O,vertexShader:{log:H,prefix:b},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(A),s.deleteShader(T),h=new ki(s,x),S=Am(s,x)}let h;this.getUniforms=function(){return h===void 0&&y(this),h};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,pm)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}var Fm=0,ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dl(e),t.set(e,n)),n}},dl=class{constructor(e){this.id=Fm++,this.code=e,this.usedTimes=0}};function Om(i){return i===ti||i===Rs||i===Cs}function Bm(i,e,t,n,s,r){let a=new ss,o=new ul,l=new Set,c=[],d=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(h){return l.add(h),h===0?"uv":`uv${h}`}function x(h,S,I,R,N,U){let L=R.fog,O=N.geometry,H=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?R.environment:null,Z=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,V=e.get(h.envMap||H,Z),Q=f[h.type],W=n.precision;h.precision!==null&&(W=n.getMaxPrecision(h.precision),W!==h.precision&&Pe("WebGLProgram.getParameters:",h.precision,"not supported, using",W,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ge=j!==void 0?j.length:0,xe=0;O.morphAttributes.position!==void 0&&(xe=1),O.morphAttributes.normal!==void 0&&(xe=2),O.morphAttributes.color!==void 0&&(xe=3);let Ve,J,fe,ye;if(Q){let ue=Tn[Q];Ve=ue.vertexShader,J=ue.fragmentShader}else{Ve=h.vertexShader,J=h.fragmentShader;let ue=o.getVertexShaderStage(h),Be=o.getFragmentShaderStage(h);o.update(h,ue,Be),fe=ue.id,ye=Be.id}let we=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),De=N.isInstancedMesh===!0,ft=N.isBatchedMesh===!0,Ee=!!h.map,Qe=!!h.matcap,st=!!V,He=st&&V.isPMREMTexture===!0,At=!!h.aoMap,ht=!!h.lightMap,Xt=!!h.bumpMap&&h.wireframe===!1,rt=!!h.normalMap,tn=!!h.displacementMap,wt=!!h.emissiveMap,Ot=!!h.metalnessMap,qt=!!h.roughnessMap,Yt=h.anisotropy>0,D=h.clearcoat>0,Zt=h.diffuseRoughness>0,at=h.dispersion>0,ot=h.retroreflectivity>0,re=h.iridescence>0,gt=h.sheen>0,Te=h.transmission>0,Ne=Yt&&!!h.anisotropyMap,w=D&&!!h.clearcoatMap,_=D&&!!h.clearcoatNormalMap,B=D&&!!h.clearcoatRoughnessMap,$=Zt&&!!h.diffuseRoughnessMap,K=re&&!!h.iridescenceMap,ie=re&&!!h.iridescenceThicknessMap,ae=gt&&!!h.sheenColorMap,q=gt&&!!h.sheenRoughnessMap,Y=!!h.specularMap,se=!!h.specularColorMap,ve=!!h.specularIntensityMap,C=Te&&!!h.transmissionMap,X=Te&&!!h.thicknessMap,ee=!!h.gradientMap,ne=!!h.alphaMap,ce=h.alphaTest>0,he=!!h.alphaHash,Re=!!h.extensions,te=An;h.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(te=i.toneMapping);let Oe=He?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,be={shaderID:Q,shaderType:h.type,shaderName:h.name,vertexShader:Ve,fragmentShader:J,defines:h.defines,customVertexShaderID:fe,customFragmentShaderID:ye,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:W,batching:ft,batchingColor:ft&&N._colorsTexture!==null,instancing:De,instancingColor:De&&N.instanceColor!==null,instancingMorph:De&&N.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:Ee,matcap:Qe,envMap:st,envMapMode:st&&V.mapping,envMapPMREM:He,envMapMaxLod:He?Oe.length-1:null,envMapSize:He?Oe[0].width:null,aoMap:At,lightMap:ht,bumpMap:Xt,normalMap:rt,displacementMap:tn,emissiveMap:wt,normalMapObjectSpace:rt&&h.normalMapType===Ic,normalMapTangentSpace:rt&&h.normalMapType===ko,packedNormalMap:rt&&h.normalMapType===ko&&Om(h.normalMap.format),metalnessMap:Ot,roughnessMap:qt,anisotropy:Yt,anisotropyMap:Ne,clearcoat:D,clearcoatMap:w,clearcoatNormalMap:_,clearcoatRoughnessMap:B,diffuseRoughness:Zt,diffuseRoughnessMap:$,dispersion:at,retroreflection:ot,iridescence:re,iridescenceMap:K,iridescenceThicknessMap:ie,sheen:gt,sheenColorMap:ae,sheenRoughnessMap:q,specularMap:Y,specularColorMap:se,specularIntensityMap:ve,transmission:Te,transmissionMap:C,thicknessMap:X,gradientMap:ee,opaque:h.transparent===!1&&h.blending===Gi&&h.alphaToCoverage===!1,alphaMap:ne,alphaTest:ce,alphaHash:he,combine:h.combine,mapUv:Ee&&g(h.map.channel),aoMapUv:At&&g(h.aoMap.channel),lightMapUv:ht&&g(h.lightMap.channel),bumpMapUv:Xt&&g(h.bumpMap.channel),normalMapUv:rt&&g(h.normalMap.channel),displacementMapUv:tn&&g(h.displacementMap.channel),emissiveMapUv:wt&&g(h.emissiveMap.channel),metalnessMapUv:Ot&&g(h.metalnessMap.channel),roughnessMapUv:qt&&g(h.roughnessMap.channel),anisotropyMapUv:Ne&&g(h.anisotropyMap.channel),clearcoatMapUv:w&&g(h.clearcoatMap.channel),clearcoatNormalMapUv:_&&g(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&g(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&g(h.diffuseRoughnessMap.channel),iridescenceMapUv:K&&g(h.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&g(h.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&g(h.sheenColorMap.channel),sheenRoughnessMapUv:q&&g(h.sheenRoughnessMap.channel),specularMapUv:Y&&g(h.specularMap.channel),specularColorMapUv:se&&g(h.specularColorMap.channel),specularIntensityMapUv:ve&&g(h.specularIntensityMap.channel),transmissionMapUv:C&&g(h.transmissionMap.channel),thicknessMapUv:X&&g(h.thicknessMap.channel),alphaMapUv:ne&&g(h.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(rt||Yt),vertexNormals:!!O.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(Ee||ne),fog:!!L,useFog:h.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||O.attributes.normal===void 0&&rt===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:pe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:xe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ue=>ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Ee&&h.map.isVideoTexture===!0&&Xe.getTransfer(h.map.colorSpace)===Ke,decodeVideoTextureEmissive:wt&&h.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(h.emissiveMap.colorSpace)===Ke,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Tt,flipSided:h.side===Ft,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:Re&&h.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&h.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function b(h){let S=[];if(h.shaderID?S.push(h.shaderID):(S.push(h.customVertexShaderID),S.push(h.customFragmentShaderID)),h.defines!==void 0)for(let I in h.defines)S.push(I),S.push(h.defines[I]);return h.isRawShaderMaterial===!1&&(p(S,h),u(S,h)),S.push(h.customProgramCacheKey),S.join()}function p(h,S){h.push(S.precision),h.push(S.outputColorSpace),h.push(S.envMapMode),h.push(S.envMapPMREM),h.push(S.envMapMaxLod),h.push(S.envMapSize),h.push(S.mapUv),h.push(S.alphaMapUv),h.push(S.lightMapUv),h.push(S.aoMapUv),h.push(S.bumpMapUv),h.push(S.normalMapUv),h.push(S.displacementMapUv),h.push(S.emissiveMapUv),h.push(S.metalnessMapUv),h.push(S.roughnessMapUv),h.push(S.anisotropyMapUv),h.push(S.clearcoatMapUv),h.push(S.clearcoatNormalMapUv),h.push(S.clearcoatRoughnessMapUv),h.push(S.diffuseRoughnessMapUv),h.push(S.iridescenceMapUv),h.push(S.iridescenceThicknessMapUv),h.push(S.sheenColorMapUv),h.push(S.sheenRoughnessMapUv),h.push(S.specularMapUv),h.push(S.specularColorMapUv),h.push(S.specularIntensityMapUv),h.push(S.transmissionMapUv),h.push(S.thicknessMapUv),h.push(S.combine),h.push(S.fogExp2),h.push(S.sizeAttenuation),h.push(S.morphTargetsCount),h.push(S.numSunLights),h.push(S.numDirLights),h.push(S.numPointLights),h.push(S.numSpotLights),h.push(S.numSpotLightMaps),h.push(S.numHemiLights),h.push(S.numRectAreaLights),h.push(S.numSunLightShadows),h.push(S.numDirLightShadows),h.push(S.numPointLightShadows),h.push(S.numSpotLightShadows),h.push(S.numSpotLightShadowsWithMaps),h.push(S.numLightProbeGrids),h.push(S.shadowMapType),h.push(S.toneMapping),h.push(S.numClippingPlanes),h.push(S.numClipIntersection),h.push(S.depthPacking)}function u(h,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),h.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),h.push(a.mask)}function v(h){let S=f[h.type],I;if(S){let R=Tn[S];I=Hc.clone(R.uniforms)}else I=h.uniforms;return I}function E(h,S){let I=d.get(S);return I!==void 0?++I.usedTimes:(I=new Um(i,S,h,s),c.push(I),d.set(S,I)),I}function A(h){if(--h.usedTimes===0){let S=c.indexOf(h);c[S]=c[c.length-1],c.pop(),d.delete(h.cacheKey),h.destroy()}}function T(h){o.remove(h)}function y(){o.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:v,acquireProgram:E,releaseProgram:A,releaseShaderCache:T,programs:c,dispose:y}}function zm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ch(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function o(f,g,x,b,p,u){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:g,material:x,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:p,group:u},i[e]=v):(v.id=f.id,v.object=f,v.geometry=g,v.material=x,v.materialVariant=a(f),v.groupOrder=b,v.renderOrder=f.renderOrder,v.z=p,v.group=u),e++,v}function l(f,g,x,b,p,u,v){v.reversedDepth===!0&&(p=-p);let E=o(f,g,x,b,p,u);x.transmission>0?n.push(E):x.transparent===!0?s.push(E):t.push(E)}function c(f,g,x,b,p,u){let v=o(f,g,x,b,p,u);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function d(f,g){t.length>1&&t.sort(f||Gm),n.length>1&&n.sort(g||ch),s.length>1&&s.sort(g||ch)}function m(){for(let f=e,g=i.length;f<g;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:d}}function Vm(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new hh,i.set(n,[a])):s>=r.length?(a=new hh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function km(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new qe};break;case"SpotLight":t={position:new F,direction:new F,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Hm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Wm=0;function Xm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qm(i){let e=new km,t=Hm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new je,a=new je;function o(c){let d=0,m=0,f=0,g=0,x=0,b=0,p=0,u=0,v=0,E=0,A=0,T=0,y=0,h=0,S=0,I=0;c.sort(Xm);for(let N=0,U=c.length;N<U;N++){let L=c[N],O=L.color,H=L.intensity,Z=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ti?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=O.r*H,m+=O.g*H,f+=O.b*H;else if(L.isSunLight){let Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,j=t.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[x]=j,n.sunShadowMap[x]=V;let ge=W.getViewportCount();for(let xe=0;xe<ge;xe++)n.sunShadowMatrix[b+xe]=W.getMatrix(xe),n.sunShadowCascade[b+xe]=W._cascadeData[xe];b+=ge,x++}n.sun[g]=Q,g++}else if(L.isDirectionalLight){let Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,j=t.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=L.shadow.matrix,T++}n.directional[p]=Q,p++}else if(L.isSpotLight){let Q=e.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(O).multiplyScalar(H),Q.distance=Z,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[v]=Q;let W=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,W.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[v]=W.matrix,L.castShadow){let j=t.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=V,h++}v++}else if(L.isRectAreaLight){let Q=e.get(L);Q.color.copy(O).multiplyScalar(H),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=Q,E++}else if(L.isPointLight){let Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){let W=L.shadow,j=t.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[u]=j,n.pointShadowMap[u]=V,n.pointShadowMatrix[u]=L.shadow.matrix,y++}n.point[u]=Q,u++}else if(L.isHemisphereLight){let Q=e.get(L);Q.skyColor.copy(L.color).multiplyScalar(H),Q.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[A]=Q,A++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=m,n.ambient[2]=f;let R=n.hash;(R.sunLength!==g||R.directionalLength!==p||R.pointLength!==u||R.spotLength!==v||R.rectAreaLength!==E||R.hemiLength!==A||R.numSunShadows!==x||R.numDirectionalShadows!==T||R.numPointShadows!==y||R.numSpotShadows!==h||R.numSpotMaps!==S)&&(n.sun.length=g,n.directional.length=p,n.spot.length=v,n.rectArea.length=E,n.point.length=u,n.hemi.length=A,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,R.sunLength=g,R.directionalLength=p,R.pointLength=u,R.spotLength=v,R.rectAreaLength=E,R.hemiLength=A,R.numSunShadows=x,R.numDirectionalShadows=T,R.numPointShadows=y,R.numSpotShadows=h,R.numSpotMaps=S,n.version=Wm++)}function l(c,d){let m=0,f=0,g=0,x=0,b=0,p=0,u=d.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let A=c[v];if(A.isSunLight){let T=n.sun[m];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(u),m++}else if(A.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),f++}else if(A.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(u),T.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),x++}else if(A.isRectAreaLight){let T=n.rectArea[b];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(u),a.identity(),r.copy(A.matrixWorld),r.premultiply(u),a.extractRotation(r),T.halfWidth.set(A.width*.5,0,0),T.halfHeight.set(0,A.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),b++}else if(A.isPointLight){let T=n.point[g];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(u),g++}else if(A.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(u),p++}}}return{setup:o,setupView:l,state:n}}function uh(i){let e=new qm(i),t=[],n=[],s=[];function r(m){d.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){n.push(m)}function l(){e.setup(t),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function c(m){e.setupView(t,m)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ym(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new uh(i),e.set(s,[o])):r>=a.length?(o=new uh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jm=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Km=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Qm=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],dh=new je,Ps=new F,rl=new F;function jm(i,e,t){let n=new hi,s=new Ue,r=new Ue,a=new it,o=new Pr,l=new Lr,c={},d=t.maxTextureSize,m={[$n]:Ft,[Ft]:$n,[Tt]:Tt},f=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:Zm,fragmentShader:Jm}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let x=new bt;x.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ze(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_s;let u=this.type;this.render=function(y,h,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===oc&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_s);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ui),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=u!==this.type;L&&h.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=y.length;O<H;O++){let Z=y[O],V=Z.shadow;if(V===void 0){Pe("WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();s.multiply(Q),r.copy(V.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===zi){if(Z.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Vt(s.x,s.y,{format:ti,type:fn,minFilter:Et,magFilter:Et,generateMipmaps:!1}),V.map.texture.name=Z.name+".shadowMap",V.map.depthTexture=new Fn(s.x,s.y,Wt),V.map.depthTexture.name=Z.name+".shadowMapDepth",V.map.depthTexture.format=_n,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ct,V.map.depthTexture.magFilter=ct}else Z.isPointLight?(V.map=new Ns(s.x),V.map.depthTexture=new ps(s.x,dn)):(V.map=new Vt(s.x,s.y),V.map.depthTexture=new Fn(s.x,s.y,dn)),V.map.depthTexture.name=Z.name+".shadowMap",V.map.depthTexture.format=_n,this.type===_s?(V.map.depthTexture.compareFunction=W?Wo:Ho,V.map.depthTexture.minFilter=Et,V.map.depthTexture.magFilter=Et):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ct,V.map.depthTexture.magFilter=ct);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Z.isPointLight!==!0&&V.updateMatrices(Z,S);let ge=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let xe=0;xe<j;xe++){let Ve=V.getCamera(xe);if(Z.isPointLight){let J=V.camera,fe=V.matrix,ye=Z.distance||J.far;ye!==J.far&&(J.far=ye,J.updateProjectionMatrix()),Ps.setFromMatrixPosition(Z.matrixWorld),J.position.copy(Ps),rl.copy(J.position),rl.add(Km[xe]),J.up.copy(Qm[xe]),J.lookAt(rl),J.updateMatrixWorld(),fe.makeTranslation(-Ps.x,-Ps.y,-Ps.z),dh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),V._frustum.setFromProjectionMatrix(dh,J.coordinateSystem,J.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(V.map),i.clear());let J=V.getViewport(xe);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(a)}n=V.getFrustum(xe),A(h,S,Ve,Z,ge,this.type)}V.isPointLightShadow!==!0&&this.type===zi&&v(V,S),V.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(I,R,N)};function v(y,h){let S=e.update(b);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,g.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),y.mapPass===null?y.mapPass=new Vt(s.x,s.y,{format:ti,type:fn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(h,null,S,f,b,null),g.uniforms.shadow_pass.value=y.mapPass.texture,g.uniforms.resolution.value.set(y.map.width,y.map.height),g.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(h,null,S,g,b,null)}function E(y,h,S,I){let R=null,N=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let U=R.uuid,L=h.uuid,O=c[U];O===void 0&&(O={},c[U]=O);let H=O[L];H===void 0&&(H=R.clone(),O[L]=H,h.addEventListener("dispose",T)),R=H}if(R.visible=h.visible,R.wireframe=h.wireframe,I===zi?R.side=h.shadowSide!==null?h.shadowSide:h.side:R.side=h.shadowSide!==null?h.shadowSide:m[h.side],R.alphaMap=h.alphaMap,R.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,R.map=h.map,R.clipShadows=h.clipShadows,R.clippingPlanes=h.clippingPlanes,R.clipIntersection=h.clipIntersection,R.displacementMap=h.displacementMap,R.displacementScale=h.displacementScale,R.displacementBias=h.displacementBias,R.wireframeLinewidth=h.wireframeLinewidth,R.linewidth=h.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=S}return R}function A(y,h,S,I,R,N){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===zi)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let O=e.update(y),H=y.material;if(Array.isArray(H)){let Z=O.groups;for(let V=0,Q=Z.length;V<Q;V++){let W=Z[V],j=H[W.materialIndex];if(j&&j.visible){let ge=E(y,j,I,N);y.onBeforeShadow(i,y,h,S,O,ge,W),i.renderBufferDirect(S,null,O,ge,y,W),y.onAfterShadow(i,y,h,S,O,ge,W)}}}else if(H.visible){let Z=E(y,H,I,N);y.onBeforeShadow(i,y,h,S,O,Z,null),i.renderBufferDirect(S,null,O,Z,y,null),y.onAfterShadow(i,y,h,S,O,Z,null)}}let L=y.children;for(let O=0,H=L.length;O<H;O++)A(L[O],h,S,I,R,N)}function T(y){y.target.removeEventListener("dispose",T);for(let S in c){let I=c[S],R=y.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function $m(i,e){function t(){let C=!1,X=new it,ee=null,ne=new it(0,0,0,0);return{setMask:function(ce){ee!==ce&&!C&&(i.colorMask(ce,ce,ce,ce),ee=ce)},setLocked:function(ce){C=ce},setClear:function(ce,he,Re,te,Oe){Oe===!0&&(ce*=te,he*=te,Re*=te),X.set(ce,he,Re,te),ne.equals(X)===!1&&(i.clearColor(ce,he,Re,te),ne.copy(X))},reset:function(){C=!1,ee=null,ne.set(-1,0,0,0)}}}function n(){let C=!1,X=!1,ee=null,ne=null,ce=null;return{setReversed:function(he){if(X!==he){let Re=e.get("EXT_clip_control");he?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),X=he;let te=ce;ce=null,this.setClear(te)}},getReversed:function(){return X},setTest:function(he){he?pe(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(he){ee!==he&&!C&&(i.depthMask(he),ee=he)},setFunc:function(he){if(X&&(he=Vc[he]),ne!==he){switch(he){case fr:i.depthFunc(i.NEVER);break;case pr:i.depthFunc(i.ALWAYS);break;case mr:i.depthFunc(i.LESS);break;case Li:i.depthFunc(i.LEQUAL);break;case gr:i.depthFunc(i.EQUAL);break;case xr:i.depthFunc(i.GEQUAL);break;case vr:i.depthFunc(i.GREATER);break;case yr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=he}},setLocked:function(he){C=he},setClear:function(he){ce!==he&&(ce=he,X&&(he=1-he),i.clearDepth(he))},reset:function(){C=!1,ee=null,ne=null,ce=null,X=!1}}}function s(){let C=!1,X=null,ee=null,ne=null,ce=null,he=null,Re=null,te=null,Oe=null;return{setTest:function(be){C||(be?pe(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(be){X!==be&&!C&&(i.stencilMask(be),X=be)},setFunc:function(be,ue,Be){(ee!==be||ne!==ue||ce!==Be)&&(i.stencilFunc(be,ue,Be),ee=be,ne=ue,ce=Be)},setOp:function(be,ue,Be){(he!==be||Re!==ue||te!==Be)&&(i.stencilOp(be,ue,Be),he=be,Re=ue,te=Be)},setLocked:function(be){C=be},setClear:function(be){Oe!==be&&(i.clearStencil(be),Oe=be)},reset:function(){C=!1,X=null,ee=null,ne=null,ce=null,he=null,Re=null,te=null,Oe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,d={},m={},f={},g=new WeakMap,x=[],b=null,p=!1,u=null,v=null,E=null,A=null,T=null,y=null,h=null,S=new qe(0,0,0),I=0,R=!1,N=null,U=null,L=null,O=null,H=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=Q>=2);let j=null,ge={},xe=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),J=new it().fromArray(xe),fe=new it().fromArray(Ve);function ye(C,X,ee,ne){let ce=new Uint8Array(4),he=i.createTexture();i.bindTexture(C,he),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<ee;Re++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(X+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return he}let we={};we[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(Li),rt(!1),tn(Mo),pe(i.CULL_FACE),ht(ui);function pe(C){d[C]!==!0&&(i.enable(C),d[C]=!0)}function De(C){d[C]!==!1&&(i.disable(C),d[C]=!1)}function ft(C,X){return C===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===X&&f[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),f[i.DRAW_FRAMEBUFFER]=X,f[i.READ_FRAMEBUFFER]=X,!0):f[C]===X?!1:(i.bindFramebuffer(C,X),f[C]=X,!0)}function Ee(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),f[C]||null}function Qe(C,X){let ee=x,ne=!1;if(C){ee=g.get(X),ee===void 0&&(ee=[],g.set(X,ee));let ce=C.textures;if(ee.length!==ce.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Re=ce.length;he<Re;he++)ee[he]=i.COLOR_ATTACHMENT0+he;ee.length=ce.length,ne=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ne=!0);ne&&i.drawBuffers(ee)}function st(C){return b!==C?(i.useProgram(C),b=C,!0):!1}let He={[di]:i.FUNC_ADD,[cc]:i.FUNC_SUBTRACT,[hc]:i.FUNC_REVERSE_SUBTRACT};He[uc]=i.MIN,He[dc]=i.MAX;let At={[fc]:i.ZERO,[pc]:i.ONE,[mc]:i.SRC_COLOR,[Ao]:i.SRC_ALPHA,[Mc]:i.SRC_ALPHA_SATURATE,[yc]:i.DST_COLOR,[xc]:i.DST_ALPHA,[gc]:i.ONE_MINUS_SRC_COLOR,[wo]:i.ONE_MINUS_SRC_ALPHA,[_c]:i.ONE_MINUS_DST_COLOR,[vc]:i.ONE_MINUS_DST_ALPHA,[Sc]:i.CONSTANT_COLOR,[bc]:i.ONE_MINUS_CONSTANT_COLOR,[Ac]:i.CONSTANT_ALPHA,[wc]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(C,X,ee,ne,ce,he,Re,te,Oe,be){if(C===ui){p===!0&&(De(i.BLEND),p=!1);return}if(p===!1&&(pe(i.BLEND),p=!0),C!==lc){if(C!==u||be!==R){if((v!==di||T!==di)&&(i.blendEquation(i.FUNC_ADD),v=di,T=di),be)switch(C){case Gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFunc(i.ONE,i.ONE);break;case So:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ce("WebGLState: Invalid blending: ",C);break}else switch(C){case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case So:Ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bo:Ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ce("WebGLState: Invalid blending: ",C);break}E=null,A=null,y=null,h=null,S.set(0,0,0),I=0,u=C,R=be}return}ce=ce||X,he=he||ee,Re=Re||ne,(X!==v||ce!==T)&&(i.blendEquationSeparate(He[X],He[ce]),v=X,T=ce),(ee!==E||ne!==A||he!==y||Re!==h)&&(i.blendFuncSeparate(At[ee],At[ne],At[he],At[Re]),E=ee,A=ne,y=he,h=Re),(te.equals(S)===!1||Oe!==I)&&(i.blendColor(te.r,te.g,te.b,Oe),S.copy(te),I=Oe),u=C,R=!1}function Xt(C,X){C.side===Tt?De(i.CULL_FACE):pe(i.CULL_FACE);let ee=C.side===Ft;X&&(ee=!ee),rt(ee),C.blending===Gi&&C.transparent===!1?ht(ui):ht(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ne=C.stencilWrite;o.setTest(ne),ne&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ot(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function tn(C){C!==rc?(pe(i.CULL_FACE),C!==U&&(C===Mo?i.cullFace(i.BACK):C===ac?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),U=C}function wt(C){C!==L&&(V&&i.lineWidth(C),L=C)}function Ot(C,X,ee){C?(pe(i.POLYGON_OFFSET_FILL),(O!==X||H!==ee)&&(O=X,H=ee,a.getReversed()&&(X=-X,ee=-ee),i.polygonOffset(X,ee))):De(i.POLYGON_OFFSET_FILL)}function qt(C){C?pe(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function Yt(C){C===void 0&&(C=i.TEXTURE0+Z-1),j!==C&&(i.activeTexture(C),j=C)}function D(C,X,ee){ee===void 0&&(j===null?ee=i.TEXTURE0+Z-1:ee=j);let ne=ge[ee];ne===void 0&&(ne={type:void 0,texture:void 0},ge[ee]=ne),(ne.type!==C||ne.texture!==X)&&(j!==ee&&(i.activeTexture(ee),j=ee),i.bindTexture(C,X||we[C]),ne.type=C,ne.texture=X)}function Zt(){let C=ge[j];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(C){Ce("WebGLState:",C)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(C){Ce("WebGLState:",C)}}function re(){try{i.texSubImage2D(...arguments)}catch(C){Ce("WebGLState:",C)}}function gt(){try{i.texSubImage3D(...arguments)}catch(C){Ce("WebGLState:",C)}}function Te(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ce("WebGLState:",C)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ce("WebGLState:",C)}}function w(){try{i.texStorage2D(...arguments)}catch(C){Ce("WebGLState:",C)}}function _(){try{i.texStorage3D(...arguments)}catch(C){Ce("WebGLState:",C)}}function B(){try{i.texImage2D(...arguments)}catch(C){Ce("WebGLState:",C)}}function $(){try{i.texImage3D(...arguments)}catch(C){Ce("WebGLState:",C)}}function K(C){return m[C]!==void 0?m[C]:i.getParameter(C)}function ie(C,X){m[C]!==X&&(i.pixelStorei(C,X),m[C]=X)}function ae(C){J.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),J.copy(C))}function q(C){fe.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),fe.copy(C))}function Y(C,X){let ee=c.get(X);ee===void 0&&(ee=new WeakMap,c.set(X,ee));let ne=ee.get(C);ne===void 0&&(ne=i.getUniformBlockIndex(X,C.name),i.uniformBlockBinding(X,ne,ne),ee.set(C,ne))}function se(C,X,ee){let ce=c.get(X).get(C);l[ce]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,ee),l[ce]=ee)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},m={},j=null,ge={},f={},l={},g=new WeakMap,x=[],b=null,p=!1,u=null,v=null,E=null,A=null,T=null,y=null,h=null,S=new qe(0,0,0),I=0,R=!1,N=null,U=null,L=null,O=null,H=null,J.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:De,bindFramebuffer:ft,getBoundFramebuffer:Ee,drawBuffers:Qe,useProgram:st,setBlending:ht,setMaterial:Xt,setFlipSided:rt,setCullFace:tn,setLineWidth:wt,setPolygonOffset:Ot,setScissorTest:qt,activeTexture:Yt,bindTexture:D,unbindTexture:Zt,compressedTexImage2D:at,compressedTexImage3D:ot,texImage2D:B,texImage3D:$,pixelStorei:ie,getParameter:K,updateUBOMapping:Y,uniformBlockBinding:se,texStorage2D:w,texStorage3D:_,texSubImage2D:re,texSubImage3D:gt,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ne,scissor:ae,viewport:q,reset:ve}}function eg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,d=new WeakMap,m=new Set,f,g=new WeakMap,x=new Set,b=new FinalizationRegistry(w=>x.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(w,_){return p?new OffscreenCanvas(w,_):ns("canvas")}function v(w,_,B){let $=1,K=Ne(w);if((K.width>B||K.height>B)&&($=B/Math.max(K.width,K.height)),$<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ie=Math.floor($*K.width),ae=Math.floor($*K.height);f===void 0&&(f=u(ie,ae));let q=_?u(ie,ae):f;return q.width=ie,q.height=ae,q.getContext("2d").drawImage(w,0,0,ie,ae),Pe("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ie+"x"+ae+")."),q}else return"data"in w&&Pe("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),w;return w}function E(w){return w.type===Wt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function A(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,_,B,$,K,ie=!1){if(w!==null){if(i[w]!==void 0)return i[w];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ae;$&&(ae=e.get("EXT_texture_norm16"),ae||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=_;if(_===i.RED&&(B===i.FLOAT&&(q=i.R32F),B===i.HALF_FLOAT&&(q=i.R16F),B===i.UNSIGNED_BYTE&&(q=i.R8),B===i.UNSIGNED_SHORT&&ae&&(q=ae.R16_EXT),B===i.SHORT&&ae&&(q=ae.R16_SNORM_EXT)),_===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.R8UI),B===i.UNSIGNED_SHORT&&(q=i.R16UI),B===i.UNSIGNED_INT&&(q=i.R32UI),B===i.BYTE&&(q=i.R8I),B===i.SHORT&&(q=i.R16I),B===i.INT&&(q=i.R32I)),_===i.RG&&(B===i.FLOAT&&(q=i.RG32F),B===i.HALF_FLOAT&&(q=i.RG16F),B===i.UNSIGNED_BYTE&&(q=i.RG8),B===i.UNSIGNED_SHORT&&ae&&(q=ae.RG16_EXT),B===i.SHORT&&ae&&(q=ae.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RG8UI),B===i.UNSIGNED_SHORT&&(q=i.RG16UI),B===i.UNSIGNED_INT&&(q=i.RG32UI),B===i.BYTE&&(q=i.RG8I),B===i.SHORT&&(q=i.RG16I),B===i.INT&&(q=i.RG32I)),_===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(q=i.RGB16UI),B===i.UNSIGNED_INT&&(q=i.RGB32UI),B===i.BYTE&&(q=i.RGB8I),B===i.SHORT&&(q=i.RGB16I),B===i.INT&&(q=i.RGB32I)),_===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),B===i.UNSIGNED_INT&&(q=i.RGBA32UI),B===i.BYTE&&(q=i.RGBA8I),B===i.SHORT&&(q=i.RGBA16I),B===i.INT&&(q=i.RGBA32I)),_===i.RGB&&(B===i.UNSIGNED_SHORT&&ae&&(q=ae.RGB16_EXT),B===i.SHORT&&ae&&(q=ae.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),_===i.RGBA){let Y=ie?es:Xe.getTransfer(K);B===i.FLOAT&&(q=i.RGBA32F),B===i.HALF_FLOAT&&(q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(q=Y===Ke?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ae&&(q=ae.RGBA16_EXT),B===i.SHORT&&ae&&(q=ae.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function h(w,_){let B;return w?_===null||_===dn||_===pi?B=i.DEPTH24_STENCIL8:_===Wt?B=i.DEPTH32F_STENCIL8:_===Vi&&(B=i.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===dn||_===pi?B=i.DEPTH_COMPONENT24:_===Wt?B=i.DEPTH_COMPONENT32F:_===Vi&&(B=i.DEPTH_COMPONENT16),B}function S(w,_){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==ct&&w.minFilter!==Et?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function I(w){let _=new WeakRef(w);n.get(w).__ref=_,x.add(_),b.register(w,_,_)}function R(w){let _=n.get(w).__ref;_!==void 0&&(x.delete(_),b.unregister(_))}function N(w){L(w.target)}function U(w){O(w.target)}function L(w){w.removeEventListener("dispose",N),R(w),Z(w),w.isVideoTexture&&d.delete(w),w.isHTMLTexture&&m.delete(w)}function O(w){w.removeEventListener("dispose",U),R(w),Q(w)}function H(){for(let w of x){let _=w.deref();_!==void 0&&(_.isRenderTarget===!0?O(_):L(_))}x.clear(),m.clear()}function Z(w){let _=n.get(w);if(_.__webglInit===void 0)return;let B=w.source,$=g.get(B);if($){let K=$[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&V(w),Object.keys($).length===0&&g.delete(B)}n.remove(w)}function V(w){let _=n.get(w);i.deleteTexture(_.__webglTexture);let B=w.source,$=g.get(B);delete $[_.__cacheKey],a.memory.textures--}function Q(w){let _=n.get(w);_.__depthDisposeCallback&&_.__depthDisposeCallback();let B=w.depthTexture;if(B&&B.renderTarget===w&&L(B),w.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(_.__webglFramebuffer[K]))for(let ie=0;ie<_.__webglFramebuffer[K].length;ie++)i.deleteFramebuffer(_.__webglFramebuffer[K][ie]);else i.deleteFramebuffer(_.__webglFramebuffer[K]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[K])}else{if(Array.isArray(_.__webglFramebuffer))for(let K=0;K<_.__webglFramebuffer.length;K++)i.deleteFramebuffer(_.__webglFramebuffer[K]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let K=0;K<_.__webglColorRenderbuffer.length;K++)_.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[K]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let $=w.textures;for(let K=0,ie=$.length;K<ie;K++){let ae=n.get($[K]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),a.memory.textures--),n.remove($[K])}n.remove(w)}let W=0;function j(){W=0}function ge(){return W}function xe(w){W=w}function Ve(){let w=W;return w>=s.maxTextures&&Pe("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function J(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.mipmapsAutoUpdate),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function fe(w,_){let B=n.get(w);if(w.isVideoTexture&&gt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){let $=w.image;if($===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(B,w,_);return}}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+_)}function ye(w,_){let B=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){ht(B,w,_);return}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+_)}function we(w,_){let B=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){ht(B,w,_);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+_)}function pe(w,_){let B=n.get(w);if(w.version>0&&B.__version!==w.version){Xt(B,w,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+_)}let De={[_r]:i.REPEAT,[vn]:i.CLAMP_TO_EDGE,[Mr]:i.MIRRORED_REPEAT},ft={[ct]:i.NEAREST,[qr]:i.NEAREST_MIPMAP_NEAREST,[Uo]:i.NEAREST_MIPMAP_LINEAR,[Et]:i.LINEAR,[Rc]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},Ee={[Lc]:i.NEVER,[Xo]:i.ALWAYS,[Nc]:i.LESS,[Ho]:i.LEQUAL,[Dc]:i.EQUAL,[Wo]:i.GEQUAL,[Uc]:i.GREATER,[Fc]:i.NOTEQUAL};function Qe(w,_){let B=_.magFilter,$=_.minFilter;if(_.type===Wt&&_.format!==_n&&_.format!==wn&&e.has("OES_texture_float_linear")===!1&&((B!==ct||$!==ct&&$!==qr)&&yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=ct,$=$!==ct&&$!==Et&&_.mipmaps.length>0?qr:ct),i.texParameteri(w,i.TEXTURE_WRAP_S,De[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,De[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,De[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ft[B]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ft[$]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ee[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ct||_.minFilter!==Uo&&_.minFilter!==fi||_.type===Wt&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function st(w,_){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",N),I(_));let $=_.source,K=g.get($);K===void 0&&(K={},g.set($,K));let ie=J(_);if(ie!==w.__cacheKey){K[ie]===void 0&&(K[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[ie].usedTimes++;let ae=K[w.__cacheKey];ae!==void 0&&(K[w.__cacheKey].usedTimes--,ae.usedTimes===0&&V(_)),w.__cacheKey=ie,w.__webglTexture=K[ie].texture}return B}function He(w,_,B){return Math.floor(Math.floor(w/B)/_)}function At(w,_,B,$){let ie=w.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,B,$,_.data);else{ie.sort((ve,C)=>ve.start-C.start);let ae=0;for(let ve=1;ve<ie.length;ve++){let C=ie[ae],X=ie[ve],ee=C.start+C.count,ne=He(X.start,_.width,4),ce=He(C.start,_.width,4);X.start<=ee+1&&ne===ce&&He(X.start+X.count-1,_.width,4)===ne?C.count=Math.max(C.count,X.start+X.count-C.start):(++ae,ie[ae]=X)}ie.length=ae+1;let q=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let ve=0,C=ie.length;ve<C;ve++){let X=ie[ve],ee=Math.floor(X.start/4),ne=Math.ceil(X.count/4),ce=ee%_.width,he=Math.floor(ee/_.width),Re=ne,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,he),t.texSubImage2D(i.TEXTURE_2D,0,ce,he,Re,te,B,$,_.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,se)}}function ht(w,_,B){let $=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&($=i.TEXTURE_3D);let K=st(w,_),ie=_.source;t.bindTexture($,w.__webglTexture,i.TEXTURE0+B);let ae=n.get(ie);if(ie.version!==ae.__version||K===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let te=Xe.getPrimaries(Xe.workingColorSpace),Oe=_.colorSpace===zn?null:Xe.getPrimaries(_.colorSpace),be=_.colorSpace===zn||te===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let Y=v(_.image,!1,s.maxTextureSize);Y=Te(_,Y);let se=r.convert(_.format,_.colorSpace),ve=r.convert(_.type),C=y(_.internalFormat,se,ve,_.normalized,_.colorSpace,_.isVideoTexture);Qe($,_);let X,ee=_.mipmaps,ne=_.isVideoTexture!==!0,ce=ae.__version===void 0||K===!0,he=ie.dataReady,Re=S(_,Y);if(_.isDepthTexture)C=h(_.format===wn,_.type),ce&&(ne?t.texStorage2D(i.TEXTURE_2D,1,C,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,C,Y.width,Y.height,0,se,ve,null));else if(_.isDataTexture)if(ee.length>0){ne&&ce&&t.texStorage2D(i.TEXTURE_2D,Re,C,ee[0].width,ee[0].height);for(let te=0,Oe=ee.length;te<Oe;te++)X=ee[te],ne?he&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,X.width,X.height,se,ve,X.data):t.texImage2D(i.TEXTURE_2D,te,C,X.width,X.height,0,se,ve,X.data);_.generateMipmaps=!1}else ne?(ce&&t.texStorage2D(i.TEXTURE_2D,Re,C,Y.width,Y.height),he&&At(_,Y,se,ve)):t.texImage2D(i.TEXTURE_2D,0,C,Y.width,Y.height,0,se,ve,Y.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ne&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,C,ee[0].width,ee[0].height,Y.depth);for(let te=0,Oe=ee.length;te<Oe;te++)if(X=ee[te],_.format!==pn)if(se!==null)if(ne){if(he)if(_.layerUpdates.size>0){let be=jo(X.width,X.height,_.format,_.type);for(let ue of _.layerUpdates){let Be=X.data.subarray(ue*be/X.data.BYTES_PER_ELEMENT,(ue+1)*be/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ue,X.width,X.height,1,se,Be)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,X.width,X.height,Y.depth,se,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,C,X.width,X.height,Y.depth,0,X.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,X.width,X.height,Y.depth,se,ve,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,C,X.width,X.height,Y.depth,0,se,ve,X.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ne&&ce&&t.texStorage2D(i.TEXTURE_2D,Re,C,ee[0].width,ee[0].height);for(let te=0,Oe=ee.length;te<Oe;te++)X=ee[te],_.format!==pn?se!==null?ne?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,X.width,X.height,se,X.data):t.compressedTexImage2D(i.TEXTURE_2D,te,C,X.width,X.height,0,X.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?he&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,X.width,X.height,se,ve,X.data):t.texImage2D(i.TEXTURE_2D,te,C,X.width,X.height,0,se,ve,X.data)}else if(_.isDataArrayTexture)if(ne){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,C,Y.width,Y.height,Y.depth),he)if(_.layerUpdates.size>0){let te=jo(Y.width,Y.height,_.format,_.type);for(let Oe of _.layerUpdates){let be=Y.data.subarray(Oe*te/Y.data.BYTES_PER_ELEMENT,(Oe+1)*te/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,Y.width,Y.height,1,se,ve,be)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,se,ve,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,Y.width,Y.height,Y.depth,0,se,ve,Y.data);else if(_.isData3DTexture)ne?(ce&&t.texStorage3D(i.TEXTURE_3D,Re,C,Y.width,Y.height,Y.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,se,ve,Y.data)):t.texImage3D(i.TEXTURE_3D,0,C,Y.width,Y.height,Y.depth,0,se,ve,Y.data);else if(_.isFramebufferTexture){if(ce)if(ne)t.texStorage2D(i.TEXTURE_2D,Re,C,Y.width,Y.height);else{let te=Y.width,Oe=Y.height;for(let be=0;be<Re;be++)t.texImage2D(i.TEXTURE_2D,be,C,te,Oe,0,se,ve,null),te>>=1,Oe>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==te){te.appendChild(Y),m.add(_),te.onpaint=Be=>{let pt=Be.changedElements;for(let nn of m)pt.includes(nn.image)&&(nn.needsUpdate=!0)},te.requestPaint();return}let Oe;try{Oe=te.getElementImageDefaultSize(Y)}catch(Be){if(Be.name!=="InvalidStateError")throw Be;te.requestPaint();return}let be=Math.ceil(Oe.width),ue=Math.ceil(Oe.height);if(be===0||ue===0)return;(ce||w.__width!==be||w.__height!==ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,be,ue,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=be,w.__height=ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:be,height:ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ne&&ce){let te=Ne(ee[0]);t.texStorage2D(i.TEXTURE_2D,Re,C,te.width,te.height)}for(let te=0,Oe=ee.length;te<Oe;te++)X=ee[te],ne?he&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,se,ve,X):t.texImage2D(i.TEXTURE_2D,te,C,se,ve,X);_.generateMipmaps=!1}else if(ne){if(ce){let te=Ne(Y);t.texStorage2D(i.TEXTURE_2D,Re,C,te.width,te.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se,ve,Y)}else t.texImage2D(i.TEXTURE_2D,0,C,se,ve,Y);E(_)&&_.mipmapsAutoUpdate===!0&&A($),ae.__version=ie.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Xt(w,_,B){if(_.image.length!==6)return;let $=st(w,_),K=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);let ie=n.get(K);if(K.version!==ie.__version||$===!0){t.activeTexture(i.TEXTURE0+B);let ae=Xe.getPrimaries(Xe.workingColorSpace),q=_.colorSpace===zn?null:Xe.getPrimaries(_.colorSpace),Y=_.colorSpace===zn||ae===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let se=_.isCompressedTexture||_.image[0].isCompressedTexture,ve=_.image[0]&&_.image[0].isDataTexture,C=[];for(let ue=0;ue<6;ue++)!se&&!ve?C[ue]=v(_.image[ue],!0,s.maxCubemapSize):C[ue]=ve?_.image[ue].image:_.image[ue],C[ue]=Te(_,C[ue]);let X=C[0],ee=r.convert(_.format,_.colorSpace),ne=r.convert(_.type),ce=y(_.internalFormat,ee,ne,_.normalized,_.colorSpace),he=_.isVideoTexture!==!0,Re=ie.__version===void 0||$===!0,te=K.dataReady,Oe=S(_,X);Qe(i.TEXTURE_CUBE_MAP,_);let be;if(_.isDepthTexture){if(ce=h(_.format===wn,_.type),Re)if(he)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ce,X.width,X.height);else for(let ue=0;ue<6;ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ce,X.width,X.height,0,ee,ne,null)}else if(se){he&&Re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,ce,X.width,X.height);for(let ue=0;ue<6;ue++){be=C[ue].mipmaps;for(let Be=0;Be<be.length;Be++){let pt=be[Be];_.format!==pn?ee!==null?he?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,0,0,pt.width,pt.height,ee,pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,ce,pt.width,pt.height,0,pt.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,0,0,pt.width,pt.height,ee,ne,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,ce,pt.width,pt.height,0,ee,ne,pt.data)}}}else{if(be=_.mipmaps,he&&Re){be.length>0&&Oe++;let ue=Ne(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,ce,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(ve){he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,C[ue].width,C[ue].height,ee,ne,C[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ce,C[ue].width,C[ue].height,0,ee,ne,C[ue].data);for(let Be=0;Be<be.length;Be++){let nn=be[Be].image[ue].image;he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,0,0,nn.width,nn.height,ee,ne,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,ce,nn.width,nn.height,0,ee,ne,nn.data)}}else{he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ee,ne,C[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ce,ee,ne,C[ue]);for(let Be=0;Be<be.length;Be++){let pt=be[Be];he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,0,0,ee,ne,pt.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,ce,ee,ne,pt.image[ue])}}}E(_)&&_.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),ie.__version=K.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function rt(w,_,B,$,K,ie){let ae=r.convert(B.format,B.colorSpace),q=r.convert(B.type),Y=y(B.internalFormat,ae,q,B.normalized,B.colorSpace),se=n.get(_),ve=n.get(B);if(ve.__renderTarget=_,!se.__hasExternalTextures){let C=Math.max(1,_.width>>ie),X=Math.max(1,_.height>>ie);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,ie,Y,C,X,_.depth,0,ae,q,null):t.texImage2D(K,ie,Y,C,X,0,ae,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),re(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,K,ve.__webglTexture,0,ot(_)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,K,ve.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(w,_,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){let $=_.depthTexture,K=$&&$.isDepthTexture?$.type:null,ie=h(_.stencilBuffer,K),ae=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(_),ie,_.width,_.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(_),ie,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ie,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,w)}else{let $=_.textures;for(let K=0;K<$.length;K++){let ie=$[K],ae=r.convert(ie.format,ie.colorSpace),q=r.convert(ie.type),Y=y(ie.internalFormat,ae,q,ie.normalized,ie.colorSpace);re(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(_),Y,_.width,_.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(_),Y,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Y,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(w,_,B){let $=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(_.depthTexture);K.__renderTarget=_;let ie=$?_.depthTexture.image[0]:_.depthTexture.image;(!K.__webglTexture||ie.width!==_.width||ie.height!==_.height)&&(ie.width=_.width,ie.height=_.height,_.depthTexture.needsUpdate=!0),$?pe(_.depthTexture,0):fe(_.depthTexture,0);let ae=K.__webglTexture,q=ot(_),Y=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,se=_.depthTexture.format===wn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===_n)re(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,Y,ae,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,se,Y,ae,0);else if(_.depthTexture.format===wn)re(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,Y,ae,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,se,Y,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ot(w){let _=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let $=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),$){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,$.removeEventListener("dispose",K)};$.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=$}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(B)for(let $=0;$<6;$++)wt(_.__webglFramebuffer[$],w,$);else w.texture.mipmaps.length>0?wt(_.__webglFramebuffer[0],w,0):wt(_.__webglFramebuffer,w,0);else if(B){_.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[$]),_.__webglDepthbuffer[$]===void 0)_.__webglDepthbuffer[$]=i.createRenderbuffer(),tn(_.__webglDepthbuffer[$],w,!1);else{let K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=_.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ie)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),tn(_.__webglDepthbuffer,w,!1);else{let K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(w,_,B){let $=n.get(w);_!==void 0&&rt($.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ot(w)}function Yt(w){let _=w.texture,B=n.get(w),$=n.get(_);w.addEventListener("dispose",U),I(w);let K=w.textures,ie=w.isWebGLCubeRenderTarget===!0,ae=K.length>1;if(ae||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=_.version,a.memory.textures++),ie){B.__webglFramebuffer=[];for(let q=0;q<6;q++)if(_.mipmaps.length>0){B.__webglFramebuffer[q]=[];for(let Y=0;Y<_.mipmaps.length;Y++)B.__webglFramebuffer[q][Y]=i.createFramebuffer()}else B.__webglFramebuffer[q]=i.createFramebuffer()}else{if(_.mipmaps.length>0){B.__webglFramebuffer=[];for(let q=0;q<_.mipmaps.length;q++)B.__webglFramebuffer[q]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ae)for(let q=0,Y=K.length;q<Y;q++){let se=n.get(K[q]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&re(w)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let q=0;q<K.length;q++){let Y=K[q];B.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[q]);let se=r.convert(Y.format,Y.colorSpace),ve=r.convert(Y.type),C=y(Y.internalFormat,se,ve,Y.normalized,Y.colorSpace,w.isXRRenderTarget===!0),X=ot(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,C,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,B.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),tn(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,_);for(let q=0;q<6;q++)if(_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)rt(B.__webglFramebuffer[q][Y],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else rt(B.__webglFramebuffer[q],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);E(_)?A(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let q=0,Y=K.length;q<Y;q++){let se=K[q],ve=n.get(se),C=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(C=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,ve.__webglTexture),Qe(C,se),rt(B.__webglFramebuffer,w,se,i.COLOR_ATTACHMENT0+q,C,0),E(se)&&A(C)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(q=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,$.__webglTexture),Qe(q,_),_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)rt(B.__webglFramebuffer[Y],w,_,i.COLOR_ATTACHMENT0,q,Y);else rt(B.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,q,0);E(_)?A(q):_.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Ot(w)}function D(w){let _=w.textures;for(let B=0,$=_.length;B<$;B++){let K=_[B];if(E(K)&&K.mipmapsAutoUpdate===!0){let ie=T(w),ae=n.get(K).__webglTexture;t.bindTexture(ie,ae),A(ie),t.unbindTexture()}}}let Zt=[];function at(w){if(w.samples>0){if(re(w)===!1){let _=w.textures,B=w.width,$=w.height,K=i.COLOR_BUFFER_BIT,ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(w),q=_.length>1;if(q)for(let se=0;se<_.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let se=0;se<_.length;se++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);let ve=n.get(_[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,B,$,0,0,B,$,K,i.NEAREST),l===!0&&(Zt.length=0,Zt.push(i.COLOR_ATTACHMENT0+se),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Zt.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let se=0;se<_.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);let ve=n.get(_[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function ot(w){return Math.min(s.maxSamples,w.samples)}function re(w){let _=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function gt(w){let _=a.render.frame;d.get(w)!==_&&(d.set(w,_),w.update())}function Te(w,_){let B=w.colorSpace,$=w.format,K=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==Yn&&B!==zn&&(Xe.getTransfer(B)===Ke?($!==pn||K!==Ht)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ce("WebGLTextures: Unsupported texture color space:",B)),_}function Ne(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=j,this.getTextureUnits=ge,this.setTextureUnits=xe,this.setTexture2D=fe,this.setTexture2DArray=ye,this.setTexture3D=we,this.setTextureCube=pe,this.rebindTextures=qt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=re,this.dispose=H}function tg(i,e){function t(n,s=zn){let r,a=Xe.getTransfer(s);if(n===Ht)return i.UNSIGNED_BYTE;if(n===Zr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fo)return i.BYTE;if(n===Oo)return i.SHORT;if(n===Vi)return i.UNSIGNED_SHORT;if(n===Yr)return i.INT;if(n===dn)return i.UNSIGNED_INT;if(n===Wt)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===Go)return i.ALPHA;if(n===Vo)return i.RGB;if(n===pn)return i.RGBA;if(n===_n)return i.DEPTH_COMPONENT;if(n===wn)return i.DEPTH_STENCIL;if(n===Kr)return i.RED;if(n===Qr)return i.RED_INTEGER;if(n===ti)return i.RG;if(n===jr)return i.RG_INTEGER;if(n===$r)return i.RGBA_INTEGER;if(n===As||n===ws||n===Es||n===Ts)if(a===Ke)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===As)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Es)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ts)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===As)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ws)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Es)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ts)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ea||n===ta||n===na||n===ia)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sa||n===ra||n===aa||n===oa||n===la||n===Rs||n===ca)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sa||n===ra)return a===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===aa)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oa)return r.COMPRESSED_R11_EAC;if(n===la)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rs)return r.COMPRESSED_RG11_EAC;if(n===ca)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===xa||n===va||n===ya||n===_a||n===Ma||n===Sa||n===ba)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ha)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ua)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===da)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fa)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pa)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ma)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ga)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xa)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===va)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ya)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_a)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ma)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sa)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ba)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Aa||n===wa||n===Ea)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Aa)return a===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ta||n===Ra||n===Cs||n===Ca)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ta)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ig=`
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

}`,fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ms(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:ng,fragmentShader:ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pl=class extends Mn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,m=null,f=null,g=null,x=null,b=typeof XRWebGLBinding<"u",p=new fl,u={},v=t.getContextAttributes(),E=null,A=null,T=[],y=[],h=new Ue,S=null,I=null,R=new St;R.viewport=new it;let N=new St;N.viewport=new it;let U=[R,N],L=new Wr,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=T[J];return fe===void 0&&(fe=new Ui,T[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=T[J];return fe===void 0&&(fe=new Ui,T[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=T[J];return fe===void 0&&(fe=new Ui,T[J]=fe),fe.getHandSpace()};function Z(J){let fe=y.indexOf(J.inputSource);if(fe===-1)return;let ye=T[fe];ye!==void 0&&(ye.update(J.inputSource,J.frame,c||a),ye.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Q);for(let J=0;J<T.length;J++){let fe=y[J];fe!==null&&(y[J]=null,T[J].disconnect(fe))}O=null,H=null,p.reset();for(let J in u)delete u[J];if(e.setRenderTarget(E),g=null,f=null,m=null,s=null,A=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(h.width,h.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return m===null&&b&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(h),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,we=null,pe=null;v.depth&&(pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=v.stencil?wn:_n,we=v.stencil?pi:dn);let De={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(De),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),A=new Vt(f.textureWidth,f.textureHeight,{format:pn,type:Ht,depthTexture:new Fn(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ye={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),A=new Vt(g.framebufferWidth,g.framebufferHeight,{format:pn,type:Ht,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(J){for(let fe=0;fe<J.removed.length;fe++){let ye=J.removed[fe],we=y.indexOf(ye);we>=0&&(y[we]=null,T[we].disconnect(ye))}for(let fe=0;fe<J.added.length;fe++){let ye=J.added[fe],we=y.indexOf(ye);if(we===-1){for(let De=0;De<T.length;De++)if(De>=y.length){y.push(ye),we=De;break}else if(y[De]===null){y[De]=ye,we=De;break}if(we===-1)break}let pe=T[we];pe&&pe.connect(ye)}}function W(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let fe=J.near,ye=J.far;p.texture!==null&&(p.depthNear>0&&(fe=p.depthNear),p.depthFar>0&&(ye=p.depthFar)),L.near=N.near=R.near=fe,L.far=N.far=R.far=ye,(O!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,H=L.far),L.layers.mask=J.layers.mask|6,R.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let we=J.parent,pe=L.cameras;W(L,we);for(let De=0;De<pe.length;De++)W(pe[De],we);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),j(J,L,we)};function j(J,fe,ye){ye===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(ye.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=br*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(J){return u[J]};let ge=null;function xe(J,fe){if(d=fe.getViewerPose(c||a),x=fe,d!==null){let ye=d.views;g!==null&&(e.setRenderTargetFramebuffer(A,g.framebuffer),e.setRenderTarget(A));let we=!1;ye.length!==L.cameras.length&&(L.cameras.length=0,we=!0);for(let Ee=0;Ee<ye.length;Ee++){let Qe=ye[Ee],st=null;if(g!==null)st=g.getViewport(Qe);else{let At=m.getViewSubImage(f,Qe);st=At.viewport,Ee===0&&(e.setRenderTargetTextures(A,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(A))}let He=U[Ee];He===void 0&&(He=new St,He.layers.enable(Ee),He.viewport=new it,U[Ee]=He),He.matrix.fromArray(Qe.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Qe.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(st.x,st.y,st.width,st.height),Ee===0&&(L.matrix.copy(He.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),we===!0&&L.cameras.push(He)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){m=n.getBinding();let Ee=m.getDepthInformation(ye[0]);Ee&&Ee.isValid&&Ee.texture&&p.init(Ee,s.renderState)}if(pe&&pe.includes("camera-access")&&b){e.state.unbindTexture(),m=n.getBinding();for(let Ee=0;Ee<ye.length;Ee++){let Qe=ye[Ee].camera;if(Qe){let st=u[Qe];st||(st=new ms,u[Qe]=st);let He=m.getCameraImage(Qe);st.sourceTexture=He}}}}for(let ye=0;ye<T.length;ye++){let we=y[ye],pe=T[ye];we!==null&&pe!==void 0&&pe.update(we,fe,c||a)}ge&&ge(J,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),x=null}let Ve=new fh;Ve.setAnimationLoop(xe),this.setAnimationLoop=function(J){ge=J},this.dispose=function(){}}},sg=new je,bh=new Le;bh.set(-1,0,0,0,1,0,0,0,1);function rg(i,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,Jo(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,v,E,A){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(p,u):u.isMeshLambertMaterial?(r(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(p,u),m(p,u)):u.isMeshPhongMaterial?(r(p,u),d(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&g(p,u,A)):u.isMeshMatcapMaterial?(r(p,u),x(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),b(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,v,E):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Ft&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Ft&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let v=e.get(u),E=v.envMap,A=v.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(sg.makeRotationFromEuler(A)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bh),p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,v,E){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*v,p.scale.value=E*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function d(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function m(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function g(p,u,v){p.ior.value=u.ior,u.diffuseRoughness>0&&(p.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ft&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.retroreflectivity>0&&(p.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,u){u.matcap&&(p.matcap.value=u.matcap)}function b(p,u){let v=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ag(i,e,t,n){let s={},r={};function a(v,E){let A=E.program;n.uniformBlockBinding(v,A,s[v.id])}function o(v,E){let A=s[v.id];A===void 0&&(x(v),A=l(v),s[v.id]=A,v.addEventListener("dispose",p));let T=E.program;n.updateUBOMapping(v,T);let y=e.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let E=i.createBuffer(),A=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],A=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let y=0,h=A.length;y<h;y++){let S=A[y];if(Array.isArray(S))for(let I=0,R=S.length;I<R;I++)d(S[I],y,I,T);else d(S,y,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,E,A,T){if(f(v,E,A,T)===!0){let y=v.__offset,h=v.value;if(Array.isArray(h)){let S=0;for(let I=0;I<h.length;I++){let R=h[I],N=b(R,!0);m(R,v.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else m(h,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function m(v,E,A){typeof v=="number"||typeof v=="boolean"?E[A]=v:v.isMatrix3?(E[A]=v.elements[0],E[A+1]=v.elements[1],E[A+2]=v.elements[2],E[A+3]=0,E[A+4]=v.elements[3],E[A+5]=v.elements[4],E[A+6]=v.elements[5],E[A+7]=0,E[A+8]=v.elements[6],E[A+9]=v.elements[7],E[A+10]=v.elements[8],E[A+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-A),A):v.toArray(E,A)}function f(v,E,A,T){let y=v.value,h=E+"_"+A;if(Array.isArray(y)){T[h]===void 0&&(T[h]=[]);let S=T[h],I=!1;for(let R=0;R<y.length;R++)g(y[R],S,R)===!0&&(I=!0);return I}return g(y,T,h)}function g(v,E,A){if(E[A]===void 0)return typeof v=="number"||typeof v=="boolean"?E[A]=v:ArrayBuffer.isView(v)?E[A]=v.slice():E[A]=v.clone(),!0;{let T=E[A];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return E[A]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function x(v){let E=v.uniforms,A=0,T=16;for(let h=0,S=E.length;h<S;h++){let I=Array.isArray(E[h])?E[h]:[E[h]];for(let R=0,N=I.length;R<N;R++){let U=I[R],L=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(E[h])||Array.isArray(U.value),H=A;for(let V=0,Q=L.length;V<Q;V++){let W=L[V],j=b(W,O),ge=A%T,xe=ge%j.boundary,Ve=ge+xe;A+=xe,Ve!==0&&T-Ve<j.storage&&(A+=T-Ve),V===0&&(H=A),A+=j.storage}let Z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Z((A-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let y=A%T;return y>0&&(A+=T-y),v.__size=A,v.__cache={},this}function b(v,E){let A={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(A.boundary=4,A.storage=4):v.isVector2?(A.boundary=8,A.storage=8):v.isVector3||v.isColor?(A.boundary=16,A.storage=12):v.isVector4?(A.boundary=16,A.storage=16):v.isMatrix3?(A.boundary=16,A.storage=48):v.isMatrix4?(A.boundary=16,A.storage=64):v.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(A.boundary=16,A.storage=v.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function p(v){let E=v.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function u(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:u}}var og=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),En=null;function lg(){return En===null&&(En=new cs(og,16,16,ti,fn),En.name="DFG_LUT",En.minFilter=Et,En.magFilter=Et,En.wrapS=vn,En.wrapT=vn,En.generateMipmaps=!1,En.needsUpdate=!0),En}var Fa=class{constructor(e={}){let{canvas:t=Bc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:g=Ht}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let b=g,p=new Set([$r,jr,Qr]),u=new Set([Ht,dn,Vi,pi,Zr,Jr]),v=new Uint32Array(4),E=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,y=null,h=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,U=null,L=null,O=null,H=null;this._outputColorSpace=Gt;let Z=0,V=0,Q=null,W=-1,j=null,ge=new it,xe=new it,Ve=null,J=new qe(0),fe=0,ye=t.width,we=t.height,pe=1,De=null,ft=null,Ee=new it(0,0,ye,we),Qe=new it(0,0,ye,we),st=!1,He=new hi,At=new Rr,ht=!1,Xt=!1,rt=new je,tn=new F,wt=new it,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function Yt(){return Q===null?pe:1}let D=n;function Zt(M,P){return t.getContext(M,P)}let at,ot,re,gt,Te,Ne,w,_,B,$,K,ie,ae,q,Y,se,ve,C,X,ee,ne,ce,he;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ue,!1),D===null){let P="webgl2";if(D=Zt(P,M),D===null)throw Zt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(M){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ce("WebGLRenderer: "+M.message),M}function Re(){at=new yp(D),at.init(),ne=new tg(D,at),ot=new lp(D,at,e,ne),re=new $m(D,at),ot.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),L=D.createFramebuffer(),O=D.createFramebuffer(),H=D.createFramebuffer(),gt=new Sp(D),Te=new zm,Ne=new eg(D,at,re,Te,ot,ne,gt),w=new vp(R),_=new _u(D),ce=new ap(D,_),B=new _p(D,_,gt,ce),$=new Ap(D,B,_,ce,gt),C=new bp(D,ot,Ne),Y=new cp(Te),K=new Bm(R,w,at,ot,ce,Y),ie=new rg(R,Te),ae=new Vm,q=new Ym(at),ve=new rp(R,w,re,$,x,l),se=new jm(R,$,ot),he=new ag(D,gt,ot,re),X=new op(D,at,gt),ee=new Mp(D,at,gt),gt.programs=K.programs,R.capabilities=ot,R.extensions=at,R.properties=Te,R.renderLists=ae,R.shadowMap=se,R.state=re,R.info=gt}b!==Ht&&(I=new Ep(b,t.width,t.height,o,s,r));let te=new pl(R,D);this.xr=te,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let M=at.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=at.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(M){M===void 0||M===pe||(pe=M,this.setSize(ye,we,!1))},this.getSize=function(M){return M.set(ye,we)},this.setSize=function(M,P,k=!0){if(te.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=M,we=P,t.width=Math.floor(M*pe),t.height=Math.floor(P*pe),k===!0&&(t.style.width=M+"px",t.style.height=P+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(ye*pe,we*pe).floor()},this.setDrawingBufferSize=function(M,P,k){ye=M,we=P,pe=k,t.width=Math.floor(M*k),t.height=Math.floor(P*k),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,M,P)},this.setEffects=function(M){if(b===Ht){Ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let P=0;P<M.length;P++)if(M[P].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ge)},this.getViewport=function(M){return M.copy(Ee)},this.setViewport=function(M,P,k,z){M.isVector4?Ee.set(M.x,M.y,M.z,M.w):Ee.set(M,P,k,z),re.viewport(ge.copy(Ee).multiplyScalar(Yt()).round())},this.getScissor=function(M){return M.copy(Qe)},this.setScissor=function(M,P,k,z){M.isVector4?Qe.set(M.x,M.y,M.z,M.w):Qe.set(M,P,k,z),re.scissor(xe.copy(Qe).multiplyScalar(Yt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(M){re.setScissorTest(st=M)},this.setOpaqueSort=function(M){De=M},this.setTransparentSort=function(M){ft=M},this.getClearColor=function(M){return M.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(M=!0,P=!0,k=!0){let z=0;if(M){let G=!1;if(Q!==null){let oe=Q.texture.format;G=p.has(oe)}if(G){let oe=Q.texture.type,_e=u.has(oe),le=ve.getClearColor(),me=ve.getClearAlpha(),Ae=le.r,Ie=le.g,We=le.b;_e?(v[0]=Ae,v[1]=Ie,v[2]=We,v[3]=me,D.clearBufferuiv(D.COLOR,0,v)):(E[0]=Ae,E[1]=Ie,E[2]=We,E[3]=me,D.clearBufferiv(D.COLOR,0,E))}else z|=D.COLOR_BUFFER_BIT}P&&(z|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&D.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),U=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),I!==null&&I.dispose(),ve.dispose(),ae.dispose(),q.dispose(),Ne.dispose(),Te.dispose(),w.dispose(),$.dispose(),B.dispose(),ce.dispose(),he.dispose(),K.dispose(),te.dispose(),te.removeEventListener("sessionstart",Ml),te.removeEventListener("sessionend",Sl),ni.stop()};function Oe(M){M.preventDefault(),Yo("WebGLRenderer: Context Lost."),N=!0}function be(){Yo("WebGLRenderer: Context Restored."),N=!1;let M=gt.autoReset,P=se.enabled,k=se.autoUpdate,z=se.needsUpdate,G=se.type;Re(),gt.autoReset=M,se.enabled=P,se.autoUpdate=k,se.needsUpdate=z,se.type=G}function ue(M){Ce("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Be(M){let P=M.target;P.removeEventListener("dispose",Be),pt(P)}function pt(M){nn(M),Te.remove(M)}function nn(M){let P=Te.get(M).programs;P!==void 0&&(P.forEach(function(k){K.releaseProgram(k)}),(M.isShaderMaterial||M.isNodeMaterial)&&K.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,k,z,G,oe){P===null&&(P=Ot);let _e=G.isMesh&&G.matrixWorld.determinantAffine()<0,le=Ih(M,P,k,z,G);re.setMaterial(z,_e);let me=k.index,Ae=1;if(z.wireframe===!0){if(me=B.getWireframeAttribute(k),me===void 0)return;Ae=2}let Ie=k.drawRange,We=k.attributes.position,Se=Ie.start*Ae,Ge=(Ie.start+Ie.count)*Ae;oe!==null&&(Se=Math.max(Se,oe.start*Ae),Ge=Math.min(Ge,(oe.start+oe.count)*Ae)),me!==null?(Se=Math.max(Se,0),Ge=Math.min(Ge,me.count)):We!=null&&(Se=Math.max(Se,0),Ge=Math.min(Ge,We.count));let ut=Ge-Se;if(ut<0||ut===1/0)return;ce.setup(G,z,le,k,me);let et,$e=X;if(me!==null&&(et=_.get(me),$e=ee,$e.setIndex(et)),G.isMesh)z.wireframe===!0?(re.setLineWidth(z.wireframeLinewidth*Yt()),$e.setMode(D.LINES)):$e.setMode(D.TRIANGLES);else if(G.isLine){let Rt=z.linewidth;Rt===void 0&&(Rt=1),re.setLineWidth(Rt*Yt()),G.isLineSegments?$e.setMode(D.LINES):G.isLineLoop?$e.setMode(D.LINE_LOOP):$e.setMode(D.LINE_STRIP)}else G.isPoints?$e.setMode(D.POINTS):G.isSprite&&$e.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(at.get("WEBGL_multi_draw"))$e.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Rt=G._multiDrawStarts,Me=G._multiDrawCounts,Dt=G._multiDrawCount,Je=me?_.get(me).bytesPerElement:1,ii=Te.get(z).currentProgram.getUniforms();for(let Ct=0;Ct<Dt;Ct++)ii.setValue(D,"_gl_DrawID",Ct),$e.render(Rt[Ct]/Je,Me[Ct])}else if(G.isInstancedMesh)$e.renderInstances(Se,ut,G.count);else if(k.isInstancedBufferGeometry){let Rt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Me=Math.min(k.instanceCount,Rt);$e.renderInstances(Se,ut,Me)}else $e.render(Se,ut)};function _l(M,P,k,z){U!==null&&M.isNodeMaterial&&U.setObject(z,M),ht===!0&&Y.setState(M,k,!1),M.transparent===!0&&M.side===Tt&&M.forceSinglePass===!1?(M.side=Ft,M.needsUpdate=!0,qi(M,P,z),M.side=$n,M.needsUpdate=!0,qi(M,P,z),M.side=Tt):qi(M,P,z)}this.compile=function(M,P,k=null){k===null&&(k=M),U!==null&&U.renderStart(M,P,k),y=q.get(k),y.init(P),S.push(y),k.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),M!==k&&M.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),y.setupLights(),U!==null&&U.updateLights(y.state.lightsArray),Xt=this.localClippingEnabled,ht=Y.init(this.clippingPlanes,Xt),ht===!0&&Y.setGlobalState(this.clippingPlanes,P),U!==null&&se.render(y.state.shadowsArray,k,P);let z=new Set;return M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let oe=G.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){let le=oe[_e];_l(le,k,P,G),z.add(le)}else _l(oe,k,P,G),z.add(oe)}),y=S.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(M,P,k=null){let z=this.compile(M,P,k);return new Promise(G=>{function oe(){if(z.forEach(function(_e){let me=Te.get(_e).currentProgram;(me===void 0||me.isReady())&&z.delete(_e)}),z.size===0){G(M);return}setTimeout(oe,10)}at.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ka=null;function Rh(M){ka&&ka(M)}function Ml(){ni.stop()}function Sl(){ni.start()}let ni=new fh;ni.setAnimationLoop(Rh),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(M){ka=M,te.setAnimationLoop(M),M===null?ni.stop():ni.start()},te.addEventListener("sessionstart",Ml),te.addEventListener("sessionend",Sl),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){Ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(M,P);let k=te.enabled===!0&&te.isPresenting===!0,z=I!==null&&(Q===null||k)&&I.begin(R,Q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(P),P=te.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,P,Q),y=q.get(M,S.length),y.init(P),y.state.textureUnits=Ne.getTextureUnits(),S.push(y),rt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?At.setFromArrayCamera(P):He.setFromProjectionMatrix(rt,Kt,P.reversedDepth),Xt=this.localClippingEnabled,ht=Y.init(this.clippingPlanes,Xt),T=ae.get(M,h.length),T.init(),h.push(T),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let _e=R.xr.getDepthSensingMesh();_e!==null&&Ha(_e,P,-1/0,R.sortObjects)}Ha(M,P,0,R.sortObjects),T.finish(),U!==null&&U.updateLights(y.state.lightsArray),R.sortObjects===!0&&T.sort(De,ft),qt=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,qt&&ve.addToRenderList(T,M),this.info.autoReset===!0&&this.info.reset(),ht===!0&&Y.beginShadows();let G=y.state.shadowsArray;if(se.render(G,M,P),ht===!0&&Y.endShadows(),(z&&I.hasRenderPass())===!1){let _e=T.opaque,le=T.transmissive;if(y.setupLights(),P.isArrayCamera){let me=P.cameras;if(le.length>0)for(let Ae=0,Ie=me.length;Ae<Ie;Ae++){let We=me[Ae];Al(_e,le,M,We)}qt&&ve.render(M);for(let Ae=0,Ie=me.length;Ae<Ie;Ae++){let We=me[Ae];bl(T,M,We,We.viewport)}}else le.length>0&&Al(_e,le,M,P),qt&&ve.render(M),bl(T,M,P)}Q!==null&&V===0&&(Ne.updateMultisampleRenderTarget(Q),Ne.updateRenderTargetMipmap(Q)),z&&I.end(R),M.isScene===!0&&M.onAfterRender(R,M,P),ce.resetDefaultState(),W=-1,j=null,S.pop(),S.length>0?(y=S[S.length-1],Ne.setTextureUnits(y.state.textureUnits),ht===!0&&Y.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,h.pop(),h.length>0?T=h[h.length-1]:T=null,U!==null&&U.renderEnd()};function Ha(M,P,k,z){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)k=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)y.pushLight(M),M.castShadow&&y.pushShadow(M);else if(M.isSprite){let _e=P.isArrayCamera?At:He;if(!M.frustumCulled||M.intersectsFrustum(_e)){z&&wt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(rt);let le=$.update(M),me=M.material;me.visible&&T.push(M,le,me,k,wt.z,null,P)}}else if(M.isMesh||M.isLine||M.isPoints){let _e=P.isArrayCamera?At:He;if(!M.frustumCulled||M.intersectsFrustum(_e)){let le=$.update(M),me=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),wt.copy(M.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),wt.copy(le.boundingSphere.center)),wt.applyMatrix4(M.matrixWorld).applyMatrix4(rt)),Array.isArray(me)){let Ae=le.groups;for(let Ie=0,We=Ae.length;Ie<We;Ie++){let Se=Ae[Ie],Ge=me[Se.materialIndex];Ge&&Ge.visible&&T.push(M,le,Ge,k,wt.z,Se,P)}}else me.visible&&T.push(M,le,me,k,wt.z,null,P)}}}let oe=M.children;for(let _e=0,le=oe.length;_e<le;_e++)Ha(oe[_e],P,k,z)}function bl(M,P,k,z){let{opaque:G,transmissive:oe,transparent:_e}=M;y.setupLightsView(k),ht===!0&&Y.setGlobalState(R.clippingPlanes,k),z&&re.viewport(ge.copy(z)),G.length>0&&Us(G,P,k),oe.length>0&&Us(oe,P,k),_e.length>0&&Us(_e,P,k),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Al(M,P,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[z.id]===void 0){let Se=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[z.id]=new Vt(1,1,{generateMipmaps:!0,type:Se?fn:Ht,minFilter:fi,samples:Math.max(4,ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let oe=y.state.transmissionRenderTarget[z.id],_e=z.viewport||ge;oe.setSize(_e.z*R.transmissionResolutionScale,_e.w*R.transmissionResolutionScale);let le=R.getRenderTarget(),me=R.getActiveCubeFace(),Ae=R.getActiveMipmapLevel();R.setRenderTarget(oe),R.getClearColor(J),fe=R.getClearAlpha(),fe<1&&R.setClearColor(16777215,.5),R.clear(),qt&&ve.render(k);let Ie=R.toneMapping;R.toneMapping=An;let We=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),y.setupLightsView(z),ht===!0&&Y.setGlobalState(R.clippingPlanes,z),Us(M,k,z),Ne.updateMultisampleRenderTarget(oe),Ne.updateRenderTargetMipmap(oe),at.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ge=0,ut=P.length;Ge<ut;Ge++){let et=P[Ge],{object:$e,geometry:Rt,material:Me,group:Dt}=et;if(Me.side===Tt&&$e.layers.test(z.layers)){let Je=Me.side;Me.side=Ft,Me.needsUpdate=!0,wl($e,k,z,Rt,Me,Dt),Me.side=Je,Me.needsUpdate=!0,Se=!0}}Se===!0&&(Ne.updateMultisampleRenderTarget(oe),Ne.updateRenderTargetMipmap(oe))}R.setRenderTarget(le,me,Ae),R.setClearColor(J,fe),We!==void 0&&(z.viewport=We),R.toneMapping=Ie}function Us(M,P,k){let z=P.isScene===!0?P.overrideMaterial:null;for(let G=0,oe=M.length;G<oe;G++){let _e=M[G],{object:le,geometry:me,group:Ae}=_e,Ie=_e.material;Ie.allowOverride===!0&&z!==null&&(Ie=z),le.layers.test(k.layers)&&wl(le,P,k,me,Ie,Ae)}}function wl(M,P,k,z,G,oe){U!==null&&G.isNodeMaterial&&U.setObject(M,G),M.onBeforeRender(R,P,k,z,G,oe),M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(R,P,k,z,M,oe),G.transparent===!0&&G.side===Tt&&G.forceSinglePass===!1?(G.side=Ft,G.needsUpdate=!0,R.renderBufferDirect(k,P,z,G,M,oe),G.side=$n,G.needsUpdate=!0,R.renderBufferDirect(k,P,z,G,M,oe),G.side=Tt):R.renderBufferDirect(k,P,z,G,M,oe),M.onAfterRender(R,P,k,z,G,oe)}function El(M){let P=0;for(let k of M)k.texture!==null&&P++;return P}function qi(M,P,k){P.isScene!==!0&&(P=Ot);let z=Te.get(M),G=y.state.lights,oe=y.state.shadowsArray,_e=G.state.version,le=K.getParameters(M,G.state,oe,P,k,y.state.lightProbeGridArray),me=K.getProgramCacheKey(le),Ae=z.programs;z.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,z.fog=P.fog;let Ie=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;z.envMap=w.get(M.envMap||z.environment,Ie),z.envMapRotation=z.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,Ae===void 0&&(M.addEventListener("dispose",Be),Ae=new Map,z.programs=Ae,z.programVariants=new Map);let We=Ae.get(me);if(We!==void 0){if(z.currentProgram===We&&z.lightsStateVersion===_e)return Rl(M,le),We}else le.uniforms=K.getUniforms(M),U!==null&&M.isNodeMaterial&&U.build(M,k,le),M.onBeforeCompile(le,R),We=K.acquireProgram(le,me),Ae.set(me,We),z.uniforms=le.uniforms;let Se=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Se.clippingPlanes=Y.uniform),Rl(M,le),z.needsLights=Lh(M),z.lightsStateVersion=_e,z.needsLights&&(Se.ambientLightColor.value=G.state.ambient,Se.sunLights.value=G.state.sun,Se.sunLightShadows.value=G.state.sunShadow,Se.directionalLights.value=G.state.directional,Se.directionalLightShadows.value=G.state.directionalShadow,Se.spotLights.value=G.state.spot,Se.spotLightShadows.value=G.state.spotShadow,Se.rectAreaLights.value=G.state.rectArea,Se.ltc_1.value=G.state.rectAreaLTC1,Se.ltc_2.value=G.state.rectAreaLTC2,Se.pointLights.value=G.state.point,Se.pointLightShadows.value=G.state.pointShadow,Se.hemisphereLights.value=G.state.hemi,Se.sunShadowMatrix.value=G.state.sunShadowMatrix,Se.sunShadowCascade.value=G.state.sunShadowCascade,Se.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Se.spotLightMatrix.value=G.state.spotLightMatrix,Se.spotLightMap.value=G.state.spotLightMap,Se.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=El(y.state.lightProbeGridArray),z.currentProgram=We,z.uniformsList=null,We}function Ch(M,P,k,z,G){let oe=Te.get(M),_e=oe.currentProgram.id+","+z+","+G,le=oe.programVariants.get(_e);return le===void 0?(le=qi(M,P,k),oe.programVariants.set(_e,le)):(oe.currentProgram=le,oe.uniformsList=null,oe.outputColorSpace=z,oe.toneMapping=G),le}function Tl(M){if(M.uniformsList===null){let P=M.currentProgram.getUniforms();M.uniformsList=ki.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function Rl(M,P){let k=Te.get(M);k.outputColorSpace=P.outputColorSpace,k.batching=P.batching,k.batchingColor=P.batchingColor,k.instancing=P.instancing,k.instancingColor=P.instancingColor,k.instancingMorph=P.instancingMorph,k.skinning=P.skinning,k.morphTargets=P.morphTargets,k.morphNormals=P.morphNormals,k.morphColors=P.morphColors,k.morphTargetsCount=P.morphTargetsCount,k.numClippingPlanes=P.numClippingPlanes,k.numIntersection=P.numClipIntersection,k.vertexAlphas=P.vertexAlphas,k.vertexTangents=P.vertexTangents,k.toneMapping=P.toneMapping}function Ih(M,P,k,z,G){P.isScene!==!0&&(P=Ot),Ne.resetTextureUnits();let oe=P.fog,_e=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?P.environment:null,le=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Xe.workingColorSpace,me=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ae=w.get(z.envMap||_e,me),Ie=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,We=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Se=!!k.morphAttributes.position,Ge=!!k.morphAttributes.normal,ut=!!k.morphAttributes.color,et=An;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(et=R.toneMapping);let $e=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Rt=$e!==void 0?$e.length:0,Me=Te.get(z),Dt=y.state.lights;if(ht===!0&&(Xt===!0||M!==j)){let tt=M===j&&z.id===W;Y.setState(z,M,tt)}let Je=!1,ii=!1;z.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==Dt.state.version||G.isBatchedMesh&&Me.batching===!1||!G.isBatchedMesh&&Me.batching===!0||G.isBatchedMesh&&Me.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Me.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Me.instancing===!1||!G.isInstancedMesh&&Me.instancing===!0||G.isSkinnedMesh&&Me.skinning===!1||!G.isSkinnedMesh&&Me.skinning===!0||G.isInstancedMesh&&Me.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Me.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Me.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Me.instancingMorph===!1&&G.morphTexture!==null||Me.envMap!==Ae||z.fog===!0&&Me.fog!==oe||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==Y.numPlanes||Me.numIntersection!==Y.numIntersection)||Me.vertexAlphas!==Ie||Me.vertexTangents!==We||Me.morphTargets!==Se||Me.morphNormals!==Ge||Me.morphColors!==ut||Me.morphTargetsCount!==Rt||Me.numLightProbeGrids!==El(y.state.lightProbeGridArray)?Je=!0:(Me.outputColorSpace!==le||Me.toneMapping!==et)&&(ii=!0):(Je=!0,Me.__version=z.version);let Ct=Me.currentProgram;(Je===!0||ii===!0)&&(Ct=ii===!0?Ch(z,P,G,le,et):qi(z,P,G),U&&z.isNodeMaterial&&U.onUpdateProgram(z,Ct,Me));let Fs=!1,kn=!1,si=!1,Ye=Ct.getUniforms(),Mt=Me.uniforms;if(re.useProgram(Ct.program)&&(Fs=!0,kn=!0,si=!0),z.id!==W&&(W=z.id,kn=!0),Fs||j!==M){re.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Ye.setValue(D,"projectionMatrix",M.projectionMatrix),Ye.setValue(D,"viewMatrix",M.matrixWorldInverse);let xt=Ye.map.cameraPosition;xt!==void 0&&xt.setValue(D,tn.setFromMatrixPosition(M.matrixWorld)),ot.logarithmicDepthBuffer&&Ye.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Ye.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),j!==M&&(j=M,kn=!0,si=!0)}if(Me.needsLights&&(Dt.state.sunShadowMap.length>0&&Ye.setValue(D,"sunShadowMap",Dt.state.sunShadowMap,Ne),Dt.state.directionalShadowMap.length>0&&Ye.setValue(D,"directionalShadowMap",Dt.state.directionalShadowMap,Ne),Dt.state.spotShadowMap.length>0&&Ye.setValue(D,"spotShadowMap",Dt.state.spotShadowMap,Ne),Dt.state.pointShadowMap.length>0&&Ye.setValue(D,"pointShadowMap",Dt.state.pointShadowMap,Ne)),G.isSkinnedMesh){Ye.setOptional(D,G,"bindMatrix"),Ye.setOptional(D,G,"bindMatrixInverse");let tt=G.skeleton;tt&&(tt.boneTexture===null&&tt.computeBoneTexture(),Ye.setValue(D,"boneTexture",tt.boneTexture,Ne))}G.isBatchedMesh&&(Ye.setOptional(D,G,"batchingTexture"),Ye.setValue(D,"batchingTexture",G._matricesTexture,Ne),Ye.setOptional(D,G,"batchingIdTexture"),Ye.setValue(D,"batchingIdTexture",G._indirectTexture,Ne),Ye.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&Ye.setValue(D,"batchingColorTexture",G._colorsTexture,Ne));let sn=k.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&C.update(G,k,Ct),(kn||Me.receiveShadow!==G.receiveShadow)&&(Me.receiveShadow=G.receiveShadow,Ye.setValue(D,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&P.environment!==null&&(Mt.envMapIntensity.value=P.environmentIntensity),Mt.dfgLUT!==void 0&&(Mt.dfgLUT.value=lg()),kn){if(Ye.setValue(D,"toneMappingExposure",R.toneMappingExposure),Me.needsLights&&Ph(Mt,si),oe&&z.fog===!0&&ie.refreshFogUniforms(Mt,oe),ie.refreshMaterialUniforms(Mt,z,pe,we,y.state.transmissionRenderTarget[M.id]),Me.needsLights&&Me.numLightProbeGrids>0){let tt=A,xt=0;for(let mn of y.state.lightProbeGridArray)mn.texture!==null&&(tt.textures[xt]=mn.texture,tt.min[xt]=mn.boundingBox.min,tt.max[xt]=mn.boundingBox.max,tt.resolution[xt]=mn.resolution,tt.intensity[xt]=mn.intensity,xt++);for(let mn in tt)tt[mn].length=xt;Mt.probesSH.value=tt.textures,Mt.probesMin.value=tt.min,Mt.probesMax.value=tt.max,Mt.probesResolution.value=tt.resolution,Mt.probesIntensity.value=tt.intensity}ki.upload(D,Tl(Me),Mt,Ne)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ki.upload(D,Tl(Me),Mt,Ne),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Ye.setValue(D,"center",G.center),Ye.setValue(D,"modelViewMatrix",G.modelViewMatrix),Ye.setValue(D,"normalMatrix",G.normalMatrix),Ye.setValue(D,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let tt=z.uniformsGroups;for(let xt=0,mn=tt.length;xt<mn;xt++){let Il=tt[xt];he.update(Il,Ct),he.bind(Il,Ct)}}return Ct}function Ph(M,P){M.ambientLightColor.needsUpdate=P,M.sunLights.needsUpdate=P,M.sunLightShadows.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function Lh(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(M,P,k){let z=Te.get(M);z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Te.get(M.texture).__webglTexture=P,Te.get(M.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:k,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,P){let k=Te.get(M);k.__webglFramebuffer=P,k.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(M,P=0,k=0){Q=M,Z=P,V=k;let z=null,G=!1,oe=!1;if(M){let le=Te.get(M);if(le.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(D.FRAMEBUFFER,le.__webglFramebuffer),ge.copy(M.viewport),xe.copy(M.scissor),Ve=M.scissorTest,re.viewport(ge),re.scissor(xe),re.setScissorTest(Ve),W=-1;return}else if(le.__webglFramebuffer===void 0)Ne.setupRenderTarget(M);else if(le.__hasExternalTextures)Ne.rebindTextures(M,Te.get(M.texture).__webglTexture,Te.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ie=M.depthTexture;if(le.__boundDepthTexture!==Ie){if(Ie!==null&&Te.has(Ie)&&(M.width!==Ie.image.width||M.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(M)}}let me=M.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(oe=!0);let Ae=Te.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ae[P])?z=Ae[P][k]:z=Ae[P],G=!0):M.samples>0&&Ne.useMultisampledRTT(M)===!1?z=Te.get(M).__webglMultisampledFramebuffer:Array.isArray(Ae)?z=Ae[k]:z=Ae,ge.copy(M.viewport),xe.copy(M.scissor),Ve=M.scissorTest}else ge.copy(Ee).multiplyScalar(pe).round(),xe.copy(Qe).multiplyScalar(pe).round(),Ve=st;if(k!==0&&(z=L),re.bindFramebuffer(D.FRAMEBUFFER,z)&&re.drawBuffers(M,z),re.viewport(ge),re.scissor(xe),re.setScissorTest(Ve),G){let le=Te.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,le.__webglTexture,k)}else if(oe){let le=P;for(let me=0;me<M.textures.length;me++){let Ae=Te.get(M.textures[me]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+me,Ae.__webglTexture,k,le)}}else if(M!==null&&k!==0){let le=Te.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,le.__webglTexture,k)}W=-1};function Cl(M){let P=Te.get(M);return(P.__readFormat!==M.format||P.__readType!==M.type)&&(P.__readFormat=M.format,P.__readType=M.type,P.__formatReadable=ot.textureFormatReadable(M.format),P.__typeReadable=ot.textureTypeReadable(M.type)),P}this.readRenderTargetPixels=function(M,P,k,z,G,oe,_e,le=0){if(!(M&&M.isWebGLRenderTarget)){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Te.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&_e!==void 0&&(me=me[_e]),Array.isArray(me)&&(me=me[0]),me){let Ae=re.getBoundFramebuffer(D.READ_FRAMEBUFFER);re.bindFramebuffer(D.READ_FRAMEBUFFER,me);try{let Ie=M.textures[le],We=Ie.format,Se=Ie.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+le);let Ge=Cl(Ie);if(Ge.__formatReadable===!1){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-z&&k>=0&&k<=M.height-G&&D.readPixels(P,k,z,G,ne.convert(We),ne.convert(Se),oe)}finally{re.bindFramebuffer(D.READ_FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(M,P,k,z,G,oe,_e,le=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Te.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&_e!==void 0&&(me=me[_e]),Array.isArray(me)&&(me=me[0]),me)if(P>=0&&P<=M.width-z&&k>=0&&k<=M.height-G){let Ae=re.getBoundFramebuffer(D.READ_FRAMEBUFFER);re.bindFramebuffer(D.READ_FRAMEBUFFER,me);let Ie=M.textures[le],We=Ie.format,Se=Ie.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+le);let Ge=Cl(Ie);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ut),D.bufferData(D.PIXEL_PACK_BUFFER,oe.byteLength,D.STREAM_READ),D.readPixels(P,k,z,G,ne.convert(We),ne.convert(Se),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(D.READ_FRAMEBUFFER,Ae);let et=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Gc(D,et,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ut),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,oe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ut),D.deleteSync(et),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,P=null,k=0){let z=Math.pow(2,-k),G=Math.floor(M.image.width*z),oe=Math.floor(M.image.height*z),_e=P!==null?P.x:0,le=P!==null?P.y:0;Ne.setTexture2D(M,0),re.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,k,0,0,_e,le,G,oe),re.unbindTexture()},this.copyTextureToTexture=function(M,P,k=null,z=null,G=0,oe=0){let _e,le,me,Ae,Ie,We,Se,Ge,ut,et=M.isCompressedTexture?M.mipmaps[oe]:M.image;if(k!==null)_e=k.max.x-k.min.x,le=k.max.y-k.min.y,me=k.isBox3?k.max.z-k.min.z:1,Ae=k.min.x,Ie=k.min.y,We=k.isBox3?k.min.z:0;else{let Ye=Math.pow(2,-G);_e=Math.floor(M.width*Ye),le=Math.floor(M.height*Ye),M.isDataArrayTexture?me=et.depth:M.isData3DTexture?me=Math.floor(et.depth*Ye):me=1,Ae=0,Ie=0,We=0}z!==null?(Se=z.x,Ge=z.y,ut=z.z):(Se=0,Ge=0,ut=0);let $e=ne.convert(P.format),Rt=ne.convert(P.type),Me;P.isData3DTexture?(Ne.setTexture3D(P,0),Me=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ne.setTexture2DArray(P,0),Me=D.TEXTURE_2D_ARRAY):(Ne.setTexture2D(P,0),Me=D.TEXTURE_2D),re.activeTexture(D.TEXTURE0),re.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),re.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),re.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let Dt=re.getParameter(D.UNPACK_ROW_LENGTH),Je=re.getParameter(D.UNPACK_IMAGE_HEIGHT),ii=re.getParameter(D.UNPACK_SKIP_PIXELS),Ct=re.getParameter(D.UNPACK_SKIP_ROWS),Fs=re.getParameter(D.UNPACK_SKIP_IMAGES);re.pixelStorei(D.UNPACK_ROW_LENGTH,et.width),re.pixelStorei(D.UNPACK_IMAGE_HEIGHT,et.height),re.pixelStorei(D.UNPACK_SKIP_PIXELS,Ae),re.pixelStorei(D.UNPACK_SKIP_ROWS,Ie),re.pixelStorei(D.UNPACK_SKIP_IMAGES,We);let kn=M.isDataArrayTexture||M.isData3DTexture,si=P.isDataArrayTexture||P.isData3DTexture;if(M.isDepthTexture){let Ye=Te.get(M),Mt=Te.get(P),sn=Te.get(Ye.__renderTarget),tt=Te.get(Mt.__renderTarget);re.bindFramebuffer(D.READ_FRAMEBUFFER,sn.__webglFramebuffer),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let xt=0;xt<me;xt++)kn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Te.get(M).__webglTexture,G,We+xt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Te.get(P).__webglTexture,oe,ut+xt)),D.blitFramebuffer(Ae,Ie,Ae+_e,Ie+le,Se,Ge,Se+_e,Ge+le,D.DEPTH_BUFFER_BIT,D.NEAREST);re.bindFramebuffer(D.READ_FRAMEBUFFER,null),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||M.isRenderTargetTexture||Te.has(M)){let Ye=Te.get(M),Mt=Te.get(P);re.bindFramebuffer(D.READ_FRAMEBUFFER,O),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let sn=0;sn<me;sn++)kn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ye.__webglTexture,G,We+sn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ye.__webglTexture,G),si?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.__webglTexture,oe,ut+sn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Mt.__webglTexture,oe),G!==0?D.blitFramebuffer(Ae,Ie,Ae+_e,Ie+le,Se,Ge,Se+_e,Ge+le,D.COLOR_BUFFER_BIT,D.NEAREST):si?D.copyTexSubImage3D(Me,oe,Se,Ge,ut+sn,Ae,Ie,_e,le):D.copyTexSubImage2D(Me,oe,Se,Ge,Ae,Ie,_e,le);re.bindFramebuffer(D.READ_FRAMEBUFFER,null),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else si?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(Me,oe,Se,Ge,ut,_e,le,me,$e,Rt,et.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(Me,oe,Se,Ge,ut,et.width,et.height,me,$e,et.data):D.texSubImage3D(Me,oe,Se,Ge,ut,_e,le,me,$e,Rt,et):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,oe,Se,Ge,_e,le,$e,Rt,et.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,oe,Se,Ge,et.width,et.height,$e,et.data):D.texSubImage2D(D.TEXTURE_2D,oe,Se,Ge,_e,le,$e,Rt,et);re.pixelStorei(D.UNPACK_ROW_LENGTH,Dt),re.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Je),re.pixelStorei(D.UNPACK_SKIP_PIXELS,ii),re.pixelStorei(D.UNPACK_SKIP_ROWS,Ct),re.pixelStorei(D.UNPACK_SKIP_IMAGES,Fs),oe===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&D.generateMipmap(Me),re.unbindTexture()},this.initRenderTarget=function(M){Te.get(M).__webglFramebuffer===void 0&&Ne.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ne.setTextureCube(M,0):M.isData3DTexture?Ne.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ne.setTexture2DArray(M,0):Ne.setTexture2D(M,0),re.unbindTexture()},this.resetState=function(){Z=0,V=0,Q=null,re.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};var cg={kohaku:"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",ogon:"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",coin:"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"},gi=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}`,Fe=Math.sin,Rn=Math.cos,$t=Math.PI,Xi=$t*2,vl=(i,e,t)=>Math.min(t,Math.max(e,i)),Vn=(i,e,t)=>i+(e-i)*t,Ah=i=>i*i*(3-2*i),za=i=>{let e=i*9301+49297;return()=>(e=(e*9301+49297)%233280)/233280},en=i=>{let e=parseInt(i.slice(1),16);return new F((e>>16)/255,(e>>8&255)/255,(e&255)/255)},_t=(i,e,t,n)=>new jt({uniforms:i,vertexShader:e,fragmentShader:t,...n}),Gn="varying vec3 vW;varying vec2 vU;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",hg=i=>{let e=i%10;return e<4?Ah(e/4):1-Ah((e-4)/6)},ug=i=>Math.pow(Math.max(0,Fe(i*1.5)),4)+.5*Math.pow(Math.max(0,Fe(i*1.5+.7)),6),ml={};function yl(i){if(ml[i])return ml[i];let e=ml[i]=new Lt;e.flipY=!1,e.minFilter=Et,e.generateMipmaps=!1,e.colorSpace=Yn;let t=atob(cg[i]),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return e.wait=createImageBitmap(new Blob([n],{type:"image/webp"}),{premultiplyAlpha:"none"}).then(s=>{e.image=s,e.needsUpdate=!0,e.ok=1}).catch(()=>0),e}var wh=[.012,.0367,.0443,.0557,.0633,.0715,.0759,.0797,.0848,.0886,.0924,.0949,.0975,.0987,.0987,.0987,.0987,.0975,.0962,.0949,.0918,.0899,.0861,.0823,.0785,.0741,.0684,.0639,.0595,.0551,.05,.0462,.0411,.0367,.0329,.0278,.0234,.0184,.012,.0082,.003],gl=i=>{let e=vl(i,0,1)*40,t=Math.min(39,Math.floor(e));return Vn(wh[t],wh[t+1],e-t)},Eh="uniform float uPh,uAmp,uTurn;vec3 swim(vec3 p){float u=.5-p.x;p.z+=sin(uPh-u*5.6)*uAmp*(.16-.3*u+1.25*u*u)-uTurn*u*u*.5;return p;}";function Ds(i,e){let t=new Ut,n=yl(i),s={uPh:{value:0},uAmp:{value:.1},uTurn:{value:0},uT:{value:n},uL:{value:e.light||new F(.3,.9,.3).normalize()},uAmb:{value:e.amb||.5},uTint:{value:e.tint||new F(1,1,1)},uFog:{value:e.fog||new F(.2,.06,.04)},uDeep:{value:e.deep||0},uRim:{value:e.rim||new F(1,.85,.6)}},r=44,a=18,o=[],l=[],c=[],d=[];for(let p=0;p<=r;p++){let u=p/r,v=Math.max(.002,gl(u)),E=v*(.92+.12*Fe(u*$t)),A=(gl(u+.02)-gl(u-.02))/.04/.835;for(let T=0;T<=a;T++){let y=T/a*Xi,h=Fe(y),S=Rn(y);o.push(.5-u*.835,h*E+(h>0?.012*Fe(u*$t):0),S*v),l.push(u*660/790,(100+S*v*790*.985)/300);let I=new F(A,h/.95,S).normalize();d.push(I.x,I.y,I.z)}}for(let p=0;p<r;p++)for(let u=0;u<a;u++){let v=p*(a+1)+u,E=v+a+1;c.push(v,E,v+1,E,E+1,v+1)}let m=new bt;m.setAttribute("position",new dt(new Float32Array(o),3)),m.setAttribute("normal",new dt(new Float32Array(d),3)),m.setAttribute("uv",new dt(new Float32Array(l),2)),m.setIndex(c);let f="uniform sampler2D uT;uniform vec3 uL,uTint,uFog,uRim;uniform float uAmb,uDeep;varying vec2 vU;varying vec3 vN,vW;";t.add(new Ze(m,_t(s,Eh+"varying vec2 vU;varying vec3 vN,vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(swim(position),1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",f+"void main(){vec4 t=texture2D(uT,vU);vec3 n=normalize(vN),e=normalize(cameraPosition-vW);float d=max(0.,dot(n,uL)),r=pow(1.-max(0.,dot(n,e)),3.),s=pow(max(0.,dot(reflect(-uL,n),e)),26.);vec3 c=t.rgb*uTint*(uAmb+d*.75)+uRim*(r*.28+s*.4);gl_FragColor=vec4(mix(c,uFog,uDeep),1.);}",{side:Tt})));let g=(p,u,v,E)=>{let A=[],T=[],y=[];for(let I=0;I<=u;I++)for(let R=0;R<=v;R++){let N=p(I/u,R/v);A.push(...N),T.push(I/u,R/v)}for(let I=0;I<u;I++)for(let R=0;R<v;R++){let N=I*(v+1)+R,U=N+v+1;y.push(N,U,N+1,U,U+1,N+1)}let h=new bt;h.setAttribute("position",new dt(new Float32Array(A),3)),h.setAttribute("uv",new dt(new Float32Array(T),2)),h.setIndex(y);let S=new Ze(h,_t({...s,uC:{value:e.veil||new F(1,.95,.9)},uF:{value:0},uK:{value:E}},Eh+`uniform float uF,uK;varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec3 p=position;if(uK>.5){float r=length(p.xz-vec2(${(.5-.262).toFixed(3)},0.));p.y+=sin(uF+uv.x*1.6)*.05*uv.x;p.x-=uv.x*(.02+.02*sin(uF*.5));}else{p.z+=sin(uPh-5.9-uv.x*1.8)*uAmp*.42*uv.x;}vec4 w=modelMatrix*vec4(swim(p),1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,"uniform vec3 uC,uFog,uRim;uniform float uDeep,uK;varying vec2 vU;void main(){float ray=.72+.28*sin(vU.y*62.);float e=uK>.5?1.:smoothstep(.0,.16,.98-vU.x+pow(abs(vU.y-.5)*2.,1.4)*.42-.18*(1.-0.));float a=(1.-vU.x*.62)*(.55+.45*ray)*e;gl_FragColor=vec4(mix(uC*(.72+.28*ray),uFog,uDeep),a*.92);}",{transparent:!0,side:Tt,depthWrite:!1}));return t.add(S),S},x=e.flat==null?.5:e.flat;g((p,u)=>{let v=(u-.5)*2,E=.012+Math.pow(p,1.15)*.15;return[-.315-p*.25+Math.abs(v)*0,v*E*(1-x),v*E*x]},14,14,0);let b=[1,-1].map(p=>g((u,v)=>[.5-.235-v*.075-u*(.03+v*.075)-u*u*.05,-.03-u*.02,p*(.07+u*.15*(1-.35*v*v))],8,8,1));return[1,-1].map(p=>g((u,v)=>[.5-.52-v*.05-u*(.02+v*.05),-.035,p*(.05+u*.075)],6,6,1)),t.swim=(p,u,v)=>{s.uPh.value=p,s.uAmp.value=u,s.uTurn.value=v||0,b.forEach((E,A)=>{E.material.uniforms.uF.value=p*.5+A*1.3})},t.U=s,t}var Ga=(i,e,t,n,s)=>{let r=[],a=[];for(let c=0;c<i;c++){let d=e(c);r.push(d[0],d[1],d[2]),a.push(d[3],d[4])}let o=new bt;o.setAttribute("position",new dt(new Float32Array(r),3)),o.setAttribute("s",new dt(new Float32Array(a),2));let l=new ds(o,_t({uT:{value:0},uC:{value:t},uS:{value:n}},`attribute vec2 s;uniform float uT,uS;varying float vA;void main(){vec3 p=position;float t=uT;vA=1.;${s}vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(90.,uS*s.x/-v.z);}`,"uniform vec3 uC;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-d),2.2)+smoothstep(.22,.0,d)*.9;gl_FragColor=vec4(uC*a*vA,a*vA);}",{transparent:!0,blending:Ms,depthWrite:!1}));return l.frustumCulled=!1,l},Va=(i,e)=>{let t=new Ze(new xs(80,32,24),_t(i,"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",gi+e+"varying vec3 vD;void main(){gl_FragColor=vec4(sky(normalize(vD)),1.);}",{side:1,depthWrite:!1}));return t.renderOrder=-10,t},Th=(i,e,t)=>{let n=new Ze(new un(t.size||70,t.size||70,1,1),_t({...i,uDeepC:{value:t.deep},uWv:{value:t.wave||1},uAl:{value:t.alpha==null?.7:t.alpha}},Gn,gi+e+`uniform vec3 uDeepC;uniform float uWv,uAl;varying vec3 vW;
float H(vec2 p){float t=uT;float h=sin(p.x*1.7+t*.7)*.18+sin(p.y*2.3-t*.9+p.x*.6)*.16+vn(p*2.2+vec2(t*.35,-t*.25))*.62+vn(p*5.3-vec2(t*.5,t*.2))*.26;${t.rip||""}return h;}
void main(){vec3 e=normalize(vW-cameraPosition);float D=length(vW-cameraPosition),k=uWv*.085/(1.+D*D*.012),d=.05;float h=H(vW.xz);vec3 n=normalize(vec3((h-H(vW.xz+vec2(d,0.)))/d*k,1.,(h-H(vW.xz+vec2(0.,d)))/d*k));vec3 r=reflect(e,n);r.y=abs(r.y)+.015;float f=.06+.94*pow(1.-max(0.,dot(-e,n)),4.2);vec3 c=mix(uDeepC,sky(normalize(r)),clamp(f*1.05,0.,1.));${t.post||""}gl_FragColor=vec4(c,clamp(mix(uAl,1.,f*1.5),0.,1.));}`,{transparent:!0}));return n.rotation.x=-$t/2,n};function dg(i){let e=new Zn,t=new St(i<1?56:40,i,.1,200),n={uT:{value:0},uM:{value:new F}},s="uniform float uT;uniform vec3 uM;vec3 sky(vec3 d){float y=max(d.y,0.);vec3 c=mix(vec3(.30,.125,.095),vec3(.105,.062,.07),smoothstep(.0,.42,y));c=mix(c,vec3(.045,.035,.055),smoothstep(.3,1.,y));float a=acos(clamp(dot(d,uM),-1.,1.));c+=vec3(1.,.72,.42)*(.42*exp(-a*5.5)+.18*exp(-a*1.9));float m=smoothstep(.136,.132,a);vec3 q=normalize(cross(uM,vec3(0.,1.,0.))),w=cross(q,uM);vec2 u=vec2(dot(d,q),dot(d,w))*11.;float cr=fb(u*1.7+3.)*.55+fb(u*4.)*.3;vec3 mc=mix(vec3(1.,.90,.70),vec3(.90,.68,.45),smoothstep(.28,.62,cr))*(1.-.28*smoothstep(.04,.14,a));c=mix(c,mc,m);vec2 g=vec2(atan(d.x,-d.z)*26.,d.y*30.),id=floor(g);float r=h1(id);vec2 f=fract(g)-.5-(vec2(h1(id+3.),h1(id+7.))-.5)*.6;c+=vec3(1.,.9,.72)*step(.86,r)*smoothstep(.09,.0,length(f))*(.35+.65*abs(sin(uT*(.4+r)+r*40.)))*smoothstep(.12,.35,y)*(1.-m)*smoothstep(.2,.4,a);float rd=.055+.075*fb(vec2(atan(d.x,-d.z)*3.1+4.,1.))+.02*fb(vec2(atan(d.x,-d.z)*11.,5.)),r2=.02+.085*fb(vec2(atan(d.x,-d.z)*5.+20.,2.));c=mix(c,vec3(.215,.085,.07)+vec3(.5,.3,.16)*exp(-a*3.2)*.35,smoothstep(rd+.003,rd-.003,d.y));c=mix(c,vec3(.7,.48,.28)*.8,smoothstep(.0035,.0,abs(d.y-rd))*.55);c=mix(c,vec3(.075,.04,.04),smoothstep(r2+.003,r2-.003,d.y));return c;}";e.add(Va(n,s));let r=Th(n,s,{deep:en("#3a130f"),alpha:.42,wave:.95,post:"vec3 rf=normalize(r);float gl=pow(max(0.,dot(normalize(rf*vec3(1.,.55,1.)),normalize(uM*vec3(1.,.55,1.)))),60.);c+=vec3(1.,.80,.52)*gl*.62;c=mix(c,vec3(.30,.13,.10),1.-exp(-D*D*.0009));"});r.renderOrder=5,e.add(r);let a=Ds("kohaku",{amb:.62,tint:new F(1.05,.9,.78),deep:.05,fog:en("#2a0f0c"),flat:.7}),o=Ds("ogon",{amb:.6,tint:new F(1.05,.9,.74),deep:.08,fog:en("#2a0f0c"),veil:new F(1,.86,.5),flat:.7});a.scale.setScalar(1.75),o.scale.setScalar(1.25),e.add(a,o);let l=(()=>{let x=new Oi(1,40,.16,Xi-.32);return x.rotateX(-$t/2),x})(),c=za(4),d=_t(n,Gn,"uniform float uT;uniform vec3 uM;varying vec2 vU;varying vec3 vW;void main(){vec2 p=vU-.5;float r=length(p)*2.,a=atan(p.y,p.x);float v=smoothstep(.93,1.,abs(cos(a*9.)))*.35;vec3 c=mix(vec3(.20,.17,.10),vec3(.12,.10,.07),r);c+=vec3(.75,.52,.3)*(v*.22+smoothstep(.93,.99,r)*.4);vec3 e=normalize(cameraPosition-vW);c+=vec3(1.,.8,.55)*pow(max(0.,dot(normalize(uM+e),vec3(0.,1.,0.))),18.)*.3;gl_FragColor=vec4(c,1.);}"),m=[];for(let[x,b,p]of i<1?[[-1.55,1.7,.62],[1.5,2.2,.7],[-1.9,.2,.5],[1.75,-.6,.55],[-1.1,-2.6,.5],[2.3,-3.6,.7],[-2.7,-4.4,.8],[-.62,3.05,.34]]:[[-3,1.4,.7],[3.1,1.8,.75],[-3.8,-1,.6],[3.6,-1.4,.6],[-2.3,-3.2,.5],[2.7,-4.2,.7],[-2.1,2.4,.4]]){let u=new Ze(l,d);u.scale.set(p,1,p),u.position.set(x,.015,b),u.rotation.y=c()*Xi,u.renderOrder=6,m.push(u),e.add(u)}let f=xl(.34,{a:en("#b98872"),b:en("#f3dcc4"),glow:.25});f.position.set(i<1?1.22:2.6,.02,i<1?2:1.6),f.traverse(x=>{x.renderOrder=7}),e.add(f);let g=Ga(i<1?34:40,()=>[(c()-.5)*8,.25+c()*2.1,3-c()*9,.5+c(),c()*9],new F(1,.78,.42),34,"p.x+=sin(t*.3+s.y*3.)*.5;p.y+=sin(t*.42+s.y*5.)*.25;p.z+=cos(t*.26+s.y)*.4;vA=pow(.5+.5*sin(t*(.7+s.x*.5)+s.y*7.),3.)*.8;");return g.renderOrder=9,e.add(g),{s:e,cam:t,up(x){n.uT.value=x,g.material.uniforms.uT.value=x;let b=.5-.5*Rn(x*.05);n.uM.value.set(Fe(x*.03)*.05,Vn(i<1?.29:.25,i<1?.22:.18,b),-1).normalize(),t.position.set(Fe(x*.07)*.35,1.75-b*.35+Fe(x*.3)*.02,6.2),t.lookAt(Fe(x*.07)*.1,i<1?1:1.32,-3);let p=(u,v,E,A,T,y)=>{let h=x*T+v,S=Fe(h)*E*y,I=A+Fe(h*2)*E*.42,R=Rn(h)*E*y,N=Rn(h*2)*2*E*.42;u.position.set(S,-.12,I),u.rotation.y=-Math.atan2(N,R),u.swim(x*4.2+v,.11,0)};p(a,0,1.25,1.7,.15,1),p(o,2.6,1.6,.2,.13,-1.05),m.forEach((u,v)=>{u.position.y=.015+Fe(x*.6+v)*.008,u.rotation.y+=4e-4}),f.open(.62+.1*Fe(x*.2),.15),f.position.y=.03+Fe(x*.6)*.012}}}function xl(i,e){let t=new Ut,n=10,s=16,r=[],a=[],o=[];for(let p=0;p<=s;p++)for(let u=0;u<=n;u++){let v=u/n*2-1,E=p/s,A=.27*Math.pow(Fe(Math.pow(E,.72)*$t*.985+.015),.72)*(1-.12*E);r.push(v*A,E,v*v*A*.62),a.push(u/n,E)}for(let p=0;p<s;p++)for(let u=0;u<n;u++){let v=p*(n+1)+u,E=v+n+1;o.push(v,v+1,E,E,v+1,E+1)}let l=new bt;l.setAttribute("position",new dt(new Float32Array(r),3)),l.setAttribute("uv",new dt(new Float32Array(a),2)),l.setIndex(o);let c=[],d={value:e.glow},m={value:new F(.25,.8,.55).normalize()};[[9,1.02,1.42,0,.3],[9,1.05,1.08,.35,.24],[8,.98,.74,.1,.17],[6,.84,.42,.3,.1],[5,.66,.17,0,.05]].forEach(([p,u,v,E,A],T)=>{for(let y=0;y<p;y++){let h=new Ze(l,_t({uB:{value:0},uA:{value:e.a},uC:{value:e.b},uG:d,uL:m,uK:{value:T/4}},"uniform float uB;varying vec2 vU;varying vec3 vN,vW;vec3 bend(vec3 p){float a=uB*p.y,r=p.y;vec3 q=vec3(p.x,0.,0.);float R=abs(uB)<.001?1000.:1./uB;q.y=sin(a)*R;q.z=(1.-cos(a))*R;q+=vec3(0.,-sin(a),cos(a))*p.z;return q;}void main(){vU=uv;vec3 p=bend(position),dx=bend(position+vec3(.01,0.,uv.x>.5?.006:-.006))-p,dy=bend(position+vec3(0.,.01,0.))-p;vN=normalize(mat3(modelMatrix)*cross(dx,dy));vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}","uniform vec3 uA,uC,uL;uniform float uG,uK;varying vec2 vU;varying vec3 vN,vW;void main(){vec3 n=normalize(vN),e=normalize(cameraPosition-vW);if(dot(n,e)<0.)n=-n;float d=.5+.5*dot(n,uL),r=pow(1.-max(0.,dot(n,e)),2.4);float vein=.5+.5*cos((vU.x-.5)*(46.-vU.y*18.));vec3 c=mix(uC,uA,smoothstep(.35,1.,vU.y)*.92);c*=mix(vec3(.86,.66,.62),vec3(1.06,1.03,1.),d);c-=vein*.045*(1.-vU.y*.5);c+=uC*r*.34;c+=vec3(1.,.62,.36)*uG*(1.-vU.y)*(1.-vU.y)*(.5+.5*uK)*.75;c+=vec3(1.,.55,.45)*pow(max(0.,dot(-e,uL)),3.)*.2;gl_FragColor=vec4(c,1.);}",{side:Tt}));h.a=y/p*Xi+E,h.k=T,h.L=u*(.96+.08*Fe(y*7.3)),h.tl=v,h.rad=A,h.ph=y*1.7+T;let S=new Ut;S.rotation.y=h.a,S.add(h),t.add(S),c.push(h)}});let g=new Ze(new On(.13,.07,.16,18),_t({uG:d},Gn,"uniform float uG;varying vec2 vU;varying vec3 vW;void main(){gl_FragColor=vec4(mix(vec3(.72,.52,.22),vec3(1.,.84,.45),vU.y)+vec3(.4,.24,.08)*uG,1.);}"));g.position.y=.12,t.add(g);let x=new On(.006,.004,.17,5),b=_t({uG:d},Gn,"uniform float uG;varying vec2 vU;varying vec3 vW;void main(){gl_FragColor=vec4(mix(vec3(.85,.6,.25),vec3(1.,.9,.6),smoothstep(.6,1.,vU.y))+uG*.2,1.);}");for(let p=0;p<26;p++){let u=new Ze(x,b),v=new Ut,E=p/26*Xi;v.rotation.y=E,u.position.set(0,.2,.15),u.rotation.x=.35+.12*Fe(p*3),v.add(u),t.add(v)}return t.scale.setScalar(i),t.glow=d,t.open=(p,u,v)=>{d.value=u;for(let E of c){let A=vl(p*1.35-E.k*.06,0,1.15),T=Vn(.06+.02*(4-E.k),E.tl,A)+(v?Fe(v*.6+E.ph)*.012:0);E.rotation.x=T,E.position.set(0,.04+E.k*.02,E.rad*.5),E.scale.setScalar(E.L),E.material.uniforms.uB.value=Vn(-.75,-.25-.35*(1-E.k/4),A)}},t}function fg(i){let e=new Zn,t=new St(i<1?54:38,i,.1,300),n={uT:{value:0},uB:{value:0},uY:{value:i<1?.2:.12}};e.add(Va(n,"uniform float uT,uB,uY;vec3 sky(vec3 d){float y=d.y;vec3 c=mix(vec3(.93,.70,.49),vec3(.88,.76,.56),smoothstep(-.05,.35,y));c=mix(c,vec3(.80,.66,.47),smoothstep(.3,.9,y));vec3 m=normalize(vec3(0.,uY,-1.));float a=acos(clamp(dot(d,m),-1.,1.)),r=.118+.05*uB;for(int i=1;i<5;i++){float q=r+float(i)*(.035+.045*uB);c=mix(c,vec3(.72,.27,.2),.075*smoothstep(q+.004,q-.004,a));}c+=vec3(.25,.12,.04)*exp(-a*3.);vec3 sc=mix(vec3(.78,.30,.225),vec3(.56,.14,.105),smoothstep(-.12,.14,(uY-d.y)*1.2+a*.35));c=mix(c,sc,smoothstep(r+.0025,r-.0025,a));return c;}"));let r=za(6),a=new un(1,1),o=(v,E,A,T,y,h)=>{let S=new Ze(a,_t({uC:{value:y},uS:{value:h}},Gn,gi+"uniform vec3 uC;uniform float uS;varying vec2 vU;void main(){float r=.25+.62*fb(vec2(vU.x*4.2+uS,uS))+.10*fb(vec2(vU.x*15.,uS));float a=smoothstep(r+.006,r-.006,vU.y);if(a<.01)discard;vec3 c=mix(vec3(.90,.70,.50),uC,smoothstep(.05,.75,vU.y/r));c=mix(c,vec3(.93,.76,.5),smoothstep(.013,.0,abs(vU.y-r+.006))*.8);gl_FragColor=vec4(c,a);}",{transparent:!0,depthWrite:!1}));return S.scale.set(E,A,1),S.position.set(0,T,v),e.add(S),S};o(-46,80,11,-1.4,en("#b9764f"),3).renderOrder=1,o(-34,62,8.5,-2.4,en("#9a3f2e"),11).renderOrder=2,o(-24,46,6.2,-3,en("#7a2a1f"),27).renderOrder=4;let l=(v,E,A,T,y,h,S,I)=>{let R=new Ze(a,_t({uT:n.uT,uV:{value:y},uS:{value:S},uAs:{value:E/A},uK:{value:h}},Gn,gi+`uniform float uT,uV,uS,uAs,uK;varying vec2 vU;
float puff(float x,float s){float i=floor(x),t=0.;for(int j=-1;j<=1;j++){float q=i+float(j),r=.42+.42*h1(vec2(q,s)),c=q+.5+(h1(vec2(q,s+3.))-.5)*.5,d=x-c;if(abs(d)<r)t=max(t,sqrt(r*r-d*d)+.18*h1(vec2(q,s+8.)));}return t;}
void main(){float x=vU.x*uAs*2.1+uT*uV+uS;float env=.16+.22*vn(vec2(x*.32,uS));float a=env+puff(x*.62,uS)*.30,b=env*.72+puff(x*1.05+4.,uS+1.)*.17,g=env*.42+puff(x*1.5+9.,uS+2.)*.10;float y=vU.y,w=fwidth(y)*1.6+.004*uK;vec3 lo=mix(vec3(.86,.58,.42),vec3(.93,.70,.50),uK),hi=mix(vec3(.95,.77,.58),vec3(1.,.93,.79),uK);float al=smoothstep(a+w,a-w,y);vec3 c=mix(lo,hi,smoothstep(a-.34,a,y));vec3 ln=vec3(.76,.50,.29);c=mix(c,ln,smoothstep(w*1.6,0.,abs(y-a+w))*.75);float ib=smoothstep(b+w,b-w,y);c=mix(c,mix(lo,hi,smoothstep(b-.26,b,y)),ib);c=mix(c,ln,smoothstep(w*1.5,0.,abs(y-b))*.6);float ig=smoothstep(g+w,g-w,y);c=mix(c,mix(lo,hi,smoothstep(g-.2,g,y)*.9),ig);c=mix(c,ln,smoothstep(w*1.4,0.,abs(y-g))*.5);gl_FragColor=vec4(c,al);}`,{transparent:!0,depthWrite:!1}));return R.scale.set(E,A,1),R.position.set(0,T,v),R.renderOrder=I,e.add(R),R};l(-40,80,14,-4.8,.02,.25,1,1.5),l(-29,60,12,-5.6,.03,.4,5,3),l(-19,44,10,-5.6,.045,.6,9,5),l(-11,30,8,-5,.06,.75,14,7),l(-5,20,6,-4.3,.08,.9,21,14),l(.5,13,4.4,-3.55,.11,1,33,15);let c=[[.17,-.5],[.3,-.46],[.42,-.32],[.48,-.1],[.485,.06],[.45,.24],[.36,.4],[.2,.5]].map(v=>new Ue(v[0],v[1])),d=new gs(c,40),m=new On(.2,.2,.07,20),f=new On(.022,.05,.5,8),g=_t({},Gn,"varying vec2 vU;varying vec3 vW;void main(){float s=.6+.4*sin(vU.x*6.28*1.+1.);gl_FragColor=vec4(vec3(.80,.60,.31)*s+vec3(.12,.07,.02),1.);}"),x=_t({},Gn,"varying vec2 vU;void main(){float s=.75+.25*sin(vU.x*50.);gl_FragColor=vec4(vec3(.66,.17,.12)*s,1.);}"),b=[],p=i<1?11:13;for(let v=0;v<p;v++){let E=new Ut,A={uF:{value:1},uH:{value:0}},T=new Ze(d,_t(A,"varying vec2 vU;varying vec3 vN,vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}","uniform float uF,uH;varying vec2 vU;varying vec3 vN,vW;void main(){vec3 n=normalize(vN),e=normalize(cameraPosition-vW);float f=abs(dot(n,e));float rib=smoothstep(.86,1.,abs(cos(vU.x*3.14159*12.)));float in1=exp(-pow((vU.y-.38)*2.6,2.))*pow(f,1.6);vec3 c=mix(vec3(.55,.12,.09),vec3(.84,.27,.17),f);c+=vec3(1.,.62,.26)*in1*uF*.85;c*=1.-rib*.24;c=mix(c,vec3(.92,.76,.55),uH);gl_FragColor=vec4(c,1.);}",{side:Tt})),y=new Ze(m,g),h=new Ze(m,g),S=new Ze(f,x);y.position.y=.52,h.position.y=-.52,S.position.y=-.82,E.add(T,y,h,S),E.u=A,E.i=v,E.tas=S,E.d={x:r()-.5,p:v/p,v:.8+r()*.4,w:r()*9,sc:.62+r()*.3},E.traverse(I=>{I.renderOrder=8}),b.push(E),e.add(E)}let u=Ga(26,()=>[(r()-.5)*9,r()*6-1,-r()*10+2,.4+r()*.6,r()*9],new F(1,.86,.6),26,"p.y=mod(p.y+t*.12*s.x+1.,6.)-1.;p.x+=sin(t*.4+s.y)*.3;vA=.55;");return u.renderOrder=13,e.add(u),{s:e,cam:t,up(v){n.uT.value=v,u.material.uniforms.uT.value=v;let E=hg(v);n.uB.value=E,t.position.set(Fe(v*.08)*.5,.25+Fe(v*.11)*.12,6),t.lookAt(Fe(v*.08)*.2,i<1?.05:.55,-10);for(let A of b){let T=A.d,y=(T.p+v*.021*T.v)%1,h=Vn(2.2,-30,Math.pow(y,1.25)),S=[-1,1,-.35,1.1,-1.15,.45][A.i%6],I=(S*(i<1?.85:1.9)+T.x*(i<1?1.4:4))*(1+y*(i<1?2.1:2.4))+Fe(v*.35+T.w)*.22,R=Vn(-3.1,i<1?13:9.5,y)+Fe(v*.5+T.w)*.1;A.position.set(I,R,h),A.rotation.set(Fe(v*.7+T.w)*.07,v*.12+T.w,Fe(v*.55+T.w*2)*.1),A.tas.rotation.z=Fe(v*.9+T.w)*.14,A.scale.setScalar(T.sc*(1+(y>.92,0))),A.u.uF.value=.8+.2*Fe(v*5+T.w*3)+.12*Fe(v*11+T.w),A.u.uH.value=vl(y*1.05-.22,0,.92),A.visible=y<.985}},sun(){let v=new F(0,n.uY.value,-1).normalize().multiplyScalar(60).add(t.position).project(t);return[v.x*.5+.5,.5-v.y*.5]}}}function pg(i){let e=new Zn,t=new St(i<1?58:42,i,.1,200),n={uT:{value:0},uZ:{value:0}},s="float rx(float z){return sin(z*.21)*1.25+sin(z*.093+1.3)*1.5;}",r=y=>Fe(y*.21)*1.25+Fe(y*.093+1.3)*1.5;e.add(Va(n,"uniform float uT;vec3 sky(vec3 d){float y=d.y;vec3 m=normalize(vec3(0.,.155,-1.));float a=acos(clamp(dot(d,m),-1.,1.));vec3 c=mix(vec3(.62,.215,.115),vec3(.30,.07,.055),smoothstep(-.02,.55,y));c+=vec3(1.,.62,.24)*(.55*exp(-a*4.2)+.22*exp(-a*1.5));c=mix(c,mix(vec3(1.,.90,.62),vec3(.99,.74,.36),smoothstep(0.,.2,a)),smoothstep(.193,.187,a));float w=atan(d.x,-d.z),k=fb(vec2(w*5.+uT*.01,y*18.));c+=vec3(1.,.7,.4)*.10*smoothstep(.5,.75,k)*smoothstep(.0,.3,y);return c;}"));let o=new un(26,52,110,170);o.rotateX(-$t/2),o.translate(0,0,-21);let l=new Ze(o,_t(n,gi+s+"uniform float uZ;varying vec3 vP;varying float vH;void main(){vec3 p=position;float z=p.z-uZ,d=abs(p.x-rx(z));float b=smoothstep(1.2,5.8,d);float h=b*(.25+3.3*fb(vec2(p.x*.26+7.,z*.2)))*(.55+b)+smoothstep(1.12,1.6,d)*.2-.14;p.y=h;vH=h;vP=vec3(p.x,h,z);vec4 w=modelMatrix*vec4(p,1.);gl_Position=projectionMatrix*viewMatrix*w;vP=w.xyz;}","varying vec3 vP;varying float vH;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));float dl=max(0.,dot(n,normalize(vec3(0.,.45,-1.))));vec3 c=mix(vec3(.21,.055,.045),vec3(.46,.125,.085),clamp(vH*.45,0.,1.));c+=vec3(.85,.42,.18)*dl*.38;float q=vH*4.2,w=fwidth(q);float l=smoothstep(w*1.5,0.,abs(fract(q-.5)-.5));c=mix(c,vec3(.93,.68,.36),l*.62*smoothstep(0.,.12,vH));float D=length(vP-cameraPosition);c=mix(c,vec3(.80,.36,.17),1.-exp(-D*D*.0011));gl_FragColor=vec4(c,1.);}"));e.add(l);let c=new un(3.6,52,24,170);c.rotateX(-$t/2),c.translate(0,0,-21);let d=new Ze(c,_t(n,gi+s+"uniform float uZ,uT;varying vec2 vQ;varying vec3 vP;void main(){vec3 p=position;float z=p.z-uZ;vQ=vec2(p.x,z);p.x+=rx(z);p.y=.02+sin(z*1.1+uT*1.6)*.02;vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",gi+"uniform float uT;varying vec2 vQ;varying vec3 vP;float H(vec2 p){vec2 q=vec2(p.x*1.6,p.y*.5-uT*.75);q.x+=fb(q*vec2(1.,1.3))*1.5;return fb(q*1.5)+.35*vn(vec2(p.x*7.+q.x,p.y*2.2-uT*2.4));}void main(){float d=.045,h=H(vQ);vec3 n=normalize(vec3((h-H(vQ+vec2(d,0.)))/d*.5,1.,(h-H(vQ+vec2(0.,d)))/d*.5)),e=normalize(cameraPosition-vP),l=normalize(vec3(0.,.22,-1.));float s=pow(max(0.,dot(reflect(-l,n),e)),22.),f=pow(1.-max(0.,dot(n,e)),3.);vec3 c=mix(vec3(.52,.22,.055),vec3(.95,.64,.22),smoothstep(.35,.95,h));c=mix(c,vec3(1.,.83,.46),f*.6);c+=vec3(1.,.9,.62)*s*1.1;c+=vec3(1.,.92,.68)*smoothstep(.93,1.,vn(vec2(vQ.x*13.,vQ.y*13.-uT*3.)))*.6;float D=length(vP-cameraPosition);c=mix(c,vec3(1.,.74,.38),1.-exp(-D*D*.0014));float ed=abs(vQ.x)-(1.12+.07*sin(vQ.y*.9)+.05*sin(vQ.y*2.3+1.)),fw=fwidth(ed)+.004;c=mix(c,vec3(1.,.93,.70),smoothstep(-.07,-.01,ed)*.7);gl_FragColor=vec4(c,smoothstep(fw,-fw,ed));}",{transparent:!0}));d.renderOrder=1,e.add(d);let m=Ds("ogon",{amb:.62,light:new F(.2,.8,-.5).normalize(),tint:new F(1.12,1,.84),veil:new F(1,.86,.5),rim:new F(1,.8,.4),flat:.62}),f=Ds("kohaku",{amb:.6,light:new F(.2,.8,-.5).normalize(),tint:new F(1.08,.96,.84),veil:new F(1,.93,.82),rim:new F(1,.8,.4),flat:.62});m.scale.setScalar(1.75),f.scale.setScalar(1.1),e.add(m,f);let g=za(12),x=yl("coin"),b=new Oi(1,40),p=new On(1,1,.16,40,1,!0),u=_t({uT:{value:x}},"varying vec2 vU;varying vec3 vN,vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}","uniform sampler2D uT;varying vec2 vU;varying vec3 vN,vW;void main(){vec4 t=texture2D(uT,vec2(vU.x,1.-vU.y));if(t.a<.5)discard;vec3 n=normalize(vN),e=normalize(cameraPosition-vW);if(dot(n,e)<0.)n=-n;float s=pow(max(0.,dot(reflect(-normalize(vec3(.25,.7,.35)),n),e)),9.);vec3 c=pow(t.rgb,vec3(.8))*vec3(1.5,1.16,.72)+vec3(1.,.78,.36)*(s*.9+.10);gl_FragColor=vec4(c,1.);}",{side:Tt}),v=_t({},Gn,"varying vec2 vU;void main(){gl_FragColor=vec4(vec3(.86,.62,.28)*(.6+.4*sin(vU.x*12.)),1.);}"),E=[];for(let y=0;y<(i<1?9:10);y++){let h=new Ut,S=new Ze(b,u),I=new Ze(b,u),R=new Ze(p,v);S.position.z=.08,I.position.z=-.08,I.rotation.y=$t,R.rotation.x=$t/2,h.add(S,I,R),h.d=[g(),g(),g(),g(),y],h.scale.setScalar(.15+g()*.1),E.push(h),e.add(h)}let A=Ga(110,()=>[(g()-.5)*3.2,g()*2.2,3-g()*20,.25+g()*.75,g()*9],new F(1,.76,.34),30,"p.y=mod(p.y+t*.22*(.4+s.x),2.4);p.z=3.-mod(3.-p.z-t*.9,20.);p.x+=sin(t*.5+s.y*2.)*.25;vA=(.35+.65*abs(sin(t*2.+s.y*9.)))*(1.-p.y/2.4)*.8;");e.add(A);let T=r(0);return{s:e,cam:t,up(y){let h=y*.85;n.uT.value=y,n.uZ.value=h,A.material.uniforms.uT.value=y;let S=N=>r(N-h);T=Vn(S(1),S(-5),.4);let I=S(-4);t.position.set(T*.9,1.72+Fe(y*.3)*.05,5.4),t.lookAt(I*.75,i<1?.75:.7,-6);let R=(N,U,L,O,H)=>{let Z=S(U)+L+Fe(y*.7+O)*.2,V=(S(U-.4)-S(U+.4))/.8;N.position.set(Z,.07+Fe(y*.9+O)*.025,U),N.rotation.y=$t/2-Math.atan(V)*.9-Rn(y*.7+O)*.1,N.swim(y*H+O,.13,Rn(y*.7+O)*.12)};R(m,1.7,-.15,0,6.2),R(f,-.4,.55,2.4,6.8);for(let N of E){let U=N.d,L=(U[0]+y*.045*(.7+U[1]*.6))%1,O=1.6-U[2]*9;N.position.set(S(O)+(U[1]-.5)*3.4+Fe(y*.5+U[4])*.1,Vn(4.4,.02,L),O),N.rotation.set(y*(.7+U[2])+U[4],y*(.5+U[1]*.8)+U[4]*2,.3),N.visible=L<.985}}}}function mg(i){let e=new Zn,t=new St(i<1?46:29,i,.1,200),n={uT:{value:0},uP:{value:0},uTl:{value:i<1?1:0}},s="uniform float uT,uP,uTl;vec3 sky(vec3 d){float y=d.y;vec3 c=mix(vec3(.93,.66,.55),vec3(.84,.51,.44),smoothstep(.0,.75,y));vec3 m=normalize(vec3(0.,.17,-1.));float w=length(vec2(d.x,d.y-(uTl>.5?.075:.06)));c+=vec3(1.,.80,.62)*(.2+.05*uP)*exp(-w*4.)*step(d.z,0.);float r=(uTl>.5?.135:.2)+.006*uP;c=mix(c,vec3(1.,.93,.82),.85*smoothstep(r+.004,r-.004,w)*step(d.z,0.));for(int i=0;i<3;i++){float q=fract(uT*.09+float(i)/3.);c+=vec3(1.,.9,.8)*.22*(1.-q)*smoothstep(.006,.0,abs(w-r-q*.75))*step(d.z,0.);}float k=fb(vec2(atan(d.x,-d.z)*3.+uT*.02,y*9.));c=mix(c,vec3(1.,.88,.78),.35*smoothstep(.45,.8,k)*smoothstep(.55,.0,y));return c;}";e.add(Va(n,s));let r=Th(n,s,{deep:en("#a3463b"),alpha:.4,wave:.5,rip:"float r=length(p);h+=sin(r*7.-t*2.4)*.34*exp(-r*.55)*(.6+uP);",post:"float R=length(vW.xz);c=mix(c,vec3(.95,.70,.59),1.-exp(-D*D*.004));c+=vec3(1.,.74,.56)*.3*exp(-R*1.2)*(.7+.5*uP);"});r.renderOrder=3,e.add(r);let a={a:en("#d8685f"),b:en("#ffd2bd"),glow:.3},o=xl(1,a),l=xl(1,a),c=new Ut;o.position.y=.03,c.scale.y=-1,c.add(l),l.position.y=.03,e.add(c,o),c.traverse(y=>{y.renderOrder=1}),o.traverse(y=>{y.renderOrder=6});let d=Ds("kohaku",{amb:.72,tint:new F(1,.92,.86),deep:.16,fog:en("#b85a4a"),flat:.7});d.scale.setScalar(.95),d.traverse(y=>{y.renderOrder=2}),e.add(d);let m=34,f=new un(.15,.21,4,6);{let y=f.attributes.position;for(let h=0;h<y.count;h++){let S=y.getX(h)/.075,I=y.getY(h)/.105;y.setX(h,y.getX(h)*Math.sqrt(Math.max(.02,1-Math.pow(Math.abs(I*.92),2.4)))),y.setZ(h,S*S*.035+I*I*.03)}}let g=new us(f,_t({},"varying vec2 vU;varying float vS;void main(){vU=uv;mat4 m=modelMatrix*instanceMatrix;vec3 q=normalize(mat3(m)*vec3(0.,0.,1.));vS=.9+.12*abs(q.y);gl_Position=projectionMatrix*viewMatrix*m*vec4(position,1.);}","varying vec2 vU;varying float vS;void main(){gl_FragColor=vec4(mix(vec3(1.,.86,.78),vec3(.90,.46,.41),vU.y*.9)*vS,1.);}",{side:Tt}),m);g.frustumCulled=!1,g.renderOrder=7,e.add(g);let x=za(3),b=Array.from({length:m},()=>[x(),x(),x(),x()]),p=new je,u=new Qt,v=new Sn,E=new F(1,1,1),A=new F,T=Ga(46,()=>{let y=x()*Xi,h=.15+x()*1.3;return[Rn(y)*h,x()*2.4,Fe(y)*h,.3+x()*.7,x()*9]},new F(1,.82,.6),24,"p.y=mod(p.y+t*.16*(.4+s.x),2.4);p.x+=sin(t*.5+s.y*3.)*.12;vA=(.4+.6*abs(sin(t*1.4+s.y*5.)))*(1.-p.y/2.4)*.75;");return T.renderOrder=8,e.add(T),{s:e,cam:t,up(y){let h=ug(y),S=.72+.36*Fe(y*.22-.4);n.uT.value=y,n.uP.value=h,T.material.uniforms.uT.value=y,o.open(S,.26+h*.16,y),l.open(S,.2+h*.1,y),o.rotation.y=l.rotation.y=y*.05;let I=1+h*.012;o.scale.setScalar(I),l.scale.setScalar(I);let R=Fe(y*.06)*.045;t.position.set(Fe(R)*6.3,1.5+Fe(y*.13)*.14,Rn(R)*6.3),t.lookAt(0,i<1?.1:.46,0);let N=y*.2;d.position.set(Rn(N)*1.45,-.1,Fe(N)*1.25),d.rotation.y=-Math.atan2(Rn(N)*1.25,-Fe(N)*1.45),d.swim(y*4.6,.11,-.26);for(let U=0;U<m;U++){let L=b[U],O=(L[0]+y*.032*(.6+L[1]*.8))%1;A.set((L[1]-.5)*5+Fe(y*.5+U)*.25,Vn(3.4,0,O),(L[2]-.62)*5),v.set(y*.6+U,y*.45+U*2,Fe(y*.7+U)*.8),O>.965&&v.set($t/2,0,U),p.compose(A,u.setFromEuler(v),E.setScalar(O>.97?(1-O)/.03:.8+L[3]*.5)),g.setMatrixAt(U,p)}g.instanceMatrix.needsUpdate=!0}}}window.KoiMed={make(i,e,t){let n;try{n=new Fa({antialias:!0,powerPreference:"low-power"})}catch{return null}n.outputColorSpace=Yn,n.setPixelRatio(t),n.setSize(i,e,!1);let s=i/e,r=[dg,fg,pg,mg],a=[],o=!1,l=0;return n.debug.onShaderError=(c,d,m,f)=>{l=1,console.error("KoiMed shader",c.getShaderInfoLog(m),c.getShaderInfoLog(f))},n.domElement.addEventListener("webglcontextlost",c=>{c.preventDefault(),o=!0}),{ready:Promise.all(["kohaku","ogon","coin"].map(c=>yl(c).wait)),draw(c,d){if(o||l)return null;let m=a[c]||(a[c]=r[c](s));return m.up(d),n.render(m.s,m.cam),l?null:n.domElement},res(c){n.setPixelRatio(c),n.setSize(i,e,!1)},sun(){return a[1]?a[1].sun():[.5,.3]},info:()=>n.info.render,stop(){n.dispose(),n.forceContextLoss()}}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
