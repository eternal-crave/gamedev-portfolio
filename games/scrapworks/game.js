(()=>{var Ap=0,Fu=1,Rp=2;var Zs=1,Cp=2,Hr=3,Ss=0,dn=1,Ze=2,Ks=0,ji=1,Js=2,zu=3,Bu=4,Pp=5;var js=100,Ip=101,Lp=102,Dp=103,Np=104,Up=200,kp=201,Op=202,Fp=203,Hu=204,Gu=205,zp=206,Bp=207,Hp=208,Gp=209,Vp=210,Wp=211,Xp=212,qp=213,Yp=214,gl=0,xl=1,yl=2,Cr=3,_l=4,vl=5,Ml=6,bl=7,Kl=0,$p=1,Zp=2,Ii=0,Vu=1,Wu=2,Xu=3,qu=4,Yu=5,$u=6,Zu=7;var Ku=300,Qs=301,Gr=302,Jl=303,jl=304,Pr=1e3,Ai=1001,Sl=1002,sn=1003,Kp=1004;var ia=1005;var rn=1006,Ql=1007;var Qi=1008;var wn=1009,Ju=1010,ju=1011,Vr=1012,tc=1013,ci=1014,Fn=1015,vi=1016,ec=1017,nc=1018,tr=1020,Qu=35902,tf=35899,ef=1021,nf=1022,Yn=1023,Yi=1026,ts=1027,Wr=1028,sa=1029,ws=1030,ic=1031;var sc=1033,ra=33776,oa=33777,aa=33778,la=33779,rc=35840,oc=35841,ac=35842,lc=35843,cc=36196,hc=37492,uc=37496,fc=37488,dc=37489,ca=37490,pc=37491,mc=37808,gc=37809,xc=37810,yc=37811,_c=37812,vc=37813,Mc=37814,bc=37815,Sc=37816,wc=37817,Ec=37818,Tc=37819,Ac=37820,Rc=37821,Cc=36492,Pc=36494,Ic=36495,Lc=36283,Dc=36284,ha=36285,Nc=36286;var To=2300,wl=2301,pl=2302,Eu=2303,Tu=2400,Au=2401,Ru=2402;var Jp=3200;var Uc=0,jp=1,es="",$e="srgb",Ao="srgb-linear",Ro="linear",Se="srgb";var ml=7680;var Qp=519,t0=512,e0=513,n0=514,sf=515,i0=516,s0=517,rf=518,of=519,r0=35044,Oe=35048;var af="300 es",oi=2e3,Ir=2001;function _x(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function vx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Co(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function o0(){let s=Co("canvas");return s.style.display="block",s}var Xd={},Lr=null;function lf(...s){let t="THREE."+s.shift();Lr?Lr("log",t,...s):console.log(t,...s)}function a0(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function qt(...s){s=a0(s);let t="THREE."+s.shift();if(Lr)Lr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Yt(...s){s=a0(s);let t="THREE."+s.shift();if(Lr)Lr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Mo(...s){let t=s.join(" ");t in Xd||(Xd[t]=!0,qt(...s))}function l0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var c0={[gl]:gl,[yl]:Ml,[_l]:_l,[Cr]:vl,[xl]:xl,[Ml]:yl,[bl]:bl,[vl]:Cr},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qd=1234567,bo=Math.PI/180,Dr=180/Math.PI;function er(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[s&255]+Mn[s>>8&255]+Mn[s>>16&255]+Mn[s>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function fe(s,t,e){return Math.max(t,Math.min(e,s))}function cf(s,t){return(s%t+t)%t}function Mx(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function bx(s,t,e){return s!==t?(e-s)/(t-s):0}function So(s,t,e){return(1-e)*s+e*t}function Sx(s,t,e,n){return So(s,t,1-Math.exp(-e*n))}function wx(s,t=1){return t-Math.abs(cf(s,t*2)-t)}function Ex(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Tx(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Ax(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Rx(s,t){return s+Math.random()*(t-s)}function Cx(s){return s*(.5-Math.random())}function Px(s){s!==void 0&&(qd=s);let t=qd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ix(s){return s*bo}function Lx(s){return s*Dr}function Dx(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Nx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function hf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ux(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*d,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function uf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function h0(s,t){if(t.constructor===Float32Array)return s;let e=uf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function u0(s,t){if(t.constructor===Float32Array)return s;let e=uf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var kc={DEG2RAD:bo,RAD2DEG:Dr,generateUUID:er,clamp:fe,euclideanModulo:cf,mapLinear:Mx,inverseLerp:bx,lerp:So,damp:Sx,pingpong:wx,smoothstep:Ex,smootherstep:Tx,randInt:Ax,randFloat:Rx,randFloatSpread:Cx,seededRandom:Px,degToRad:Ix,radToDeg:Lx,isPowerOfTwo:Dx,ceilPowerOfTwo:Nx,floorPowerOfTwo:hf,setQuaternionFromProperEuler:Ux,normalize:u0,denormalize:h0},xf=class xf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xf.prototype.isVector2=!0;var pt=xf,le=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let M=Math.acos(m),v=Math.sin(M);g=Math.sin(g*M)/v,a=Math.sin(a*M)/v,l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+x*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+x*a;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),u=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yf=class yf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qh.copy(this).projectOnVector(t),this.sub(Qh)}reflect(t){return this.sub(Qh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yf.prototype.isVector3=!0;var D=yf,Qh=new D,Yd=new le,_f=class _f{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],M=i[1],v=i[4],b=i[7],A=i[2],S=i[5],_=i[8];return r[0]=o*x+a*M+l*A,r[3]=o*m+a*v+l*S,r[6]=o*g+a*b+l*_,r[1]=c*x+h*M+d*A,r[4]=c*m+h*v+d*S,r[7]=c*g+h*b+d*_,r[2]=u*x+f*M+p*A,r[5]=u*m+f*v+p*S,r[8]=u*g+f*b+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Mo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tu.makeScale(t,e)),this}rotate(t){return Mo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tu.makeRotation(-t)),this}translate(t,e){return Mo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};_f.prototype.isMatrix3=!0;var Jt=_f,tu=new Jt,$d=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zd=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kx(){let s={enabled:!0,workingColorSpace:Ao,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(i.r=Rr(i.r),i.g=Rr(i.g),i.b=Rr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===es?Ro:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ao]:{primaries:t,whitePoint:n,transfer:Ro,toXYZ:$d,fromXYZ:Zd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:$d,fromXYZ:Zd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),s}var pe=kx();function qi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var pr,El=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{pr===void 0&&(pr=Co("canvas")),pr.width=t.width,pr.height=t.height;let i=pr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=pr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Co("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ox=0,Nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(eu(i[o].image)):r.push(eu(i[o]))}else r=eu(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function eu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?El.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Fx=0,nu=new D,In=class s extends Ci{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ai,i=Ai,r=rn,o=Qi,a=Yn,l=wn,c=s.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=er(),this.name="",this.source=new Nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nu).x}get height(){return this.source.getSize(nu).y}get depth(){return this.source.getSize(nu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pr:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pr:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Ku;In.DEFAULT_ANISOTROPY=1;var vf=class vf{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,b=(f+1)/2,A=(g+1)/2,S=(h+u)/4,_=(d+x)/4,y=(p+m)/4;return v>b&&v>A?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=S/n,r=_/n):b>A?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=S/i,r=y/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=_/r,i=y/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vf.prototype.isVector4=!0;var ke=vf,Tl=class extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new In({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Nr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends Tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Po=class extends In{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends In{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Zl=class Zl{constructor(t,e,n,i,r,o,a,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,d,u,f,p,x,m)}set(t,e,n,i,r,o,a,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/mr.setFromMatrixColumn(t,0).length(),r=1/mr.setFromMatrixColumn(t,1).length(),o=1/mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zx,t,Bx)}lookAt(t,e,n){let i=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),fs.crossVectors(n,Xn),fs.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),fs.crossVectors(n,Xn)),fs.normalize(),Ha.crossVectors(Xn,fs),i[0]=fs.x,i[4]=Ha.x,i[8]=Xn.x,i[1]=fs.y,i[5]=Ha.y,i[9]=Xn.y,i[2]=fs.z,i[6]=Ha.z,i[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],v=n[7],b=n[11],A=n[15],S=i[0],_=i[4],y=i[8],I=i[12],R=i[1],L=i[5],O=i[9],Y=i[13],N=i[2],H=i[6],$=i[10],G=i[14],at=i[3],B=i[7],K=i[11],Q=i[15];return r[0]=o*S+a*R+l*N+c*at,r[4]=o*_+a*L+l*H+c*B,r[8]=o*y+a*O+l*$+c*K,r[12]=o*I+a*Y+l*G+c*Q,r[1]=h*S+d*R+u*N+f*at,r[5]=h*_+d*L+u*H+f*B,r[9]=h*y+d*O+u*$+f*K,r[13]=h*I+d*Y+u*G+f*Q,r[2]=p*S+x*R+m*N+g*at,r[6]=p*_+x*L+m*H+g*B,r[10]=p*y+x*O+m*$+g*K,r[14]=p*I+x*Y+m*G+g*Q,r[3]=M*S+v*R+b*N+A*at,r[7]=M*_+v*L+b*H+A*B,r[11]=M*y+v*O+b*$+A*K,r[15]=M*I+v*Y+b*G+A*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],M=l*f-c*u,v=a*f-c*d,b=a*u-l*d,A=o*f-c*h,S=o*u-l*h,_=o*d-a*h;return e*(x*M-m*v+g*b)-n*(p*M-m*A+g*S)+i*(p*v-x*A+g*_)-r*(p*b-x*S+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],M=e*a-n*o,v=e*l-i*o,b=e*c-r*o,A=n*l-i*a,S=n*c-r*a,_=i*c-r*l,y=h*x-d*p,I=h*m-u*p,R=h*g-f*p,L=d*m-u*x,O=d*g-f*x,Y=u*g-f*m,N=M*Y-v*O+b*L+A*R-S*I+_*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/N;return t[0]=(a*Y-l*O+c*L)*H,t[1]=(i*O-n*Y-r*L)*H,t[2]=(x*_-m*S+g*A)*H,t[3]=(u*S-d*_-f*A)*H,t[4]=(l*R-o*Y-c*I)*H,t[5]=(e*Y-i*R+r*I)*H,t[6]=(m*b-p*_-g*v)*H,t[7]=(h*_-u*b+f*v)*H,t[8]=(o*O-a*R+c*y)*H,t[9]=(n*R-e*O-r*y)*H,t[10]=(p*S-x*b+g*M)*H,t[11]=(d*b-h*S-f*M)*H,t[12]=(a*I-o*L-l*y)*H,t[13]=(e*L-n*I+i*y)*H,t[14]=(x*v-p*A-m*M)*H,t[15]=(h*A-d*v+u*M)*H,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,x=o*h,m=o*d,g=a*d,M=l*c,v=l*h,b=l*d,A=n.x,S=n.y,_=n.z;return i[0]=(1-(x+g))*A,i[1]=(f+b)*A,i[2]=(p-v)*A,i[3]=0,i[4]=(f-b)*S,i[5]=(1-(u+g))*S,i[6]=(m+M)*S,i[7]=0,i[8]=(p+v)*_,i[9]=(m-M)*_,i[10]=(1-(u+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=mr.set(i[0],i[1],i[2]).length(),a=mr.set(i[4],i[5],i[6]).length(),l=mr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),pi.copy(this);let c=1/o,h=1/a,d=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=d,pi.elements[9]*=d,pi.elements[10]*=d,e.setFromRotationMatrix(pi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=oi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===oi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ir)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=oi,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===oi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ir)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Zl.prototype.isMatrix4=!0;var Ht=Zl,mr=new D,pi=new Ht,zx=new D(0,0,0),Bx=new D(1,1,1),fs=new D,Ha=new D,Xn=new D,Kd=new Ht,Jd=new le,be=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};be.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hx=0,jd=new D,gr=new le,Hi=new Ht,Ga=new D,po=new D,Gx=new D,Vx=new le,Qd=new D(1,0,0),tp=new D(0,1,0),ep=new D(0,0,1),np={type:"added"},Wx={type:"removed"},xr={type:"childadded",child:null},iu={type:"childremoved",child:null},un=class s extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new be,n=new le,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Jt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(Qd,t)}rotateY(t){return this.rotateOnAxis(tp,t)}rotateZ(t){return this.rotateOnAxis(ep,t)}translateOnAxis(t,e){return jd.copy(t).applyQuaternion(this.quaternion),this.position.add(jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qd,t)}translateY(t){return this.translateOnAxis(tp,t)}translateZ(t){return this.translateOnAxis(ep,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ga.copy(t):Ga.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(po,Ga,this.up):Hi.lookAt(Ga,po,this.up),this.quaternion.setFromRotationMatrix(Hi),i&&(Hi.extractRotation(i.matrixWorld),gr.setFromRotationMatrix(Hi),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(np),xr.child=t,this.dispatchEvent(xr),xr.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wx),iu.child=t,this.dispatchEvent(iu),iu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(np),xr.child=t,this.dispatchEvent(xr),xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,t,Gx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,Vx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};un.DEFAULT_UP=new D(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ve=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xx={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},f0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Va={h:0,s:0,l:0};function su(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=pe.workingColorSpace){if(t=cf(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=su(o,r,t+1/3),this.g=su(o,r,t),this.b=su(o,r,t-1/3)}return pe.colorSpaceToWorking(this,i),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=f0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return pe.workingToColorSpace(bn.copy(this),t),Math.round(fe(bn.r*255,0,255))*65536+Math.round(fe(bn.g*255,0,255))*256+Math.round(fe(bn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(bn.copy(this),e);let n=bn.r,i=bn.g,r=bn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=$e){pe.workingToColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,i=bn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(Va);let n=So(ds.h,Va.h,e),i=So(ds.s,Va.s,e),r=So(ds.l,Va.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new lt;lt.NAMES=f0;var Lo=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new lt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Do=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new be,this.environmentIntensity=1,this.environmentRotation=new be,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mi=new D,Gi=new D,ru=new D,Vi=new D,yr=new D,_r=new D,ip=new D,ou=new D,au=new D,lu=new D,cu=new ke,hu=new ke,uu=new ke,xs=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),mi.subVectors(t,e),i.cross(mi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){mi.subVectors(i,e),Gi.subVectors(n,e),ru.subVectors(t,e);let o=mi.dot(mi),a=mi.dot(Gi),l=mi.dot(ru),c=Gi.dot(Gi),h=Gi.dot(ru),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(o,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return cu.setScalar(0),hu.setScalar(0),uu.setScalar(0),cu.fromBufferAttribute(t,e),hu.fromBufferAttribute(t,n),uu.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(cu,r.x),o.addScaledVector(hu,r.y),o.addScaledVector(uu,r.z),o}static isFrontFacing(t,e,n,i){return mi.subVectors(n,e),Gi.subVectors(t,e),mi.cross(Gi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),mi.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;yr.subVectors(i,n),_r.subVectors(r,n),ou.subVectors(t,n);let l=yr.dot(ou),c=_r.dot(ou);if(l<=0&&c<=0)return e.copy(n);au.subVectors(t,i);let h=yr.dot(au),d=_r.dot(au);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(yr,o);lu.subVectors(t,r);let f=yr.dot(lu),p=_r.dot(lu);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(_r,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return ip.subVectors(r,i),a=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(ip,a);let g=1/(m+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(yr,o).addScaledVector(_r,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},On=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),Xa.subVectors(this.max,mo),vr.subVectors(t.a,mo),Mr.subVectors(t.b,mo),br.subVectors(t.c,mo),ps.subVectors(Mr,vr),ms.subVectors(br,Mr),Bs.subVectors(vr,br);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Bs.z,Bs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Bs.z,0,-Bs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Bs.y,Bs.x,0];return!fu(e,vr,Mr,br,Xa)||(e=[1,0,0,0,1,0,0,0,1],!fu(e,vr,Mr,br,Xa))?!1:(qa.crossVectors(ps,ms),e=[qa.x,qa.y,qa.z],fu(e,vr,Mr,br,Xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new D,new D,new D,new D,new D,new D,new D,new D],gi=new D,Wa=new On,vr=new D,Mr=new D,br=new D,ps=new D,ms=new D,Bs=new D,mo=new D,Xa=new D,qa=new D,Hs=new D;function fu(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Hs.fromArray(s,r);let a=i.x*Math.abs(Hs.x)+i.y*Math.abs(Hs.y)+i.z*Math.abs(Hs.z),l=t.dot(Hs),c=e.dot(Hs),h=n.dot(Hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qe=new D,Ya=new pt,qx=0,Me=class extends Ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=r0,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?uf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):h0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):u0(t,this.array)}};var No=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Uo=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yx=new On,go=new D,du=new D,Pn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yx.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(go,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(du.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(du)),this.expandByPoint(go.copy(t.center).sub(du))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$x=0,ri=new Ht,pu=new un,Sr=new D,qn=new On,xo=new On,nn=new D,me=class s extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_x(t)?Uo:No)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return pu.lookAt(t),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];xo.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(qn.min,xo.min),qn.expandByPoint(nn),nn.addVectors(qn.max,xo.max),qn.expandByPoint(nn)):(qn.expandByPoint(xo.min),qn.expandByPoint(xo.max))}qn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)nn.fromBufferAttribute(a,c),l&&(Sr.fromBufferAttribute(t,c),nn.add(Sr)),i=Math.max(i,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Me(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new D,l[I]=new D;let h=new D,d=new D,u=new D,f=new pt,p=new pt,x=new pt,m=new D,g=new D;function M(I,R,L){c[I]=c[R]=c[L]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,L),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(O),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(O),a[I].add(m),a[R].add(m),a[L].add(m),l[I].add(g),l[R].add(g),l[L].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,R=v.length;I<R;++I){let L=v[I],O=L.start,Y=L.count;for(let N=O,H=O+Y;N<H;N+=3)M(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let b=new D,A=new D,S=new D,_=new D;function y(I){S.fromBufferAttribute(i,I),_.copy(S);let R=a[I];b.copy(R),b.sub(S.multiplyScalar(S.dot(R))).normalize(),A.crossVectors(_,R);let O=A.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,O)}for(let I=0,R=n.count;I<R;++I)c[I]&&y(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Me(u,h,d)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mu=new D,Zx=new D,Kx=new Jt,xi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=mu.subVectors(n,e).cross(Zx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(mu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kx.getNormalMatrix(t),i=this.coplanarPoint(mu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jx=0,$i=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=er(),this.name="",this.type="Material",this.blending=ji,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hu,this.blendDst=Gu,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ml,this.stencilZFail=ml,this.stencilZPass=ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Xi=new D,gu=new D,$a=new D,Za=new D,ko=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){gu.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),Za.copy(this.origin).sub(gu);let r=t.distanceTo(e)*.5,o=-this.direction.dot($a),a=Za.dot(this.direction),l=-Za.dot($a),c=Za.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(gu).addScaledVector($a,u),f}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),i=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,M=n.y-o.y,v=n.z-o.z,b=Math.abs(l),A=Math.abs(c),S=Math.abs(h),_,y,I,R,L,O,Y,N,H,$,G,at;if(b>=A&&b>=S?(I=l,O=d,H=p,at=g,l>=0?(_=c,y=h,R=u,L=f,Y=x,N=m,$=M,G=v):(_=h,y=c,R=f,L=u,Y=m,N=x,$=v,G=M)):A>=S?(I=c,O=u,H=x,at=M,c>=0?(_=h,y=l,R=f,L=d,Y=m,N=p,$=v,G=g):(_=l,y=h,R=d,L=f,Y=p,N=m,$=g,G=v)):(I=h,O=f,H=m,at=v,h>=0?(_=l,y=c,R=d,L=u,Y=p,N=x,$=g,G=M):(_=c,y=l,R=u,L=d,Y=x,N=p,$=M,G=g)),I===0)return null;let B=_/I,K=y/I,Q=1/I,Et=R-B*O,Pt=L-K*O,J=Y-B*H,mt=N-K*H,It=$-B*at,Ft=G-K*at,Tt=It*mt-Ft*J,Bt=Et*Ft-Pt*It,we=J*Pt-mt*Et;if(i){if(Tt<0||Bt<0||we<0)return null}else if((Tt<0||Bt<0||we<0)&&(Tt>0||Bt>0||we>0))return null;let Wt=Tt+Bt+we;if(Wt===0)return null;let se=Q*(Tt*O+Bt*H+we*at);return(Wt>0?se<0:se>0)?null:this.at(se/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fn=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new be,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},sp=new Ht,Gs=new ko,Ka=new Pn,rp=new D,Ja=new D,ja=new D,Qa=new D,xu=new D,tl=new D,op=new D,el=new D,zt=class extends un{constructor(t=new me,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){tl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(xu.fromBufferAttribute(d,t),o?tl.addScaledVector(xu,h):tl.addScaledVector(xu.sub(e),h))}e.add(tl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(r),Gs.copy(t.ray).recast(t.near),!(Ka.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(Ka,rp)===null||Gs.origin.distanceToSquared(rp)>(t.far-t.near)**2))&&(sp.copy(r).invert(),Gs.copy(t.ray).applyMatrix4(sp),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gs)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=M,A=v;b<A;b+=3){let S=a.getX(b),_=a.getX(b+1),y=a.getX(b+2);i=nl(this,g,t,n,c,h,d,S,_,y),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=a.getX(m),v=a.getX(m+1),b=a.getX(m+2);i=nl(this,o,t,n,c,h,d,M,v,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=M,A=v;b<A;b+=3){let S=b,_=b+1,y=b+2;i=nl(this,g,t,n,c,h,d,S,_,y),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=m,v=m+1,b=m+2;i=nl(this,o,t,n,c,h,d,M,v,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function jx(s,t,e,n,i,r,o,a){let l;if(t.side===dn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Ss,a),l===null)return null;el.copy(a),el.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(el);return c<e.near||c>e.far?null:{distance:c,point:el.clone(),object:s}}function nl(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Ja),s.getVertexPosition(l,ja),s.getVertexPosition(c,Qa);let h=jx(s,t,e,n,Ja,ja,Qa,op);if(h){let d=new D;xs.getBarycoord(op,Ja,ja,Qa,d),i&&(h.uv=xs.getInterpolatedAttribute(i,a,l,c,d,new pt)),r&&(h.uv1=xs.getInterpolatedAttribute(r,a,l,c,d,new pt)),o&&(h.normal=xs.getInterpolatedAttribute(o,a,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};xs.getNormal(Ja,ja,Qa,u.normal),h.face=u,h.barycoord=d}return h}var ai=class extends In{constructor(t=null,e=1,n=1,i,r,o,a,l,c=sn,h=sn,d,u){super(null,o,a,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xs=class extends Me{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wr=new Ht,ap=new Ht,il=[],lp=new On,Qx=new Ht,yo=new zt,_o=new Pn,ie=class extends zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Qx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),lp.copy(t.boundingBox).applyMatrix4(wr),this.boundingBox.union(lp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),_o.copy(t.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(_o)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(n),t.ray.intersectsSphere(_o)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,wr),ap.multiplyMatrices(n,wr),yo.matrixWorld=ap,yo.raycast(t,il);for(let o=0,a=il.length;o<a;o++){let l=il[o];l.instanceId=r,l.object=this,e.push(l)}il.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ai(new Float32Array(i*this.count),i,this.count,Wr,Fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vs=new Pn,ty=new pt(.5,.5),sl=new D,Zi=class{constructor(t=new xi,e=new xi,n=new xi,i=new xi,r=new xi,o=new xi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],M=r[12],v=r[13],b=r[14],A=r[15];if(i[0].setComponents(c-o,f-h,g-p,A-M).normalize(),i[1].setComponents(c+o,f+h,g+p,A+M).normalize(),i[2].setComponents(c+a,f+d,g+x,A+v).normalize(),i[3].setComponents(c-a,f-d,g-x,A-v).normalize(),n)i[4].setComponents(l,u,m,b).normalize(),i[5].setComponents(c-l,f-u,g-m,A-b).normalize();else if(i[4].setComponents(c-l,f-u,g-m,A-b).normalize(),e===oi)i[5].setComponents(c+l,f+u,g+m,A+b).normalize();else if(e===Ir)i[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let e=ty.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(sl.x=i.normal.x>0?t.max.x:t.min.x,sl.y=i.normal.y>0?t.max.y:t.min.y,sl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cp=new Ht,Oo=class s{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];cp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Zi),n[i].setFromProjectionMatrix(cp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Zi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};function yu(s,t){return s-t}function ey(s,t){return s.z-t.z}function ny(s,t){return t.z-s.z}var Cu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},kn=new Ht,iy=new lt(1,1,1),sy=new Zi,ry=new Oo,rl=new On,Ws=new Pn,_u=new D,hp=new D,up=new D,oy=new D,vu=new Cu,Sn=new zt,ol=[];function ay(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,s.getComponent(r,o))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function Ei(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var yi=class extends zt{constructor(t,e,n=e*2,i){super(new me,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new ai(e,t,t,Yn,Fn);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new ai(e,t,t,sa,ci);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new ai(e,t,t,Yn,Fn);n.colorSpace=pe.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),d=new Me(h,l,c);e.setAttribute(r,d)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new Me(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,kn),this.getBoundingBoxAt(r,rl).applyMatrix4(kn),t.union(rl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,kn),this.getBoundingSphereAt(r,Ws).applyMatrix4(kn),t.union(Ws)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(yu),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;kn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(iy.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(yu),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(i&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let d=e.getAttribute(h),u=n.getAttribute(h);ay(d,u,l);let f=d.itemSize;for(let p=d.count,x=c;p<x;p++){let m=l+p;for(let g=0;g<f;g++)u.setComponent(m,g,0)}u.needsUpdate=!0,u.addUpdateRange(l*f,c*f)}if(i){let h=a.indexStart,d=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let u=0;u<o.count;u++)r.setX(h+u,l+o.getX(u));for(let u=o.count,f=d;u<f;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=i[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:d,reservedIndexCount:u}=c,f=r.index,p=f.array,x=t-d;for(let m=h;m<h+u;m++)p[m]=p[m]+x;f.array.copyWithin(e,h,h+u),f.addUpdateRange(e,u),f.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:d}=c,u=r.attributes;for(let f in u){let p=u[f],{array:x,itemSize:m}=p;x.copyWithin(t*m,h*m,(h+d)*m),p.addUpdateRange(t*m,d*m),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new On,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint(_u.fromBufferAttribute(a,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new Pn;this.getBoundingBoxAt(t,rl),rl.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let d=c;o&&(d=o.getX(d)),_u.fromBufferAttribute(a,d),l=Math.max(l,r.center.distanceToSquared(_u))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(yu);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);Ei(this._multiDrawCounts,i),Ei(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let o=new Int32Array(t),a=new Int32Array(t),l=new Int32Array(t);Ei(this._mergedDrawCounts,o),Ei(this._mergedDrawStarts,a),Ei(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=o,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,d=this._colorsTexture;c.dispose(),this._initIndirectTexture(),Ei(c.image.data,this._indirectTexture.image.data),h.dispose(),this._initMatricesTexture(),Ei(h.image.data,this._matricesTexture.image.data),d&&(d.dispose(),this._initColorsTexture(),Ei(d.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new me,this._initializeGeometry(r));let o=this.geometry;r.index&&Ei(r.index.array,o.index.array);for(let a in r.attributes)Ei(r.attributes[a].array,o.attributes[a].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Sn.material=this.material,Sn.geometry.index=o.index,Sn.geometry.attributes=o.attributes,Sn.geometry.boundingBox===null&&(Sn.geometry.boundingBox=new On),Sn.geometry.boundingSphere===null&&(Sn.geometry.boundingSphere=new Pn);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=i[c];Sn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Sn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Sn.geometry.boundingBox),this.getBoundingSphereAt(c,Sn.geometry.boundingSphere),Sn.raycast(t,ol);for(let d=0,u=ol.length;d<u;d++){let f=ol[d];f.object=this,f.batchId=a,e.push(f)}ol.length=0}Sn.material=null,Sn.geometry.index=null,Sn.geometry.attributes={},Sn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(t,e,n,i="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let r=e.getIndex(),o=r===null?1:r.array.BYTES_PER_ELEMENT,a=1;n.wireframe&&(a=2,o=e.attributes.position.count>65535?4:2);let l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,d=this._mergedDrawStarts,u=this._mergedDrawCounts,f=this._mergedDrawInstanceCounts,p=this._geometryInfo,x=this.perObjectFrustumCulled,m=this._indirectTexture,g=m.image.data,M=t.isArrayCamera?ry:sy;x&&(t.isArrayCamera?M.setFromArrayCamera(t):(kn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),M.setFromProjectionMatrix(kn,t.coordinateSystem,t.reversedDepth)));let v=0,b=0;if(this.sortObjects){kn.copy(this.matrixWorld).invert(),hp.setFromMatrixPosition(t.matrixWorld).applyMatrix4(kn),up.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(kn);for(let _=0,y=l.length;_<y;_++)if(l[_].visible&&l[_].active){let I=l[_].geometryIndex;this.getMatrixAt(_,kn),this.getBoundingSphereAt(I,Ws).applyMatrix4(kn);let R=!1;if(x&&(R=!M.intersectsSphere(Ws)),!R){let L=p[I],O=oy.subVectors(Ws.center,hp).dot(up);vu.push(L.start,L.count,O,_)}}let A=vu.list,S=this.customSort;S===null?A.sort(n.transparent?ny:ey):S.call(this,A,t);for(let _=0,y=A.length;_<y;_++){let I=A[_],R=I.start*o*a,L=I.count*a;i==="merged"?b>0&&d[b-1]===R&&u[b-1]===L?f[b-1]++:(d[b]=R,u[b]=L,f[b]=1,b++):(c[v]=R,h[v]=L),g[v]=I.index,v++}vu.reset()}else for(let A=0,S=l.length;A<S;A++)if(l[A].visible&&l[A].active){let _=l[A].geometryIndex,y=!1;if(x&&(this.getMatrixAt(A,kn),this.getBoundingSphereAt(_,Ws).applyMatrix4(kn),y=!M.intersectsSphere(Ws)),!y){let I=p[_],R=I.start*o*a,L=I.count*a;i==="merged"?b>0&&d[b-1]===R&&u[b-1]===L?f[b-1]++:(d[b]=R,u[b]=L,f[b]=1,b++):(c[v]=R,h[v]=L),g[v]=A,v++}}m.needsUpdate=!0,this._multiDrawCount=v,this._mergedDrawCount=b,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,i,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(t,e,n,i,r,o){t.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,o)}};var kr=class extends $i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fp=new Ht,Pu=new ko,al=new Pn,ll=new D,qs=class extends un{constructor(t=new me,e=new kr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(i),al.radius+=r,t.ray.intersectsSphere(al)===!1)return;fp.copy(i).invert(),Pu.copy(t.ray).applyMatrix4(fp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,x=f;p<x;p++){let m=c.getX(p);ll.fromBufferAttribute(d,m),dp(ll,m,l,i,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,x=f;p<x;p++)ll.fromBufferAttribute(d,p),dp(ll,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function dp(s,t,e,n,i,r,o){let a=Pu.distanceSqToPoint(s);if(a<e){let l=new D;Pu.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Fo=class extends In{constructor(t=[],e=Qs,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ki=class extends In{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ji=class extends In{constructor(t,e,n=ci,i,r,o,a=sn,l=sn,c,h=Yi,d=1){if(h!==Yi&&h!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zo=class extends Ji{constructor(t,e=ci,n=Qs,i,r,o=sn,a=sn,l,c=Yi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Bo=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ye=class s extends me{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2));function p(x,m,g,M,v,b,A,S,_,y,I){let R=b/_,L=A/y,O=b/2,Y=A/2,N=S/2,H=_+1,$=y+1,G=0,at=0,B=new D;for(let K=0;K<$;K++){let Q=K*L-Y;for(let Et=0;Et<H;Et++){let Pt=Et*R-O;B[x]=Pt*M,B[m]=Q*v,B[g]=N,c.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[g]=S>0?1:-1,h.push(B.x,B.y,B.z),d.push(Et/_),d.push(1-K/y),G+=1}}for(let K=0;K<y;K++)for(let Q=0;Q<_;Q++){let Et=u+Q+H*K,Pt=u+Q+H*(K+1),J=u+(Q+1)+H*(K+1),mt=u+(Q+1)+H*K;l.push(Et,Pt,mt),l.push(Pt,J,mt),at+=6}a.addGroup(f,at,I),f+=at,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ys=class s extends me{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ne=class s extends me{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],m=n/2,g=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function M(){let b=new D,A=new D,S=0,_=(e-t)/n;for(let y=0;y<=r;y++){let I=[],R=y/r,L=R*(e-t)+t;for(let O=0;O<=i;O++){let Y=O/i,N=Y*l+a,H=Math.sin(N),$=Math.cos(N);A.x=L*H,A.y=-R*n+m,A.z=L*$,d.push(A.x,A.y,A.z),b.set(H,_,$).normalize(),u.push(b.x,b.y,b.z),f.push(Y,1-R),I.push(p++)}x.push(I)}for(let y=0;y<i;y++)for(let I=0;I<r;I++){let R=x[I][y],L=x[I+1][y],O=x[I+1][y+1],Y=x[I][y+1];(t>0||I!==0)&&(h.push(R,L,Y),S+=3),(e>0||I!==r-1)&&(h.push(L,O,Y),S+=3)}c.addGroup(g,S,0),g+=S}function v(b){let A=p,S=new pt,_=new D,y=0,I=b===!0?t:e,R=b===!0?1:-1;for(let O=1;O<=i;O++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),p++;let L=p;for(let O=0;O<=i;O++){let N=O/i*l+a,H=Math.cos(N),$=Math.sin(N);_.x=I*$,_.y=m*R,_.z=I*H,d.push(_.x,_.y,_.z),u.push(0,R,0),S.x=H*.5+.5,S.y=$*.5*R+.5,f.push(S.x,S.y),p++}for(let O=0;O<i;O++){let Y=A+O,N=L+O;b===!0?h.push(N,N+1,Y):h.push(N+1,N,Y),y+=3}c.addGroup(g,y,b===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pi=class s extends Ne{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rl=class s extends me{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new D,b=new D,A=new D;for(let S=0;S<e.length;S+=3)f(e[S+0],v),f(e[S+1],b),f(e[S+2],A),l(v,b,A,M)}function l(M,v,b,A){let S=A+1,_=[];for(let y=0;y<=S;y++){_[y]=[];let I=M.clone().lerp(b,y/S),R=v.clone().lerp(b,y/S),L=S-y;for(let O=0;O<=L;O++)O===0&&y===S?_[y][O]=I:_[y][O]=I.clone().lerp(R,O/L)}for(let y=0;y<S;y++)for(let I=0;I<2*(S-y)-1;I++){let R=Math.floor(I/2);I%2===0?(u(_[y][R+1]),u(_[y+1][R]),u(_[y][R])):(u(_[y][R+1]),u(_[y+1][R+1]),u(_[y+1][R]))}}function c(M){let v=new D;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(M),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){let M=new D;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let b=m(M)/2/Math.PI+.5,A=g(M)/Math.PI+.5;o.push(b,1-A)}p(),d()}function d(){for(let M=0;M<o.length;M+=6){let v=o[M+0],b=o[M+2],A=o[M+4],S=Math.max(v,b,A),_=Math.min(v,b,A);S>.9&&_<.1&&(v<.2&&(o[M+0]+=1),b<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,v){let b=M*3;v.x=t[b+0],v.y=t[b+1],v.z=t[b+2]}function p(){let M=new D,v=new D,b=new D,A=new D,S=new pt,_=new pt,y=new pt;for(let I=0,R=0;I<r.length;I+=9,R+=6){M.set(r[I+0],r[I+1],r[I+2]),v.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),S.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),y.set(o[R+4],o[R+5]),A.copy(M).add(v).add(b).divideScalar(3);let L=m(A);x(S,R+0,M,L),x(_,R+2,v,L),x(y,R+4,b,L)}}function x(M,v,b,A){A<0&&M.x===1&&(o[v]=M.x-1),b.x===0&&b.z===0&&(o[v]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new pt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,i=[],r=[],o=[],a=new D,l=new Ht;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(fe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(fe(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Or=class extends Zn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Cl=class extends Or{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ff(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var pp=new D,mp=new D,Mu=new ff,bu=new ff,Su=new ff,Pl=class extends Zn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(mp.subVectors(i[0],i[1]).add(i[0]),c=mp);let d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(pp.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=pp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Mu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,m),bu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,m),Su.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Mu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),bu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Su.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Mu.calc(l),bu.calc(l),Su.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gp(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function ly(s,t){let e=1-s;return e*e*t}function cy(s,t){return 2*(1-s)*s*t}function hy(s,t){return s*s*t}function wo(s,t,e,n){return ly(s,t)+cy(s,e)+hy(s,n)}function uy(s,t){let e=1-s;return e*e*e*t}function fy(s,t){let e=1-s;return 3*e*e*s*t}function dy(s,t){return 3*(1-s)*s*s*t}function py(s,t){return s*s*s*t}function Eo(s,t,e,n,i){return uy(s,t)+fy(s,e)+dy(s,n)+py(s,i)}var Ho=class extends Zn{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Eo(t,i.x,r.x,o.x,a.x),Eo(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Il=class extends Zn{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Eo(t,i.x,r.x,o.x,a.x),Eo(t,i.y,r.y,o.y,a.y),Eo(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Go=class extends Zn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ll=class extends Zn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends Zn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(wo(t,i.x,r.x,o.x),wo(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dl=class extends Zn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(wo(t,i.x,r.x,o.x),wo(t,i.y,r.y,o.y),wo(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(gp(a,l.x,c.x,h.x,d.x),gp(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new pt().fromArray(i))}return this}},Iu=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:Pl,CubicBezierCurve:Ho,CubicBezierCurve3:Il,EllipseCurve:Or,LineCurve:Go,LineCurve3:Ll,QuadraticBezierCurve:Vo,QuadraticBezierCurve3:Dl,SplineCurve:Wo}),Nl=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Iu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Iu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Xo=class extends Nl{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Go(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Vo(this.currentPoint.clone(),new pt(t,e),new pt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Ho(this.currentPoint.clone(),new pt(t,e),new pt(n,i),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Wo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Or(t,e,n,i,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_s=class extends Xo{constructor(t){super(t),this.uuid=er(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Xo().fromJSON(i))}return this}};function my(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=d0(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=vy(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,d=l;for(let u=e;u<i;u+=e){let f=s[u],p=s[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return qo(r,o,e,a,l,c,0),o}function d0(s,t,e,n,i){let r;if(i===Iy(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=xp(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=xp(o/n|0,s[o],s[o+1],r);return r&&Fr(r,r.next)&&($o(r),r=r.next),r}function Ys(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Fr(e,e.next)||ze(e.prev,e,e.next)===0)){if($o(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function qo(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Ey(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?xy(s,n,i,r):gy(s)){t.push(l.i,s.i,c.i),$o(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=yy(Ys(s),t),qo(s,t,e,n,i,r,2)):o===2&&_y(s,t,e,n,i,r):qo(Ys(s),t,e,n,i,r,1);break}}}function gy(s){let t=s.prev,e=s,n=s.next;if(ze(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),d=Math.min(a,l,c),u=Math.max(i,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&vo(i,a,r,l,o,c,p.x,p.y)&&ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function xy(s,t,e,n){let i=s.prev,r=s,o=s.next;if(ze(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),x=Math.max(a,l,c),m=Math.max(h,d,u),g=Lu(f,p,t,e,n),M=Lu(x,m,t,e,n),v=s.prevZ,b=s.nextZ;for(;v&&v.z>=g&&b&&b.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&vo(a,h,l,d,c,u,v.x,v.y)&&ze(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&vo(a,h,l,d,c,u,b.x,b.y)&&ze(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&vo(a,h,l,d,c,u,v.x,v.y)&&ze(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=M;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&vo(a,h,l,d,c,u,b.x,b.y)&&ze(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function yy(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Fr(n,i)&&m0(n,e,e.next,i)&&Yo(n,i)&&Yo(i,n)&&(t.push(n.i,e.i,i.i),$o(e),$o(e.next),e=s=i),e=e.next}while(e!==s);return Ys(e)}function _y(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ry(o,a)){let l=g0(o,a);o=Ys(o,o.next),l=Ys(l,l.next),qo(o,t,e,n,i,r,0),qo(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function vy(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=d0(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Ay(c))}i.sort(My);for(let r=0;r<i.length;r++)e=by(i[r],e);return e}function My(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function by(s,t){let e=Sy(s,t);if(!e)return t;let n=g0(e,s);return Ys(n,n.next),Ys(e,e.next)}function Sy(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Fr(s,e))return e;do{if(Fr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&p0(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Yo(e,s)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&wy(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function wy(s,t){return ze(s.prev,s,t.prev)<0&&ze(t.next,s,s.next)<0}function Ey(s,t,e,n){let i=s;do i.z===0&&(i.z=Lu(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ty(i)}function Ty(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Lu(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Ay(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function p0(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function vo(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&p0(s,t,e,n,i,r,o,a)}function Ry(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Cy(s,t)&&(Yo(s,t)&&Yo(t,s)&&Py(s,t)&&(ze(s.prev,s,t.prev)||ze(s,t.prev,t))||Fr(s,t)&&ze(s.prev,s,s.next)>0&&ze(t.prev,t,t.next)>0)}function ze(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Fr(s,t){return s.x===t.x&&s.y===t.y}function m0(s,t,e,n){let i=hl(ze(s,t,e)),r=hl(ze(s,t,n)),o=hl(ze(e,n,s)),a=hl(ze(e,n,t));return!!(i!==r&&o!==a||i===0&&cl(s,e,t)||r===0&&cl(s,n,t)||o===0&&cl(e,s,n)||a===0&&cl(e,t,n))}function cl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function hl(s){return s>0?1:s<0?-1:0}function Cy(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&m0(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Yo(s,t){return ze(s.prev,s,s.next)<0?ze(s,t,s.next)>=0&&ze(s,s.prev,t)>=0:ze(s,t,s.prev)<0||ze(s,s.next,t)<0}function Py(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function g0(s,t){let e=Du(s.i,s.x,s.y),n=Du(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xp(s,t,e,n){let i=Du(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function $o(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Du(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Iy(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Nu=class{static triangulate(t,e,n=2){return my(t,e,n)}},Ri=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];yp(t),_p(n,t);let o=t.length;e.forEach(yp);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,_p(n,e[l]);let a=Nu.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function yp(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function _p(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Zo=class s extends me{constructor(t=new _s([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ne(i,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Ly,v,b=!1,A,S,_,y;if(g){v=g.getSpacedPoints(h),b=!0,u=!1;let st=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,st),S=new D,_=new D,y=new D}u||(m=0,f=0,p=0,x=0);let I=a.extractPoints(c),R=I.shape,L=I.holes;if(!Ri.isClockWise(R)){R=R.reverse();for(let st=0,ut=L.length;st<ut;st++){let dt=L[st];Ri.isClockWise(dt)&&(L[st]=dt.reverse())}}function Y(st){let dt=10000000000000001e-36,U=st[0];for(let X=1;X<=st.length;X++){let rt=X%st.length,yt=st[rt],kt=yt.x-U.x,te=yt.y-U.y,de=kt*kt+te*te,z=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(U.x),Math.abs(U.y)),Ce=dt*z*z;if(de<=Ce){st.splice(rt,1),X--;continue}U=yt}}Y(R),L.forEach(Y);let N=L.length,H=R;for(let st=0;st<N;st++){let ut=L[st];R=R.concat(ut)}function $(st,ut,dt){return ut||Yt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(ut,dt)}let G=R.length;function at(st,ut,dt){let U,X,rt,yt=st.x-ut.x,kt=st.y-ut.y,te=dt.x-st.x,de=dt.y-st.y,z=yt*yt+kt*kt,Ce=yt*de-kt*te;if(Math.abs(Ce)>Number.EPSILON){let Kt=Math.sqrt(z),ye=Math.sqrt(te*te+de*de),bt=ut.x-kt/Kt,Be=ut.y+yt/Kt,Xt=dt.x-de/ye,Zt=dt.y+te/ye,P=((Xt-bt)*de-(Zt-Be)*te)/(yt*de-kt*te);U=bt+yt*P-st.x,X=Be+kt*P-st.y;let w=U*U+X*X;if(w<=2)return new pt(U,X);rt=Math.sqrt(w/2)}else{let Kt=!1;yt>Number.EPSILON?te>Number.EPSILON&&(Kt=!0):yt<-Number.EPSILON?te<-Number.EPSILON&&(Kt=!0):Math.sign(kt)===Math.sign(de)&&(Kt=!0),Kt?(U=-kt,X=yt,rt=Math.sqrt(z)):(U=yt,X=kt,rt=Math.sqrt(z/2))}return new pt(U/rt,X/rt)}let B=[];for(let st=0,ut=H.length,dt=ut-1,U=st+1;st<ut;st++,dt++,U++)dt===ut&&(dt=0),U===ut&&(U=0),B[st]=at(H[st],H[dt],H[U]);let K=[],Q,Et=B.concat();for(let st=0,ut=N;st<ut;st++){let dt=L[st];Q=[];for(let U=0,X=dt.length,rt=X-1,yt=U+1;U<X;U++,rt++,yt++)rt===X&&(rt=0),yt===X&&(yt=0),Q[U]=at(dt[U],dt[rt],dt[yt]);K.push(Q),Et=Et.concat(Q)}let Pt;if(m===0)Pt=Ri.triangulateShape(H,L);else{let st=[],ut=[];for(let dt=0;dt<m;dt++){let U=dt/m,X=f*Math.cos(U*Math.PI/2),rt=p*Math.sin(U*Math.PI/2)+x;for(let yt=0,kt=H.length;yt<kt;yt++){let te=$(H[yt],B[yt],rt);Bt(te.x,te.y,-X),U===0&&st.push(te)}for(let yt=0,kt=N;yt<kt;yt++){let te=L[yt];Q=K[yt];let de=[];for(let z=0,Ce=te.length;z<Ce;z++){let Kt=$(te[z],Q[z],rt);Bt(Kt.x,Kt.y,-X),U===0&&de.push(Kt)}U===0&&ut.push(de)}}Pt=Ri.triangulateShape(st,ut)}let J=Pt.length,mt=p+x;for(let st=0;st<G;st++){let ut=u?$(R[st],Et[st],mt):R[st];b?(_.copy(A.normals[0]).multiplyScalar(ut.x),S.copy(A.binormals[0]).multiplyScalar(ut.y),y.copy(v[0]).add(_).add(S),Bt(y.x,y.y,y.z)):Bt(ut.x,ut.y,0)}for(let st=1;st<=h;st++)for(let ut=0;ut<G;ut++){let dt=u?$(R[ut],Et[ut],mt):R[ut];b?(_.copy(A.normals[st]).multiplyScalar(dt.x),S.copy(A.binormals[st]).multiplyScalar(dt.y),y.copy(v[st]).add(_).add(S),Bt(y.x,y.y,y.z)):Bt(dt.x,dt.y,d/h*st)}for(let st=m-1;st>=0;st--){let ut=st/m,dt=f*Math.cos(ut*Math.PI/2),U=p*Math.sin(ut*Math.PI/2)+x;for(let X=0,rt=H.length;X<rt;X++){let yt=$(H[X],B[X],U);Bt(yt.x,yt.y,d+dt)}for(let X=0,rt=L.length;X<rt;X++){let yt=L[X];Q=K[X];for(let kt=0,te=yt.length;kt<te;kt++){let de=$(yt[kt],Q[kt],U);b?Bt(de.x,de.y+v[h-1].y,v[h-1].x+dt):Bt(de.x,de.y,d+dt)}}}It(),Ft();function It(){let st=i.length/3;if(u){let ut=0,dt=G*ut;for(let U=0;U<J;U++){let X=Pt[U];we(X[2]+dt,X[1]+dt,X[0]+dt)}ut=h+m*2,dt=G*ut;for(let U=0;U<J;U++){let X=Pt[U];we(X[0]+dt,X[1]+dt,X[2]+dt)}}else{for(let ut=0;ut<J;ut++){let dt=Pt[ut];we(dt[2],dt[1],dt[0])}for(let ut=0;ut<J;ut++){let dt=Pt[ut];we(dt[0]+G*h,dt[1]+G*h,dt[2]+G*h)}}n.addGroup(st,i.length/3-st,0)}function Ft(){let st=i.length/3,ut=0;Tt(H,ut),ut+=H.length;for(let dt=0,U=L.length;dt<U;dt++){let X=L[dt];Tt(X,ut),ut+=X.length}n.addGroup(st,i.length/3-st,1)}function Tt(st,ut){let dt=st.length;for(;--dt>=0;){let U=dt,X=dt-1;X<0&&(X=st.length-1);for(let rt=0,yt=h+m*2;rt<yt;rt++){let kt=G*rt,te=G*(rt+1),de=ut+U+kt,z=ut+X+kt,Ce=ut+X+te,Kt=ut+U+te;Wt(de,z,Ce,Kt)}}}function Bt(st,ut,dt){l.push(st),l.push(ut),l.push(dt)}function we(st,ut,dt){se(st),se(ut),se(dt);let U=i.length/3,X=M.generateTopUV(n,i,U-3,U-2,U-1);he(X[0]),he(X[1]),he(X[2])}function Wt(st,ut,dt,U){se(st),se(ut),se(U),se(ut),se(dt),se(U);let X=i.length/3,rt=M.generateSideWallUV(n,i,X-6,X-3,X-2,X-1);he(rt[0]),he(rt[1]),he(rt[3]),he(rt[1]),he(rt[2]),he(rt[3])}function se(st){i.push(l[st*3+0]),i.push(l[st*3+1]),i.push(l[st*3+2])}function he(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Dy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Iu[i.type]().fromJSON(i)),new s(n,t.options)}},Ly={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new pt(r,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-d),new pt(u,1-p),new pt(x,1-g)]:[new pt(a,1-l),new pt(h,1-d),new pt(f,1-p),new pt(m,1-g)]}};function Dy(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var He=class s extends Rl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var _i=class s extends me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let M=g*u-o;for(let v=0;v<c;v++){let b=v*d-r;p.push(b,-M,0),x.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let v=M+c*g,b=M+c*(g+1),A=M+1+c*(g+1),S=M+1+c*g;f.push(v,b,S),f.push(b,A,S)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},li=class s extends me{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/i,f=new D,p=new pt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let M=g+m,v=M,b=M+n+1,A=M+n+2,S=M+1;a.push(v,b,S),a.push(b,A,S)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ko=class s extends me{constructor(t=new _s([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ne(i,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(o,2));function c(h){let d=i.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;Ri.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let M=p[m];Ri.isClockWise(M)===!0&&(p[m]=M.reverse())}let x=Ri.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let M=p[m];f=f.concat(M)}for(let m=0,g=f.length;m<g;m++){let M=f[m];i.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,g=x.length;m<g;m++){let M=x[m],v=M[0]+d,b=M[1]+d,A=M[2]+d;n.push(v,b,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ny(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function Ny(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var $s=class s extends me{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new D,f=new D,p=new D;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=i;g++){let M=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,M=(i+1)*(x-1)+m-1,v=(i+1)*(x-1)+m,b=(i+1)*x+m;l.push(g,M,b),l.push(M,v,b)}this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function nr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(vp(i))i.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(vp(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function En(s){let t={};for(let e=0;e<s.length;e++){let n=nr(s[e]);for(let i in n)t[i]=n[i]}return t}function vp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Uy(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function df(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var x0={clone:nr,merge:En},ky=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Oy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ky,this.fragmentShader=Oy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=Uy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new lt().setHex(i.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ke().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ht().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ul=class extends zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ue=class extends $i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new be,this.combine=Kl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zr=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kl=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Er(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ul(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var vs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ol=class extends vs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tu,endingEnd:Tu}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Au:r=t,a=2*e-n;break;case Ru:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Au:o=t,l=2*n-e;break;case Ru:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,v=(-1-f)*m+(1.5+f)*x+.5*p,b=f*m-f*x;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+M*o[c+A]+v*o[l+A]+b*o[d+A];return r}},Fl=class extends vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},zl=class extends vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Bl=class extends vs{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*u+p*2,M=d[g],v=d[g+1],b=t*u+p*2,A=h[b],S=h[b+1],_=zy(n,e,M,A,i);r[p]=y0(_,x,v,S,m)}return r}};function y0(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Fy(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function zy(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=y0(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=Fy(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Kn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ul(t.settings)&&(n.settings={inTangents:Er(t.settings.inTangents,Array),outTangents:Er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Bl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case To:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case pl:e=this.InterpolantFactoryMethodSmooth;break;case Eu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return pl;case this.InterpolantFactoryMethodBezier:return Eu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ul(this.settings)&&(Mp(this.settings.inTangents,t),Mp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ul(this.settings)&&(bp(this.settings.inTangents,t),bp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Yt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&vx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===pl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ul(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Mp(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function bp(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=wl;var Ms=class extends Kn{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=To;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Kn{constructor(t,e,n,i){super(t,e,n,i)}};Hl.prototype.ValueTypeName="color";var Gl=class extends Kn{constructor(t,e,n,i){super(t,e,n,i)}};Gl.prototype.ValueTypeName="number";var Vl=class extends vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)le.slerpFlat(r,0,o,c-a,o,c,l);return r}},Jo=class extends Kn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}};Jo.prototype.ValueTypeName="quaternion";Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Kn{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=To;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends Kn{constructor(t,e,n,i){super(t,e,n,i)}};Wl.prototype.ValueTypeName="vector";var Xl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_0=new Xl,ql=class{constructor(t){this.manager=t!==void 0?t:_0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var jo=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qo=class extends jo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},wu=new Ht,Sp=new D,wp=new D,Yl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sp),wp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){wu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(wu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Ir||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(wu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fl=new D,dl=new le,Ti=new D,ta=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fl,dl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,dl,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(fl,dl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,dl,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gs=new D,Ep=new pt,Tp=new pt,Cn=class extends ta{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,Ep,Tp),e.subVectors(Tp,Ep)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ea=class extends ta{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uu=class extends Yl{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},na=class extends jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Uu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Tr=-90,Ar=1,Br=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Cn(Tr,Ar,t,e);i.layers=this.layers,this.add(i);let r=new Cn(Tr,Ar,t,e);r.layers=this.layers,this.add(r);let o=new Cn(Tr,Ar,t,e);o.layers=this.layers,this.add(o);let a=new Cn(Tr,Ar,t,e);a.layers=this.layers,this.add(a);let l=new Cn(Tr,Ar,t,e);l.layers=this.layers,this.add(l);let c=new Cn(Tr,Ar,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},$l=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var pf="\\[\\]\\.:\\/",By=new RegExp("["+pf+"]","g"),mf="[^"+pf+"]",Hy="[^"+pf.replace("\\.","")+"]",Gy=/((?:WC+[\/:])*)/.source.replace("WC",mf),Vy=/(WCOD+)?/.source.replace("WCOD",Hy),Wy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mf),Xy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mf),qy=new RegExp("^"+Gy+Vy+Wy+Xy+"$"),Yy=["material","materials","bones","map"],ku=class{constructor(t,e,n){let i=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(By,"")}static parseTrackName(t){let e=qy.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Yy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=ku;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zw=new Float32Array(1);var Mf=class Mf{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Mf.prototype.isMatrix2=!0;var Ou=Mf;function gf(s,t,e,n){let i=$y(n);switch(e){case ef:return s*t;case Wr:return s*t/i.components*i.byteLength;case sa:return s*t/i.components*i.byteLength;case ws:return s*t*2/i.components*i.byteLength;case ic:return s*t*2/i.components*i.byteLength;case nf:return s*t*3/i.components*i.byteLength;case Yn:return s*t*4/i.components*i.byteLength;case sc:return s*t*4/i.components*i.byteLength;case ra:case oa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case aa:case la:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oc:case lc:return Math.max(s,16)*Math.max(t,8)/4;case rc:case ac:return Math.max(s,8)*Math.max(t,8)/2;case cc:case hc:case fc:case dc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case uc:case ca:case pc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case xc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case yc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case vc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case bc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case wc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Cc:case Pc:case Ic:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Lc:case Dc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ha:case Nc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $y(s){switch(s){case wn:case Ju:return{byteLength:1,components:1};case Vr:case ju:case vi:return{byteLength:2,components:1};case ec:case nc:return{byteLength:2,components:4};case ci:case tc:case Fn:return{byteLength:4,components:1};case Qu:case tf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function H0(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ky(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Jy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jy=`#ifdef USE_ALPHAHASH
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
#endif`,Qy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i_=`#ifdef USE_AOMAP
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
#endif`,s_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r_=`#ifdef USE_BATCHING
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
#endif`,o_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h_=`#ifdef USE_IRIDESCENCE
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
#endif`,u_=`#ifdef USE_BUMPMAP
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
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,x_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,__=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,v_=`#define PI 3.141592653589793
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
} // validated`,M_=`vec3 transformedNormal = objectNormal;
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
#endif`,b_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T_="gl_FragColor = linearToOutputTexel( gl_FragColor );",A_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R_=`#ifdef USE_ENVMAP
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
#endif`,C_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,P_=`#ifdef USE_ENVMAP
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
#endif`,I_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L_=`#ifdef USE_ENVMAP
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
#endif`,D_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O_=`#ifdef USE_GRADIENTMAP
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
}`,F_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,G_=`#ifdef USE_ENVMAP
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
#endif`,V_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y_=`PhysicalMaterial material;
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
#endif`,$_=`uniform sampler2D dfgLUT;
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
}`,Z_=`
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
#endif`,K_=`#if defined( RE_IndirectDiffuse )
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
#endif`,J_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Q_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o1=`#if defined( USE_POINTS_UV )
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
#endif`,a1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h1=`#if defined( USE_MORPHCOLORS )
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
#endif`,u1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`#ifdef USE_MORPHTARGETS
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
#endif`,d1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_1=`#ifdef USE_NORMALMAP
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
#endif`,v1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U1=`float getShadowMask() {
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
}`,k1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O1=`#ifdef USE_SKINNING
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
#endif`,F1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z1=`#ifdef USE_SKINNING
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
#endif`,B1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#ifdef USE_TRANSMISSION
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J1=`uniform sampler2D t2D;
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`uniform float backgroundBlurriness;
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`#include <common>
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
}`,iv=`#if DEPTH_PACKING == 3200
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
}`,sv=`#define DISTANCE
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
}`,rv=`#define DISTANCE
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`uniform float scale;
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
}`,cv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,uv=`uniform vec3 diffuse;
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
}`,fv=`#define LAMBERT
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
}`,dv=`#define LAMBERT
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
}`,pv=`#define MATCAP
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
}`,mv=`#define MATCAP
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
}`,gv=`#define NORMAL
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
}`,xv=`#define NORMAL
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
}`,yv=`#define PHONG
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
}`,_v=`#define PHONG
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
}`,vv=`#define STANDARD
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
}`,Mv=`#define STANDARD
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
}`,bv=`#define TOON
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
}`,Sv=`#define TOON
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
}`,wv=`uniform float size;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,Av=`uniform vec3 color;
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
}`,Rv=`uniform float rotation;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Jy,alphahash_pars_fragment:jy,alphamap_fragment:Qy,alphamap_pars_fragment:t_,alphatest_fragment:e_,alphatest_pars_fragment:n_,aomap_fragment:i_,aomap_pars_fragment:s_,batching_pars_vertex:r_,batching_vertex:o_,begin_vertex:a_,beginnormal_vertex:l_,bsdfs:c_,iridescence_fragment:h_,bumpmap_pars_fragment:u_,clipping_planes_fragment:f_,clipping_planes_pars_fragment:d_,clipping_planes_pars_vertex:p_,clipping_planes_vertex:m_,color_fragment:g_,color_pars_fragment:x_,color_pars_vertex:y_,color_vertex:__,common:v_,defaultnormal_vertex:M_,displacementmap_pars_vertex:b_,displacementmap_vertex:S_,emissivemap_fragment:w_,emissivemap_pars_fragment:E_,colorspace_fragment:T_,colorspace_pars_fragment:A_,envmap_fragment:R_,envmap_common_pars_fragment:C_,envmap_pars_fragment:P_,envmap_pars_vertex:I_,envmap_physical_pars_fragment:G_,envmap_vertex:L_,fog_vertex:D_,fog_pars_vertex:N_,fog_fragment:U_,fog_pars_fragment:k_,gradientmap_pars_fragment:O_,lightmap_pars_fragment:F_,lights_lambert_fragment:z_,lights_lambert_pars_fragment:B_,lights_pars_begin:H_,lights_toon_fragment:V_,lights_toon_pars_fragment:W_,lights_phong_fragment:X_,lights_phong_pars_fragment:q_,lights_physical_fragment:Y_,lights_physical_pars_fragment:$_,lights_fragment_begin:Z_,lights_fragment_maps:K_,lights_fragment_end:J_,lightprobes_pars_fragment:j_,logdepthbuf_fragment:Q_,logdepthbuf_pars_fragment:t1,logdepthbuf_pars_vertex:e1,logdepthbuf_vertex:n1,map_fragment:i1,map_pars_fragment:s1,map_particle_fragment:r1,map_particle_pars_fragment:o1,metalnessmap_fragment:a1,metalnessmap_pars_fragment:l1,morphinstance_vertex:c1,morphcolor_vertex:h1,morphnormal_vertex:u1,morphtarget_pars_vertex:f1,morphtarget_vertex:d1,normal_fragment_begin:p1,normal_fragment_maps:m1,normal_pars_fragment:g1,normal_pars_vertex:x1,normal_vertex:y1,normalmap_pars_fragment:_1,clearcoat_normal_fragment_begin:v1,clearcoat_normal_fragment_maps:M1,clearcoat_pars_fragment:b1,iridescence_pars_fragment:S1,opaque_fragment:w1,packing:E1,premultiplied_alpha_fragment:T1,project_vertex:A1,dithering_fragment:R1,dithering_pars_fragment:C1,roughnessmap_fragment:P1,roughnessmap_pars_fragment:I1,shadowmap_pars_fragment:L1,shadowmap_pars_vertex:D1,shadowmap_vertex:N1,shadowmask_pars_fragment:U1,skinbase_vertex:k1,skinning_pars_vertex:O1,skinning_vertex:F1,skinnormal_vertex:z1,specularmap_fragment:B1,specularmap_pars_fragment:H1,tonemapping_fragment:G1,tonemapping_pars_fragment:V1,transmission_fragment:W1,transmission_pars_fragment:X1,uv_pars_fragment:q1,uv_pars_vertex:Y1,uv_vertex:$1,worldpos_vertex:Z1,background_vert:K1,background_frag:J1,backgroundCube_vert:j1,backgroundCube_frag:Q1,cube_vert:tv,cube_frag:ev,depth_vert:nv,depth_frag:iv,distance_vert:sv,distance_frag:rv,equirect_vert:ov,equirect_frag:av,linedashed_vert:lv,linedashed_frag:cv,meshbasic_vert:hv,meshbasic_frag:uv,meshlambert_vert:fv,meshlambert_frag:dv,meshmatcap_vert:pv,meshmatcap_frag:mv,meshnormal_vert:gv,meshnormal_frag:xv,meshphong_vert:yv,meshphong_frag:_v,meshphysical_vert:vv,meshphysical_frag:Mv,meshtoon_vert:bv,meshtoon_frag:Sv,points_vert:wv,points_frag:Ev,shadow_vert:Tv,shadow_frag:Av,sprite_vert:Rv,sprite_frag:Cv},Rt={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Di={basic:{uniforms:En([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:En([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:En([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:En([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:En([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new lt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:En([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:En([Rt.points,Rt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:En([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:En([Rt.common,Rt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:En([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:En([Rt.sprite,Rt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:En([Rt.common,Rt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:En([Rt.lights,Rt.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Di.physical={uniforms:En([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Oc={r:0,b:0,g:0},Pv=new Ht,G0=new Jt;G0.set(-1,0,0,0,1,0,0,0,1);function Iv(s,t,e,n,i,r){let o=new lt(0),a=i===!0?0:1,l,c,h=null,d=0,u=null;function f(M){let v=M.isScene===!0?M.background:null;if(v&&v.isTexture){let b=M.backgroundBlurriness>0;v=t.get(v,b)}return v}function p(M){let v=!1,b=f(M);b===null?m(o,a):b&&b.isColor&&(m(b,1),v=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(M,v){let b=f(v);b&&b.isCubeTexture?(c===void 0&&(c=new zt(new Ye(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:nr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(v.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(G0),c.material.toneMapped=pe.getTransfer(b.colorSpace)!==Se,(h!==b||d!==b.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new zt(new _i(2,2),new zn({name:"BackgroundMaterial",uniforms:nr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=pe.getTransfer(b.colorSpace)!==Se,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,v){M.getRGB(Oc,df(s)),e.buffers.color.setClear(Oc.r,Oc.g,Oc.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:p,addToRenderList:x,dispose:g}}function Lv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(L,O,Y,N,H){let $=!1,G=d(L,N,Y,O);r!==G&&(r=G,c(r.object)),$=f(L,N,Y,H),$&&p(L,N,Y,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,b(L,O,Y,N),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function d(L,O,Y,N){let H=N.wireframe===!0,$=n[O.id];$===void 0&&($={},n[O.id]=$);let G=L.isInstancedMesh===!0?L.id:0,at=$[G];at===void 0&&(at={},$[G]=at);let B=at[Y.id];B===void 0&&(B={},at[Y.id]=B);let K=B[H];return K===void 0&&(K=u(l()),B[H]=K),K}function u(L){let O=[],Y=[],N=[];for(let H=0;H<e;H++)O[H]=0,Y[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Y,attributeDivisors:N,object:L,attributes:{},index:null}}function f(L,O,Y,N){let H=r.attributes,$=O.attributes,G=0,at=Y.getAttributes();for(let B in at)if(at[B].location>=0){let Q=H[B],Et=$[B];if(Et===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(Et=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(Et=L.instanceColor)),Q===void 0||Q.attribute!==Et||Et&&Q.data!==Et.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function p(L,O,Y,N){let H={},$=O.attributes,G=0,at=Y.getAttributes();for(let B in at)if(at[B].location>=0){let Q=$[B];Q===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor));let Et={};Et.attribute=Q,Q&&Q.data&&(Et.data=Q.data),H[B]=Et,G++}r.attributes=H,r.attributesNum=G,r.index=N}function x(){let L=r.newAttributes;for(let O=0,Y=L.length;O<Y;O++)L[O]=0}function m(L){g(L,0)}function g(L,O){let Y=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;Y[L]=1,N[L]===0&&(s.enableVertexAttribArray(L),N[L]=1),H[L]!==O&&(s.vertexAttribDivisor(L,O),H[L]=O)}function M(){let L=r.newAttributes,O=r.enabledAttributes;for(let Y=0,N=O.length;Y<N;Y++)O[Y]!==L[Y]&&(s.disableVertexAttribArray(Y),O[Y]=0)}function v(L,O,Y,N,H,$,G){G===!0?s.vertexAttribIPointer(L,O,Y,H,$):s.vertexAttribPointer(L,O,Y,N,H,$)}function b(L,O,Y,N){x();let H=N.attributes,$=Y.getAttributes(),G=O.defaultAttributeValues;for(let at in $){let B=$[at];if(B.location>=0){let K=H[at];if(K===void 0&&(at==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),at==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let Q=K.normalized,Et=K.itemSize,Pt=t.get(K);if(Pt===void 0)continue;let J=Pt.buffer,mt=Pt.type,It=Pt.bytesPerElement,Ft=mt===s.INT||mt===s.UNSIGNED_INT||K.gpuType===tc;if(K.isInterleavedBufferAttribute){let Tt=K.data,Bt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,we=K.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let Wt=0;Wt<B.locationSize;Wt++)g(B.location+Wt,Tt.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Wt=0;Wt<B.locationSize;Wt++)m(B.location+Wt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Wt=0;Wt<B.locationSize;Wt++)v(B.location+Wt,Et/B.locationSize,mt,Q,Bt*It,(we+Et/B.locationSize*Wt)*It,Ft)}else{if(K.isInstancedBufferAttribute){for(let Tt=0;Tt<B.locationSize;Tt++)g(B.location+Tt,K.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Tt=0;Tt<B.locationSize;Tt++)m(B.location+Tt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Tt=0;Tt<B.locationSize;Tt++)v(B.location+Tt,Et/B.locationSize,mt,Q,Et*It,Et/B.locationSize*Tt*It,Ft)}}else if(G!==void 0){let Q=G[at];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(B.location,Q);break;case 3:s.vertexAttrib3fv(B.location,Q);break;case 4:s.vertexAttrib4fv(B.location,Q);break;default:s.vertexAttrib1fv(B.location,Q)}}}}M()}function A(){I();for(let L in n){let O=n[L];for(let Y in O){let N=O[Y];for(let H in N){let $=N[H];for(let G in $)h($[G].object),delete $[G];delete N[H]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let Y in O){let N=O[Y];for(let H in N){let $=N[H];for(let G in $)h($[G].object),delete $[G];delete N[H]}}delete n[L.id]}function _(L){for(let O in n){let Y=n[O];for(let N in Y){let H=Y[N];if(H[L.id]===void 0)continue;let $=H[L.id];for(let G in $)h($[G].object),delete $[G];delete H[L.id]}}}function y(L){for(let O in n){let Y=n[O],N=L.isInstancedMesh===!0?L.id:0,H=Y[N];if(H!==void 0){for(let $ in H){let G=H[$];for(let at in G)h(G[at].object),delete G[at];delete H[$]}delete Y[N],Object.keys(Y).length===0&&delete n[O]}}}function I(){R(),o=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Dv(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Nv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==Yn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let y=_===vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==wn&&_!==Fn&&!y&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:b,maxSamples:A,samples:S}}function Uv(s){let t=this,e=null,n=0,i=!1,r=!1,o=new xi,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,v=M*4,b=g.clippingState||null;l.value=b,b=h(p,u,v,f);for(let A=0;A!==v;++A)b[A]=e[A];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,b=f;v!==x;++v,b+=4)o.copy(d[v]).applyMatrix4(M,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var da=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Fo(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ye(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Ks});r.uniforms.tEquirect.value=e;let o=new zt(i,r),a=e.minFilter;return e.minFilter===Qi&&(e.minFilter=rn),new Br(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},v0=256,kv=3,Ov=20,V0=256,W0=16,Fv=3,zv=new D,Bv=new lt,zc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Br(1,10,null),this._boxMesh=new zt(new Ye(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=zv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Bv));let m=new Br(n,i,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=b0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(v0,hf(t))}_fromTexture(t,e){t.mapping===Qs||t.mapping===Gr?this._setSize(t.image.length===0?v0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=M0(t,!1,!1),n=Math.log2(t)-kv;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=M0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Qs||t.mapping===Gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=S0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=b0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hv(),this._integrationMaterial=Gv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/W0);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Fv)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(V0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function M0(s,t,e){return new da(s,{minFilter:Qi,generateMipmaps:t,type:vi,colorSpace:Ao,depthBuffer:e})}function pa(s,t,e){return new zn({name:s,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:dn,blending:Ks,depthTest:!1,depthWrite:!1})}function Hv(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${V0}u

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
	`)}function Gv(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:W0}},`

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
	`)}function Vv(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ov}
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
	`)}function b0(){return pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function S0(){return pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Wv(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Jl||f===jl)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new da(p.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Jl||f===jl,x=f===Qs||f===Gr;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new zc(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new zc(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Jl?u.mapping=Qs:f===jl&&(u.mapping=Gr),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Xv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Mo("WebGLRenderer: "+n+" extension not supported."),i}}}function qv(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=x!==null?x.array.length:m.array.length/3-1,v=m.count>=65535?Uo:No,b=new v(Math.ceil(M/3)*6,1),A=b.array;if(x!==null){let _=x.array;g=x.version;for(let y=0,I=0;y<M;y+=3){let R=_[y+0],L=_[y+1],O=_[y+2];A[I++]=R,A[I++]=L,A[I++]=L,A[I++]=O,A[I++]=O,A[I++]=R}}else{g=m.version;for(let _=0,y=0;_<M;_+=3){let I=_+0,R=_+1,L=_+2;A[y++]=I,A[y++]=R,A[y++]=R,A[y++]=L,A[y++]=L,A[y++]=I}}b.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,b)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Yv(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $v(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Zv(s,t,e){let n=new WeakMap,i=new ke;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let I=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let b=a.attributes.position.count*v,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*A*4*d),_=new Po(S,b,A,d);_.type=Fn,_.needsUpdate=!0;let y=v*4;for(let R=0;R<d;R++){let L=m[R],O=g[R],Y=M[R],N=b*A*4*R;for(let H=0;H<L.count;H++){let $=H*y;f===!0&&(i.fromBufferAttribute(L,H),S[N+$+0]=i.x,S[N+$+1]=i.y,S[N+$+2]=i.z,S[N+$+3]=0),p===!0&&(i.fromBufferAttribute(O,H),S[N+$+4]=i.x,S[N+$+5]=i.y,S[N+$+6]=i.z,S[N+$+7]=0),x===!0&&(i.fromBufferAttribute(Y,H),S[N+$+8]=i.x,S[N+$+9]=i.y,S[N+$+10]=i.z,S[N+$+11]=Y.itemSize===4?i.w:1)}}u={count:d,texture:_,size:new pt(b,A)},n.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Kv(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Jv={[Vu]:"LINEAR_TONE_MAPPING",[Wu]:"REINHARD_TONE_MAPPING",[Xu]:"CINEON_TONE_MAPPING",[qu]:"ACES_FILMIC_TONE_MAPPING",[$u]:"AGX_TONE_MAPPING",[Zu]:"NEUTRAL_TONE_MAPPING",[Yu]:"CUSTOM_TONE_MAPPING"};function jv(s,t,e,n,i,r){let o=new $n(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new me;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let d=new Ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new zt(h,d),f=new ea(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,M=null,v=[],b=!1;this.setSize=function(A,S){o.setSize(A,S),a!==null&&a.setSize(A,S),l!==null&&l.setSize(A,S);for(let _=0;_<v.length;_++){let y=v[_];y.setSize&&y.setSize(A,S)}},this.setEffects=function(A){v=A,b=v.length>0&&v[0].isRenderPass===!0;let S=o.width,_=o.height;v.length>0&&a===null&&(a=new $n(S,_,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new $n(S,_,{type:vi,depthBuffer:!1,stencilBuffer:!1}));let y=i===!0&&v.some(I=>I.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new Ji(S,_),r===!0&&(c.format=ts,c.type=tr)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let I=0;I<v.length;I++){let R=v[I];R.setSize&&R.setSize(S,_),y&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(A,S){if(m||A.toneMapping===Ii&&v.length===0)return!1;if(M=S,S!==null){let _=S.width,y=S.height;(o.width!==_||o.height!==y)&&this.setSize(_,y)}return b===!1&&A.setRenderTarget(o),g=A.toneMapping,A.toneMapping=Ii,!0},this.hasRenderPass=function(){return b},this.end=function(A,S){A.toneMapping=g,m=!0;let _=o,y=a;for(let I=0;I<v.length;I++){let R=v[I];R.enabled!==!1&&(R.render(A,y,_,S),R.needsSwap!==!1&&(_=y,y=y===a?l:a))}if(p!==A.outputColorSpace||x!==A.toneMapping){p=A.outputColorSpace,x=A.toneMapping,d.defines={},pe.getTransfer(p)===Se&&(d.defines.SRGB_TRANSFER="");let I=Jv[x];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(M),A.render(u,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var X0=new In,q0=new Ji(1,1),Y0=new zo(1),$0=new Po,Z0=new Al,K0=new Fo,w0=[],E0=[],T0=new Float32Array(16),A0=new Float32Array(9),R0=new Float32Array(4);function qr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=w0[i];if(r===void 0&&(r=new Float32Array(i),w0[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ke(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Je(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Hc(s,t){let e=E0[t];e===void 0&&(e=new Int32Array(t),E0[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Qv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function tM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2fv(this.addr,t),Je(e,t)}}function eM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;s.uniform3fv(this.addr,t),Je(e,t)}}function nM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4fv(this.addr,t),Je(e,t)}}function iM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;R0.set(n),s.uniformMatrix2fv(this.addr,!1,R0),Je(e,n)}}function sM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;A0.set(n),s.uniformMatrix3fv(this.addr,!1,A0),Je(e,n)}}function rM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;T0.set(n),s.uniformMatrix4fv(this.addr,!1,T0),Je(e,n)}}function oM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function aM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2iv(this.addr,t),Je(e,t)}}function lM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3iv(this.addr,t),Je(e,t)}}function cM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4iv(this.addr,t),Je(e,t)}}function hM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function uM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2uiv(this.addr,t),Je(e,t)}}function fM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3uiv(this.addr,t),Je(e,t)}}function dM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4uiv(this.addr,t),Je(e,t)}}function Gc(s){return s.version===0&&(s.compareFunction=of,s.needsUpdate=!0),s}function pM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Gc(q0):r=X0,e.setTexture2D(t||r,i)}function mM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Z0,i)}function gM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Gc(Y0):r=K0,e.setTextureCube(t||r,i)}function xM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||$0,i)}function yM(s){switch(s){case 5126:return Qv;case 35664:return tM;case 35665:return eM;case 35666:return nM;case 35674:return iM;case 35675:return sM;case 35676:return rM;case 5124:case 35670:return oM;case 35667:case 35671:return aM;case 35668:case 35672:return lM;case 35669:case 35673:return cM;case 5125:return hM;case 36294:return uM;case 36295:return fM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return mM;case 35680:case 36300:case 36308:case 36293:return gM;case 36289:case 36303:case 36311:case 36292:return xM}}function _M(s,t){s.uniform1fv(this.addr,t)}function vM(s,t){let e=qr(t,this.size,2);s.uniform2fv(this.addr,e)}function MM(s,t){let e=qr(t,this.size,3);s.uniform3fv(this.addr,e)}function bM(s,t){let e=qr(t,this.size,4);s.uniform4fv(this.addr,e)}function SM(s,t){let e=qr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function wM(s,t){let e=qr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function EM(s,t){let e=qr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function TM(s,t){s.uniform1iv(this.addr,t)}function AM(s,t){s.uniform2iv(this.addr,t)}function RM(s,t){s.uniform3iv(this.addr,t)}function CM(s,t){s.uniform4iv(this.addr,t)}function PM(s,t){s.uniform1uiv(this.addr,t)}function IM(s,t){s.uniform2uiv(this.addr,t)}function LM(s,t){s.uniform3uiv(this.addr,t)}function DM(s,t){s.uniform4uiv(this.addr,t)}function NM(s,t,e){let n=this.cache,i=t.length,r=Hc(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Je(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Gc(q0):o=X0;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function UM(s,t,e){let n=this.cache,i=t.length,r=Hc(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Z0,r[o])}function kM(s,t,e){let n=this.cache,i=t.length,r=Hc(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Je(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Gc(Y0):o=K0;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function OM(s,t,e){let n=this.cache,i=t.length,r=Hc(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||$0,r[o])}function FM(s){switch(s){case 5126:return _M;case 35664:return vM;case 35665:return MM;case 35666:return bM;case 35674:return SM;case 35675:return wM;case 35676:return EM;case 5124:case 35670:return TM;case 35667:case 35671:return AM;case 35668:case 35672:return RM;case 35669:case 35673:return CM;case 5125:return PM;case 36294:return IM;case 36295:return LM;case 36296:return DM;case 35678:case 36198:case 36298:case 36306:case 35682:return NM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return kM;case 36289:case 36303:case 36311:case 36292:return OM}}var wf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yM(e.type)}},Ef=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=FM(e.type)}},Tf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},bf=/(\w+)(\])?(\[|\.)?/g;function C0(s,t){s.seq.push(t),s.map[t.id]=t}function zM(s,t,e){let n=s.name,i=n.length;for(bf.lastIndex=0;;){let r=bf.exec(n),o=bf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){C0(e,c===void 0?new wf(a,s,t):new Ef(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Tf(a),C0(e,d)),e=d}}}var Xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);zM(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function P0(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var BM=37297,HM=0;function GM(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var I0=new Jt;function VM(s){pe._getMatrix(I0,pe.workingColorSpace,s);let t=`mat3( ${I0.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(s)){case Ro:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function L0(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+GM(s.getShaderSource(t),a)}else return r}function WM(s,t){let e=VM(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var XM={[Vu]:"Linear",[Wu]:"Reinhard",[Xu]:"Cineon",[qu]:"ACESFilmic",[$u]:"AgX",[Zu]:"Neutral",[Yu]:"Custom"};function qM(s,t){let e=XM[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fc=new D;function YM(){pe.getLuminanceCoefficients(Fc);let s=Fc.x.toFixed(4),t=Fc.y.toFixed(4),e=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $M(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function ZM(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function KM(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function fa(s){return s!==""}function D0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function N0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var JM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Af(s){return s.replace(JM,jM)}function jM(s,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Af(e)}var QM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function U0(s){return s.replace(QM,tb)}function tb(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function k0(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var eb={[Zs]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function nb(s){return eb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ib={[Gr]:"ENVMAP_MODE_REFRACTION"};function sb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ib[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rb={[Kl]:"ENVMAP_BLENDING_MULTIPLY",[$p]:"ENVMAP_BLENDING_MIX",[Zp]:"ENVMAP_BLENDING_ADD"};function ob(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":rb[s.combine]||"ENVMAP_BLENDING_NONE"}function ab(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=nb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sb(e),d=ob(e),u=$M(e),f=ZM(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fa).join(`
`),m.length>0&&(m+=`
`)):(x=[k0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),m=[k0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?ce.tonemapping_pars_fragment:"",e.toneMapping!==Ii?qM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,WM("linearToOutputTexel",e.outputColorSpace),YM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),o=Af(o),o=D0(o,e),o=N0(o,e),a=Af(a),a=D0(a,e),a=N0(a,e),o=U0(o),a=U0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+x+o,v=g+m+a,b=P0(i,i.VERTEX_SHADER,M),A=P0(i,i.FRAGMENT_SHADER,v);i.attachShader(p,b),i.attachShader(p,A),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(R){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(p)||"",O=i.getShaderInfoLog(b)||"",Y=i.getShaderInfoLog(A)||"",N=L.trim(),H=O.trim(),$=Y.trim(),G=!0,at=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,b,A);else{let B=L0(i,b,"vertex"),K=L0(i,A,"fragment");Yt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+B+`
`+K)}else N!==""?qt("WebGLProgram: Program Info Log:",N):(H===""||$==="")&&(at=!1);at&&(R.diagnostics={runnable:G,programLog:N,vertexShader:{log:H,prefix:x},fragmentShader:{log:$,prefix:m}})}i.deleteShader(b),i.deleteShader(A),_=new Xr(i,p),y=KM(i,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(p,BM)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=HM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=A,this}var lb=0,Rf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cf(t),e.set(t,n)),n}},Cf=class{constructor(t){this.id=lb++,this.code=t,this.usedTimes=0}};function cb(s){return s===ws||s===ca||s===ha}function hb(s,t,e,n,i,r){let o=new Io,a=new Rf,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,y,I,R,L,O){let Y=R.fog,N=L.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=t.get(_.envMap||H,$),at=u[_.type],B=n.precision;_.precision!==null&&(B=n.getMaxPrecision(_.precision),B!==_.precision&&qt("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));let K=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Q=K!==void 0?K.length:0,Et=0;N.morphAttributes.position!==void 0&&(Et=1),N.morphAttributes.normal!==void 0&&(Et=2),N.morphAttributes.color!==void 0&&(Et=3);let Pt,J,mt,It;if(at){let At=Di[at];Pt=At.vertexShader,J=At.fragmentShader}else{Pt=_.vertexShader,J=_.fragmentShader;let At=a.getVertexShaderStage(_),Ee=a.getFragmentShaderStage(_);a.update(_,At,Ee),mt=At.id,It=Ee.id}let Ft=s.getRenderTarget(),Tt=s.state.buffers.depth.getReversed(),Bt=L.isInstancedMesh===!0,we=L.isBatchedMesh===!0,Wt=!!_.map,se=!!_.matcap,he=!!G,st=he&&G.isPMREMTexture===!0,ut=!!_.aoMap,dt=!!_.lightMap,U=!!_.bumpMap&&_.wireframe===!1,X=!!_.normalMap,rt=!!_.displacementMap,yt=!!_.emissiveMap,kt=!!_.metalnessMap,te=!!_.roughnessMap,de=_.anisotropy>0,z=_.clearcoat>0,Ce=_.diffuseRoughness>0,Kt=_.dispersion>0,ye=_.retroreflectivity>0,bt=_.iridescence>0,Be=_.sheen>0,Xt=_.transmission>0,Zt=de&&!!_.anisotropyMap,P=z&&!!_.clearcoatMap,w=z&&!!_.clearcoatNormalMap,W=z&&!!_.clearcoatRoughnessMap,ct=Ce&&!!_.diffuseRoughnessMap,ot=bt&&!!_.iridescenceMap,gt=bt&&!!_.iridescenceThicknessMap,St=Be&&!!_.sheenColorMap,tt=Be&&!!_.sheenRoughnessMap,et=!!_.specularMap,_t=!!_.specularColorMap,k=!!_.specularIntensityMap,it=Xt&&!!_.transmissionMap,j=Xt&&!!_.thicknessMap,vt=!!_.gradientMap,ft=!!_.alphaMap,xt=_.alphaTest>0,Ot=!!_.alphaHash,ae=!!_.extensions,ht=Ii;_.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(ht=s.toneMapping);let Gt=st?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,re={shaderID:at,shaderType:_.type,shaderName:_.name,vertexShader:Pt,fragmentShader:J,defines:_.defines,customVertexShaderID:mt,customFragmentShaderID:It,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:we,batchingColor:we&&L._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&L.instanceColor!==null,instancingMorph:Bt&&L.morphTexture!==null,outputColorSpace:Ft===null?s.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Wt,matcap:se,envMap:he,envMapMode:he&&G.mapping,envMapPMREM:st,envMapMaxLod:st?Gt.length-1:null,envMapSize:st?Gt[0].width:null,aoMap:ut,lightMap:dt,bumpMap:U,normalMap:X,displacementMap:rt,emissiveMap:yt,normalMapObjectSpace:X&&_.normalMapType===jp,normalMapTangentSpace:X&&_.normalMapType===Uc,packedNormalMap:X&&_.normalMapType===Uc&&cb(_.normalMap.format),metalnessMap:kt,roughnessMap:te,anisotropy:de,anisotropyMap:Zt,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:Ce,diffuseRoughnessMap:ct,dispersion:Kt,retroreflection:ye,iridescence:bt,iridescenceMap:ot,iridescenceThicknessMap:gt,sheen:Be,sheenColorMap:St,sheenRoughnessMap:tt,specularMap:et,specularColorMap:_t,specularIntensityMap:k,transmission:Xt,transmissionMap:it,thicknessMap:j,gradientMap:vt,opaque:_.transparent===!1&&_.blending===ji&&_.alphaToCoverage===!1,alphaMap:ft,alphaTest:xt,alphaHash:Ot,combine:_.combine,mapUv:Wt&&f(_.map.channel),aoMapUv:ut&&f(_.aoMap.channel),lightMapUv:dt&&f(_.lightMap.channel),bumpMapUv:U&&f(_.bumpMap.channel),normalMapUv:X&&f(_.normalMap.channel),displacementMapUv:rt&&f(_.displacementMap.channel),emissiveMapUv:yt&&f(_.emissiveMap.channel),metalnessMapUv:kt&&f(_.metalnessMap.channel),roughnessMapUv:te&&f(_.roughnessMap.channel),anisotropyMapUv:Zt&&f(_.anisotropyMap.channel),clearcoatMapUv:P&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(_.sheenRoughnessMap.channel),specularMapUv:et&&f(_.specularMap.channel),specularColorMapUv:_t&&f(_.specularColorMap.channel),specularIntensityMapUv:k&&f(_.specularIntensityMap.channel),transmissionMapUv:it&&f(_.transmissionMap.channel),thicknessMapUv:j&&f(_.thicknessMap.channel),alphaMapUv:ft&&f(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(X||de),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(Wt||ft),fog:!!Y,useFog:_.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&X===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Tt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Et,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:O.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ht,decodeVideoTexture:Wt&&_.map.isVideoTexture===!0&&pe.getTransfer(_.map.colorSpace)===Se,decodeVideoTextureEmissive:yt&&_.emissiveMap.isVideoTexture===!0&&pe.getTransfer(_.emissiveMap.colorSpace)===Se,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ze,flipSided:_.side===dn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ae&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&_.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function x(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)y.push(I),y.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(y,_),g(y,_),y.push(s.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function m(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function g(_,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let y=u[_.type],I;if(y){let R=Di[y];I=x0.clone(R.uniforms)}else I=_.uniforms;return I}function v(_,y){let I=h.get(y);return I!==void 0?++I.usedTimes:(I=new ab(s,y,_,i),c.push(I),h.set(y,I)),I}function b(_){if(--_.usedTimes===0){let y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){a.remove(_)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:v,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:S}}function ub(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function fb(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function O0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function F0(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,m,g){let M=s[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},s[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=p,M.materialVariant=o(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=m,M.group=g),t++,M}function l(u,f,p,x,m,g,M){M.reversedDepth===!0&&(m=-m);let v=a(u,f,p,x,m,g);p.transmission>0?n.push(v):p.transparent===!0?i.push(v):e.push(v)}function c(u,f,p,x,m,g){let M=a(u,f,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?i.unshift(M):e.unshift(M)}function h(u,f){e.length>1&&e.sort(u||fb),n.length>1&&n.sort(f||O0),i.length>1&&i.sort(f||O0)}function d(){for(let u=t,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function db(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new F0,s.set(n,[o])):i>=r.length?(o=new F0,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function pb(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new lt};break;case"SpotLight":e={position:new D,direction:new D,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":e={color:new lt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function mb(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var gb=0;function xb(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function yb(s){let t=new pb,e=mb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let i=new D,r=new Ht,o=new Ht;function a(c){let h=0,d=0,u=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,M=0,v=0,b=0,A=0,S=0,_=0,y=0,I=0,R=0;c.sort(xb);for(let O=0,Y=c.length;O<Y;O++){let N=c[O],H=N.color,$=N.intensity,G=N.distance,at=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ws?at=N.shadow.map.texture:at=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=H.r*$,d+=H.g*$,u+=H.b*$;else if(N.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(N.sh.coefficients[B],$);R++}else if(N.isSunLight){let B=t.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,Q=e.get(N);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=at;let Et=K.getViewportCount();for(let Pt=0;Pt<Et;Pt++)n.sunShadowMatrix[x+Pt]=K.getMatrix(Pt),n.sunShadowCascade[x+Pt]=K._cascadeData[Pt];x+=Et,p++}n.sun[f]=B,f++}else if(N.isDirectionalLight){let B=t.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,Q=e.get(N);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=at,n.directionalShadowMatrix[m]=N.shadow.matrix,A++}n.directional[m]=B,m++}else if(N.isSpotLight){let B=t.get(N);B.position.setFromMatrixPosition(N.matrixWorld),B.color.copy(H).multiplyScalar($),B.distance=G,B.coneCos=Math.cos(N.angle),B.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),B.decay=N.decay,n.spot[M]=B;let K=N.shadow;if(N.map&&(n.spotLightMap[y]=N.map,y++,K.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[M]=K.matrix,N.castShadow){let Q=e.get(N);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,n.spotShadow[M]=Q,n.spotShadowMap[M]=at,_++}M++}else if(N.isRectAreaLight){let B=t.get(N);B.color.copy(H).multiplyScalar($),B.halfWidth.set(N.width*.5,0,0),B.halfHeight.set(0,N.height*.5,0),n.rectArea[v]=B,v++}else if(N.isPointLight){let B=t.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),B.distance=N.distance,B.decay=N.decay,N.castShadow){let K=N.shadow,Q=e.get(N);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,Q.shadowCameraNear=K.camera.near,Q.shadowCameraFar=K.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=at,n.pointShadowMatrix[g]=N.shadow.matrix,S++}n.point[g]=B,g++}else if(N.isHemisphereLight){let B=t.get(N);B.skyColor.copy(N.color).multiplyScalar($),B.groundColor.copy(N.groundColor).multiplyScalar($),n.hemi[b]=B,b++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==M||L.rectAreaLength!==v||L.hemiLength!==b||L.numSunShadows!==p||L.numDirectionalShadows!==A||L.numPointShadows!==S||L.numSpotShadows!==_||L.numSpotMaps!==y||L.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=v,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-I,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,L.sunLength=f,L.directionalLength=m,L.pointLength=g,L.spotLength=M,L.rectAreaLength=v,L.hemiLength=b,L.numSunShadows=p,L.numDirectionalShadows=A,L.numPointShadows=S,L.numSpotShadows=_,L.numSpotMaps=y,L.numLightProbes=R,n.version=gb++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let M=0,v=c.length;M<v;M++){let b=c[M];if(b.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),u++}else if(b.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function z0(s){let t=new yb(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _b(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new z0(s),t.set(i,[a])):r>=o.length?(a=new z0(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var vb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mb=`uniform sampler2D shadow_pass;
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
}`,bb=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Sb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],B0=new Ht,ua=new D,Sf=new D;function wb(s,t,e){let n=new Zi,i=new pt,r=new pt,o=new ke,a=new zr,l=new kl,c={},h=e.maxTextureSize,d={[Ss]:dn,[dn]:Ss,[Ze]:Ze},u=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:vb,fragmentShader:Mb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new me;p.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new zt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let g=this.type;this.render=function(S,_,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Cp&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let I=s.getRenderTarget(),R=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Ks),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let Y=g!==this.type;Y&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(H=>H.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,H=S.length;N<H;N++){let $=S[N],G=$.shadow;if(G===void 0){qt("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let at=G.getFrameExtents();i.multiply(at),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/at.x),i.x=r.x*at.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/at.y),i.y=r.y*at.y,G.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=B,G.map===null||Y===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Hr){if($.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new $n(i.x,i.y,{format:ws,type:vi,minFilter:rn,magFilter:rn,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new Ji(i.x,i.y,Fn),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=Yi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=sn,G.map.depthTexture.magFilter=sn}else $.isPointLight?(G.map=new da(i.x),G.map.depthTexture=new zo(i.x,ci)):(G.map=new $n(i.x,i.y),G.map.depthTexture=new Ji(i.x,i.y,ci)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=Yi,this.type===Zs?(G.map.depthTexture.compareFunction=B?rf:sf,G.map.depthTexture.minFilter=rn,G.map.depthTexture.magFilter=rn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=sn,G.map.depthTexture.magFilter=sn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();$.isPointLight!==!0&&G.updateMatrices($,y);let Q=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:y.layers;for(let Et=0;Et<K;Et++){let Pt=G.getCamera(Et);if($.isPointLight){let J=G.camera,mt=G.matrix,It=$.distance||J.far;It!==J.far&&(J.far=It,J.updateProjectionMatrix()),ua.setFromMatrixPosition($.matrixWorld),J.position.copy(ua),Sf.copy(J.position),Sf.add(bb[Et]),J.up.copy(Sb[Et]),J.lookAt(Sf),J.updateMatrixWorld(),mt.makeTranslation(-ua.x,-ua.y,-ua.z),B0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(B0,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,Et),s.clear();else{Et===0&&(s.setRenderTarget(G.map),s.clear());let J=G.getViewport(Et);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(o)}n=G.getFrustum(Et),b(_,y,Pt,$,Q,this.type)}G.isPointLightShadow!==!0&&this.type===Hr&&M(G,y),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(I,R,L)};function M(S,_){let y=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new $n(i.x,i.y,{format:ws,type:vi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(_,null,y,u,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(_,null,y,f,x,null)}function v(S,_,y,I){let R=null,L=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)R=L;else if(R=y.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=R.uuid,Y=_.uuid,N=c[O];N===void 0&&(N={},c[O]=N);let H=N[Y];H===void 0&&(H=R.clone(),N[Y]=H,_.addEventListener("dispose",A)),R=H}if(R.visible=_.visible,R.wireframe=_.wireframe,I===Hr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=s.properties.get(R);O.light=y}return R}function b(S,_,y,I,R,L){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===Hr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let N=t.update(S),H=S.material;if(Array.isArray(H)){let $=N.groups;for(let G=0,at=$.length;G<at;G++){let B=$[G],K=H[B.materialIndex];if(K&&K.visible){let Q=v(S,K,I,L);S.onBeforeShadow(s,S,_,y,N,Q,B),s.renderBufferDirect(y,null,N,Q,S,B),S.onAfterShadow(s,S,_,y,N,Q,B)}}}else if(H.visible){let $=v(S,H,I,L);S.onBeforeShadow(s,S,_,y,N,$,null),s.renderBufferDirect(y,null,N,$,S,null),S.onAfterShadow(s,S,_,y,N,$,null)}}let Y=S.children;for(let N=0,H=Y.length;N<H;N++)b(Y[N],_,y,I,R,L)}function A(S){S.target.removeEventListener("dispose",A);for(let y in c){let I=c[y],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Eb(s,t){function e(){let k=!1,it=new ke,j=null,vt=new ke(0,0,0,0);return{setMask:function(ft){j!==ft&&!k&&(s.colorMask(ft,ft,ft,ft),j=ft)},setLocked:function(ft){k=ft},setClear:function(ft,xt,Ot,ae,ht){ht===!0&&(ft*=ae,xt*=ae,Ot*=ae),it.set(ft,xt,Ot,ae),vt.equals(it)===!1&&(s.clearColor(ft,xt,Ot,ae),vt.copy(it))},reset:function(){k=!1,j=null,vt.set(-1,0,0,0)}}}function n(){let k=!1,it=!1,j=null,vt=null,ft=null;return{setReversed:function(xt){if(it!==xt){let Ot=t.get("EXT_clip_control");xt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),it=xt;let ae=ft;ft=null,this.setClear(ae)}},getReversed:function(){return it},setTest:function(xt){xt?Tt(s.DEPTH_TEST):Bt(s.DEPTH_TEST)},setMask:function(xt){j!==xt&&!k&&(s.depthMask(xt),j=xt)},setFunc:function(xt){if(it&&(xt=c0[xt]),vt!==xt){switch(xt){case gl:s.depthFunc(s.NEVER);break;case xl:s.depthFunc(s.ALWAYS);break;case yl:s.depthFunc(s.LESS);break;case Cr:s.depthFunc(s.LEQUAL);break;case _l:s.depthFunc(s.EQUAL);break;case vl:s.depthFunc(s.GEQUAL);break;case Ml:s.depthFunc(s.GREATER);break;case bl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}vt=xt}},setLocked:function(xt){k=xt},setClear:function(xt){ft!==xt&&(ft=xt,it&&(xt=1-xt),s.clearDepth(xt))},reset:function(){k=!1,j=null,vt=null,ft=null,it=!1}}}function i(){let k=!1,it=null,j=null,vt=null,ft=null,xt=null,Ot=null,ae=null,ht=null;return{setTest:function(Gt){k||(Gt?Tt(s.STENCIL_TEST):Bt(s.STENCIL_TEST))},setMask:function(Gt){it!==Gt&&!k&&(s.stencilMask(Gt),it=Gt)},setFunc:function(Gt,re,At){(j!==Gt||vt!==re||ft!==At)&&(s.stencilFunc(Gt,re,At),j=Gt,vt=re,ft=At)},setOp:function(Gt,re,At){(xt!==Gt||Ot!==re||ae!==At)&&(s.stencilOp(Gt,re,At),xt=Gt,Ot=re,ae=At)},setLocked:function(Gt){k=Gt},setClear:function(Gt){ht!==Gt&&(s.clearStencil(Gt),ht=Gt)},reset:function(){k=!1,it=null,j=null,vt=null,ft=null,xt=null,Ot=null,ae=null,ht=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,M=null,v=null,b=null,A=null,S=null,_=null,y=new lt(0,0,0),I=0,R=!1,L=null,O=null,Y=null,N=null,H=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,at=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(B)[1]),G=at>=1):B.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),G=at>=2);let K=null,Q={},Et=s.getParameter(s.SCISSOR_BOX),Pt=s.getParameter(s.VIEWPORT),J=new ke().fromArray(Et),mt=new ke().fromArray(Pt);function It(k,it,j,vt){let ft=new Uint8Array(4),xt=s.createTexture();s.bindTexture(k,xt),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ot=0;Ot<j;Ot++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,vt,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(it+Ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return xt}let Ft={};Ft[s.TEXTURE_2D]=It(s.TEXTURE_2D,s.TEXTURE_2D,1),Ft[s.TEXTURE_CUBE_MAP]=It(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[s.TEXTURE_2D_ARRAY]=It(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ft[s.TEXTURE_3D]=It(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Tt(s.DEPTH_TEST),o.setFunc(Cr),U(!1),X(Fu),Tt(s.CULL_FACE),ut(Ks);function Tt(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function Bt(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function we(k,it){return u[k]!==it?(s.bindFramebuffer(k,it),u[k]=it,k===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=it),k===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=it),!0):!1}function Wt(k,it){let j=p,vt=!1;if(k){j=f.get(it),j===void 0&&(j=[],f.set(it,j));let ft=k.textures;if(j.length!==ft.length||j[0]!==s.COLOR_ATTACHMENT0){for(let xt=0,Ot=ft.length;xt<Ot;xt++)j[xt]=s.COLOR_ATTACHMENT0+xt;j.length=ft.length,vt=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,vt=!0);vt&&s.drawBuffers(j)}function se(k){return x!==k?(s.useProgram(k),x=k,!0):!1}let he={[js]:s.FUNC_ADD,[Ip]:s.FUNC_SUBTRACT,[Lp]:s.FUNC_REVERSE_SUBTRACT};he[Dp]=s.MIN,he[Np]=s.MAX;let st={[Up]:s.ZERO,[kp]:s.ONE,[Op]:s.SRC_COLOR,[Hu]:s.SRC_ALPHA,[Vp]:s.SRC_ALPHA_SATURATE,[Hp]:s.DST_COLOR,[zp]:s.DST_ALPHA,[Fp]:s.ONE_MINUS_SRC_COLOR,[Gu]:s.ONE_MINUS_SRC_ALPHA,[Gp]:s.ONE_MINUS_DST_COLOR,[Bp]:s.ONE_MINUS_DST_ALPHA,[Wp]:s.CONSTANT_COLOR,[Xp]:s.ONE_MINUS_CONSTANT_COLOR,[qp]:s.CONSTANT_ALPHA,[Yp]:s.ONE_MINUS_CONSTANT_ALPHA};function ut(k,it,j,vt,ft,xt,Ot,ae,ht,Gt){if(k===Ks){m===!0&&(Bt(s.BLEND),m=!1);return}if(m===!1&&(Tt(s.BLEND),m=!0),k!==Pp){if(k!==g||Gt!==R){if((M!==js||A!==js)&&(s.blendEquation(s.FUNC_ADD),M=js,A=js),Gt)switch(k){case ji:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Js:s.blendFunc(s.ONE,s.ONE);break;case zu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Yt("WebGLState: Invalid blending: ",k);break}else switch(k){case ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Js:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case zu:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bu:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",k);break}v=null,b=null,S=null,_=null,y.set(0,0,0),I=0,g=k,R=Gt}return}ft=ft||it,xt=xt||j,Ot=Ot||vt,(it!==M||ft!==A)&&(s.blendEquationSeparate(he[it],he[ft]),M=it,A=ft),(j!==v||vt!==b||xt!==S||Ot!==_)&&(s.blendFuncSeparate(st[j],st[vt],st[xt],st[Ot]),v=j,b=vt,S=xt,_=Ot),(ae.equals(y)===!1||ht!==I)&&(s.blendColor(ae.r,ae.g,ae.b,ht),y.copy(ae),I=ht),g=k,R=!1}function dt(k,it){k.side===Ze?Bt(s.CULL_FACE):Tt(s.CULL_FACE);let j=k.side===dn;it&&(j=!j),U(j),k.blending===ji&&k.transparent===!1?ut(Ks):ut(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let vt=k.stencilWrite;a.setTest(vt),vt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),yt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Tt(s.SAMPLE_ALPHA_TO_COVERAGE):Bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function U(k){L!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),L=k)}function X(k){k!==Ap?(Tt(s.CULL_FACE),k!==O&&(k===Fu?s.cullFace(s.BACK):k===Rp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Bt(s.CULL_FACE),O=k}function rt(k){k!==Y&&(G&&s.lineWidth(k),Y=k)}function yt(k,it,j){k?(Tt(s.POLYGON_OFFSET_FILL),(N!==it||H!==j)&&(N=it,H=j,o.getReversed()&&(it=-it,j=-j),s.polygonOffset(it,j))):Bt(s.POLYGON_OFFSET_FILL)}function kt(k){k?Tt(s.SCISSOR_TEST):Bt(s.SCISSOR_TEST)}function te(k){k===void 0&&(k=s.TEXTURE0+$-1),K!==k&&(s.activeTexture(k),K=k)}function de(k,it,j){j===void 0&&(K===null?j=s.TEXTURE0+$-1:j=K);let vt=Q[j];vt===void 0&&(vt={type:void 0,texture:void 0},Q[j]=vt),(vt.type!==k||vt.texture!==it)&&(K!==j&&(s.activeTexture(j),K=j),s.bindTexture(k,it||Ft[k]),vt.type=k,vt.texture=it)}function z(){let k=Q[K];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ce(){try{s.compressedTexImage2D(...arguments)}catch(k){Yt("WebGLState:",k)}}function Kt(){try{s.compressedTexImage3D(...arguments)}catch(k){Yt("WebGLState:",k)}}function ye(){try{s.texSubImage2D(...arguments)}catch(k){Yt("WebGLState:",k)}}function bt(){try{s.texSubImage3D(...arguments)}catch(k){Yt("WebGLState:",k)}}function Be(){try{s.compressedTexSubImage2D(...arguments)}catch(k){Yt("WebGLState:",k)}}function Xt(){try{s.compressedTexSubImage3D(...arguments)}catch(k){Yt("WebGLState:",k)}}function Zt(){try{s.texStorage2D(...arguments)}catch(k){Yt("WebGLState:",k)}}function P(){try{s.texStorage3D(...arguments)}catch(k){Yt("WebGLState:",k)}}function w(){try{s.texImage2D(...arguments)}catch(k){Yt("WebGLState:",k)}}function W(){try{s.texImage3D(...arguments)}catch(k){Yt("WebGLState:",k)}}function ct(k){return d[k]!==void 0?d[k]:s.getParameter(k)}function ot(k,it){d[k]!==it&&(s.pixelStorei(k,it),d[k]=it)}function gt(k){J.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),J.copy(k))}function St(k){mt.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),mt.copy(k))}function tt(k,it){let j=c.get(it);j===void 0&&(j=new WeakMap,c.set(it,j));let vt=j.get(k);vt===void 0&&(vt=s.getUniformBlockIndex(it,k.name),s.uniformBlockBinding(it,vt,vt),j.set(k,vt))}function et(k,it,j){let ft=c.get(it).get(k);l[ft]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,ft,j),l[ft]=j)}function _t(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,Q={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,M=null,v=null,b=null,A=null,S=null,_=null,y=new lt(0,0,0),I=0,R=!1,L=null,O=null,Y=null,N=null,H=null,J.set(0,0,s.canvas.width,s.canvas.height),mt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Tt,disable:Bt,bindFramebuffer:we,drawBuffers:Wt,useProgram:se,setBlending:ut,setMaterial:dt,setFlipSided:U,setCullFace:X,setLineWidth:rt,setPolygonOffset:yt,setScissorTest:kt,activeTexture:te,bindTexture:de,unbindTexture:z,compressedTexImage2D:Ce,compressedTexImage3D:Kt,texImage2D:w,texImage3D:W,pixelStorei:ot,getParameter:ct,updateUBOMapping:tt,uniformBlockBinding:et,texStorage2D:Zt,texStorage3D:P,texSubImage2D:ye,texSubImage3D:bt,compressedTexSubImage2D:Be,compressedTexSubImage3D:Xt,scissor:gt,viewport:St,reset:_t}}function Tb(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return m?new OffscreenCanvas(P,w):Co("canvas")}function M(P,w,W){let ct=1,ot=Zt(P);if((ot.width>W||ot.height>W)&&(ct=W/Math.max(ot.width,ot.height)),ct<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let gt=Math.floor(ct*ot.width),St=Math.floor(ct*ot.height);u===void 0&&(u=g(gt,St));let tt=w?g(gt,St):u;return tt.width=gt,tt.height=St,tt.getContext("2d").drawImage(P,0,0,gt,St),qt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+gt+"x"+St+")."),tt}else return"data"in P&&qt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),P;return P}function v(P){return P.generateMipmaps}function b(P){s.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,w,W,ct,ot,gt=!1){if(P!==null){if(s[P]!==void 0)return s[P];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let St;ct&&(St=t.get("EXT_texture_norm16"),St||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=w;if(w===s.RED&&(W===s.FLOAT&&(tt=s.R32F),W===s.HALF_FLOAT&&(tt=s.R16F),W===s.UNSIGNED_BYTE&&(tt=s.R8),W===s.UNSIGNED_SHORT&&St&&(tt=St.R16_EXT),W===s.SHORT&&St&&(tt=St.R16_SNORM_EXT)),w===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.R8UI),W===s.UNSIGNED_SHORT&&(tt=s.R16UI),W===s.UNSIGNED_INT&&(tt=s.R32UI),W===s.BYTE&&(tt=s.R8I),W===s.SHORT&&(tt=s.R16I),W===s.INT&&(tt=s.R32I)),w===s.RG&&(W===s.FLOAT&&(tt=s.RG32F),W===s.HALF_FLOAT&&(tt=s.RG16F),W===s.UNSIGNED_BYTE&&(tt=s.RG8),W===s.UNSIGNED_SHORT&&St&&(tt=St.RG16_EXT),W===s.SHORT&&St&&(tt=St.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.RG8UI),W===s.UNSIGNED_SHORT&&(tt=s.RG16UI),W===s.UNSIGNED_INT&&(tt=s.RG32UI),W===s.BYTE&&(tt=s.RG8I),W===s.SHORT&&(tt=s.RG16I),W===s.INT&&(tt=s.RG32I)),w===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),W===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),W===s.UNSIGNED_INT&&(tt=s.RGB32UI),W===s.BYTE&&(tt=s.RGB8I),W===s.SHORT&&(tt=s.RGB16I),W===s.INT&&(tt=s.RGB32I)),w===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),W===s.UNSIGNED_INT&&(tt=s.RGBA32UI),W===s.BYTE&&(tt=s.RGBA8I),W===s.SHORT&&(tt=s.RGBA16I),W===s.INT&&(tt=s.RGBA32I)),w===s.RGB&&(W===s.UNSIGNED_SHORT&&St&&(tt=St.RGB16_EXT),W===s.SHORT&&St&&(tt=St.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(tt=s.R11F_G11F_B10F)),w===s.RGBA){let et=gt?Ro:pe.getTransfer(ot);W===s.FLOAT&&(tt=s.RGBA32F),W===s.HALF_FLOAT&&(tt=s.RGBA16F),W===s.UNSIGNED_BYTE&&(tt=et===Se?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&St&&(tt=St.RGBA16_EXT),W===s.SHORT&&St&&(tt=St.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(P,w){let W;return P?w===null||w===ci||w===tr?W=s.DEPTH24_STENCIL8:w===Fn?W=s.DEPTH32F_STENCIL8:w===Vr&&(W=s.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ci||w===tr?W=s.DEPTH_COMPONENT24:w===Fn?W=s.DEPTH_COMPONENT32F:w===Vr&&(W=s.DEPTH_COMPONENT16),W}function y(P,w){return v(P)===!0||P.isFramebufferTexture&&P.minFilter!==sn&&P.minFilter!==rn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function I(P){let w=new WeakRef(P);n.get(P).__ref=w,p.add(w),x.register(P,w,w)}function R(P){let w=n.get(P).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function L(P){Y(P.target)}function O(P){N(P.target)}function Y(P){P.removeEventListener("dispose",L),R(P),$(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function N(P){P.removeEventListener("dispose",O),R(P),at(P)}function H(){for(let P of p){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?N(w):Y(w))}p.clear(),d.clear()}function $(P){let w=n.get(P);if(w.__webglInit===void 0)return;let W=P.source,ct=f.get(W);if(ct){let ot=ct[w.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&G(P),Object.keys(ct).length===0&&f.delete(W)}n.remove(P)}function G(P){let w=n.get(P);s.deleteTexture(w.__webglTexture);let W=P.source,ct=f.get(W);delete ct[w.__cacheKey],o.memory.textures--}function at(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&Y(W),P.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(w.__webglFramebuffer[ot]))for(let gt=0;gt<w.__webglFramebuffer[ot].length;gt++)s.deleteFramebuffer(w.__webglFramebuffer[ot][gt]);else s.deleteFramebuffer(w.__webglFramebuffer[ot]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[ot])}else{if(Array.isArray(w.__webglFramebuffer))for(let ot=0;ot<w.__webglFramebuffer.length;ot++)s.deleteFramebuffer(w.__webglFramebuffer[ot]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ot=0;ot<w.__webglColorRenderbuffer.length;ot++)w.__webglColorRenderbuffer[ot]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[ot]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ct=P.textures;for(let ot=0,gt=ct.length;ot<gt;ot++){let St=n.get(ct[ot]);St.__webglTexture&&(s.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(ct[ot])}n.remove(P)}let B=0;function K(){B=0}function Q(){return B}function Et(P){B=P}function Pt(){let P=B;return P>=i.maxTextures&&qt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),B+=1,P}function J(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function mt(P,w){let W=n.get(P);if(P.isVideoTexture&&Be(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let ct=P.image;if(ct===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(W,P,w);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+w)}function It(P,w){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){dt(W,P,w);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+w)}function Ft(P,w){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){dt(W,P,w);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+w)}function Tt(P,w){let W=n.get(P);if(P.version>0&&W.__version!==P.version){U(W,P,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+w)}let Bt={[Pr]:s.REPEAT,[Ai]:s.CLAMP_TO_EDGE,[Sl]:s.MIRRORED_REPEAT},we={[sn]:s.NEAREST,[Kp]:s.NEAREST_MIPMAP_NEAREST,[ia]:s.NEAREST_MIPMAP_LINEAR,[rn]:s.LINEAR,[Ql]:s.LINEAR_MIPMAP_NEAREST,[Qi]:s.LINEAR_MIPMAP_LINEAR},Wt={[t0]:s.NEVER,[of]:s.ALWAYS,[e0]:s.LESS,[sf]:s.LEQUAL,[n0]:s.EQUAL,[rf]:s.GEQUAL,[i0]:s.GREATER,[s0]:s.NOTEQUAL};function se(P,w){if(w.type===Fn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===rn||w.magFilter===Ql||w.magFilter===ia||w.magFilter===Qi||w.minFilter===rn||w.minFilter===Ql||w.minFilter===ia||w.minFilter===Qi)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,Bt[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Bt[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Bt[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,we[w.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,we[w.minFilter]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Wt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===sn||w.minFilter!==ia&&w.minFilter!==Qi||w.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function he(P,w){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",L),I(w));let ct=w.source,ot=f.get(ct);ot===void 0&&(ot={},f.set(ct,ot));let gt=J(w);if(gt!==P.__cacheKey){ot[gt]===void 0&&(ot[gt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ot[gt].usedTimes++;let St=ot[P.__cacheKey];St!==void 0&&(ot[P.__cacheKey].usedTimes--,St.usedTimes===0&&G(w)),P.__cacheKey=gt,P.__webglTexture=ot[gt].texture}return W}function st(P,w,W){return Math.floor(Math.floor(P/W)/w)}function ut(P,w,W,ct){let gt=P.updateRanges;if(gt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,W,ct,w.data);else{gt.sort((k,it)=>k.start-it.start);let St=0;for(let k=1;k<gt.length;k++){let it=gt[St],j=gt[k],vt=it.start+it.count,ft=st(j.start,w.width,4),xt=st(it.start,w.width,4);j.start<=vt+1&&ft===xt&&st(j.start+j.count-1,w.width,4)===ft?it.count=Math.max(it.count,j.start+j.count-it.start):(++St,gt[St]=j)}gt.length=St+1;let tt=e.getParameter(s.UNPACK_ROW_LENGTH),et=e.getParameter(s.UNPACK_SKIP_PIXELS),_t=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let k=0,it=gt.length;k<it;k++){let j=gt[k],vt=Math.floor(j.start/4),ft=Math.ceil(j.count/4),xt=vt%w.width,Ot=Math.floor(vt/w.width),ae=ft,ht=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(s.TEXTURE_2D,0,xt,Ot,ae,ht,W,ct,w.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,tt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,et),e.pixelStorei(s.UNPACK_SKIP_ROWS,_t)}}function dt(P,w,W){let ct=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ct=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ct=s.TEXTURE_3D);let ot=he(P,w),gt=w.source;e.bindTexture(ct,P.__webglTexture,s.TEXTURE0+W);let St=n.get(gt);if(gt.version!==St.__version||ot===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ht=pe.getPrimaries(pe.workingColorSpace),Gt=w.colorSpace===es?null:pe.getPrimaries(w.colorSpace),re=w.colorSpace===es||ht===Gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let et=M(w.image,!1,i.maxTextureSize);et=Xt(w,et);let _t=r.convert(w.format,w.colorSpace),k=r.convert(w.type),it=S(w.internalFormat,_t,k,w.normalized,w.colorSpace,w.isVideoTexture);se(ct,w);let j,vt=w.mipmaps,ft=w.isVideoTexture!==!0,xt=St.__version===void 0||ot===!0,Ot=gt.dataReady,ae=y(w,et);if(w.isDepthTexture)it=_(w.format===ts,w.type),xt&&(ft?e.texStorage2D(s.TEXTURE_2D,1,it,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,it,et.width,et.height,0,_t,k,null));else if(w.isDataTexture)if(vt.length>0){ft&&xt&&e.texStorage2D(s.TEXTURE_2D,ae,it,vt[0].width,vt[0].height);for(let ht=0,Gt=vt.length;ht<Gt;ht++)j=vt[ht],ft?Ot&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,j.width,j.height,_t,k,j.data):e.texImage2D(s.TEXTURE_2D,ht,it,j.width,j.height,0,_t,k,j.data);w.generateMipmaps=!1}else ft?(xt&&e.texStorage2D(s.TEXTURE_2D,ae,it,et.width,et.height),Ot&&ut(w,et,_t,k)):e.texImage2D(s.TEXTURE_2D,0,it,et.width,et.height,0,_t,k,et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ft&&xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ae,it,vt[0].width,vt[0].height,et.depth);for(let ht=0,Gt=vt.length;ht<Gt;ht++)if(j=vt[ht],w.format!==Yn)if(_t!==null)if(ft){if(Ot)if(w.layerUpdates.size>0){let re=gf(j.width,j.height,w.format,w.type);for(let At of w.layerUpdates){let Ee=j.data.subarray(At*re/j.data.BYTES_PER_ELEMENT,(At+1)*re/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,At,j.width,j.height,1,_t,Ee)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,j.width,j.height,et.depth,_t,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ht,it,j.width,j.height,et.depth,0,j.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Ot&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,j.width,j.height,et.depth,_t,k,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ht,it,j.width,j.height,et.depth,0,_t,k,j.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ft&&xt&&e.texStorage2D(s.TEXTURE_2D,ae,it,vt[0].width,vt[0].height);for(let ht=0,Gt=vt.length;ht<Gt;ht++)j=vt[ht],w.format!==Yn?_t!==null?ft?Ot&&e.compressedTexSubImage2D(s.TEXTURE_2D,ht,0,0,j.width,j.height,_t,j.data):e.compressedTexImage2D(s.TEXTURE_2D,ht,it,j.width,j.height,0,j.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Ot&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,j.width,j.height,_t,k,j.data):e.texImage2D(s.TEXTURE_2D,ht,it,j.width,j.height,0,_t,k,j.data)}else if(w.isDataArrayTexture)if(ft){if(xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ae,it,et.width,et.height,et.depth),Ot)if(w.layerUpdates.size>0){let ht=gf(et.width,et.height,w.format,w.type);for(let Gt of w.layerUpdates){let re=et.data.subarray(Gt*ht/et.data.BYTES_PER_ELEMENT,(Gt+1)*ht/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Gt,et.width,et.height,1,_t,k,re)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,_t,k,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,it,et.width,et.height,et.depth,0,_t,k,et.data);else if(w.isData3DTexture)ft?(xt&&e.texStorage3D(s.TEXTURE_3D,ae,it,et.width,et.height,et.depth),Ot&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,_t,k,et.data)):e.texImage3D(s.TEXTURE_3D,0,it,et.width,et.height,et.depth,0,_t,k,et.data);else if(w.isFramebufferTexture){if(xt)if(ft)e.texStorage2D(s.TEXTURE_2D,ae,it,et.width,et.height);else{let ht=et.width,Gt=et.height;for(let re=0;re<ae;re++)e.texImage2D(s.TEXTURE_2D,re,it,ht,Gt,0,_t,k,null),ht>>=1,Gt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let ht=s.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),et.parentNode!==ht){ht.appendChild(et),d.add(w),ht.onpaint=Gt=>{let re=Gt.changedElements;for(let At of d)re.includes(At.image)&&(At.needsUpdate=!0)},ht.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,et);else{let re=s.RGBA,At=s.RGBA,Ee=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,re,At,Ee,et)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(vt.length>0){if(ft&&xt){let ht=Zt(vt[0]);e.texStorage2D(s.TEXTURE_2D,ae,it,ht.width,ht.height)}for(let ht=0,Gt=vt.length;ht<Gt;ht++)j=vt[ht],ft?Ot&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,_t,k,j):e.texImage2D(s.TEXTURE_2D,ht,it,_t,k,j);w.generateMipmaps=!1}else if(ft){if(xt){let ht=Zt(et);e.texStorage2D(s.TEXTURE_2D,ae,it,ht.width,ht.height)}Ot&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,k,et)}else e.texImage2D(s.TEXTURE_2D,0,it,_t,k,et);v(w)&&w.mipmapsAutoUpdate===!0&&b(ct),St.__version=gt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function U(P,w,W){if(w.image.length!==6)return;let ct=he(P,w),ot=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+W);let gt=n.get(ot);if(ot.version!==gt.__version||ct===!0){e.activeTexture(s.TEXTURE0+W);let St=pe.getPrimaries(pe.workingColorSpace),tt=w.colorSpace===es?null:pe.getPrimaries(w.colorSpace),et=w.colorSpace===es||St===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let _t=w.isCompressedTexture||w.image[0].isCompressedTexture,k=w.image[0]&&w.image[0].isDataTexture,it=[];for(let At=0;At<6;At++)!_t&&!k?it[At]=M(w.image[At],!0,i.maxCubemapSize):it[At]=k?w.image[At].image:w.image[At],it[At]=Xt(w,it[At]);let j=it[0],vt=r.convert(w.format,w.colorSpace),ft=r.convert(w.type),xt=S(w.internalFormat,vt,ft,w.normalized,w.colorSpace),Ot=w.isVideoTexture!==!0,ae=gt.__version===void 0||ct===!0,ht=ot.dataReady,Gt=y(w,j);se(s.TEXTURE_CUBE_MAP,w);let re;if(w.isDepthTexture){if(xt=_(w.format===ts,w.type),ae)if(Ot)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,xt,j.width,j.height);else for(let At=0;At<6;At++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,xt,j.width,j.height,0,vt,ft,null)}else if(_t){Ot&&ae&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Gt,xt,j.width,j.height);for(let At=0;At<6;At++){re=it[At].mipmaps;for(let Ee=0;Ee<re.length;Ee++){let tn=re[Ee];w.format!==Yn?vt!==null?Ot?ht&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ee,0,0,tn.width,tn.height,vt,tn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ee,xt,tn.width,tn.height,0,tn.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ee,0,0,tn.width,tn.height,vt,ft,tn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ee,xt,tn.width,tn.height,0,vt,ft,tn.data)}}}else{if(re=w.mipmaps,Ot&&ae){re.length>0&&Gt++;let At=Zt(it[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Gt,xt,At.width,At.height)}for(let At=0;At<6;At++)if(k){Ot?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,it[At].width,it[At].height,vt,ft,it[At].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,xt,it[At].width,it[At].height,0,vt,ft,it[At].data);for(let Ee=0;Ee<re.length;Ee++){let hs=re[Ee].image[At].image;Ot?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ee+1,0,0,hs.width,hs.height,vt,ft,hs.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ee+1,xt,hs.width,hs.height,0,vt,ft,hs.data)}}else{Ot?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,vt,ft,it[At]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,xt,vt,ft,it[At]);for(let Ee=0;Ee<re.length;Ee++){let tn=re[Ee];Ot?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ee+1,0,0,vt,ft,tn.image[At]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ee+1,xt,vt,ft,tn.image[At])}}}v(w)&&w.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),gt.__version=ot.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function X(P,w,W,ct,ot,gt){let St=r.convert(W.format,W.colorSpace),tt=r.convert(W.type),et=S(W.internalFormat,St,tt,W.normalized,W.colorSpace),_t=n.get(w),k=n.get(W);if(k.__renderTarget=w,!_t.__hasExternalTextures){let it=Math.max(1,w.width>>gt),j=Math.max(1,w.height>>gt);ot===s.TEXTURE_3D||ot===s.TEXTURE_2D_ARRAY?e.texImage3D(ot,gt,et,it,j,w.depth,0,St,tt,null):e.texImage2D(ot,gt,et,it,j,0,St,tt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),bt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,ot,k.__webglTexture,0,ye(w)):(ot===s.TEXTURE_2D||ot>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ct,ot,k.__webglTexture,gt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(P,w,W){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){let ct=w.depthTexture,ot=ct&&ct.isDepthTexture?ct.type:null,gt=_(w.stencilBuffer,ot),St=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;bt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye(w),gt,w.width,w.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye(w),gt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,gt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,P)}else{let ct=w.textures;for(let ot=0;ot<ct.length;ot++){let gt=ct[ot],St=r.convert(gt.format,gt.colorSpace),tt=r.convert(gt.type),et=S(gt.internalFormat,St,tt,gt.normalized,gt.colorSpace);bt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye(w),et,w.width,w.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye(w),et,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,et,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function yt(P,w,W){let ct=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(w.depthTexture);ot.__renderTarget=w;let gt=ct?w.depthTexture.image[0]:w.depthTexture.image;(!ot.__webglTexture||gt.width!==w.width||gt.height!==w.height)&&(gt.width=w.width,gt.height=w.height,w.depthTexture.needsUpdate=!0),ct?Tt(w.depthTexture,0):mt(w.depthTexture,0);let St=ot.__webglTexture,tt=ye(w),et=ct?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,_t=w.depthTexture.format===ts?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Yi)bt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,et,St,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,_t,et,St,0);else if(w.depthTexture.format===ts)bt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,et,St,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,_t,et,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(P){let w=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let ct=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ct){let ot=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ct.removeEventListener("dispose",ot)};ct.addEventListener("dispose",ot),w.__depthDisposeCallback=ot}w.__boundDepthTexture=ct}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let ct=0;ct<6;ct++)yt(w.__webglFramebuffer[ct],P,ct);else P.texture.mipmaps.length>0?yt(w.__webglFramebuffer[0],P,0):yt(w.__webglFramebuffer,P,0);else if(W){w.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ct]),w.__webglDepthbuffer[ct]===void 0)w.__webglDepthbuffer[ct]=s.createRenderbuffer(),rt(w.__webglDepthbuffer[ct],P,!1);else{let ot=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=w.__webglDepthbuffer[ct];s.bindRenderbuffer(s.RENDERBUFFER,gt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,gt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),rt(w.__webglDepthbuffer,P,!1);else{let ot=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,gt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,gt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function te(P,w,W){let ct=n.get(P);w!==void 0&&X(ct.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&kt(P)}function de(P){let w=P.texture,W=n.get(P),ct=n.get(w);P.addEventListener("dispose",O),I(P);let ot=P.textures,gt=P.isWebGLCubeRenderTarget===!0,St=ot.length>1;if(St||(ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture()),ct.__version=w.version,o.memory.textures++),gt){W.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0){W.__webglFramebuffer[tt]=[];for(let et=0;et<w.mipmaps.length;et++)W.__webglFramebuffer[tt][et]=s.createFramebuffer()}else W.__webglFramebuffer[tt]=s.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)W.__webglFramebuffer[tt]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(St)for(let tt=0,et=ot.length;tt<et;tt++){let _t=n.get(ot[tt]);_t.__webglTexture===void 0&&(_t.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&bt(P)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let tt=0;tt<ot.length;tt++){let et=ot[tt];W.__webglColorRenderbuffer[tt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[tt]);let _t=r.convert(et.format,et.colorSpace),k=r.convert(et.type),it=S(et.internalFormat,_t,k,et.normalized,et.colorSpace,P.isXRRenderTarget===!0),j=ye(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,it,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,W.__webglColorRenderbuffer[tt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(gt){e.bindTexture(s.TEXTURE_CUBE_MAP,ct.__webglTexture),se(s.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)X(W.__webglFramebuffer[tt][et],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else X(W.__webglFramebuffer[tt],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);v(w)?b(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(St){for(let tt=0,et=ot.length;tt<et;tt++){let _t=ot[tt],k=n.get(_t),it=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(it=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,k.__webglTexture),se(it,_t),X(W.__webglFramebuffer,P,_t,s.COLOR_ATTACHMENT0+tt,it,0),v(_t)&&b(it)}e.unbindTexture()}else{let tt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(tt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,ct.__webglTexture),se(tt,w),w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)X(W.__webglFramebuffer[et],P,w,s.COLOR_ATTACHMENT0,tt,et);else X(W.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,tt,0);v(w)?b(tt):w.mipmaps.length>0&&s.texParameteri(tt,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&kt(P)}function z(P){let w=P.textures;for(let W=0,ct=w.length;W<ct;W++){let ot=w[W];if(v(ot)&&ot.mipmapsAutoUpdate===!0){let gt=A(P),St=n.get(ot).__webglTexture;e.bindTexture(gt,St),b(gt),e.unbindTexture()}}}let Ce=[];function Kt(P){if(P.samples>0){if(bt(P)===!1){let w=P.textures,W=P.width,ct=P.height,ot=s.COLOR_BUFFER_BIT,gt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=n.get(P),tt=w.length>1;if(tt)for(let _t=0;_t<w.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let _t=0;_t<w.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ot|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ot|=s.STENCIL_BUFFER_BIT)),tt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);let k=n.get(w[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,k,0)}s.blitFramebuffer(0,0,W,ct,0,0,W,ct,ot,s.NEAREST),l===!0&&(Ce.length=0,Ce.push(s.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ce.push(gt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ce))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),tt)for(let _t=0;_t<w.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);let k=n.get(w[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,k,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ye(P){return Math.min(i.maxSamples,P.samples)}function bt(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Be(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Xt(P,w){let W=P.colorSpace,ct=P.format,ot=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Ao&&W!==es&&(pe.getTransfer(W)===Se?(ct!==Yn||ot!==wn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",W)),w}function Zt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=K,this.getTextureUnits=Q,this.setTextureUnits=Et,this.setTexture2D=mt,this.setTexture2DArray=It,this.setTexture3D=Ft,this.setTextureCube=Tt,this.rebindTextures=te,this.setupRenderTarget=de,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=X,this.useMultisampledRTT=bt,this.dispose=H}function Ab(s,t){function e(n,i=es){let r,o=pe.getTransfer(i);if(n===wn)return s.UNSIGNED_BYTE;if(n===ec)return s.UNSIGNED_SHORT_4_4_4_4;if(n===nc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===tf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ju)return s.BYTE;if(n===ju)return s.SHORT;if(n===Vr)return s.UNSIGNED_SHORT;if(n===tc)return s.INT;if(n===ci)return s.UNSIGNED_INT;if(n===Fn)return s.FLOAT;if(n===vi)return s.HALF_FLOAT;if(n===ef)return s.ALPHA;if(n===nf)return s.RGB;if(n===Yn)return s.RGBA;if(n===Yi)return s.DEPTH_COMPONENT;if(n===ts)return s.DEPTH_STENCIL;if(n===Wr)return s.RED;if(n===sa)return s.RED_INTEGER;if(n===ws)return s.RG;if(n===ic)return s.RG_INTEGER;if(n===sc)return s.RGBA_INTEGER;if(n===ra||n===oa||n===aa||n===la)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===oc||n===ac||n===lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===hc||n===uc||n===fc||n===dc||n===ca||n===pc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cc||n===hc)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fc)return r.COMPRESSED_R11_EAC;if(n===dc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ca)return r.COMPRESSED_RG11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mc||n===gc||n===xc||n===yc||n===_c||n===vc||n===Mc||n===bc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ec)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cc||n===Pc||n===Ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cc)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lc||n===Dc||n===ha||n===Nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Rb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cb=`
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

}`,Pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Bo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zn({vertexShader:Rb,fragmentShader:Cb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},If=class extends Ci{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Pf,g={},M=e.getContextAttributes(),v=null,b=null,A=[],S=[],_=new pt,y=null,I=null,R=new Cn;R.viewport=new ke;let L=new Cn;L.viewport=new ke;let O=[R,L],Y=new $l,N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let mt=A[J];return mt===void 0&&(mt=new Ur,A[J]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(J){let mt=A[J];return mt===void 0&&(mt=new Ur,A[J]=mt),mt.getGripSpace()},this.getHand=function(J){let mt=A[J];return mt===void 0&&(mt=new Ur,A[J]=mt),mt.getHandSpace()};function $(J){let mt=S.indexOf(J.inputSource);if(mt===-1)return;let It=A[mt];It!==void 0&&(It.update(J.inputSource,J.frame,c||o),It.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",at);for(let J=0;J<A.length;J++){let mt=S[J];mt!==null&&(S[J]=null,A[J].disconnect(mt))}N=null,H=null,m.reset();for(let J in g)delete g[J];if(t.setRenderTarget(v),f=null,u=null,d=null,i=null,b=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(_.width,_.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",G),i.addEventListener("inputsourceschange",at),M.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Ft=null,Tt=null;M.depth&&(Tt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=M.stencil?ts:Yi,Ft=M.stencil?tr:ci);let Bt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Bt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new $n(u.textureWidth,u.textureHeight,{format:Yn,type:wn,depthTexture:new Ji(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let It={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,It),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new $n(f.framebufferWidth,f.framebufferHeight,{format:Yn,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Pt.setContext(i),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function at(J){for(let mt=0;mt<J.removed.length;mt++){let It=J.removed[mt],Ft=S.indexOf(It);Ft>=0&&(S[Ft]=null,A[Ft].disconnect(It))}for(let mt=0;mt<J.added.length;mt++){let It=J.added[mt],Ft=S.indexOf(It);if(Ft===-1){for(let Bt=0;Bt<A.length;Bt++)if(Bt>=S.length){S.push(It),Ft=Bt;break}else if(S[Bt]===null){S[Bt]=It,Ft=Bt;break}if(Ft===-1)break}let Tt=A[Ft];Tt&&Tt.connect(It)}}function B(J,mt){mt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(mt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let mt=J.near,It=J.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(It=m.depthFar)),Y.near=L.near=R.near=mt,Y.far=L.far=R.far=It,(N!==Y.near||H!==Y.far)&&(i.updateRenderState({depthNear:Y.near,depthFar:Y.far}),N=Y.near,H=Y.far),Y.layers.mask=J.layers.mask|6,R.layers.mask=Y.layers.mask&-5,L.layers.mask=Y.layers.mask&-3;let Ft=J.parent,Tt=Y.cameras;B(Y,Ft);for(let Bt=0;Bt<Tt.length;Bt++)B(Tt[Bt],Ft);Y.projectionMatrix.copy(R.projectionMatrix),Y.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),K(J,Y,Ft)};function K(J,mt,It){It===null?J.matrix.copy(mt.matrixWorld):(J.matrix.copy(It.matrixWorld),J.matrix.invert(),J.matrix.multiply(mt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(mt.projectionMatrix),J.projectionMatrixInverse.copy(mt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Dr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Y)},this.getCameraTexture=function(J){return g[J]};let Q=null;function Et(J,mt){if(h=mt.getViewerPose(c||o),p=mt,h!==null){let It=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Ft=!1;It.length!==Y.cameras.length&&(Y.cameras.length=0,Ft=!0);for(let Wt=0;Wt<It.length;Wt++){let se=It[Wt],he=null;if(f!==null)he=f.getViewport(se);else{let ut=d.getViewSubImage(u,se);he=ut.viewport,Wt===0&&(t.setRenderTargetTextures(b,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(b))}let st=O[Wt];st===void 0&&(st=new Cn,st.layers.enable(Wt),st.viewport=new ke,O[Wt]=st),st.matrix.fromArray(se.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(se.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(he.x,he.y,he.width,he.height),Wt===0&&(Y.matrix.copy(st.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Ft===!0&&Y.cameras.push(st)}let Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Wt=d.getDepthInformation(It[0]);Wt&&Wt.isValid&&Wt.texture&&m.init(Wt,i.renderState)}if(Tt&&Tt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Wt=0;Wt<It.length;Wt++){let se=It[Wt].camera;if(se){let he=g[se];he||(he=new Bo,g[se]=he);let st=d.getCameraImage(se);he.sourceTexture=st}}}}for(let It=0;It<A.length;It++){let Ft=S[It],Tt=A[It];Ft!==null&&Tt!==void 0&&Tt.update(Ft,mt,c||o)}Q&&Q(J,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),p=null}let Pt=new H0;Pt.setAnimationLoop(Et),this.setAnimationLoop=function(J){Q=J},this.dispose=function(){}}},Pb=new Ht,J0=new Jt;J0.set(-1,0,0,0,1,0,0,0,1);function Ib(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,df(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,M,v,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===dn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===dn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=t.get(g),v=M.envMap,b=M.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(Pb.makeRotationFromEuler(b)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(J0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===dn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Lb(s,t,e,n){let i={},r={};function o(M,v){let b=v.program;n.uniformBlockBinding(M,b,i[M.id])}function a(M,v){let b=i[M.id];b===void 0&&(p(M),b=l(M),i[M.id]=b,M.addEventListener("dispose",m));let A=v.program;n.updateUBOMapping(M,A);let S=t.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let v=s.createBuffer(),b=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,b,A),s.bindBuffer(s.UNIFORM_BUFFER,null),v}function c(M){let v=i[M.id],b=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let S=0,_=b.length;S<_;S++){let y=b[S];if(Array.isArray(y))for(let I=0,R=y.length;I<R;I++)h(y[I],S,I,A);else h(y,S,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,v,b,A){if(u(M,v,b,A)===!0){let S=M.__offset,_=M.value;if(Array.isArray(_)){let y=0;for(let I=0;I<_.length;I++){let R=_[I],L=x(R,!0);d(R,M.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,M.__data)}}function d(M,v,b){typeof M=="number"||typeof M=="boolean"?v[b]=M:M.isMatrix3?(v[b]=M.elements[0],v[b+1]=M.elements[1],v[b+2]=M.elements[2],v[b+3]=0,v[b+4]=M.elements[3],v[b+5]=M.elements[4],v[b+6]=M.elements[5],v[b+7]=0,v[b+8]=M.elements[6],v[b+9]=M.elements[7],v[b+10]=M.elements[8],v[b+11]=0):ArrayBuffer.isView(M)?v.set(M.subarray(0,v.length-b),b):M.toArray(v,b)}function u(M,v,b,A){let S=M.value,_=v+"_"+b;if(Array.isArray(S)){A[_]===void 0&&(A[_]=[]);let y=A[_],I=!1;for(let R=0;R<S.length;R++)f(S[R],y,R)===!0&&(I=!0);return I}return f(S,A,_)}function f(M,v,b){if(v[b]===void 0)return typeof M=="number"||typeof M=="boolean"?v[b]=M:ArrayBuffer.isView(M)?v[b]=M.slice():v[b]=M.clone(),!0;{let A=v[b];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return v[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function p(M){let v=M.uniforms,b=0,A=16;for(let _=0,y=v.length;_<y;_++){let I=Array.isArray(v[_])?v[_]:[v[_]];for(let R=0,L=I.length;R<L;R++){let O=I[R],Y=Array.isArray(O.value)?O.value:[O.value],N=Array.isArray(v[_])||Array.isArray(O.value),H=b;for(let G=0,at=Y.length;G<at;G++){let B=Y[G],K=x(B,N),Q=b%A,Et=Q%K.boundary,Pt=Q+Et;b+=Et,Pt!==0&&A-Pt<K.storage&&(b+=A-Pt),G===0&&(H=b),b+=K.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((b-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let S=b%A;return S>0&&(b+=A-S),M.__size=b,M.__cache={},this}function x(M,v){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",M),v===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(M){let v=M.target;v.removeEventListener("dispose",m),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function g(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:o,update:a,dispose:g}}var Db=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function Nb(){return Li===null&&(Li=new ai(Db,16,16,ws,vi),Li.name="DFG_LUT",Li.minFilter=rn,Li.magFilter=rn,Li.wrapS=Ai,Li.wrapT=Ai,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var Bc=class{constructor(t={}){let{canvas:e=o0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=wn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([sc,ic,sa]),g=new Set([wn,ci,Vr,tr,ec,nc]),M=new Uint32Array(4),v=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},A=null,S=null,_=[],y=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,O=null,Y=null,N=null,H=null;this._outputColorSpace=$e;let $=0,G=0,at=null,B=-1,K=null,Q=new ke,Et=new ke,Pt=null,J=new lt(0),mt=0,It=e.width,Ft=e.height,Tt=1,Bt=null,we=null,Wt=new ke(0,0,It,Ft),se=new ke(0,0,It,Ft),he=!1,st=new Zi,ut=new Oo,dt=!1,U=!1,X=new Ht,rt=new D,yt=new ke,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function de(){return at===null?Tt:1}let z=n;function Ce(T,F){return e.getContext(T,F)}let Kt,ye,bt,Be,Xt,Zt,P,w,W,ct,ot,gt,St,tt,et,_t,k,it,j,vt,ft,xt,Ot;try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",At,!1),z===null){let F="webgl2";if(z=Ce(F,T),z===null)throw Ce(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(T){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Yt("WebGLRenderer: "+T.message),T}function ae(){Kt=new Xv(z),Kt.init(),ft=new Ab(z,Kt),ye=new Nv(z,Kt,t,ft),bt=new Eb(z,Kt),ye.reversedDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),Y=z.createFramebuffer(),N=z.createFramebuffer(),H=z.createFramebuffer(),Be=new $v(z),Xt=new ub,Zt=new Tb(z,Kt,bt,Xt,ye,ft,Be),P=new Wv(R),w=new Ky(z),xt=new Lv(z,w),W=new qv(z,w,Be,xt),ct=new Kv(z,W,w,xt,Be),it=new Zv(z,ye,Zt),et=new Uv(Xt),ot=new hb(R,P,Kt,ye,xt,et),gt=new Ib(R,Xt),St=new db,tt=new _b(Kt),k=new Iv(R,P,bt,ct,p,l),_t=new wb(R,ct,ye),Ot=new Lb(z,Be,ye,bt),j=new Dv(z,Kt,Be),vt=new Yv(z,Kt,Be),Be.programs=ot.programs,R.capabilities=ye,R.extensions=Kt,R.properties=Xt,R.renderLists=St,R.shadowMap=_t,R.state=bt,R.info=Be}x!==wn&&(I=new jv(x,e.width,e.height,a,i,r));let ht=new If(R,z);this.xr=ht,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=Kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(T){T!==void 0&&(Tt=T,this.setSize(It,Ft,!1))},this.getSize=function(T){return T.set(It,Ft)},this.setSize=function(T,F,Z=!0){if(ht.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=T,Ft=F,e.width=Math.floor(T*Tt),e.height=Math.floor(F*Tt),Z===!0&&(e.style.width=T+"px",e.style.height=F+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(It*Tt,Ft*Tt).floor()},this.setDrawingBufferSize=function(T,F,Z){It=T,Ft=F,Tt=Z,e.width=Math.floor(T*Z),e.height=Math.floor(F*Z),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(x===wn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy(Wt)},this.setViewport=function(T,F,Z,V){T.isVector4?Wt.set(T.x,T.y,T.z,T.w):Wt.set(T,F,Z,V),bt.viewport(Q.copy(Wt).multiplyScalar(de()).round())},this.getScissor=function(T){return T.copy(se)},this.setScissor=function(T,F,Z,V){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,F,Z,V),bt.scissor(Et.copy(se).multiplyScalar(de()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(T){bt.setScissorTest(he=T)},this.setOpaqueSort=function(T){Bt=T},this.setTransparentSort=function(T){we=T},this.getClearColor=function(T){return T.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,Z=!0){let V=0;if(T){let q=!1;if(at!==null){let wt=at.texture.format;q=m.has(wt)}if(q){let wt=at.texture.type,Lt=g.has(wt),Mt=k.getClearColor(),Ct=k.getClearAlpha(),Ut=Mt.r,ee=Mt.g,ge=Mt.b;Lt?(M[0]=Ut,M[1]=ee,M[2]=ge,M[3]=Ct,z.clearBufferuiv(z.COLOR,0,M)):(v[0]=Ut,v[1]=ee,v[2]=ge,v[3]=Ct,z.clearBufferiv(z.COLOR,0,v))}else V|=z.COLOR_BUFFER_BIT}F&&(V|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",At,!1),k.dispose(),St.dispose(),tt.dispose(),Zt.dispose(),Xt.dispose(),P.dispose(),ct.dispose(),W.dispose(),xt.dispose(),Ot.dispose(),ot.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Ud),ht.removeEventListener("sessionend",kd),Os.stop()};function Gt(T){T.preventDefault(),lf("WebGLRenderer: Context Lost."),L=!0}function re(){lf("WebGLRenderer: Context Restored."),L=!1;let T=Be.autoReset,F=_t.enabled,Z=_t.autoUpdate,V=_t.needsUpdate,q=_t.type;ae(),Be.autoReset=T,_t.enabled=F,_t.autoUpdate=Z,_t.needsUpdate=V,_t.type=q}function At(T){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ee(T){let F=T.target;F.removeEventListener("dispose",Ee),tn(F)}function tn(T){hs(T),Xt.remove(T)}function hs(T){let F=Xt.get(T).programs;F!==void 0&&(F.forEach(function(Z){ot.releaseProgram(Z)}),T.isShaderMaterial&&ot.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,Z,V,q,wt){F===null&&(F=kt);let Lt=q.isMesh&&q.matrixWorld.determinantAffine()<0,Mt=gx(T,F,Z,V,q);bt.setMaterial(V,Lt);let Ct=Z.index,Ut=1;if(V.wireframe===!0){if(Ct=W.getWireframeAttribute(Z),Ct===void 0)return;Ut=2}let ee=Z.drawRange,ge=Z.attributes.position,Dt=ee.start*Ut,xe=(ee.start+ee.count)*Ut;wt!==null&&(Dt=Math.max(Dt,wt.start*Ut),xe=Math.min(xe,(wt.start+wt.count)*Ut)),Ct!==null?(Dt=Math.max(Dt,0),xe=Math.min(xe,Ct.count)):ge!=null&&(Dt=Math.max(Dt,0),xe=Math.min(xe,ge.count));let Xe=xe-Dt;if(Xe<0||Xe===1/0)return;xt.setup(q,V,Mt,Z,Ct);let Le,Pe=j;if(Ct!==null&&(Le=w.get(Ct),Pe=vt,Pe.setIndex(Le)),q.isMesh)V.wireframe===!0?(bt.setLineWidth(V.wireframeLinewidth*de()),Pe.setMode(z.LINES)):Pe.setMode(z.TRIANGLES);else if(q.isLine){let _n=V.linewidth;_n===void 0&&(_n=1),bt.setLineWidth(_n*de()),q.isLineSegments?Pe.setMode(z.LINES):q.isLineLoop?Pe.setMode(z.LINE_LOOP):Pe.setMode(z.LINE_STRIP)}else q.isPoints?Pe.setMode(z.POINTS):q.isSprite&&Pe.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))Pe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let _n=q._multiDrawStarts,Nt=q._multiDrawCounts,Rn=q._multiDrawCount,ve=Ct?w.get(Ct).bytesPerElement:1,Fs=Xt.get(V).currentProgram.getUniforms();for(let vn=0;vn<Rn;vn++)Fs.setValue(z,"_gl_DrawID",vn),Pe.render(_n[vn]/ve,Nt[vn])}else if(q.isInstancedMesh)Pe.renderInstances(Dt,Xe,q.count);else if(Z.isInstancedBufferGeometry){let _n=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Nt=Math.min(Z.instanceCount,_n);Pe.renderInstances(Dt,Xe,Nt)}else Pe.render(Dt,Xe)};function Nd(T,F,Z,V){O!==null&&T.isNodeMaterial&&O.setObject(V,T),dt===!0&&et.setState(T,Z,!1),T.transparent===!0&&T.side===Ze&&T.forceSinglePass===!1?(T.side=dn,T.needsUpdate=!0,fo(T,F,V),T.side=Ss,T.needsUpdate=!0,fo(T,F,V),T.side=Ze):fo(T,F,V)}this.compile=function(T,F,Z=null){Z===null&&(Z=T),O!==null&&O.renderStart(T,F,Z),S=tt.get(Z),S.init(F),y.push(S),Z.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),T!==Z&&T.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),U=this.localClippingEnabled,dt=et.init(this.clippingPlanes,U),dt===!0&&et.setGlobalState(this.clippingPlanes,F),O!==null&&_t.render(S.state.shadowsArray,Z,F);let V=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let wt=q.material;if(wt)if(Array.isArray(wt))for(let Lt=0;Lt<wt.length;Lt++){let Mt=wt[Lt];Nd(Mt,Z,F,q),V.add(Mt)}else Nd(wt,Z,F,q),V.add(wt)}),S=y.pop(),O!==null&&O.renderEnd(),V},this.compileAsync=function(T,F,Z=null){let V=this.compile(T,F,Z);return new Promise(q=>{function wt(){if(V.forEach(function(Lt){let Ct=Xt.get(Lt).currentProgram;(Ct===void 0||Ct.isReady())&&V.delete(Lt)}),V.size===0){q(T);return}setTimeout(wt,10)}Kt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Jh=null;function px(T){Jh&&Jh(T)}function Ud(){Os.stop()}function kd(){Os.start()}let Os=new H0;Os.setAnimationLoop(px),typeof self<"u"&&Os.setContext(self),this.setAnimationLoop=function(T){Jh=T,ht.setAnimationLoop(T),T===null?Os.stop():Os.start()},ht.addEventListener("sessionstart",Ud),ht.addEventListener("sessionend",kd),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(T,F);let Z=ht.enabled===!0&&ht.isPresenting===!0,V=I!==null&&(at===null||Z)&&I.begin(R,at);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(F),F=ht.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,F,at),S=tt.get(T,y.length),S.init(F),S.state.textureUnits=Zt.getTextureUnits(),y.push(S),X.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ut.setFromArrayCamera(F):st.setFromProjectionMatrix(X,oi,F.reversedDepth),U=this.localClippingEnabled,dt=et.init(this.clippingPlanes,U),A=St.get(T,_.length),A.init(),_.push(A),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Lt=R.xr.getDepthSensingMesh();Lt!==null&&jh(Lt,F,-1/0,R.sortObjects)}jh(T,F,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(Bt,we),te=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,te&&k.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),dt===!0&&et.beginShadows();let q=S.state.shadowsArray;if(_t.render(q,T,F),dt===!0&&et.endShadows(),(V&&I.hasRenderPass())===!1){let Lt=A.opaque,Mt=A.transmissive;if(S.setupLights(),F.isArrayCamera){let Ct=F.cameras;if(Mt.length>0)for(let Ut=0,ee=Ct.length;Ut<ee;Ut++){let ge=Ct[Ut];Fd(Lt,Mt,T,ge)}te&&k.render(T);for(let Ut=0,ee=Ct.length;Ut<ee;Ut++){let ge=Ct[Ut];Od(A,T,ge,ge.viewport)}}else Mt.length>0&&Fd(Lt,Mt,T,F),te&&k.render(T),Od(A,T,F)}at!==null&&G===0&&(Zt.updateMultisampleRenderTarget(at),Zt.updateRenderTargetMipmap(at)),V&&I.end(R),T.isScene===!0&&T.onAfterRender(R,T,F),xt.resetDefaultState(),B=-1,K=null,y.pop(),y.length>0?(S=y[y.length-1],Zt.setTextureUnits(S.state.textureUnits),dt===!0&&et.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,O!==null&&O.renderEnd()};function jh(T,F,Z,V){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Lt=F.isArrayCamera?ut:st;if(!T.frustumCulled||T.intersectsFrustum(Lt)){V&&yt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(X);let Mt=ct.update(T),Ct=T.material;Ct.visible&&A.push(T,Mt,Ct,Z,yt.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let Lt=F.isArrayCamera?ut:st;if(!T.frustumCulled||T.intersectsFrustum(Lt)){let Mt=ct.update(T),Ct=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),yt.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),yt.copy(Mt.boundingSphere.center)),yt.applyMatrix4(T.matrixWorld).applyMatrix4(X)),Array.isArray(Ct)){let Ut=Mt.groups;for(let ee=0,ge=Ut.length;ee<ge;ee++){let Dt=Ut[ee],xe=Ct[Dt.materialIndex];xe&&xe.visible&&A.push(T,Mt,xe,Z,yt.z,Dt,F)}}else Ct.visible&&A.push(T,Mt,Ct,Z,yt.z,null,F)}}}let wt=T.children;for(let Lt=0,Mt=wt.length;Lt<Mt;Lt++)jh(wt[Lt],F,Z,V)}function Od(T,F,Z,V){let{opaque:q,transmissive:wt,transparent:Lt}=T;S.setupLightsView(Z),dt===!0&&et.setGlobalState(R.clippingPlanes,Z),V&&bt.viewport(Q.copy(V)),q.length>0&&za(q,F,Z),wt.length>0&&za(wt,F,Z),Lt.length>0&&za(Lt,F,Z),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Fd(T,F,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Dt=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new $n(1,1,{generateMipmaps:!0,type:Dt?vi:wn,minFilter:Qi,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let wt=S.state.transmissionRenderTarget[V.id],Lt=V.viewport||Q;wt.setSize(Lt.z*R.transmissionResolutionScale,Lt.w*R.transmissionResolutionScale);let Mt=R.getRenderTarget(),Ct=R.getActiveCubeFace(),Ut=R.getActiveMipmapLevel();R.setRenderTarget(wt),R.getClearColor(J),mt=R.getClearAlpha(),mt<1&&R.setClearColor(16777215,.5),R.clear(),te&&k.render(Z);let ee=R.toneMapping;R.toneMapping=Ii;let ge=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),dt===!0&&et.setGlobalState(R.clippingPlanes,V),za(T,Z,V),Zt.updateMultisampleRenderTarget(wt),Zt.updateRenderTargetMipmap(wt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let xe=0,Xe=F.length;xe<Xe;xe++){let Le=F[xe],{object:Pe,geometry:_n,material:Nt,group:Rn}=Le;if(Nt.side===Ze&&Pe.layers.test(V.layers)){let ve=Nt.side;Nt.side=dn,Nt.needsUpdate=!0,zd(Pe,Z,V,_n,Nt,Rn),Nt.side=ve,Nt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Zt.updateMultisampleRenderTarget(wt),Zt.updateRenderTargetMipmap(wt))}R.setRenderTarget(Mt,Ct,Ut),R.setClearColor(J,mt),ge!==void 0&&(V.viewport=ge),R.toneMapping=ee}function za(T,F,Z){let V=F.isScene===!0?F.overrideMaterial:null;for(let q=0,wt=T.length;q<wt;q++){let Lt=T[q],{object:Mt,geometry:Ct,group:Ut}=Lt,ee=Lt.material;ee.allowOverride===!0&&V!==null&&(ee=V),Mt.layers.test(Z.layers)&&zd(Mt,F,Z,Ct,ee,Ut)}}function zd(T,F,Z,V,q,wt){O!==null&&q.isNodeMaterial&&O.setObject(T,q),T.onBeforeRender(R,F,Z,V,q,wt),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(R,F,Z,V,T,wt),q.transparent===!0&&q.side===Ze&&q.forceSinglePass===!1?(q.side=dn,q.needsUpdate=!0,R.renderBufferDirect(Z,F,V,q,T,wt),q.side=Ss,q.needsUpdate=!0,R.renderBufferDirect(Z,F,V,q,T,wt),q.side=Ze):R.renderBufferDirect(Z,F,V,q,T,wt),T.onAfterRender(R,F,Z,V,q,wt)}function Bd(T){let F=0;for(let Z of T)Z.texture!==null&&F++;return F}function fo(T,F,Z){F.isScene!==!0&&(F=kt);let V=Xt.get(T),q=S.state.lights,wt=S.state.shadowsArray,Lt=q.state.version,Mt=ot.getParameters(T,q.state,wt,F,Z,S.state.lightProbeGridArray),Ct=ot.getProgramCacheKey(Mt),Ut=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let ee=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=P.get(T.envMap||V.environment,ee),V.envMapRotation=V.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ut===void 0&&(T.addEventListener("dispose",Ee),Ut=new Map,V.programs=Ut,V.programVariants=new Map);let ge=Ut.get(Ct);if(ge!==void 0){if(V.currentProgram===ge&&V.lightsStateVersion===Lt)return Gd(T,Mt),ge}else Mt.uniforms=ot.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,Z,Mt),T.onBeforeCompile(Mt,R),ge=ot.acquireProgram(Mt,Ct),Ut.set(Ct,ge),V.uniforms=Mt.uniforms;let Dt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Dt.clippingPlanes=et.uniform),Gd(T,Mt),V.needsLights=yx(T),V.lightsStateVersion=Lt,V.needsLights&&(Dt.ambientLightColor.value=q.state.ambient,Dt.lightProbe.value=q.state.probe,Dt.sunLights.value=q.state.sun,Dt.sunLightShadows.value=q.state.sunShadow,Dt.directionalLights.value=q.state.directional,Dt.directionalLightShadows.value=q.state.directionalShadow,Dt.spotLights.value=q.state.spot,Dt.spotLightShadows.value=q.state.spotShadow,Dt.rectAreaLights.value=q.state.rectArea,Dt.ltc_1.value=q.state.rectAreaLTC1,Dt.ltc_2.value=q.state.rectAreaLTC2,Dt.pointLights.value=q.state.point,Dt.pointLightShadows.value=q.state.pointShadow,Dt.hemisphereLights.value=q.state.hemi,Dt.sunShadowMatrix.value=q.state.sunShadowMatrix,Dt.sunShadowCascade.value=q.state.sunShadowCascade,Dt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Dt.spotLightMatrix.value=q.state.spotLightMatrix,Dt.spotLightMap.value=q.state.spotLightMap,Dt.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=Bd(S.state.lightProbeGridArray),V.currentProgram=ge,V.uniformsList=null,ge}function mx(T,F,Z,V,q){let wt=Xt.get(T),Lt=wt.currentProgram.id+","+V+","+q,Mt=wt.programVariants.get(Lt);return Mt===void 0?(Mt=fo(T,F,Z),wt.programVariants.set(Lt,Mt)):(wt.currentProgram=Mt,wt.uniformsList=null,wt.outputColorSpace=V,wt.toneMapping=q),Mt}function Hd(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Xr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Gd(T,F){let Z=Xt.get(T);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function gx(T,F,Z,V,q){F.isScene!==!0&&(F=kt),Zt.resetTextureUnits();let wt=F.fog,Lt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,Mt=at===null?R.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:pe.workingColorSpace,Ct=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ut=P.get(V.envMap||Lt,Ct),ee=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ge=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Dt=!!Z.morphAttributes.position,xe=!!Z.morphAttributes.normal,Xe=!!Z.morphAttributes.color,Le=Ii;V.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Le=R.toneMapping);let Pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,_n=Pe!==void 0?Pe.length:0,Nt=Xt.get(V),Rn=S.state.lights;if(dt===!0&&(U===!0||T!==K)){let Fe=T===K&&V.id===B;et.setState(V,T,Fe)}let ve=!1,Fs=!1;V.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Rn.state.version||q.isBatchedMesh&&Nt.batching===!1||!q.isBatchedMesh&&Nt.batching===!0||q.isBatchedMesh&&Nt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Nt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Nt.instancing===!1||!q.isInstancedMesh&&Nt.instancing===!0||q.isSkinnedMesh&&Nt.skinning===!1||!q.isSkinnedMesh&&Nt.skinning===!0||q.isInstancedMesh&&Nt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Nt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Nt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Nt.instancingMorph===!1&&q.morphTexture!==null||Nt.envMap!==Ut||V.fog===!0&&Nt.fog!==wt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==et.numPlanes||Nt.numIntersection!==et.numIntersection)||Nt.vertexAlphas!==ee||Nt.vertexTangents!==ge||Nt.morphTargets!==Dt||Nt.morphNormals!==xe||Nt.morphColors!==Xe||Nt.morphTargetsCount!==_n||Nt.numLightProbeGrids!==Bd(S.state.lightProbeGridArray)?ve=!0:(Nt.outputColorSpace!==Mt||Nt.toneMapping!==Le)&&(Fs=!0):(ve=!0,Nt.__version=V.version);let vn=Nt.currentProgram;(ve===!0||Fs===!0)&&(vn=Fs===!0?mx(V,F,q,Mt,Le):fo(V,F,q),O&&V.isNodeMaterial&&O.onUpdateProgram(V,vn,Nt));let Ba=!1,us=!1,zs=!1,_e=vn.getUniforms(),hn=Nt.uniforms;if(bt.useProgram(vn.program)&&(Ba=!0,us=!0,zs=!0),V.id!==B&&(B=V.id,us=!0),Ba||K!==T){bt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),_e.setValue(z,"projectionMatrix",T.projectionMatrix),_e.setValue(z,"viewMatrix",T.matrixWorldInverse);let en=_e.map.cameraPosition;en!==void 0&&en.setValue(z,rt.setFromMatrixPosition(T.matrixWorld)),ye.logarithmicDepthBuffer&&_e.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&_e.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,us=!0,zs=!0)}if(Nt.needsLights&&(Rn.state.sunShadowMap.length>0&&_e.setValue(z,"sunShadowMap",Rn.state.sunShadowMap,Zt),Rn.state.directionalShadowMap.length>0&&_e.setValue(z,"directionalShadowMap",Rn.state.directionalShadowMap,Zt),Rn.state.spotShadowMap.length>0&&_e.setValue(z,"spotShadowMap",Rn.state.spotShadowMap,Zt),Rn.state.pointShadowMap.length>0&&_e.setValue(z,"pointShadowMap",Rn.state.pointShadowMap,Zt)),q.isSkinnedMesh){_e.setOptional(z,q,"bindMatrix"),_e.setOptional(z,q,"bindMatrixInverse");let Fe=q.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),_e.setValue(z,"boneTexture",Fe.boneTexture,Zt))}q.isBatchedMesh&&(_e.setOptional(z,q,"batchingTexture"),_e.setValue(z,"batchingTexture",q._matricesTexture,Zt),_e.setOptional(z,q,"batchingIdTexture"),_e.setValue(z,"batchingIdTexture",q._indirectTexture,Zt),_e.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&_e.setValue(z,"batchingColorTexture",q._colorsTexture,Zt));let di=Z.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&it.update(q,Z,vn),(us||Nt.receiveShadow!==q.receiveShadow)&&(Nt.receiveShadow=q.receiveShadow,_e.setValue(z,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(hn.envMapIntensity.value=F.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=Nb()),us){if(_e.setValue(z,"toneMappingExposure",R.toneMappingExposure),Nt.needsLights&&xx(hn,zs),wt&&V.fog===!0&&gt.refreshFogUniforms(hn,wt),gt.refreshMaterialUniforms(hn,V,Tt,Ft,S.state.transmissionRenderTarget[T.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Fe=b,en=0;for(let Bi of S.state.lightProbeGridArray)Bi.texture!==null&&(Fe.textures[en]=Bi.texture,Fe.min[en]=Bi.boundingBox.min,Fe.max[en]=Bi.boundingBox.max,Fe.resolution[en]=Bi.resolution,en++);for(let Bi in Fe)Fe[Bi].length=en;hn.probesSH.value=Fe.textures,hn.probesMin.value=Fe.min,hn.probesMax.value=Fe.max,hn.probesResolution.value=Fe.resolution}Xr.upload(z,Hd(Nt),hn,Zt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Xr.upload(z,Hd(Nt),hn,Zt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&_e.setValue(z,"center",q.center),_e.setValue(z,"modelViewMatrix",q.modelViewMatrix),_e.setValue(z,"normalMatrix",q.normalMatrix),_e.setValue(z,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let Fe=V.uniformsGroups;for(let en=0,Bi=Fe.length;en<Bi;en++){let Wd=Fe[en];Ot.update(Wd,vn),Ot.bind(Wd,vn)}}return vn}function xx(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function yx(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(T,F,Z){let V=Xt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Xt.get(T.texture).__webglTexture=F,Xt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let Z=Xt.get(T);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,Z=0){at=T,$=F,G=Z;let V=null,q=!1,wt=!1;if(T){let Mt=Xt.get(T);if(Mt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(z.FRAMEBUFFER,Mt.__webglFramebuffer),Q.copy(T.viewport),Et.copy(T.scissor),Pt=T.scissorTest,bt.viewport(Q),bt.scissor(Et),bt.setScissorTest(Pt),B=-1;return}else if(Mt.__webglFramebuffer===void 0)Zt.setupRenderTarget(T);else if(Mt.__hasExternalTextures)Zt.rebindTextures(T,Xt.get(T.texture).__webglTexture,Xt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ee=T.depthTexture;if(Mt.__boundDepthTexture!==ee){if(ee!==null&&Xt.has(ee)&&(T.width!==ee.image.width||T.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(T)}}let Ct=T.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(wt=!0);let Ut=Xt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ut[F])?V=Ut[F][Z]:V=Ut[F],q=!0):T.samples>0&&Zt.useMultisampledRTT(T)===!1?V=Xt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ut)?V=Ut[Z]:V=Ut,Q.copy(T.viewport),Et.copy(T.scissor),Pt=T.scissorTest}else Q.copy(Wt).multiplyScalar(Tt).floor(),Et.copy(se).multiplyScalar(Tt).floor(),Pt=he;if(Z!==0&&(V=Y),bt.bindFramebuffer(z.FRAMEBUFFER,V)&&bt.drawBuffers(T,V),bt.viewport(Q),bt.scissor(Et),bt.setScissorTest(Pt),q){let Mt=Xt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,Mt.__webglTexture,Z)}else if(wt){let Mt=F;for(let Ct=0;Ct<T.textures.length;Ct++){let Ut=Xt.get(T.textures[Ct]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ct,Ut.__webglTexture,Z,Mt)}}else if(T!==null&&Z!==0){let Mt=Xt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mt.__webglTexture,Z)}B=-1};function Vd(T){let F=Xt.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=ye.textureFormatReadable(T.format),F.__typeReadable=ye.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,Z,V,q,wt,Lt,Mt=0){if(!(T&&T.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ct=Ct[Lt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){bt.bindFramebuffer(z.FRAMEBUFFER,Ct);try{let Ut=T.textures[Mt],ee=Ut.format,ge=Ut.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Mt);let Dt=Vd(Ut);if(Dt.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-V&&Z>=0&&Z<=T.height-q&&z.readPixels(F,Z,V,q,ft.convert(ee),ft.convert(ge),wt)}finally{let Ut=at!==null?Xt.get(at).__webglFramebuffer:null;bt.bindFramebuffer(z.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(T,F,Z,V,q,wt,Lt,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ct=Ct[Lt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(F>=0&&F<=T.width-V&&Z>=0&&Z<=T.height-q){bt.bindFramebuffer(z.FRAMEBUFFER,Ct);let Ut=T.textures[Mt],ee=Ut.format,ge=Ut.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Mt);let Dt=Vd(Ut);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,xe),z.bufferData(z.PIXEL_PACK_BUFFER,wt.byteLength,z.STREAM_READ),z.readPixels(F,Z,V,q,ft.convert(ee),ft.convert(ge),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Xe=at!==null?Xt.get(at).__webglFramebuffer:null;bt.bindFramebuffer(z.FRAMEBUFFER,Xe);let Le=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await l0(z,Le,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,xe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,wt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(xe),z.deleteSync(Le),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,Z=0){let V=Math.pow(2,-Z),q=Math.floor(T.image.width*V),wt=Math.floor(T.image.height*V),Lt=F!==null?F.x:0,Mt=F!==null?F.y:0;Zt.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,Lt,Mt,q,wt),bt.unbindTexture()},this.copyTextureToTexture=function(T,F,Z=null,V=null,q=0,wt=0){let Lt,Mt,Ct,Ut,ee,ge,Dt,xe,Xe,Le=T.isCompressedTexture?T.mipmaps[wt]:T.image;if(Z!==null)Lt=Z.max.x-Z.min.x,Mt=Z.max.y-Z.min.y,Ct=Z.isBox3?Z.max.z-Z.min.z:1,Ut=Z.min.x,ee=Z.min.y,ge=Z.isBox3?Z.min.z:0;else{let _e=Math.pow(2,-q);Lt=Math.floor(Le.width*_e),Mt=Math.floor(Le.height*_e),T.isDataArrayTexture?Ct=Le.depth:T.isData3DTexture?Ct=Math.floor(Le.depth*_e):Ct=1,Ut=0,ee=0,ge=0}V!==null?(Dt=V.x,xe=V.y,Xe=V.z):(Dt=0,xe=0,Xe=0);let Pe=ft.convert(F.format),_n=ft.convert(F.type),Nt;F.isData3DTexture?(Zt.setTexture3D(F,0),Nt=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Zt.setTexture2DArray(F,0),Nt=z.TEXTURE_2D_ARRAY):(Zt.setTexture2D(F,0),Nt=z.TEXTURE_2D),bt.activeTexture(z.TEXTURE0),bt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),bt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),bt.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let Rn=bt.getParameter(z.UNPACK_ROW_LENGTH),ve=bt.getParameter(z.UNPACK_IMAGE_HEIGHT),Fs=bt.getParameter(z.UNPACK_SKIP_PIXELS),vn=bt.getParameter(z.UNPACK_SKIP_ROWS),Ba=bt.getParameter(z.UNPACK_SKIP_IMAGES);bt.pixelStorei(z.UNPACK_ROW_LENGTH,Le.width),bt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Le.height),bt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ut),bt.pixelStorei(z.UNPACK_SKIP_ROWS,ee),bt.pixelStorei(z.UNPACK_SKIP_IMAGES,ge);let us=T.isDataArrayTexture||T.isData3DTexture,zs=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let _e=Xt.get(T),hn=Xt.get(F),di=Xt.get(_e.__renderTarget),Fe=Xt.get(hn.__renderTarget);bt.bindFramebuffer(z.READ_FRAMEBUFFER,di.__webglFramebuffer),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let en=0;en<Ct;en++)us&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.get(T).__webglTexture,q,ge+en),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.get(F).__webglTexture,wt,Xe+en)),z.blitFramebuffer(Ut,ee,Ut+Lt,ee+Mt,Dt,xe,Dt+Lt,xe+Mt,z.DEPTH_BUFFER_BIT,z.NEAREST);bt.bindFramebuffer(z.READ_FRAMEBUFFER,null),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||Xt.has(T)){let _e=Xt.get(T),hn=Xt.get(F);bt.bindFramebuffer(z.READ_FRAMEBUFFER,N),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let di=0;di<Ct;di++)us?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_e.__webglTexture,q,ge+di):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_e.__webglTexture,q),zs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,hn.__webglTexture,wt,Xe+di):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,hn.__webglTexture,wt),q!==0?z.blitFramebuffer(Ut,ee,Ut+Lt,ee+Mt,Dt,xe,Dt+Lt,xe+Mt,z.COLOR_BUFFER_BIT,z.NEAREST):zs?z.copyTexSubImage3D(Nt,wt,Dt,xe,Xe+di,Ut,ee,Lt,Mt):z.copyTexSubImage2D(Nt,wt,Dt,xe,Ut,ee,Lt,Mt);bt.bindFramebuffer(z.READ_FRAMEBUFFER,null),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else zs?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Nt,wt,Dt,xe,Xe,Lt,Mt,Ct,Pe,_n,Le.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,wt,Dt,xe,Xe,Lt,Mt,Ct,Pe,Le.data):z.texSubImage3D(Nt,wt,Dt,xe,Xe,Lt,Mt,Ct,Pe,_n,Le):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,wt,Dt,xe,Lt,Mt,Pe,_n,Le.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,wt,Dt,xe,Le.width,Le.height,Pe,Le.data):z.texSubImage2D(z.TEXTURE_2D,wt,Dt,xe,Lt,Mt,Pe,_n,Le);bt.pixelStorei(z.UNPACK_ROW_LENGTH,Rn),bt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ve),bt.pixelStorei(z.UNPACK_SKIP_PIXELS,Fs),bt.pixelStorei(z.UNPACK_SKIP_ROWS,vn),bt.pixelStorei(z.UNPACK_SKIP_IMAGES,Ba),wt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Nt),bt.unbindTexture()},this.initRenderTarget=function(T){Xt.get(T).__webglFramebuffer===void 0&&Zt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Zt.setTextureCube(T,0):T.isData3DTexture?Zt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Zt.setTexture2DArray(T,0):Zt.setTexture2D(T,0),bt.unbindTexture()},this.resetState=function(){$=0,G=0,at=null,bt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var ns="scrapworks-save-v1";var Ln={x:0,z:0,r:1.95},on={x:0,y:2.8,z:0},ir={x:2.3,y:1.45,z:0},Yr=1.04,is={x:0,z:4.6},Jn={x:4.6,z:4.9},jt=[{name:"Gadget Heap",r0:10,r1:20,count:210,clusters:16,each:.28,mix:[["tv",3],["microwave",2],["pc",2],["barrel",2],["tires",2],["sheets",2.5],["pipes",1],["heapS",1.5]],piles:.42,recipes:[[["microwave","tv"],3],[["tv","tv"],2],[["tv","microwave"],2],[["barrel","barrel"],2],[["microwave","pc"],1],[["tv","microwave","tv"],1.5],[["sheets","tv"],1]],rows:[["tires",3,5,1,1],["barrel",3,5,1,1],["sheets",2,4,1,1]],rowChance:.07,fuel:3,safe:{hp:10,scrap:6,bolts:40}},{name:"Appliance Alley",r0:20,r1:32,count:400,clusters:22,each:.125,mix:[["washer",3],["fridge",2.5],["stove",2],["vending",1],["barrel",1],["tv",1],["sheets",1.5],["pipes",1.5],["heapM",1.2]],piles:.45,recipes:[[["washer","washer"],3],[["washer","microwave"],2],[["fridge","tv"],1.5],[["stove","microwave"],1.5],[["washer","washer","microwave"],1.5],[["vending","tv"],1],[["washer","tv"],1]],rows:[["washer",3,6,2,2],["stove",3,5,1,1],["barrel",3,5,1,1]],rowChance:.08,tall:[[["washer","washer","washer","washer"],4],[["washer","washer","stove","washer","microwave"],2]],fuel:3,safe:{hp:40,scrap:14,bolts:120}},{name:"Rust Lot",r0:32,r1:45,count:330,clusters:22,each:.14,mix:[["car",3.5],["van",1.5],["scooter",2],["fridge",1],["bale",3],["tires",1.5],["pipes",1],["heapM",1]],piles:.45,recipes:[[["car","car"],3],[["van","car"],1.5],[["car","scooter"],1.5],[["car","washer"],1],[["van","washer"],1],[["bale","bale"],2],[["bale","bale","bale"],1]],rows:[["bale",3,6,3,3],["car",3,4,2,1],["tires",3,5,1,1]],rowChance:.1,tall:[[["bale","bale","bale","bale","bale"],3],[["car","car","car","car"],2]],fuel:2,safe:{hp:110,scrap:30,bolts:300}},{name:"Heavy Yard",r0:45,r1:58,count:230,clusters:20,each:.24,mix:[["bus",1.5],["container",1.5],["car",1.5],["van",1],["bale",2.5],["pipes",1.5],["heapL",1]],piles:.55,recipes:[[["container","container"],3],[["container","car"],2],[["bus","car"],1.5],[["car","car"],1],[["bale","bale","bale"],1.5],[["container","bale"],1]],rows:[["bale",4,7,3,3],["car",3,5,2,1]],rowChance:.1,tall:[[["bale","bale","bale","bale","bale","bale"],3],[["container","container","container"],2],[["bus","car","car","car"],1]],fuel:2,safe:{hp:260,scrap:60,bolts:600}}],Lf=1.1,j0=[{name:"TV Tower",stack:["microwave","tv","microwave","tv","microwave","tv","tv"],bolts:50},{name:"Washer Tower",stack:["washer","washer","washer","washer","washer","washer"],bolts:160},{name:"Car Tower",stack:["car","car","car","car","car"],bolts:420},{name:"Container Stack",stack:["container","container","container","container"],bolts:800}],Df=8,Ni=[{id:"pad",name:"Drone Pad",cost:6,up:"drones",icon:"i-drone",gives:"Drones fetch loose scrap"},{id:"pur1",name:"Air Purifier I",cost:10,stage:1,zone:1,icon:"i-fan",gives:"Opens Appliance Alley: new skills, relays, richer junk"},{id:"coil",name:"Shock Coil",cost:13,up:"blast",icon:"i-blast",gives:"Your robot slams the ground"},{id:"catch",name:"Scrap Catcher",cost:16,up:"launch",icon:"i-launch",gives:"A full backpack fires itself home"},{id:"pur2",name:"Air Purifier II",cost:23,stage:2,zone:2,icon:"i-fan",gives:"Opens Rust Lot: new skills, relays, richer junk"},{id:"saw",name:"Saw Shop",cost:30,up:"saw",icon:"i-saw",gives:"Saw blades spin around your robot"},{id:"pur3",name:"Air Purifier III",cost:58,stage:3,zone:3,icon:"i-fan",gives:"Opens Heavy Yard: new skills, relays, richer junk"},{id:"pur4",name:"Air Purifier IV",cost:140,stage:4,icon:"i-fan",gives:"Clears the smog from the whole yard"},{id:"pur5",name:"Air Purifier V",cost:245,stage:5,icon:"i-fan",gives:"Restores the world"}],pn={hp:3,scrap:1.7,cost:1.7,seed:7919},$r=[1,1.15,1.3,1.45],Q0=[1,1.1,1.25,1.4],tm=[0,.25,.3,.35],Wc=[0,2,2,3],em=[0,60,160,320],Dn=3,Nf=["","fridges and vending machines","vans and buses","containers"],sr={tv:{hp:3,scrap:4,r:.5,half:0,deck:.62,bare:2},microwave:{hp:3,scrap:4,r:.48,half:0,deck:.46},pc:{hp:2,scrap:3,r:.42,half:0,deck:.72},barrel:{hp:3,scrap:4,r:.42,half:0,deck:.93},tires:{hp:2,scrap:3,r:.56,half:0},washer:{hp:16,scrap:8,r:.55,half:0,deck:.86},fridge:{hp:20,scrap:10,r:.56,half:0,deck:1.62,armor:1},stove:{hp:16,scrap:8,r:.56,half:0,deck:.9},vending:{hp:27,scrap:13,r:.64,half:0,deck:1.72,armor:1},car:{hp:56,scrap:22,r:.54,half:.52,deck:1.12},van:{hp:74,scrap:30,r:.58,half:.73,deck:1.26,bare:0,armor:2},scooter:{hp:13,scrap:6,r:.32,half:.2},bus:{hp:162,scrap:55,r:.74,half:1.78,deck:1.7,armor:2},container:{hp:218,scrap:70,r:.76,half:1.46,deck:1.47,armor:3},heapS:{hp:8,scrap:9,r:.9,half:0,crush:.3},heapM:{hp:47,scrap:20,r:1.2,half:0,crush:.3},heapL:{hp:170,scrap:52,r:1.55,half:0,crush:.3},bale:{hp:22,scrap:10,r:.48,half:.1,deck:.722},pipes:{hp:6,scrap:5,r:.43,half:.44},sheets:{hp:3,scrap:3,r:.6,half:0},fuel:{hp:2,scrap:3,r:.42,half:0,boom:!0},safe:{hp:10,scrap:6,r:.5,half:0,safe:!0}},Zr={density:[2.6,2.2,2,1.8],pay:.25,crushAt:[0,1.15,1.42]},ss={r:2.6,delay:.18},nm=3,Vc=s=>String(Math.round(s*10)/10),Ub=8,mn=[{id:"hammer",name:"Hammer",icon:"i-hammer",stat:"Damage",vals:[1,1.5,2.2,3.2,4.5,6.2,8.5,11.5,15],costs:[15,40,100,195,365,700,1365,2600],show:Vc},{id:"pack",name:"Backpack",icon:"i-pack",stat:"Capacity",vals:[12,16,22,30,40,52,66,82,100],costs:[12,30,80,150,285,560,1070,2015],show:String},{id:"treads",name:"Treads",icon:"i-treads",stat:"Speed",vals:[4.6,5.1,5.6,6.1,6.6,7.1,7.6,8.2,8.8],costs:[25,55,145,285,545,1025,1950,3575],show:Vc},{id:"magnet",name:"Magnet",icon:"i-magnet",stat:"Pull range",vals:[1.6,2.2,2.8,3.4,4,4.7,5.4,6.2,7],costs:[20,45,115,230,440,845,1560,2860],show:s=>Vc(s)+" m"},{id:"press",name:"Press",icon:"i-press",stat:"Bolts per cube",vals:[10,13,17,22,28,36,46,58,72],costs:[30,60,175,340,650,1235,2340,4290],show:String},{id:"drones",name:"Drones",icon:"i-drone",stat:"Helpers",lock:"pad",vals:[0,1,2,3,4,5,6,7,8],costs:[0,150,350,620,1040,1755,2925,4810],show:String},{id:"blast",name:"Shockwave",icon:"i-blast",stat:"Slam every",lock:"coil",vals:[0,7,6.2,5.5,4.8,4.2,3.6,3.1,2.6],costs:[0,200,490,865,1495,2600,4550,7540],show:s=>s?Vc(s)+" s":"off"},{id:"launch",name:"Launcher",icon:"i-launch",stat:"Recharge",lock:"catch",vals:[0,60,50,42,35,29,24,20,16],costs:[0,150,365,650,1105,1820,2990,4810],show:s=>s?s+" s":"off"},{id:"saw",name:"Saws",icon:"i-saw",stat:"Blades",lock:"saw",vals:[0,1,2,3,4,5,6,7,8],costs:[0,220,520,910,1495,2405,3770,5850],show:String},{id:"hard",name:"Hardness",icon:"i-hard",stat:"Hardness",max:3,vals:[0,1,2,3],costs:[70,280,650],show:String},{id:"heavy",name:"Heavy Blow",icon:"i-heavy",max:1,vals:[0,1],costs:[700],key:"Every 5th hammer hit deals triple damage"},{id:"ram",name:"Ram",icon:"i-ram",max:1,vals:[0,1],costs:[550],key:"Driving fast into small junk smashes it"},{id:"monster",name:"Monster Mode",icon:"i-monster",max:1,vals:[0,1],costs:[650],key:"Smashing junk fills the Monster meter. Full: 8 s on giant wheels, crushing all junk you drive into"},{id:"after",name:"Aftershock",icon:"i-blast",needs:"blast",max:1,vals:[0,1],costs:[800],key:"The shockwave hits a second time"},{id:"overflow",name:"Overflow",icon:"i-launch",needs:"launch",max:1,vals:[0,1],costs:[2400],key:"The Launcher fires at 75% full"},{id:"wreck",name:"Wreckers",icon:"i-drone",needs:"drones",max:1,vals:[0,1],costs:[2800],key:"Idle drones smash small junk near you"}],jn=s=>s.max??Ub,ma=Object.fromEntries(mn.map(s=>[s.id,s])),im=[.42,.4,.38,.36,.34,.32,.3,.28,.26],Uf=.62,Xc=.5,sm=s=>3+.3*s,rm=s=>1.8+.3*s,Ui={cap:5,speed:7.5,height:3.3,base:5.1},rs={orbit:1.4,r:.3,spin:3.4,y:.42,dmg:.35,every:.25},os={need:110,dur:8,speed:1.5,scale:1.45},om=.55;var oe=(s,t,e)=>s<t?t:s>e?e:s,Re=(s,t,e)=>s+(t-s)*e,Te=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),We=(s,t,e)=>{let n=oe((e-s)/(t-s),0,1);return n*n*(3-2*n)},Hn=s=>1-(1-s)**3,Gn=s=>{let e=s-1;return 1+2.70158*e*e*e+1.70158*e*e};function am(s,t,e){let n=Math.PI*2,i=((t-s+Math.PI)%n+n)%n-Math.PI;return s+i*e}function je(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Bn(s,t){let e=Math.imul(s|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function as(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,o=i*i*(3-2*i),a=r*r*(3-2*r),l=Bn(e,n),c=Bn(e+1,n),h=Bn(e,n+1),d=Bn(e+1,n+1);return l+(c-l)*o+(h-l)*a+(l-c-h+d)*o*a}function qc(s,t){if(t<=s[0][0])return s[0][1];for(let e=1;e<s.length;e++)if(t<=s[e][0]){let[n,i]=s[e-1],[r,o]=s[e];return i+(o-i)*(t-n)/(r-n)}return s[s.length-1][1]}function ki(s,t,e,n,i){let r=s.x-t,o=s.z-e,a=n+i,l=r*r+o*o;if(l>=a*a)return!1;let c=Math.sqrt(l);return c<1e-5?s.z=e+a:(s.x=t+r/c*a,s.z=e+o/c*a),!0}function Es(s){return s=Math.floor(s),s<1e4?String(s):s<1e6?(s/1e3).toFixed(s<1e5?1:0)+"K":(s/1e6).toFixed(1)+"M"}function Ts(s){let t=Math.max(0,Math.floor(s)),e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=String(t%60).padStart(2,"0");return e?`${e}:${String(n).padStart(2,"0")}:${i}`:`${n}:${i}`}var $t=Math.PI/2,kb=Math.PI*2,gm=new Ye(1,1,1),Ob=new Ne(.5,.5,1,12),ti=new Ne(.5,.5,1,6),Fi=new He(.5,1),jc=new $s(.5,.2,6,14),xm=new Ne(.5,.3,1,4),Fb=new Ne(.34,.43,.16,12),ym=new Ne(.5,.18,1,12),C={dark:"#2b2f36",dark2:"#1d2127",glass:"#26394a",glassLt:"#8fc9dc",chrome:"#c8ced4",tire:"#26272a",rust:"#8a4a2a",teal:"#22b3a3",cream:"#f0e7d3",orange:"#ff7a2f",steel:"#8d97a1",yellow:"#f0b43c",lamp:"#ffe9a8",tail:"#c4473b",crack:"#c3e8f2",gold:"#f2c94c",hazard:"#f2c230"},ya=new Ht,Qc=new le,th=new be,_m=new D,vm=new D,xa=new lt,Ie=(s,t,e,n,i)=>({geo:s,color:t,pos:e,scl:n,rot:i||[0,0,0]}),E=(s,t,e,n,i,r,o,a=0,l=0,c=0)=>Ie(gm,s,[i,r,o],[t,e,n],[a,l,c]),nt=(s,t,e,n,i,r,o=0,a=0,l=0,c=Ob)=>Ie(c,s,[n,i,r],[t*2,e,t*2],[o,a,l]),Oi=(s,t,e,n,i,r,o=0)=>E(s,n,i,.012,Math.cos(e)*t,r,Math.sin(e)*t,0,-e-$t,o);function Qt(s,t){return"#"+xa.set(s).multiplyScalar(t).getHexString()}var lm=.68;function Ue(s,t){let e=[],n=0,i=0;for(let f of s){let p=f.geo.index?f.geo.toNonIndexed():f.geo.clone();th.set(f.rot[0],f.rot[1],f.rot[2]),Qc.setFromEuler(th),ya.compose(_m.set(f.pos[0],f.pos[1],f.pos[2]),Qc,vm.set(f.scl[0],f.scl[1],f.scl[2])),p.applyMatrix4(ya),t&&t.ao&&(p.computeBoundingBox(),i=Math.max(i,p.boundingBox.max.y)),e.push(p),n+=p.attributes.position.count}let r=!!(t&&t.ao),o=oe(i*.5,.25,.9),a=t&&t.grime?je(t.grime):null,l=new Float32Array(n*3),c=new Float32Array(n*3),h=new Float32Array(n*3),d=0;e.forEach((f,p)=>{let x=f.attributes.position.count,m=f.attributes.position.array;l.set(m,d*3),c.set(f.attributes.normal.array,d*3),xa.set(s[p].color);let g=1;for(let M=0;M<x;M++){a&&M%3===0&&(g=1+(a()-.5)*.12);let v=r?g*(lm+(1-lm)*We(0,o,m[M*3+1])):g,b=(d+M)*3;h[b]=xa.r*v,h[b+1]=xa.g*v,h[b+2]=xa.b*v}d+=x,f.dispose()});let u=new me;return u.setAttribute("position",new Me(l,3)),u.setAttribute("normal",new Me(c,3)),u.setAttribute("color",new Me(h,3)),u.computeBoundingSphere(),u.computeBoundingBox(),u}function Mm(){let s=zb(),t=new ue({vertexColors:!0,flatShading:!0});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
	diffuseColor.rgb = mix(vec3(dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114))), diffuseColor.rgb, 0.25) * 0.8;`)},t.customProgramCacheKey=()=>"junk-locked",{std:new ue({vertexColors:!0,flatShading:!0}),flash:new ue({vertexColors:!0,flatShading:!0,emissive:16777215,emissiveIntensity:.6}),ghost:new ue({vertexColors:!0,flatShading:!0,transparent:!0,opacity:.3,depthWrite:!1}),locked:t,rim:new fn({color:"#ffffff",side:dn}),glow:new fn({vertexColors:!0}),cube:new ue({map:s}),scrapTex:s}}function zb(){let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d");t.fillStyle="#7a7066",t.fillRect(0,0,128,128);let e=["#9a5b3a","#6f7a84","#b88b4a","#4f6f8f","#8d8d8d","#a3463a","#5f7f5a","#c9b48f","#3f444b","#b5b0a5"],n=je(7);for(let r=0;r<90;r++){t.fillStyle=e[r%e.length];let o=8+n()*30,a=4+n()*12;t.save(),t.translate(n()*128,n()*128),t.rotate((n()-.5)*.7),t.fillRect(-o/2,-a/2,o,a),t.restore()}t.fillStyle="rgba(28,30,34,.88)",t.fillRect(0,30,128,7),t.fillRect(0,91,128,7),t.strokeStyle="rgba(0,0,0,.4)",t.lineWidth=8,t.strokeRect(0,0,128,128);let i=new Ki(s);return i.colorSpace=$e,i.anisotropy=4,i}function Kr(s,t,e,n,i=.026){let r=e+.023-i/2;return[E(C.crack,.26*n,.012,i,s-.02*n,t+.04*n,r,0,0,.6),E(C.crack,.18*n,.012,i,s+.06*n,t-.03*n,r,0,0,-.9),E(C.crack,.14*n,.012,i,s-.1*n,t-.05*n,r,0,0,.2)]}function kf(s,t,e,n){let i=[];for(let r of e)for(let o of[1,-1])i.push(nt(C.tire,s,t,r,s,n*o,$t)),i.push(nt(C.chrome,s*.42,t+.045,r,s,n*o,$t));return i}function Jc(s,t,e){let n=je(e),i=[Ie(Fi,s,[0,-.05*t,0],[2*t,1.25*t,1.9*t],[0,n()*6,0]),Ie(Fi,Qt(s,1.12),[(n()-.5)*.4*t,.12*t,(n()-.5)*.4*t],[1.2*t,.85*t,1.1*t],[0,n()*6,0])],r=[C.rust,C.steel,C.dark,"#c9b48f","#4f9089","#ad4d3d","#2f5f8c","#d8a531",C.cream,"#9a5434"],o=Math.round(9+t*7),a=()=>(n()-.5)*1.6;for(let l=0;l<o;l++){let c=n()*Math.PI*2,h=Math.sqrt(n())*t*.78,d=Math.cos(c)*h,u=Math.sin(c)*h,f=.57*t*Math.sqrt(Math.max(0,1-(h/t)**2)),p=r[Math.floor(n()*r.length)],x=n();if(x<.34)i.push(E(p,(.25+n()*.35)*t,.04,(.18+n()*.25)*t,d,f,u,a(),n()*6,a()));else if(x<.56)i.push(nt(n()<.5?C.steel:C.rust,.03+n()*.03,(.45+n()*.5)*t,d,f+.08,u,a(),n()*6,a(),ti));else if(x<.84){let m=(.14+n()*.16)*t;i.push(E(p,m*(1+n()),m,m*(.8+n()*.6),d,f,u,a()*.5,n()*6,a()*.5))}else i.push(Ie(jc,C.tire,[d,f,u],[.5*t,.5*t,.6*t],[$t+a()*.6,n()*6,a()*.4]))}return i}var va={tv:(s,t)=>{let e=t===2?.598:.62,n=[E(s,.86,e,.7,0,e/2,0),E(C.dark2,.6,.44,.04,-.07,.33,.35),E(C.glass,.52,.36,.038,-.07,.33,.374),E(C.dark,.14,.44,.04,.32,.33,.35),E(C.chrome,.07,.07,.045,.32,.44,.3775),E(C.chrome,.07,.07,.045,.32,.26,.3775),E(C.dark2,.1,.025,.03,.32,.16,.378),E(C.rust,.2,.1,.026,-.28,.06,.36)];for(let i=0;i<3;i++)n.push(E(C.dark,.026,.025,.36,.44,.22+i*.07,-.08));return t===0?n.push(nt(C.dark,.016,.5,-.12,.84,0,0,0,.5,ti),nt(C.dark,.016,.5,.12,.84,0,0,0,-.5,ti)):t===1?(n.push(nt(C.dark,.016,.5,-.12,.84,0,0,0,.5,ti),nt(C.dark,.016,.24,.07,.73,0,0,0,-.45,ti)),n.push(nt(C.dark,.016,.26,.26,.82,.02,0,0,-1.5,ti)),n.push(...Kr(-.07,.33,.393,1))):(n.push(...Kr(-.07,.33,.393,1),...Kr(-.2,.43,.393,.6)),n.push(E(C.rust,.3,.024,.2,.1,.608,.1))),n},microwave:(s,t)=>{let e=t===2?.438:.46,n=[E(s,.8,e,.56,0,e/2,0),E(C.glass,.46,.3,.038,-.1,.24,.284),E(C.dark,.16,.34,.038,.28,.24,.284),E(C.chrome,.04,.28,.05,.16,.24,.3),E("#3c6b4a",.1,.035,.026,.28,.36,.313),E(C.chrome,.05,.03,.026,.28,.27,.313),E(C.chrome,.05,.03,.026,.28,.21,.313)];return t===1&&n.push(...Kr(-.1,.24,.303,.8)),t===2&&(n.push(E(Qt(s,.78),.34,.024,.3,-.12,.448,-.04)),n.push(E(C.rust,.026,.22,.08,.41,.2,-.12),E(C.rust,.026,.12,.05,.41,.12,.1))),n},pc:(s,t)=>{let e=[E(s,.34,.72,.7,0,.36,0),E(C.dark2,.26,.14,.038,0,.58,.354),E(C.dark2,.26,.06,.038,0,.42,.354),E("#7dff9a",.04,.04,.03,.08,.2,.36),E(C.chrome,.05,.05,.02,-.07,.2,.36)];for(let n=0;n<3;n++)e.push(E(C.dark,.22,.012,.03,0,.08+n*.035,.358));return t===1?(e.push(E(C.dark2,.026,.6,.58,.18,.37,0)),e.push(E("#2f8a5a",.026,.2,.28,.203,.26,.08)),e.push(E("#d14b3b",.026,.025,.32,.203,.508,.058,.3,0,0)),e.push(E("#3aa5b5",.026,.025,.3,.203,.435,-.07,-.25,0,0)),e.push(E(C.steel,.026,.12,.16,.203,.58,-.18))):t===2&&e.push(E(C.rust,.026,.18,.24,.18,.14,-.14),E("#e3c13b",.026,.08,.1,.18,.5,.18)),e},barrel:(s,t)=>{let e=[nt(s,.38,.88,0,.44,0),nt(Qt(s,.7),.402,.06,0,.28,0),nt(Qt(s,.7),.402,.06,0,.66,0),nt(Qt(s,.62),.39,.05,0,.905,0),Oi(C.rust,.385,.6,.07,.3,.5),Oi(C.rust,.385,2.3,.05,.22,.75)];return t===1?e.push(nt(C.dark2,.33,.02,0,.94,0)):e.push(nt(C.rust,.06,.03,.14,.945,.08)),t===2&&e.push(Oi(Qt(s,.6),.386,1.3,.22,.16,.45,.3),Oi(C.rust,.386,4.2,.09,.4,.4)),e},tires:(s,t)=>{let e=[],n=2+t%2;for(let i=0;i<n;i++){let r=i*.05-.04,o=i%2*.04,a=.17+i*.31;e.push(Ie(jc,s,[r,a,o],[.84,.84,.92],[$t,0,0])),e.push(nt(t===2&&i===0?C.rust:C.chrome,.2,.2,r,a,o)),e.push(nt(C.dark,.07,.245,r,a,o))}return e},washer:(s,t)=>{let e=t===2?.838:.86,n=[E(s,.78,e,.74,0,e/2,0),E(Qt(s,.8),.78,.14,.023,0,.768,.3815),nt(C.dark,.27,.05,0,.4,.37,$t),nt(C.chrome,.235,.046,0,.4,.395,$t),nt(t===1?C.dark2:C.glass,.19,.045,0,.4,.4185,$t),E(C.chrome,.1,.06,.024,.24,.78,.404),E(C.dark,.16,.05,.024,-.18,.78,.404),E(C.dark2,.6,.04,.026,0,.05,.38)];return t===1&&n.push(...Kr(0,.4,.441,.7),E(C.rust,.06,.3,.026,.3,.45,.38)),t===2&&(n.push(E(Qt(s,.8),.4,.024,.3,.1,.848,-.08)),n.push(nt(C.dark,.035,.6,.22,.45,-.385,.35,0,0,ti))),n},fridge:(s,t)=>{let e=[E(s,.8,1.62,.74,0,.81,0),E(Qt(s,.65),.8,.03,.023,0,1.06,.3815),E(Qt(s,.9),.76,.5,.026,0,1.33,.38),E(C.chrome,.05,.32,.07,.3,1.3,.38),E(C.chrome,.05,.46,.05,.3,.7,.39),E(C.dark2,.8,.06,.023,0,.04,.3815),E(C.rust,.22,.26,.026,-.2,.32,.38)];return t===1&&e.push(E(Qt(s,.72),.3,.24,.012,-.12,.66,.386),E(C.rust,.05,.42,.012,-.3,.82,.386)),t===2&&(e.push(E("#ffd04a",.08,.08,.026,-.22,1.42,.403),E("#4a73a3",.1,.06,.026,-.06,1.26,.403)),e.push(E("#d14b3b",.06,.06,.026,-.24,1.2,.403),E(C.rust,.026,.5,.2,.41,.5,-.1))),e},stove:(s,t)=>{let e=t===1?.878:.9,n=[E(s,.82,e-.04,.74,0,(e-.04)/2,0),E(C.dark,.82,.04,.74,0,e-.02,0),E(Qt(s,.85),.82,1.11-e,.06,0,(e+1.11)/2,-.34),E(C.dark2,.82,.06,.023,0,.05,.3815)];[[-.2,-.16],[.2,-.16],[-.2,.16],[.2,.16]].forEach(([r,o],a)=>{t===1&&a===1||n.push(nt(C.dark2,.12,.05,r,.9,o))});for(let r=0;r<4;r++)n.push(nt(C.chrome,.03,.03,-.27+r*.18,1,-.3,$t));return t===2?(n.push(E(Qt(s,.9),.6,.46,.04,0,.36,.44,.3,0,0)),n.push(E(C.glass,.44,.24,.026,0,.3765,.4765,.3,0,0)),n.push(E(C.dark2,.56,.4,.026,0,.36,.38))):n.push(E(C.glass,.56,.3,.026,0,.36,.38),E(C.chrome,.5,.04,.05,0,.58,.39)),t===1&&n.push(E(C.rust,.3,.025,.2,-.18,.8885,.18),E(C.rust,.026,.3,.16,-.42,.4,.1)),n},vending:(s,t)=>{let e=[E(s,1,1.72,.8,0,.86,0),E(Qt(s,1.2),1,.18,.023,0,1.6,.4115),E(C.dark,.22,.6,.026,.34,1.1,.41),E(C.dark2,.6,.18,.026,-.12,.3,.41)];for(let n=0;n<6;n++)e.push(E(C.chrome,.05,.04,.026,.3+n%2*.08,1.3-Math.floor(n/2)*.08,.433));return t===1?(e.push(E(C.dark2,.6,1.03,.048,-.12,.995,.399)),e.push(E(C.glassLt,.16,.3,.049,-.34,1.34,.4215,0,0,.4),E(C.glassLt,.12,.22,.049,.08,.6,.4215,0,0,-.5)),e.push(E("#ffe07a",.5,.06,.026,-.12,1,.433),E(C.rust,.2,.3,.026,.34,.5,.41))):(e.push(E(C.glassLt,.6,1.03,.048,-.12,.995,.399)),e.push(E("#ffe07a",.5,.06,.026,-.12,1.3,.433),E("#ff8f6b",.5,.06,.026,-.12,1,.433),E("#a5f07a",.5,.06,.026,-.12,.7,.433)),t===2&&e.push(...Kr(-.12,1.1,.446,1.4,.071),E(C.rust,.026,.6,.3,.51,.5,0))),e},car:(s,t)=>{let e=Qt(s,.7),n=t===2?1.097:1.12,i=[E(s,2.1,.5,1,0,.45,0),E(s,1.1,n-.7,.92,-.12,(.7+n)/2,0),E(C.glass,1,.3,.966,-.12,.92,0),E(C.glass,.03,.3,.8,.44,.92,0),E(C.glass,.03,.3,.8,-.68,.92,0),...kf(.24,.22,[.66,-.66],.46),E(C.chrome,.06,.12,.92,1.06,.36,0),E(C.chrome,.06,.12,.92,-1.06,.36,0),E(C.lamp,.03,.1,.16,1.06,.54,.3),E(C.lamp,.03,.1,.16,1.06,.54,-.3),E(C.tail,.03,.1,.14,-1.06,.56,.32),E(C.tail,.03,.1,.14,-1.06,.56,-.32),E(e,.02,.4,1.046,.12,.47,0),E(e,.02,.4,1.046,-.4,.47,0),E(C.rust,.48,.2,.026,.37,.5,.51),E(C.rust,.31,.03,.4,-.485,.705,-.1)];return t===1?(i.push(E(C.dark2,.56,.026,.85,.75,.71,0),E(C.steel,.3,.12,.4,.72,.76,0)),i.push(E(s,.6,.04,.9,.445+.3*Math.cos(.7),.7+.3*Math.sin(.7),0,0,0,.7))):t===2&&(i.push(E(C.dark2,.5,.34,.026,-.14,.47,.51),E("#5a4436",.3,.19,.023,-.18,.545,.5345)),i.push(E(Qt(s,.8),.5,.025,.5,-.2,1.1075,.1))),i},van:(s,t)=>{let e=Qt(s,.7),n=[E(s,2.6,1,1.1,0,.76,0),E(C.glass,.56,.34,1.146,.82,1.02,0),E(C.glass,.03,.34,.92,1.31,1.02,0),E(Qt(s,.75),2.646,.08,1.146,0,.62,0),...kf(.27,.24,[.85,-.85],.5),E(C.chrome,.06,.12,1,1.32,.36,0),E(C.chrome,.06,.12,1,-1.32,.36,0),E(C.lamp,.023,.08,.18,1.3345,.62,.36),E(C.lamp,.023,.08,.18,1.3345,.62,-.36),E(C.tail,.049,.14,.12,-1.3215,.7,.42),E(C.tail,.049,.14,.12,-1.3215,.7,-.42),E(e,.02,.13,1.146,.46,.515,0),E(e,.02,.41,1.146,.46,.865,0),E(e,.02,.13,1.146,-.5,.515,0),E(e,.02,.41,1.146,-.5,.865,0),E(e,.026,.16,.02,-1.31,.5,0),E(e,.026,.5,.02,-1.31,.91,0),E(C.rust,.287,.3,.026,-.6565,.9,.56),E(C.rust,.287,.3,.026,-.3435,.9,.56)];if(t===1&&n.push(E(C.rust,1.6,.06,1.146,-.3,.42,0),E(Qt(s,.8),.4,.3,.026,.1,.81,-.56)),t===2){n.push(E(C.dark,1.7,.04,.04,-.2,1.33,.45),E(C.dark,1.7,.04,.04,-.2,1.33,-.45));for(let i of[-.9,-.2,.5])n.push(E(C.dark,.04,.06,.894,i,1.29,0));n.push(E("#8a6a45",.5,.26,.5,-.4,1.48,.05,0,.3,0))}return n},scooter:s=>[E(C.dark,.7,.1,.26,0,.3,0),E(s,.28,.42,.3,.3,.52,0),E(s,.42,.22,.3,-.16,.46,0),E(C.dark2,.36,.1,.26,-.16,.62,0),nt(C.dark,.03,.56,.4,.86,0,0,0,-.3,ti),E(C.dark,.05,.05,.52,.48,1.12,0),E(C.lamp,.05,.08,.1,.46,.82,0),E(C.tail,.03,.05,.1,-.385,.55,0),nt(C.tire,.17,.1,.36,.17,0,$t),nt(C.tire,.17,.1,-.36,.17,0,$t),nt(C.chrome,.07,.145,.36,.17,0,$t),nt(C.chrome,.07,.145,-.36,.17,0,$t)],bus:(s,t)=>{let e=t===2?1.677:1.7,n=[E(s,5,1.3,1.376,0,.95,0),E(C.glass,4.2,.44,1.42,-.2,1.22,0),E(C.glass,.03,.55,1.2,2.51,1.155,0),E(Qt(s,.72),5.044,.12,1.42,0,.62,0),E(Qt(s,.85),4.6,e-1.6,1.2,0,(1.6+e)/2,0),...kf(.33,.28,[1.6,-1.5],.62),E(C.lamp,.048,.14,.2,2.521,.55,.45),E(C.lamp,.048,.14,.2,2.521,.55,-.45),E(C.tail,.048,.165,.16,-2.521,.6225,.5),E(C.tail,.048,.165,.16,-2.521,.6225,-.5),E(C.dark2,.03,.14,.8,2.515,1.5,0),E("#ffd04a",.026,.07,.6,2.54,1.5,0),E(C.dark,.6,.64,.048,1.8,.67,.709),E(C.dark,.515,.22,.048,1.7575,1.1,.709),E(C.rust,.9,.34,.048,-1.2,.82,.709),E(C.rust,.6,.3,.048,1,.8,-.709)];for(let i=0;i<8;i++)n.push(E(s,.07,.475,1.466,-2.15+i*.6,1.2275,0));if(t===1)for(let[i,r]of[[-1.85,-1.585],[-1.515,-1.35],[-.315,.15],[.885,1.35]])n.push(E(C.dark2,r-i,.39,1.466,(i+r)/2,1.22,0));return t===2&&n.push(E(C.rust,4.2,.07,1.42,-.3,.78,0),E(C.rust,.8,.025,.6,-1.4,1.6875,.2)),n},container:(s,t)=>{let e=Qt(s,.78),n=[E(s,4.4,1.426,1.45,0,.713,0)];for(let i=0;i<10;i++)n.push(E(e,.07,1.339,1.49,-1.98+i*.44,.7145,0));n.push(E(e,4.44,.064,1.49,0,1.416,0));for(let i of[-2.1575,2.1575])for(let r of[-.674,.674])n.push(E(C.dark,.175,.12,.188,i,1.41,r),E(C.dark,.175,.12,.188,i,.06,r));return n.push(E(C.chrome,.05,1.2,.05,2.22,.72,.2),E(C.chrome,.05,1.2,.05,2.22,.72,-.2)),n.push(E(C.chrome,.05,1.2,.05,2.22,.72,.5),E(C.chrome,.05,1.2,.05,2.22,.72,-.5)),n.push(E(C.rust,1,.5,.046,.6,.5,.745),E(C.rust,.7,.4,.046,-1.1,.9,-.745)),t===1&&n.push(E(Qt(s,.62),.62,.4,.046,-.41,.7,.745),E(Qt(s,.62),.5,.3,.046,1.4,1,-.745)),t===2&&(n.push(E(C.rust,1.8,.3,.046,-.8,.22,.745),E(C.rust,.4,.18,.046,.3,.16,.745)),n.push(E(C.rust,1.4,.025,.8,.8,1.4575,-.1))),n},bale:(s,t)=>{let e=Qt(s,.5),n=[E(s,.96,.7,.84,0,.35,0),E(e,1.006,.03,.886,0,.24,0),E(e,1.006,.03,.886,0,.47,0),E(Qt(s,.84),.7,.03,.62,.04,.707,-.02,0,.25+t*.3,0),E(C.rust,.34,.16,.026,-.18,.12,.43),E(C.glass,.4,.13,.026,.12,.36,.43),E(C.chrome,.026,.15,.5,.49,.6,.05),nt(C.tire,.16,.05,.2,.17,-.441,$t),nt(C.chrome,.07,.05,.2,.17,-.464,$t)];return t===1&&n.push(E("#d9c9a1",.3,.17,.026,.25,.59,.43),E(C.rust,.026,.14,.3,-.49,.36,-.1)),t===2&&n.push(E("#2f5f8c",.026,.16,.36,-.49,.12,.12),E(C.dark2,.3,.14,.026,-.2,.59,-.43)),n},pipes:(s,t)=>{let n=[[-.27,.13],[0,.13],[.27,.13],[-.135,.364],[.135,.364]],i=[1.5,1.62,1.44,1.56,1.5],r=[s,t===1?C.rust:s,C.steel,s,t===2?C.rust:Qt(s,.85)],o=[];n.forEach(([a,l],c)=>{let h=i[(c+t)%5],d=(c*7+t*3)%5*.03-.06;o.push(nt(r[c],.13,h,d,l,a,0,0,$t));for(let u of[-1,1])o.push(nt(C.dark2,.09,.03,d+u*(h/2+.007),l,a,0,0,$t))});for(let a of[-.38,.36]){o.push(E(C.dark,.07,.03,.4,a,.509,0));for(let l of[-1,1])o.push(E(C.dark,.07,.3,.03,a,.15,l*.415))}return o},sheets:(s,t)=>{let e=je(851+t),n=[s,C.rust,Qt(s,.78),C.steel,"#6f7f8c"],i=[];for(let r=0;r<5;r++){let o=1.05-r*.08,a=.85-r*.06;i.push(E(n[(r+t)%5],o,.035,a,(e()-.5)*.12,.0175+r*.1,(e()-.5)*.1,(e()-.5)*.05,(e()-.5)*.9,(e()-.5)*.05))}for(let r=0;r<4;r++)i.push(E("#6b5640",.09,.065,.09,(r%2?.3:-.28)-r*.02,.0675+r*.1,r<2?.22:-.2));return i},heapS:(s,t)=>Jc(s,.95,501+t),heapM:(s,t)=>Jc(s,1.25,601+t),heapL:(s,t)=>Jc(s,1.6,701+t),fuel:s=>{let t=[nt(s,.372,.92,0,.46,0),nt(Qt(s,.7),.402,.06,0,.16,0),nt(Qt(s,.7),.402,.06,0,.78,0),nt(C.hazard,.396,.24,0,.47,0),nt(C.dark,.06,.04,.14,.94,.08),nt(C.dark,.04,.04,-.16,.94,-.05)];for(let e=0;e<10;e++)t.push(Oi(C.dark2,.41,e/10*Math.PI*2,.07,.28,.47,.6));for(let e of[.9,4])t.push(Oi("#fff3dc",.392,e,.11,.11,.67,Math.PI/4)),t.push(Oi("#e8452c",.415,e,.04,.05,.67));return t},safe:s=>{let t=C.gold,e=[E(s,.683,.72,.603,0,.42,0),E(Qt(s,1.2),.72,.04,.64,0,.8,0),E(Qt(s,.78),.56,.58,.026,0,.43,.3115),E(t,.6,.03,.026,0,.735,.3115),E(t,.6,.03,.026,0,.125,.3115),nt(t,.09,.03,-.06,.48,.3365,$t),nt(Qt(t,.6),.035,.03,-.06,.48,.3595,$t),E(t,.035,.18,.04,.17,.43,.3415),E(Qt(s,.6),.05,.12,.072,-.29,.62,.3115),E(Qt(s,.6),.05,.12,.072,-.29,.24,.3115)];for(let n of[-.28,.28])for(let i of[-.24,.24])e.push(E(C.dark2,.08,.06,.08,n,.03,i));for(let n of[-1,1]){e.push(E(t,.74,.0275,.05,0,.83375,n*.3),E(t,.05,.0275,.55,n*.345,.83375,0));for(let i of[-1,1])e.push(E(t,.045,.68,.023,n*.342,.44,i*.313),E(t,.023,.68,.022,n*.353,.44,i*.2905))}return e}},nh={tv:["#c9b48f","#4d535c","#4f6f8a"],microwave:["#dcd6c8","#a9b0b6","#4a4f57"],pc:["#d2c9b4","#3a3e45","#b8bec5"],barrel:["#8a939b","#2f5f8c","#5f7a3a"],tires:["#26272a","#2c2a28","#232528"],washer:["#e7e2d6","#cfd6dc","#9db8c9"],fridge:["#a5cdb6","#e9dcbd","#c4473b"],stove:["#e3dccb","#3d4148","#d08a3a"],vending:["#c63c33","#2f63a6","#2f8a5a"],car:["#4f9089","#ad4d3d","#d9c9a1"],van:["#d8d3c6","#5e7fa6","#b88a3f"],scooter:["#d14b3b","#3aa5b5","#e3c13b"],bus:["#d8a531","#6f925b","#c75b3c"],container:["#b5532f","#2f5f8f","#3f7a54"],bale:["#4f9089","#ad4d3d","#5e7fa6"],pipes:["#8d97a1","#c4683a","#3f7a54"],sheets:["#9aa6b0","#b9b2a2","#4f7f9a"],heapS:["#5d5853","#68625b","#57534f"],heapM:["#5d5853","#68625b","#57534f"],heapL:["#5d5853","#68625b","#57534f"],fuel:["#d8402a","#e0532c","#c9381f"],safe:["#4a5560","#3e4f44","#5b3d38"]};function bm(){let s={};return Object.keys(va).forEach((t,e)=>{s[t]=nh[t].map((n,i)=>Ue(va[t](n,i),{ao:!0,grime:9001+e*31+i*7}))}),s}var Jr=new Ne(.5,.5,1,6),Yc=new Ne(.5,.5,1,5),Bb=new Ne(.5,.4,1,7),cm=new He(.5,0),Hb=new $s(.5,.22,4,7),As=[{id:"can",r:.1,h:.1,tier:0,pay:.2,paints:["#d1453b","#3f6fb5","#4f9a5a"]},{id:"bottle",r:.11,h:.09,tier:0,pay:.18,paints:["#3f8f5a","#8a5a2a","#7fb9c9"]},{id:"box",r:.2,h:.2,tier:0,pay:.3,paints:["#b98a52","#9c7444","#cfc6b0"]},{id:"hub",r:.17,h:.05,tier:0,pay:.3,paints:["#c8ced4","#6f7781","#8a5a3a"]},{id:"bag",r:.22,h:.24,tier:1,pay:.45,paints:["#2b2d31","#2f4a34","#3a4f78"]},{id:"bucket",r:.17,h:.2,tier:1,pay:.35,paints:["#e07a2f","#3f6fb5","#8d97a1"]},{id:"plank",r:.3,h:.04,tier:1,pay:.35,paints:["#a07a4c","#6b5236","#a84a3a"]},{id:"pipe",r:.3,h:.1,tier:1,pay:.5,paints:["#8d97a1","#8a4a2a","#b8733a"]},{id:"crate",r:.27,h:.26,tier:2,pay:.8,paints:["#9a7448","#6e5236","#5f7f4f"]},{id:"tyre",r:.24,h:.16,tier:2,pay:.6,paints:["#8d97a1","#b9c2cc","#8a5a3a"]}];function Gb(s,t,e){let n=[];if(s==="can")n.push(nt(t,.065,.16,0,.065,0,0,0,$t,Jr),nt("#c8ced4",.056,.025,.09,.065,0,0,0,$t,Yc));else if(s==="bottle")n.push(nt(t,.05,.19,0,.05,0,0,0,$t,Jr),nt(t,.022,.09,.13,.05,0,0,0,$t,Yc));else if(s==="box")n.push(E(t,.34,.24,.28,0,.12,0),E("#e0d2a8",.06,.022,.3,0,.251,0)),n.push(E(Qt(t,.88),.17,.012,.26,.2,.275,0,0,0,-.55));else if(s==="hub")if(n.push(nt(t,.17,.04,0,.02,0,0,0,0,Jr)),!e)n.push(nt(Qt(t,.7),.06,.02,0,.05,0,0,0,0,Yc));else for(let i=0;i<5;i++){let r=i/5*Math.PI*2;n.push(E(t,.08,.06,.07,Math.cos(r)*.185,.03,Math.sin(r)*.185,0,-r,0))}else if(s==="bag")n.push(Ie(cm,t,[0,.15,0],[.48,.32,.4],[.2,.5,.1]),Ie(cm,Qt(t,1.35),[.2,.2,.05],[.1,.12,.1]));else if(s==="bucket")n.push(Ie(Bb,t,[0,.13,0],[.26,.28,.26],[0,0,$t]),nt("#2b2e35",.112,.02,0,.13,0,0,0,$t,Jr));else if(s==="plank")n.push(E(t,.92,.045,.15,0,.0225,0));else if(s==="pipe")n.push(nt(t,.05,.72,0,.075,0,0,0,$t,Jr),nt(Qt(t,.78),.075,.05,.355,.075,0,0,0,$t,Jr));else if(s==="crate"){n.push(E(t,.44,.3,.44,0,.15,0));for(let i of[.07,.23])n.push(E(Qt(t,.72),.48,.05,.48,0,i,0))}else s==="tyre"&&n.push(Ie(Hb,"#26272a",[0,.097,0],[.44,.44,.44],[$t,0,0]),nt(t,.12,.09,0,.097,0,0,0,0,Yc));return n}function Sm(){return As.map(s=>s.paints.map((t,e)=>Ue(Gb(s.id,t,e),{ao:!0})))}var Of=.08,Vb=.06,hm=new D,um=new D,Qn=new D,fm=(s,t)=>`${Math.round(s[t]*1e4)},${Math.round(s[t+1]*1e4)},${Math.round(s[t+2]*1e4)}`;function Wb(s){let t=[],e=0;for(let o of s){if(Math.min(Math.abs(o.scl[0]),Math.abs(o.scl[1]),Math.abs(o.scl[2]))<Vb)continue;let a=o.geo.index?o.geo.toNonIndexed():o.geo.clone();th.set(o.rot[0],o.rot[1],o.rot[2]),Qc.setFromEuler(th),ya.compose(_m.set(o.pos[0],o.pos[1],o.pos[2]),Qc,vm.set(o.scl[0],o.scl[1],o.scl[2])),a.applyMatrix4(ya);let l=ya.determinant()<0,c=a.attributes.position.array,h=new Map;for(let u=0;u<c.length;u+=9)if(hm.set(c[u+3]-c[u],c[u+4]-c[u+1],c[u+5]-c[u+2]),um.set(c[u+6]-c[u],c[u+7]-c[u+1],c[u+8]-c[u+2]),Qn.crossVectors(hm,um),!(Qn.lengthSq()<1e-14)){Qn.normalize(),l&&Qn.negate();for(let f=0;f<9;f+=3){let p=fm(c,u+f),x=h.get(p);x||h.set(p,x=[]),x.some(m=>m.dot(Qn)>.999)||x.push(Qn.clone())}}let d=new Float32Array(c.length);for(let u=0;u<c.length;u+=9)for(let f=0;f<9;f+=3){let p=u+f,x=h.get(fm(c,p));if(Qn.set(0,0,0),x)for(let g of x)Qn.add(g);Qn.lengthSq()>1e-12&&Qn.normalize();let m=l?u+(f===3?6:f===6?3:0):p;d[m]=c[p]+Qn.x*Of,d[m+1]=c[p+1]+Qn.y*Of,d[m+2]=c[p+2]+Qn.z*Of}t.push(d),e+=d.length,a.dispose()}let n=new Float32Array(e),i=0;for(let o of t)n.set(o,i),i+=o.length;let r=new me;return r.setAttribute("position",new Me(n,3)),r.computeBoundingSphere(),r}function wm(){let s={};for(let t of Object.keys(va))s[t]=nh[t].map((e,n)=>Wb(va[t](e,n)));return s}var Vf={w:1.3,h:.9,d:.84,top:.922},Xb=["#4f9089","#ad4d3d","#5e7fa6","#d9c9a1","#6f925b","#b88a3f"];function qb(s){let t=Qt(s,.5);return[E(s,1.3,.9,.84,0,.45,0),E(t,1.346,.04,.886,0,.3,0),E(t,1.346,.04,.886,0,.6,0),E(Qt(s,.84),.9,.03,.6,.06,.907,-.02,0,.3,0),E(C.rust,.4,.2,.026,-.25,.14,.43),E(C.rust,.4,.2,.026,.3,.75,-.43),E(C.glass,.026,.18,.4,.66,.45,.1)]}function Em(){return Xb.map((s,t)=>Ue(qb(s),{ao:!0,grime:7001+t*13}))}var Yb=(s,t,e,n)=>s.map(i=>({...i,pos:[i.pos[0]+t,i.pos[1]+e,i.pos[2]+n]}));function dm(s,t,e,n,i,r,o){let a=i-e,l=r-n;return nt(s,t,Math.hypot(a,l),(e+i)/2,(n+r)/2,o,0,0,Math.atan2(-a,l),ti)}var Rs={mast:13,top:13.9,hook:10.5,cable:7.5};function $b(){let s=Rs.mast,t=C.yellow,e=[E("#55524c",3.2,.5,3.2,0,.25,0)];for(let n of[-.8,.8])for(let i of[-.8,.8])e.push(E(t,.22,s,.22,n,.5+s/2,i));for(let n=.6;n+2.2<=s+.5;n+=2.2)for(let i of[-1,1])e.push(E(t,2.72,.08,.08,0,n+1.1,i*.8,0,0,.942)),e.push(E(t,2.72,.08,.08,0,n+1.1,i*.823,0,0,-.942)),e.push(E(t,.08,.08,2.72,i*.8,n+1.1,0,-.942,0,0)),e.push(E(t,.08,.08,2.72,i*.823,n+1.1,0,.942,0,0));return e.push(nt("#3d3f44",1.2,.4,0,s+.7,0)),e}function Zb(){let s=C.yellow,t=[E(s,1.5,1.3,1.6,.2,.65,1.3),E(C.glass,.026,.6,1.2,.963,.8,1.3),E(s,.4,3.6,.4,0,1.8,0),E(s,5,.5,1,-2.7,.85,0),E("#8c8a84",1.3,1.3,1.2,-4.4,1.75,0),E("#7a7872",1.3,1.3,1.2,-3,1.75,0)],e=15;for(let n of[-.45,.45])t.push(E(s,e,.14,.14,e/2,.4,n),E(s,e,.14,.14,e/2,1.2,n));for(let n=0;n<=10;n++)for(let i of[-.45,.45])t.push(E(s,.08,.66,.08,.2+n*1.47,.8,i));for(let n=0;n<10;n++){let i=.2+n*1.47+.735;t.push(E(s,1.73,.06,.06,i,1.27,0,0,.54,0),E(s,1.73,.06,.06,i,1.293,0,0,-.54,0))}return t.push(dm(C.dark,.035,0,3.55,12,1.27,0),dm(C.dark,.035,0,3.55,-4.9,1.1,0)),t.push(E(C.dark,.8,.3,1,Rs.hook,.15,0)),t}function Kb(){let s=Rs.cable;return[nt(C.dark,.035,s,0,-s/2,0,0,0,0,ti),E(C.dark2,.4,.3,.3,0,-s-.15,0),nt("#3a3d42",1,.35,0,-s-.475,0),nt(C.orange,1.023,.12,0,-s-.475,0),...Yb(va.car("#4f9089",1),0,-s-.65-1.12,0)]}var ih={belt:[13,.5,2.6,5.75]};function Jb(){let[s,t,e,n]=ih.belt,i=Math.atan2(n-t,s-e),r=Math.hypot(s-e,n-t),o=[E(C.dark,6.4,.4,5,0,.2,0),E("#4a5a52",6,3.6,4.6,0,1.8,0),E(C.hazard,6.046,.3,4.646,0,3.2,0),Ie(xm,"#56665d",[0,4.6,0],[6.6,2,5.6],[0,Math.PI/4,0]),E(C.dark2,3.4,.05,2.4,0,5.62,0),E("#3d4148",1.4,1.2,1.6,-3.7,.6,1.2),nt(C.steel,.35,.3,-3.7,1,2.15,$t),E(C.steel,2.4,.1,1.6,-3.9,1.2,-1.2,0,0,.45),E(C.dark,r,.18,1.3,(s+e)/2,(t+n)/2,0,0,0,i),E(pm(),r,.25,.1,(s+e)/2,(t+n)/2+.03,.7,0,0,i),E(pm(),r,.25,.1,(s+e)/2,(t+n)/2+.03,-.7,0,0,i)];for(let a of[.25,.55,.85]){let l=s+(e-s)*a,c=t+(n-t)*a;for(let h of[-.6,.6])o.push(E(C.dark,.14,c,.14,l,c/2-.05,h))}for(let a=0;a<6;a++)o.push(E(C.steel,.2,.2,.2,-1.25+a*.5,5.73,a%2?.4:-.4,0,a,0));return o}function pm(){return C.yellow}function jb(){let s=[E("#55524c",1.2,.4,1.2,0,.2,0),nt(C.steel,.16,10.9,0,5.65,0),E(C.dark,2.6,.2,.4,0,11.1,0)],t=[];for(let e of[-.95,-.32,.32,.95])s.push(E(C.dark2,.5,.4,.35,e,11.42,.05,-.5,0,0)),t.push(E(C.lamp,.4,.3,.026,e,11.42-.19*Math.sin(.5),.05+.19*Math.cos(.5),-.5,0,0));return{body:s,lamps:t}}function Qb(){return[E("#55524c",3,1.2,3,0,.6,0),nt("#9a4a36",1,15,0,7.5+1.2,0),nt("#e8e2d6",1.023,1,0,13,0),nt("#e8e2d6",1.023,1,0,14.8,0),nt(C.dark,1.08,.4,0,16.2,0)]}var Tm=16.4;function Am(){let s=jb();return{mast:Ue($b(),{ao:!0}),top:Ue(Zb()),magnet:Ue(Kb()),shredder:Ue(Jb(),{ao:!0}),flood:Ue(s.body,{ao:!0}),floodLamps:Ue(s.lamps),stack:Ue(Qb(),{ao:!0})}}function Rm(s,t){let e=Ue(Jc("#5d5853",s,t),{grime:t});return e.scale(1,1.5,1),e}var ei={x:.35,w:.26,y:.155,r:.14,half:.3,cleatR:.152,cleatN:24,wheelR:.1,wheelX:.495,wheelZ:[-.3,0,.3]},_a=4*ei.half+kb*ei.cleatR,Ff=.36,rr=[.2,1.32,-.18];function Cm(s,t){let e=ei,n=2*e.half,i=e.cleatR,r=Math.PI*i;if(s=(s%_a+_a)%_a,s<n)t.z=e.half-s,t.y=e.y-i,t.a=0;else if(s<n+r){let o=(s-n)/i;t.z=-e.half-i*Math.sin(o),t.y=e.y-i*Math.cos(o),t.a=o}else if(s<2*n+r)t.z=-e.half+(s-n-r),t.y=e.y+i,t.a=0;else{let o=(s-2*n-r)/i;t.z=e.half+i*Math.sin(o),t.y=e.y+i*Math.cos(o),t.a=o}return t}var Pm={stage:2,lv:{}};function Wf(s){return Math.max(0,.42*(1+.11*s)/2-.2)}var tS=s=>[1+.03*s,1+.04*s,1+.04*s],Ma=s=>.41*.04*s,eS=[{body:"#5f7a72",lid:"#a89a7c",ring:"#8b7f6a",plate:"#4d433c",deck:"#4a4038",fender:"#57493f",tread:"#2f2c2a",eye:"#ffd98a",tip:"#8f6446",pipe:"#5a4a40",rail:"#6a5040",hub:"#7d6f61",bar:"#9a5a32",cleat:"#5a5550",red:"#b5483c"},{body:"#3e9f92",lid:"#d9ceb6",ring:"#cfc4ac",plate:"#40403f",deck:"#3a3f48",fender:"#47464a",tread:"#2b2e35",eye:"#d4f7ea",tip:"#ff8a3d",pipe:C.dark2,rail:"#5a616c",hub:"#79818c",bar:C.orange,cleat:"#5c636e",red:"#d6443a"},{body:C.teal,lid:C.cream,ring:C.cream,plate:"#3a3f48",deck:"#3a3f48",fender:"#3d424b",tread:"#2b2e35",eye:"#a8fdff",tip:"#ff8a3d",pipe:C.dark2,rail:"#5a616c",hub:"#79818c",bar:C.orange,cleat:"#5c636e",red:"#e2403a"},{body:"#1cbfad",lid:"#f4eee0",ring:C.chrome,plate:"#353b45",deck:"#353b45",fender:"#3a3f48",tread:"#262a31",eye:"#a8fdff",tip:"#ffb070",pipe:"#4a525c",rail:C.chrome,hub:"#9aa3ad",bar:C.orange,cleat:"#6c7480",red:"#ea3e38"},{body:"#14cdb9",lid:"#fbf5e8",ring:C.gold,plate:"#2f3540",deck:"#2f3540",fender:"#353a44",tread:"#23262c",eye:"#eaffff",tip:"#7ff6ff",pipe:C.chrome,rail:C.gold,hub:C.chrome,bar:C.gold,cleat:"#7c8590",red:"#f03c36"}],nS=new $s(.5,.2,6,10,Math.PI),$c=Math.PI/180,iS=[.02,1.13,.15];function sS(s=Pm){let t=s.stage,e=B=>s.lv[B]||0,n=eS[t],i=ei,r=e("treads"),o=[E(n.fender,.35,.07,.95,.35,.315,0),E(n.fender,.35,.07,.95,-.35,.315,0),E(n.deck,.6,.1,.78,0,.36,0)];for(let B of[1,-1]){o.push(E(n.tread,i.w,2*i.r,2*i.half,B*i.x,i.y,0));for(let K of[i.half,-i.half])o.push(nt(n.tread,i.r,i.w-.04,B*i.x,i.y,K,0,0,$t));t>=3&&o.push(E(n.rail,.04,.03,.93,B*.5,.365,0))}if(e("ram")){for(let B=0;B<8;B++)o.push(E(B%2?"#22252a":C.hazard,.115,.16,.05,-.4025+B*.115,.17,.62,.3,0,0));for(let B of[1,-1])o.push(E("#3a3f48",.05,.05,.12,B*.3,.2,.535))}let a=e("pack"),l=.7+.045*Math.max(0,a-1),c=[nt(n.body,.4,.56,0,.69,0),nt(n.ring,.425,.08,0,.5,0),Ie(Fb,n.lid,[0,1.05,0],[1,1,1],t===0?[.07,0,-.06]:[0,0,0]),E(C.dark2,.16,.06,.08,0,1.16,0),E(t===4?"#14181d":C.dark2,.52,.22,.12,0,.82,.34),E(n.plate,.48,l,.06,0,.43+l/2,-.42),E(n.plate,.53,.06,.39,0,.42,-.615),nt(n.pipe,.04,.22,rr[0],rr[1]-.11,rr[2])],h=(B,K,Q,Et,Pt,J=0,mt=.41)=>c.push(Oi(B,mt,K*$c,Q,Et,Pt,J));if(t===0&&(h("#8a4a2a",165,.16,.12,.75,.3),h("#a0582c",195,.12,.1,.62,-.2),h("#8a4a2a",225,.12,.14,.82,.15)),t<=1){h("#7a3f24",15,.12,.09,.62,.2);let B=345*$c;h(t?"#8d97a1":"#7f8790",345,.18,.16,.66,.08,.412);for(let[K,Q]of[[-.065,-.055],[.065,-.055],[-.065,.055],[.065,.055]])c.push(E("#5a616c",.03,.03,.03,Math.cos(B)*.445-Math.sin(B)*K,.66+Q,Math.sin(B)*.445+Math.cos(B)*K,0,-B-$t,0))}if(a>=2){let B=.3+.1*a;for(let K of[1,-1])c.push(E(n.rail,.03,B,.03,K*.255,.45+B/2,-.795));a>=5&&c.push(E(n.rail,.54,.03,.03,0,.465+B,-.795))}if(e("launch")&&(c.push(nt(t?C.orange:"#9a5a32",.06,.36,-.34,.72,-.64,-.35,0,0)),c.push(nt("#2b2e35",.085,.05,-.34,.72+.13*Math.cos(-.35),-.64+.13*Math.sin(-.35),-.35,0,0))),e("monster")){for(let B of[1,-1])c.push(E("#22252a",.05,.92,.05,B*.44,.96,-.3));c.push(E(C.orange,.93,.05,.05,0,1.445,-.3))}let d=e("hard"),u=(B,K,Q,Et)=>{let Pt=Math.cos(B),J=Math.sin(B);c.push(E("#6f9cc4",Q,Et,.018,Pt*.46,K,J*.46,0,-B-$t,0));for(let mt of[-1,1])c.push(E("#c8d6e4",.035,.035,.03,Pt*.49-J*mt*Q*.32,K+Et*.3,J*.49+Pt*mt*Q*.32,0,-B-$t,0))};d>=1&&(u(0,.55,.24,.22),u(Math.PI,.55,.24,.22)),d>=2&&u($t,.555,.3,.17),d>=3&&(u($t/2,.55,.2,.2),u(3*Math.PI/4,.55,.2,.2));let f=[];if(e("blast"))for(let B of[1,-1])c.push(nt("#3a3f48",.035,.2,B*.27,1.23,.12),nt("#d07a3a",.06,.035,B*.27,1.19,.12),nt("#d07a3a",.06,.035,B*.27,1.26,.12)),f.push(Ie(Fi,"#9ff0ff",[B*.27,1.36,.12],[.08,.08,.08]));if(t===4)for(let B of[1,-1])c.push(E(C.gold,.03,.12,.2,B*.12,1.19,-.2,-.25,0,0));let p=[],x=t>=3?.12:.11,m=t>=3?.09:.08;if(t===0)f.push(E("#6e6248",x,m,.04,-.11,.83,.405)),p.push(E(n.eye,x,m,.04,.11,.83,.405));else for(let B of[1,-1])f.push(E(n.eye,x,m,.04,B*.11,.83,.405));if(t>=3){f.push(E(t===4?"#5ff3ff":"#7fe9f2",.44,t===4?.03:.015,.02,0,.735,.415));for(let B of[150,30])f.push(Oi(t===4?"#7ff6ff":"#ffe9a8",.41,B*$c,.06,.06,.9))}if(t===4)for(let B of[165,195,15])f.push(Oi("#5ff3ff",.41,B*$c,.03,.24,.68));let g=.6,M=t===0?[nt(n.pipe,.02,.2,0,.1,0,0,0,0,ti),nt(n.pipe,.02,.2,-Math.sin(g)*.1,.2+Math.cos(g)*.1,0,0,0,g,ti),E("#2b2e35",.012,.16,.012,.04,.12,.01,0,0,-.15)]:[nt("#3a3f48",.02,.36,0,.18,0,0,0,0,ti)],v=t===0?[-Math.sin(g)*.21,.2+Math.cos(g)*.21,0]:[0,.38,0],b=[Ie(Fi,n.tip,v,[.12,.12,.12])],A=e("hammer"),S=1+.11*A,_=A>=8?3:A>=6?2:A>=3?1:0,y=.16*S,I=.42*S,R=.6+.035*A,L=Wf(A),O=[t===0?"#8f6a45":"#a8794a","#8d97a1",C.chrome,C.chrome][_],Y=["#d9d2c0","#2b2e35",C.orange,"#7ff6ff"][_],N=[Ie(Fi,"#3a3f48",[0,0,0],[.2,.2,.2]),E(_?"#5a616c":"#6a5a4a",.1,.1,R-.1,0,0,.11+(R-.1)/2),nt(O,y,I,L,0,R,0,0,$t),nt(Y,y+.025,.06,L+I*.36,0,R,0,0,$t),nt(Y,y+.025,.06,L-I*.36,0,R,0,0,$t)];if(L>.01&&N.push(E(_?"#5a616c":"#6a5a4a",L,.06,.08,L/2,0,R)),_||N.push(E("#d9d2c0",.15,.15,.06,0,0,.2)),e("heavy"))for(let B=0;B<4;B++){let K=(B+.5)*$t;N.push(E("#2b2e35",.07*S,.07*S,.07*S,L,Math.sin(K)*(y+.012*S),R+Math.cos(K)*(y+.012*S),K+Math.PI/4,0,0))}let H=e("magnet"),$=[];if(H){let B=.8+.11*H,K=.08*B,Q=.032*B,Et=K+Q,Pt=.12*B;$.push(Ie(nS,n.red,[0,Et,0],[.16*B,.16*B,.16*B],[0,0,Math.PI]));for(let J of[1,-1])$.push(E(n.red,2*Q,Pt,2*Q,J*K,Et+Pt/2,0)),$.push(E(H>=6?"#dffcff":C.chrome,2*Q,.05*B,2*Q,J*K,Et+Pt+.025*B,0))}let G=[nt(r>=4?"#b9c2cc":n.hub,i.wheelR,.07,0,0,0,0,0,$t),E(r>=7?"#7ff6ff":r>=4?C.teal:n.bar,.12,.035,2*i.wheelR-.035,0,0,0)],at=[E(r>=7?"#b9c2cc":r>=4?"#8d97a1":n.cleat,i.w+.03,.024,.045,0,0,0)];return{lower:o,upper:c,glow:f,flick:p,antRod:M,antTip:b,arm:N,mag:$,wheel:G,cleat:at}}function Im(s,t=Pm){let e=new Ve,n=new Ve;e.add(n);let i=new zt(void 0,s.std),r=new zt(void 0,s.std),o=new zt(void 0,s.glow),a=new zt(void 0,s.glow),l=new Ve;l.position.set(.5,.8,.04);let c=new zt(void 0,s.std);l.add(c);let h=new Ve;h.position.set(-.16,1.12,0);let d=new zt(void 0,s.std),u=new zt(void 0,s.glow);h.add(d,u);let f=new zt(void 0,s.std);f.position.set(...iS);let p=new Ve;p.add(r,o,a,l,h,f);let x=new Ve;x.position.y=Ff,p.position.y=-Ff,x.add(p);let m=new ie(new me,s.std,2*ei.wheelZ.length),g=new ie(new me,s.std,2*ei.cleatN);for(let A of[m,g])A.instanceMatrix.setUsage(Oe),A.frustumCulled=!1;let M=new Ve;M.add(i,m,g),n.add(M,x);let v=[i,r,c,d,f,m,g];for(let A of v)A.castShadow=!0,A.receiveShadow=!0;let b=A=>{let S=sS(A),_=(I,R)=>{I.geometry.dispose(),I.geometry=R.length?Ue(R):new me,I.visible=R.length>0};_(i,S.lower),_(r,S.upper),_(o,S.glow),_(a,S.flick),_(c,S.arm),_(d,S.antRod),_(u,S.antTip),_(f,S.mag),_(m,S.wheel),_(g,S.cleat);let y=A.lv.treads||0;M.scale.set(...tS(y)),x.position.y=Ff+Ma(y)};return b(t),{root:e,body:n,chassis:x,top:p,arm:l,ant:h,wheels:m,cleats:g,mag:f,flick:a,solid:v,setLook:b}}var zf=null;function Lm(s){zf||(zf=Ue([E("#e8edf2",.4,.015,.06,0,0,0),E("#e8edf2",.06,.015,.4,0,0,0)]));let t=new Ve,e=rS(),n=new zt(Ue(e.body),s.std);n.castShadow=!0;let i=new zt(Ue(e.eye),s.glow);t.add(n,i);let r=[];for(let[a,l]of[[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]){let c=new zt(zf,s.std);c.position.set(a,.1,l),t.add(c),r.push(c)}let o=new zt(gm,s.cube);return o.position.y=-.32,o.scale.setScalar(.001),o.castShadow=!0,t.add(o),{group:t,rotors:r,cargo:o}}function rS(){let s="#3a3f48";return{body:[nt("#ffcf4a",.3,.16,0,0,0),Ie(Fi,C.teal,[0,.08,0],[.42,.3,.42]),E(s,.92,.05,.08,0,0,0,0,Math.PI/4),E(s,.37,.05,.08,.194,0,.194,0,-Math.PI/4),E(s,.37,.05,.08,-.194,0,-.194,0,-Math.PI/4),nt(s,.07,.1,.32,.03,.32),nt(s,.07,.1,-.32,.03,.32),nt(s,.07,.1,.32,.03,-.32),nt(s,.07,.1,-.32,.03,-.32),E("#2b2e35",.22,.1,.22,0,-.13,0)],eye:[E("#a8fdff",.14,.05,.03,0,.03,.3)]}}function oS(){let s=C.yellow,t=Qt(s,.72),e="#4a525c",n=[E("#3b4048",3.5,.3,3.1,0,.15,0),E(s,2.6,1.5,2.2,0,1.05,0),E(t,2.64,.16,2.24,0,.42,0),E(t,2.64,.16,2.24,0,1.68,0),Ie(xm,C.steel,[0,2.3,0],[2.7,.9,2.7],[0,Math.PI/4,0]),E("#15181c",1.6,.04,1.6,0,2.77,0),E(e,.3,2.5,.3,1.25,2.55,0),E(e,.3,2.5,.3,-1.25,2.55,0),E(e,2.86,.36,.5,0,3.92,0),E(C.steel,1.6,.14,1,1.55,1,0,0,0,.35),E(C.dark,.84,.52,.08,.6,1.1,1.12),E("#ff5a4a",.12,.12,.05,.38,1.18,1.17),E("#6dff8a",.12,.12,.05,.6,1.18,1.17),E("#ffd04a",.12,.12,.05,.82,1.18,1.17),E(C.dark,.5,.06,.05,.6,.96,1.17)];for(let i=0;i<11;i++){let r=-1.5+i*.3,o=i%2?"#22252a":"#f2c230";n.push(E(o,.3,.04,.14,r,.31,1.46),E(o,.3,.04,.14,r,.31,-1.46))}return n}var aS=()=>[E("#d9dde2",1.3,.44,1.3,0,0,0),E("#3a3f48",1.36,.08,1.36,0,-.19,0),nt(C.chrome,.12,1.3,0,.85,0)];function Dm(s,t){let e=new Ve,n=new zt(Ue(oS(),{ao:!0}),s);n.castShadow=!0,n.receiveShadow=!0;let i=new zt(Ue(aS()),s);i.position.y=3.3,i.castShadow=!0;let r=new zt(Ue([Ie(Fi,"#6dff8a",[0,0,0],[.22,.22,.22])]),t);return r.position.set(1,4.2,0),e.add(n,i,r),{group:e,body:n,ram:i,lamp:r}}function Nm(){let s=new _s;s.moveTo(0,.9),s.lineTo(.56,.2),s.lineTo(.22,.2),s.lineTo(.22,-.6),s.lineTo(-.22,-.6),s.lineTo(-.22,.2),s.lineTo(-.56,.2),s.closePath();let t=new Ko(s);return t.rotateX(-$t),t}var eh="#e9efe9",mm="#d3ddd8",lS="#bfcac6",cS="#5a616c",jr="#4a525c";function Zc(s,t,e,n,i,r,o,a){let l=n/2,c=i+r/2,h=n-.32;for(let u of[-1,1])for(let f of[-1,1])s.push(E(lS,.16,r,.16,u*(l-.08),c,f*(l-.08)));s.push(E(eh,h,r,.1,0,c,l-.07),E(eh,h,r,.1,0,c,-(l-.07)),E(mm,.1,r,h,l-.07,c,0),E(mm,.1,r,h,-(l-.07),c,0),E(cS,n-.08,.06,n-.08,0,i+r+.03,0),E(C.teal,h,.12,.05,0,i+.12,l+.005),E(C.teal,.05,.12,h,l+.005,i+.12,0),E(C.teal,.05,.12,h,-(l+.005),i+.12,0));let d=i+.21+a;for(let u of o)s.push(nt(C.dark,a,.08,u,d,l+.02,$t,0,0)),t.push({kind:"fan",x:u,y:d,z:l+.095,s:(a-.03)/.48,axis:"z",stage:e});for(let u of[-1,1])for(let f=0;f<3;f++)s.push(E(C.dark,.04,.05,h*.5,u*l,i+r*(.4+f*.15),0))}function Bf(s,t,e,n,i){s.push(nt(C.chrome,.14,.05,t,n+.025,e),nt("#5fbf7a",.12,i,t,n+.05+i/2,e),nt(C.chrome,.14,.05,t,n+.075+i,e))}var hS={pad(){let s="#ece6d8";return{stages:[[E(jr,2.8,.24,2.8,0,.12,0),E("#3a3f48",2.5,.06,2.5,0,.27,0),nt(C.hazard,1,.025,0,.3125,0),nt(C.dark2,.84,.025,0,.3375,0),E(s,.16,.025,.9,-.3,.3625,0),E(s,.16,.025,.9,.3,.3625,0),E(s,.44,.025,.14,0,.3625,0),nt("#ffcf4a",.07,.1,-1.05,.35,1.05),nt("#ffcf4a",.07,.1,1.05,.35,1.05),E(C.teal,.7,.5,.36,.85,.55,-1),E("#7dffb0",.36,.16,.03,.85,.62,-.805),E("#3a3f48",.44,.3,.44,-1,.45,-1),nt("#5a616c",.07,1.7,-1,1.45,-1),E(C.yellow,.3,.2,.3,-1,2.4,-1)]],movers:[{kind:"radar",x:-1,y:2.62,z:-1,s:1,stage:0},{kind:"beacon",x:-1,y:2.8,z:-1,s:1,stage:0}]}},coil(){let s="#c07a3a",t=[E(jr,1.9,.26,1.9,0,.13,0),E(C.hazard,1.7,.03,1.7,0,.275,0),nt(C.dark2,.62,.36,0,.47,0),nt(C.cream,.5,.1,0,.7,0),nt(s,.26,1.75,0,1.625,0)];for(let e=0;e<5;e++){let n=1.25-e*.1;t.push(Ie(jc,e%2?Qt(s,.78):s,[0,.98+e*.33,0],[n,n,n*.9],[$t,0,0]))}t.push(nt(C.chrome,.3,.08,0,2.54,0),Ie(jc,C.chrome,[0,2.74,0],[1.5,1.5,1.3],[$t,0,0]),nt("#5a616c",.05,.45,0,2.805,0));for(let[e,n]of[[-.75,-.75],[.75,-.75],[-.75,.75],[.75,.75]])t.push(nt(C.cream,.07,.5,e,.54,n));for(let[e,n]of[[-.75,-.75],[.75,-.75],[-.75,.75],[.75,.75]])t.push(nt("#ff5a4a",.09,.06,e,.82,n));return t.push(E(C.hazard,.36,.3,.03,0,.47,.64)),{stages:[t],movers:[{kind:"orb",x:0,y:3.33,z:0,s:1,stage:0}]}},catch(){let s=[];for(let[t,e]of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])s.push(E(jr,.4,.08,.4,t,.04,e));for(let[t,e]of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])s.push(E(C.steel,.16,3.38,.16,t,1.77,e));return s.push(E(C.steel,1.44,.1,.08,0,.9,.8),E(C.steel,1.44,.1,.08,0,.9,-.8),E(C.steel,.08,.1,1.44,.8,1.3,0),E(C.steel,.08,.1,1.44,-.8,1.3,0),E(jr,.5,.5,.5,0,1.68,0),nt("#3a3f48",.24,.5,0,2.18,0),Ie(ym,"#d0702c",[0,2.98,0],[2.4,1.1,2.4]),nt(C.hazard,1.3,.14,0,3.53,0),nt(C.dark2,1.12,.03,0,3.615,0),E(C.teal,.3,.4,.2,.8,1,1),nt("#ffcf4a",.06,.08,.8,1.24,1)),{stages:[s],movers:[]}},saw(){let s="#a9573a",t=Qt(s,.82),e="#3d4148",n=[E(jr,2.9,.2,2.3,0,.1,0),E(s,2.4,1.46,.16,0,.93,-.92),E(s,.16,1.5,1.84,-1.19,.95,0),E(s,.16,1.5,1.84,1.19,.95,0),E(t,.4,1.1,.16,-1,.75,.92),E(t,.4,1.1,.16,1,.75,.92),E(t,2.6,.36,.16,0,1.48,.92),E("#7a5a3a",1.2,.08,.5,0,.66,-.55)];for(let[i,r]of[[-.5,-.75],[.5,-.75],[-.5,-.35],[.5,-.35]])n.push(E(C.dark,.06,.42,.06,i,.41,r));n.push(E(C.glass,.03,.5,.7,-1.285,1.05,-.1),E(C.glass,.03,.5,.7,1.285,1.05,-.1),E(C.hazard,1,.28,.04,0,1.48,1.02),E(e,3,.14,2.5,0,1.77,0));for(let i of[-.85,-.45,.45,.85])n.push(E(Qt(e,1.18),2.9,.04,.12,0,1.86,i));return n.push(E(C.steel,.12,1,.12,0,2.34,-.2),E(C.steel,.12,1,.12,0,2.34,.2),nt(C.dark,.06,.44,0,2.7,0,$t,0,0)),{stages:[n],movers:[{kind:"saw",x:0,y:2.7,z:0,s:2.4,stage:0}]}},pur(){let s=[],t=[E(jr,3.1,.3,3.1,0,.15,0)];for(let[a,l]of[[-1.43,-1.43],[1.43,-1.43],[-1.43,1.43],[1.43,1.43]])t.push(nt(C.dark,.1,.1,a,.35,l));Zc(t,s,0,2.6,.3,.8,[-.55,.55],.25);let e=[];Zc(e,s,1,2.4,1.16,.75,[-.5,.5],.23);let n=[];Zc(n,s,2,2.2,1.97,.75,[0],.25);for(let a of[-1,1])for(let l of[-.45,.45])Bf(n,a*1.26,l,1.97+.2,.42);n.push(nt("#5a616c",.07,.75,-.45,2.345,-1.2),nt("#5a616c",.07,.75,.45,2.345,-1.2));let i=[];Zc(i,s,3,2,2.78,.7,[0],.23);for(let a of[-1,1])for(let l of[-.45,0,.45])Bf(i,a*1.16,l,2.78+.18,.4);for(let a of[-.45,0,.45])Bf(i,a,-1.16,2.78+.18,.4);let r=[E("#5a616c",1.6,.1,1.6,0,3.59,0),E(C.teal,.5,.06,.03,0,3.59,.815),nt(eh,.42,.4,0,3.84,0),nt(C.teal,.45,.1,0,4.09,0),nt(eh,.38,.2,0,4.24,0),nt(C.dark,.44,.06,0,4.37,0)];for(let[a,l]of[[.44,0],[-.44,0],[0,.44],[0,-.44]])r.push(E(C.teal,.08,.36,.08,a,3.84,l));for(let[a,l]of[[.62,0],[-.62,0],[0,.62],[0,-.62]])r.push(nt(C.dark,.08,.2,a,3.74,l),nt(C.steel,.1,.03,a,3.855,l));for(let[a,l]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]])r.push(E(C.dark,.16,.06,.16,a,3.67,l),nt("#7dffb0",.06,.1,a,3.75,l));r.push(nt(C.steel,.025,.5,.52,3.89,-.52),Ie(Fi,"#ff5a4a",[.52,4.18,-.52],[.09,.09,.09]));let o=[-.9,-.3,.3,.9];for(let a of o)for(let l of[-.9,.9])r.push(E(C.steel,.08,.33,.08,a,3.705,l));for(let a of[-.3,.3])for(let l of[-.9,.9])r.push(E(C.steel,.08,.33,.08,l,3.705,a));return r.push(E(C.steel,1.8,.04,.03,0,3.88,.9),E(C.steel,1.8,.04,.03,0,3.88,-.9),E(C.steel,.03,.04,1.8,.9,3.82,0),E(C.steel,.03,.04,1.8,-.9,3.82,0)),s.push({kind:"fan",x:0,y:4.435,z:0,s:.85,axis:"y",stage:4}),{stages:[t,e,n,i,r],movers:s}}};function Um(s,t){let e=hS[s](),n=[],i=[],r=[],o=[],a=0;e.stages.forEach((g,M)=>{let v=Math.max(1,t[M]),b=g.length,A=[];for(let S=0;S<b;S++){let _=Math.min(v-1,Math.floor(S*v/b));(A[_]||(A[_]=[])).push(g[S])}for(let S=0;S<v;S++){let _=A[S]||[],y=n.length;_.forEach((I,R)=>{n.push(I),i.push(a+S+.55*R/_.length)}),r.push([y,n.length])}a+=v,o.push(a)});let l=Ue(n,{ao:!0}),c=l.attributes.position.array,h=c.length/3,d=new Float32Array(h),u=new Float32Array(h*3),f=[],p=0;n.forEach((g,M)=>{let v=g.geo.index?g.geo.index.count:g.geo.attributes.position.count,b=1/0,A=1/0,S=1/0,_=-1/0,y=-1/0,I=-1/0;for(let O=p;O<p+v;O++){let Y=c[O*3],N=c[O*3+1],H=c[O*3+2];Y<b&&(b=Y),Y>_&&(_=Y),N<A&&(A=N),N>y&&(y=N),H<S&&(S=H),H>I&&(I=H)}let R=(b+_)/2,L=(S+I)/2;for(let O=p;O<p+v;O++)d[O]=i[M],u[O*3]=R,u[O*3+1]=A,u[O*3+2]=L;f.push({cx:R,cz:L,top:y}),p+=v}),l.setAttribute("aOrder",new Me(d,1)),l.setAttribute("aPivot",new Me(u,3));let x=[],m={x:0,y:.5,z:0};for(let[g,M]of r){if(M>g){let v=0,b=0,A=0;for(let S=g;S<M;S++)v+=f[S].cx,b+=f[S].cz,A=Math.max(A,f[S].top);m={x:v/(M-g),y:A,z:b/(M-g)}}x.push(m)}return{geo:l,lands:x,ends:o,movers:e.movers,height:l.boundingBox.max.y}}var Xf=`attribute float aOrder;
attribute vec3 aPivot;
uniform float uShown;
`,km=`float tR = clamp((uShown - aOrder) / 0.42, 0.0, 1.0);
float uR = tR - 1.0;
float sR = tR >= 1.0 ? 1.0 : 1.0 + 2.70158 * uR * uR * uR + 1.70158 * uR * uR;
transformed = aPivot + (transformed - aPivot) * sR;
`;function Om(){let s=new ue({vertexColors:!0,flatShading:!0,transparent:!0});return s.userData.uShown={value:0},s.onBeforeCompile=t=>{t.uniforms.uShown=s.userData.uShown,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+Xf).replace("#include <begin_vertex>",`#include <begin_vertex>
`+km)},s.customProgramCacheKey=()=>"reveal",s}function Fm(s){let t=new zr;return t.onBeforeCompile=e=>{e.uniforms.uShown=s,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+Xf).replace("#include <begin_vertex>",`#include <begin_vertex>
`+km)},t.customProgramCacheKey=()=>"reveal-depth",t}function zm(){let s=new ue({color:"#a8e8ff",emissive:"#2a7fb0",flatShading:!0,transparent:!0,opacity:.3,depthWrite:!1});return s.userData.uShown={value:0},s.userData.uMax={value:0},s.onBeforeCompile=t=>{t.uniforms.uShown=s.userData.uShown,t.uniforms.uMax=s.userData.uMax,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+Xf+`uniform float uMax;
`).replace("#include <begin_vertex>",`#include <begin_vertex>
if (aOrder < uShown || aOrder >= uMax) transformed = aPivot;
`)},s.customProgramCacheKey=()=>"blueprint",s}var ga=null;function uS(){if(!ga){let s=new _s,t=12;for(let e=0;e<t;e++){let n=e/t*Math.PI*2,i=(e+.72)/t*Math.PI*2;e===0?s.moveTo(Math.cos(n)*.24,Math.sin(n)*.24):s.lineTo(Math.cos(n)*.24,Math.sin(n)*.24),s.lineTo(Math.cos(i)*.3,Math.sin(i)*.3)}s.closePath(),ga=new Zo(s,{depth:.03,bevelEnabled:!1,curveSegments:1}),ga.rotateX(-$t),ga.translate(0,-.015,0)}return[Ie(ga,"#d6dbe0",[0,0,0],[1,1,1]),nt(C.orange,.09,.08,0,0,0),nt(C.dark2,.035,.13,0,0,0)]}function fS(){let s=[nt(C.dark2,.08,.05,0,0,0,$t,0,0)];for(let t=0;t<4;t++){let e=t*$t+.4;s.push(E("#e3ebe6",.16,.39,.02,-Math.sin(e)*.285,Math.cos(e)*.285,0,0,0,e))}return s}var dS=()=>[E(C.chrome,.7,.05,.1,0,0,0),E(C.dark,.16,.12,.16,0,0,0),E(C.teal,.04,.14,.16,.37,0,0),E(C.teal,.04,.14,.16,-.37,0,0)],sh=[0,2.2,0],rh=[0,1.95,.97],Kc=.62;function pS(){let s=[0,Math.cos(Kc),Math.sin(Kc)],t=i=>[0,1.18+s[1]*i,.42+s[2]*i],e=t(.42),n=t(.86);return[nt("#5d5850",.95,.16,0,.08,0),nt(C.hazard,.99,.06,0,.1,0),nt("#3d424b",.42,.72,0,.5,0),E("#d0702c",.9,.5,.9,0,1.1,0),E(C.dark2,.94,.1,.94,0,.87,0),Ie(ym,"#d0702c",[0,1.74,0],[1.3,.82,1.3]),nt(C.hazard,.68,.1,0,2.14,0),nt(C.dark2,.56,.03,0,2.215,0),nt(C.dark,.17,.84,e[0],e[1],e[2],Kc,0,0),nt(C.hazard,.21,.16,n[0],n[1],n[2],Kc,0,0),E(C.steel,.07,.42,.34,.27,1.38,.5),E(C.steel,.07,.42,.34,-.27,1.38,.5),E(C.teal,.34,.16,.04,0,1.12,-.47)]}var Hf=null;function Bm(){return Hf||(Hf=Ue(pS(),{ao:!0})),Hf}var Gf=null;function Hm(){return Gf||(Gf={saw:Ue(uS()),fan:Ue(fS()),radar:Ue(dS()),orb:Ue([Ie(Fi,"#9feaff",[0,0,0],[.6,.6,.6])]),beacon:Ue([Ie(Fi,"#ff5a4a",[0,0,0],[.2,.2,.2])])}),Gf}var ar=Math.PI/2,xn=Math.PI*2,mS=.32,gS={sky:"#b99671",fog:"#a98864",hemiSky:"#e6c49c",hemiGround:"#5b4836",sun:"#ffd6a0"},xS={sky:"#9fd6f5",fog:"#c6e6f0",hemiSky:"#dcf1ff",hemiGround:"#5a7a40",sun:"#ffeccc"},oh={flowers:160,grass:240},Yf={value:0};function qf(s,t,e={}){let n=new ue(e);return n.onBeforeCompile=i=>{i.uniforms.uWind=Yf,i.uniforms.uSway={value:s},i.uniforms.uSwayBase={value:t},i.vertexShader=`uniform float uWind;
uniform float uSway;
uniform float uSwayBase;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
  vec2 ip = vec2(instanceMatrix[3][0], instanceMatrix[3][2]);
  float sw = max(position.y - uSwayBase, 0.0) * uSway * (0.7 + 0.3 * sin(uWind * 0.37 + ip.x * 0.05 + ip.y * 0.03));
  float ph = uWind * 1.7 + ip.x * 0.31 + ip.y * 0.23;
  transformed.x += sin(ph) * sw;
  transformed.z += sin(ph * 0.77 + 1.3) * sw * 0.6;
#endif`)},n.customProgramCacheKey=()=>"sway",n}function $f(s){let t=s.map(i=>i.index?i.toNonIndexed():i),e=0;for(let i of t)e+=i.attributes.position.count;let n=new me;for(let i of["position","normal"]){let r=new Float32Array(e*3),o=0;for(let a of t)r.set(a.attributes[i].array,o),o+=a.attributes[i].array.length;n.setAttribute(i,new Me(r,3))}return n}function ba(s,t){let e=s.index?s.toNonIndexed():s,n=new lt(t),i=e.attributes.position.count,r=new Float32Array(i*3);for(let o=0;o<i;o++)r.set([n.r,n.g,n.b],o*3);return e.setAttribute("color",new Me(r,3)),e}function yS(s){let t=$f(s),e=0;for(let r of s)e+=r.attributes.color.count;let n=new Float32Array(e*3),i=0;for(let r of s)n.set(r.attributes.color.array,i),i+=r.attributes.color.array.length;return t.setAttribute("color",new Me(n,3)),t}var eo=s=>1+.13*Math.sin(2*s+.7)+.08*Math.sin(3*s+2.1)+.05*Math.sin(5*s+4);function _S(){let t=[],e=[],n=(o,a)=>[Math.cos(o)*eo(o)*a,0,Math.sin(o)*eo(o)*a],i=[.58,.8,1];for(let o=0;o<30;o++){let a=o/30*xn,l=(o+1)/30*xn,c=(h,d,u,f,p,x)=>{t.push(...h,...d,...u);for(let m of[f,p,x])e.push(m,m,m)};c([0,0,0],n(l,.5),n(a,.5),i[0],i[1],i[1]),c(n(a,.5),n(l,.5),n(l,1),i[1],i[1],i[2]),c(n(a,.5),n(l,1),n(a,1),i[1],i[2],i[2])}let r=new me;return r.setAttribute("position",new ne(t,3)),r.setAttribute("normal",new ne(t.map((o,a)=>a%3===1?1:0),3)),r.setAttribute("color",new ne(e,3)),r}function vS(){let s=je(9137),t=[],e=["#a39d90","#bab29f","#857f73","#968f80"];for(let i=0;i<11;i++){let r=1.2+i/11*4.6+(s()-.5)*.25,o=eo(r)*(1.06+s()*.08),a=.07+s()*.05,l=new He(a,0).scale(1.2,.55,1).rotateY(s()*xn);l.translate(Math.cos(r)*o,a*.3,Math.sin(r)*o),t.push(ba(l,e[i%e.length]))}let n=.4;for(let i=0;i<8;i++){let r=n+(s()-.5)*.9,o=eo(r)*(.92+s()*.16),a=.42+s()*.45,l=new Ye(.035,a,.015).translate(0,a/2,0).rotateY(s()*xn).rotateZ((s()-.5)*.25);if(l.translate(Math.cos(r)*o,0,Math.sin(r)*o),t.push(ba(l,i%3?"#5e8f38":"#7cab4a")),i%3===0){let c=new Ne(.03,.03,.15,6).translate(Math.cos(r)*o,a+.02,Math.sin(r)*o);t.push(ba(c,"#6b4a2b"))}}for(let i=0;i<6;i++){let r=i/6*xn,o=new Pi(.045,.13,4).rotateZ(-ar+.5).rotateY(-r).translate(-.28+Math.cos(r)*.06,.05,.22+Math.sin(r)*.06);t.push(ba(o,i%2?"#f4b2cc":"#ee95b8"))}return t.push(ba(new He(.035,0).translate(-.28,.07,.22),"#ffd24a")),yS(t)}function MS(){let s=[];for(let e=0;e<5;e++){let n=e/5*xn+.4,i=.26+e%3*.07,r=.09+e%2*.05,o=Math.cos(n),a=Math.sin(n),l=.028;s.push(-a*l,0,o*l,a*l,0,-o*l,o*r,i,a*r)}let t=new me;return t.setAttribute("position",new ne(s,3)),t.setAttribute("normal",new ne(s.map((e,n)=>n%3===1?1:0),3)),t}var Gm=s=>Object.fromEntries(Object.entries(s).map(([t,e])=>[t,new lt(e)])),ln=new Ht,gn=new D,hi=new le,bS=new le,ls=new D,Cs=new be,an=new lt,SS=0,or={wood:["#6b5640","#5d4a37","#76604a","#64503c"],metal:["#5f5b55","#56524d","#66615a"],rust:["#654533","#6d4c3a","#5a3e2d"]},Sa=(s,t)=>t[Math.floor(s()*t.length)];function Mi(s,t){let e=Math.hypot(s,t);return e>63?We(63,95,e)*(1.5+7*as(s*.045+31.7,t*.045-12.3)):0}var wS=new D(0,1,0),Wm=new D(-11,28,19),lh=Wm.clone().normalize(),Zf=new D(0,1,0).cross(lh).normalize(),Vm=lh.clone().cross(Zf);function ah(s,t,e,n,i,r,o,a,l){hi.setFromAxisAngle(wS,l),ln.compose(gn.set(e,n,i),hi,ls.set(r,o,a)),s.setMatrixAt(t,ln)}var ch=class{constructor(t){this.G=t,this.smog=Gm(gS),this.clear=Gm(xS);let e=t.scene;e.background=this.smog.sky.clone(),e.fog=new Lo(this.smog.fog.clone(),30,70),this.hemi=new Qo(this.smog.hemiSky.clone(),this.smog.hemiGround.clone(),1.5),this.sun=new na(this.smog.sun.clone(),2.2),this.sun.castShadow=!0;let n=this.sun.shadow,i=t.lowPower?1024:2048;n.mapSize.set(i,i),Object.assign(n.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:90}),n.camera.updateProjectionMatrix(),n.bias=-5e-4,n.normalBias=.03,n.radius=2.5,e.add(this.hemi,this.sun,this.sun.target),this.seed=20261207+(t.site-1)*pn.seed,this.buildGround(),this.buildPlaza(),this.clean=this.cleanTarget(),this.cleanR=qc(t.cleanKeys,t.built),this.appliedR=-1,this.updateGroundColors(!0),this.anim=[],this.lock={x:0,z:0,need:0}}cleanTarget(){return oe(this.G.built/this.G.chainTotal,0,1)}get limitR(){let t=this.G.unlockedZone;return t<jt.length-1?jt[t+1].r0:61}buildGround(){let t=new _i(240,240,150,150);t.rotateX(-ar);let e=t.attributes.position,n=e.count;this.gDist=new Float32Array(n),this.gJit=new Float32Array(n),this.gDirty=new Float32Array(n*3),this.gClean=new Float32Array(n*3);let i=new lt("#5f5246"),r=new lt("#766450"),o=new lt("#302b27"),a=new lt("#7a766f"),l=new lt("#71472f"),c=new lt("#5a9a42"),h=new lt("#84bf56"),d=new lt("#477f3a");for(let f=0;f<n;f++){let p=e.getX(f),x=e.getZ(f),m=Math.hypot(p,x),g=as(p*.16,x*.16),M=as(p*.045+31.7,x*.045-12.3),v=as(p*.5+7.1,x*.5+3.3);m>63&&e.setY(f,Mi(p,x)),this.gDist[f]=m,this.gJit[f]=(g-.5)*3.2+(v-.5)*.8,an.copy(i).lerp(r,g),M>.6&&an.lerp(o,We(.6,.8,M)*.8);let b=as(p*.11-17.3,x*.11+5.9);b>.62&&an.lerp(a,We(.62,.8,b)*.55);let A=as(p*.21+41.1,x*.21-9.7);A>.68&&an.lerp(l,We(.68,.85,A)*.6),an.multiplyScalar(.94+v*.12),this.gDirty[f*3]=an.r,this.gDirty[f*3+1]=an.g,this.gDirty[f*3+2]=an.b,an.copy(c).lerp(h,g).lerp(d,We(.5,.85,v)*.5),this.gClean[f*3]=an.r,this.gClean[f*3+1]=an.g,this.gClean[f*3+2]=an.b}t.setAttribute("color",new Me(new Float32Array(n*3),3)),t.computeVertexNormals();let u=new ue({vertexColors:!0});this.clouds={value:0},this.rubbleMap={value:null},u.onBeforeCompile=f=>{f.uniforms.uWind=Yf,f.uniforms.uClouds=this.clouds,f.uniforms.uRubble=this.rubbleMap,f.vertexShader=`varying vec2 vCloud;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vCloud = (modelMatrix * vec4(transformed, 1.0)).xz;`),f.fragmentShader=`uniform float uWind;
uniform float uClouds;
uniform sampler2D uRubble;
varying vec2 vCloud;
float cHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float cNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(cHash(i), cHash(i + vec2(1.0, 0.0)), f.x), mix(cHash(i + vec2(0.0, 1.0)), cHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
`+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  vec2 cp = vCloud + vec2(uWind * 1.6, uWind * 0.7);
  float cl = cNoise(cp * 0.03) * 0.65 + cNoise(cp * 0.075 + 4.7) * 0.35;
  diffuseColor.rgb *= 1.0 - 0.2 * uClouds * smoothstep(0.52, 0.68, cl);
  float rb = smoothstep(0.03, 0.8, texture2D(uRubble, (vCloud + 64.0) / 128.0).r);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.6, 0.55, 0.5), rb);`)},u.customProgramCacheKey=()=>"ground-clouds",this.ground=new zt(t,u),this.ground.receiveShadow=!0,this.G.scene.add(this.ground)}setRubbleMap(t){this.rubbleMap.value=t}buildPlaza(){let t=new zt(new ys(9.4,72).rotateX(-ar),new ue({color:"#a8a296"}));t.position.y=.04,t.receiveShadow=!0;let e=new zt(new li(9.4-.1,9.4+.18,96).rotateX(-ar),new ue({color:"#5d5850"}));e.position.y=.07,e.receiveShadow=!0;let n=new zt(new li(8.7-.24,8.7,96).rotateX(-ar),new ue({color:"#f2c230"}));n.position.y=.08,n.receiveShadow=!0,this.G.scene.add(t,e,n)}updateGroundColors(t){if(!t&&Math.abs(this.cleanR-this.appliedR)<.08)return;this.appliedR=this.cleanR;let e=this.cleanR,n=this.ground.geometry.attributes.color,i=n.array,r=this.gDirty,o=this.gClean;for(let a=0,l=this.gDist.length;a<l;a++){let c=We(-1.4,1.4,this.gDist[a]-e+this.gJit[a]),h=a*3;i[h]=o[h]+(r[h]-o[h])*c,i[h+1]=o[h+1]+(r[h+1]-o[h+1])*c,i[h+2]=o[h+2]+(r[h+2]-o[h+2])*c}n.needsUpdate=!0}inPond(t,e,n){if(!this.puddles)return!1;for(let i of this.puddles){if(!i.pond)continue;let r=i.s*i.sx*1.35*1.25+n;if((i.x-t)**2+(i.z-e)**2<r*r)return!0}return!1}clearOf(t,e,n,i,r=!1){if(!this.G.scenery.clearOf(e,n,i)||this.inPond(e,n,i))return!1;for(let o of t.gather(e,n,i))if(!(r&&!o.alive)&&t.surfaceDist(o,e,n)<i)return!1;for(let o of t.relays)if((o.x-e)**2+(o.z-n)**2<(Dn+.4+i)**2)return!1;return!0}buildDecor(t){let e=je(this.seed+101),n=(S,_,y)=>this.clearOf(t,S,_,y),i=(S,_,y,I,R)=>{let L=[],O=0;for(;L.length<S&&O<S*40;){O++;let Y=e()*Math.PI*2,N=Math.sqrt(Re(_*_,y*y,e())),H=Math.cos(Y)*N,$=Math.sin(Y)*N;n(H,$,I)&&(R>0&&L.some(G=>(G.x-H)**2+(G.z-$)**2<R*R)||L.push({x:H,y:Mi(H,$),z:$,r:N,s:.75+e()*.6,rot:e()*Math.PI*2,c:e(),t:-1}))}return L.sort((Y,N)=>Y.r-N.r),L},r=9.4+.9;this.trees=i(85,r+.6,72,1.5,2.8),this.bushes=i(140,r,72,.9,0),this.flowers=i(720,r,74,.45,0),this.grass=i(1100,r,76,.35,0),this.rocks=i(60,65,84,.9,0),this.ptr={trees:0,bushes:0,flowers:0,grass:0,litter:0,puddles:0};let o=[[],[],[]];for(let S of this.trees)S.kind=S.c<.45?0:S.c<.8?1:2,S.j=o[S.kind].length,o[S.kind].push(S);let a=new ue({flatShading:!0}),l=qf(.05,.75,{flatShading:!0}),c=qf(.32,0,{side:Ze}),h=(S,_,y=a)=>{let I=new ie(S,y,Math.max(1,_));return I.count=_,I.frustumCulled=!1,I.castShadow=!0,I.receiveShadow=!0,this.G.scene.add(I),I},d=new Ne(.09,.15,1,6).translate(0,.5,0),u=new He(.78,0).translate(0,1.55,0),f=$f([new Pi(.78,1.05,7).translate(0,1.25,0),new Pi(.6,.95,7).translate(0,1.85,0),new Pi(.4,.85,7).translate(0,2.4,0)]),p=$f([new He(.62,0).translate(0,1.6,0),new He(.44,0).translate(.5,1.4,.15),new He(.42,0).translate(-.42,1.45,-.25),new He(.36,0).translate(.05,1.42,.52)]),x=new He(.42,0).translate(0,.26,0),m=new He(.085,0).translate(0,.1,0),g=new He(.5,0);this.trunkMesh=h(d,this.trees.length),this.crowns=[h(u,o[0].length,l),h(f,o[1].length,l),h(p,o[2].length,l)],this.bushMesh=h(x,this.bushes.length,l);let M=S=>S*(jt.length+1);this.flowerMesh=h(m,this.flowers.length+M(oh.flowers),c),this.flowerMesh.count=this.flowers.length,this.flowerMesh.castShadow=!1,this.grassMesh=h(MS(),this.grass.length+M(oh.grass),c),this.grassMesh.count=this.grass.length,this.grassMesh.castShadow=!1,this.rockMesh=h(g,this.rocks.length);let v=["#3f8a3a","#5aa043","#6fb24a","#2f7a45"].map(S=>new lt(S)),b=[v,["#2f6b3c","#3a7a44","#285e36","#356f3a"].map(S=>new lt(S)),["#ffb3c7","#ff9cbc","#fbd3df","#f7eef0"].map(S=>new lt(S))];this.petals=["#fff4e0","#ffd23f","#ff8fb1","#b99cff","#ff7a5a"].map(S=>new lt(S)),this.blades=["#5f9e3f","#76b34b","#4c8a36","#8cc257"].map(S=>new lt(S));let A=this.petals;this.stumpC=new lt("#4a3b2e"),this.barkC=new lt("#6b4a2f"),this.trees.forEach((S,_)=>{this.trunkMesh.setColorAt(_,this.stumpC);let y=b[S.kind];this.crowns[S.kind].setColorAt(S.j,y[Math.floor(S.c*7.31%1*y.length)])}),this.bushes.forEach((S,_)=>this.bushMesh.setColorAt(_,v[Math.floor(S.c*v.length)])),this.flowers.forEach((S,_)=>this.flowerMesh.setColorAt(_,A[Math.floor(S.c*A.length)])),this.grass.forEach((S,_)=>this.grassMesh.setColorAt(_,this.blades[Math.floor(S.c*this.blades.length)])),this.bloomed=jt.map(()=>!1),this.bloomFlowers=[],this.rocks.forEach((S,_)=>{this.rockMesh.setColorAt(_,an.set("#7d7770").multiplyScalar(.8+S.c*.35)),ah(this.rockMesh,_,S.x,S.y+.08,S.z,S.s*1.1,S.s*.55,S.s*.9,S.rot)});for(let S=0;S<this.trees.length;S++)this.setTree(S,0);for(let S=0;S<this.bushes.length;S++)this.setSmall(this.bushMesh,this.bushes[S],S,0);for(let S=0;S<this.flowers.length;S++)this.setSmall(this.flowerMesh,this.flowers[S],S,0);for(let S=0;S<this.grass.length;S++)this.setSmall(this.grassMesh,this.grass[S],S,0)}bloomZone(t,e,n,i){if(this.bloomed[t])return;this.bloomed[t]=!0;let r=jt[t],o=je(this.seed+707+t),a=this.G,l=(h,d,u,f,p)=>{let x=[];for(let m=0;x.length<d&&m<d*30;m++){let g=o()*xn,M=Math.sqrt(Re((r.r0+1.2)**2,(r.r1-.6)**2,o())),v=Math.cos(g)*M,b=Math.sin(g)*M;M<9.4+1||!this.clearOf(a.junk,v,b,u,!0)||x.push({x:v,y:0,z:b,s:p*(.8+o()*.5),rot:o()*xn,d:Math.hypot(v-e,b-n)})}for(let m of x){let g=h.count++;h.setColorAt(g,f[Math.floor(o()*f.length)]),h.instanceColor.needsUpdate=!0,i?this.setSmall(h,m,g,1):(this.setSmall(h,m,g,0),this.anim.push({kind:6,mesh:h,o:m,i:g,t:-m.d/16}))}return x},c=l(this.flowerMesh,oh.flowers,.35,this.petals,2);l(this.grassMesh,oh.grass,.3,this.blades,1.3),this.bloomFlowers.push(...c),!i&&(a.sfx.bloom(),a.ui.toast(`${r.name} is clean! It's blooming again`,"gold",3200),a.fx.ring(e,n,6,"#bff59a",.9),a.save())}checkBloom(t){let e=this.G,n=jt.map(()=>0);for(let r of e.junk.list)r.alive&&n[r.zone]++;let i=e.player;for(let r=0;r<=e.unlockedZone;r++)!n[r]&&!this.bloomed[r]&&this.bloomZone(r,i.x,i.z,t)}setTree(t,e){let n=this.trees[t],i=n.s,r=e<=0?0:Gn(Math.min(1,e)),o=Re(1.6,1,Math.min(1,e))*i,a=n.kind===1?.75:1;ah(this.trunkMesh,t,n.x,n.y,n.z,o,Re(.34,1,r)*i*a,o,n.rot);let l=r*i,c=this.crowns[n.kind];ah(c,n.j,n.x,n.y,n.z,l,l,l,n.rot),this.trunkMesh.setColorAt(t,an.copy(this.stumpC).lerp(this.barkC,Math.min(1,e))),this.trunkMesh.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,this.trunkMesh.instanceColor.needsUpdate=!0}setSmall(t,e,n,i){let r=i<=0?0:Gn(Math.min(1,i))*e.s;ah(t,n,e.x,e.y,e.z,r,r,r,e.rot),t.instanceMatrix.needsUpdate=!0}buildLitter(t){let e=je(this.seed+202),n=[],i=(d,u,f)=>{for(let p of t.gather(d,u,f))if(t.surfaceDist(p,d,u)<f)return!1;for(let p of t.relays)if((p.x-d)**2+(p.z-u)**2<(Dn+.4+f)**2)return!1;return!0},r=(d,u,f)=>{let p=f?2.2:1,x={x:d,y:f?Mi(d,u)-.06*p:0,z:u,r:Math.hypot(d,u),rx:0,ry:e()*Math.PI*2,rz:0,sx:1,sy:1,sz:1,cyl:!1,j:0,c:""},m=e(),g=f?m:m<.45?.15:m<.8?.4:.9,M=f?.3:.12;if(g<.3)x.sx=(.8+e()*.9)*p,x.sy=(f?.05:.025)*p,x.sz=(.12+e()*.08)*p,x.rz=(e()-.5)*M*.7,x.c=Sa(e,or.wood);else if(g<.55)x.sx=(.45+e()*.5)*p,x.sy=(f?.03:.018)*p,x.sz=(.35+e()*.4)*p,x.rx=(e()-.5)*M,x.rz=(e()-.5)*M,x.c=Sa(e,e()<.5?or.metal:or.rust);else if(g<.7){let v=(.18+e()*.2)*3.2;x.sx=v*(.8+e()*.5),x.sy=v*(.6+e()*.4),x.sz=v*(.8+e()*.5),x.rx=(e()-.5)*.15,x.c=Sa(e,or.wood)}else if(g<.85){x.cyl=!0;let v=(.12+e()*.05)*4.5;x.sx=x.sz=v,x.sy=v*(1.2+e()*.4),e()<.6?(x.rx=Math.PI/2,x.y+=v/2):x.y+=x.sy/2,x.c=Sa(e,or.rust)}else{x.cyl=!0;let v=(f?.07+e()*.06:.05+e()*.04)*p;x.sx=x.sz=v,x.sy=(.7+e()*1.1)*p,x.rx=Math.PI/2,x.rz=(e()-.5)*.1,x.y+=v/2,x.c=Sa(e,e()<.5?or.metal:or.rust)}n.push(x)},o=60;for(let d=0,u=0;d<SS&&u<16e3;u++){let f,p;if(e()<.4){let m=t.list[Math.floor(e()*t.list.length)],g=e()*Math.PI*2,M=m.r+m.half+.4+e()*2.6;f=m.x+Math.cos(g)*M,p=m.z+Math.sin(g)*M}else{let m=e()*Math.PI*2,g=Math.sqrt(Re((9.4+1.2)**2,o*o,e()));f=Math.cos(m)*g,p=Math.sin(m)*g}let x=Math.hypot(f,p);x<9.4+1.2||x>o||!i(f,p,.9)||(r(f,p,!1),d++)}for(let d=0;d<140;d++){let u=e()*Math.PI*2,f=Math.sqrt(Re(4096,8464,e())),p=Math.cos(u)*f,x=Math.sin(u)*f;this.G.scenery.clearOf(p,x,1)&&r(p,x,!0)}n.sort((d,u)=>d.r-u.r);let a=0,l=0;for(let d of n)d.j=d.cyl?l++:a++;let c=new ue({flatShading:!0}),h=(d,u)=>{let f=new ie(d,c,Math.max(1,u));return f.count=u,f.frustumCulled=!1,f.receiveShadow=!0,this.G.scene.add(f),f};this.litterBox=h(new Ye(1,1,1).translate(0,.5,0),a),this.litterCyl=h(new Ne(.5,.5,1,7),l),this.litter=n,this.ptr.litter=0,n.forEach((d,u)=>{(d.cyl?this.litterCyl:this.litterBox).setColorAt(d.j,an.set(d.c).multiplyScalar(.85+e()*.15)),this.setLitter(u,0)})}setLitter(t,e){let n=this.litter[t],i=e>=1?0:1-e*e;Cs.set(n.rx,n.ry,n.rz,"YXZ"),hi.setFromEuler(Cs),ln.compose(gn.set(n.x,n.y-.15*Math.min(1,e),n.z),hi,ls.set(n.sx*i,n.sy*i,n.sz*i));let r=n.cyl?this.litterCyl:this.litterBox;r.setMatrixAt(n.j,ln),r.instanceMatrix.needsUpdate=!0}pushOutTrees(t,e,n,i){for(let r of this.trees){let o=t-r.x,a=e-r.z,l=n+.3*r.s,c=o*o+a*a;if(c<l*l){let h=Math.sqrt(c)||1e-4;t=r.x+o/h*l,e=r.z+a/h*l}}i.x=t,i.z=e}reach(t,e,n,i,r){let o=this.ptr[e];for(;o<t.length&&t[o].r<i;)r?this.finish(n,o):this.anim.push({kind:n,i:o,t:0}),o++;this.ptr[e]=o}updateDecor(t,e){let n=this.cleanR-.6;this.reach(this.trees,"trees",0,n,e),this.reach(this.bushes,"bushes",1,n,e),this.reach(this.flowers,"flowers",2,n,e),this.litter&&this.reach(this.litter,"litter",3,n,e),this.reach(this.grass,"grass",4,n,e),this.puddles&&this.reach(this.puddles,"puddles",5,n+.6,e);for(let i=this.anim.length-1;i>=0;i--){let r=this.anim[i];if(r.t+=t,r.t<0)continue;let o=r.t/(r.kind===0?.8:r.kind===3?.5:r.kind===5?1.4:.55);r.kind===0?this.setTree(r.i,o):r.kind===1?this.setSmall(this.bushMesh,this.bushes[r.i],r.i,o):r.kind===2?this.setSmall(this.flowerMesh,this.flowers[r.i],r.i,o):r.kind===3?this.setLitter(r.i,o):r.kind===4?this.setSmall(this.grassMesh,this.grass[r.i],r.i,o):r.kind===5?this.setPond(r.i,o):this.setSmall(r.mesh,r.o,r.i,o),o>=1&&(this.anim[i]=this.anim[this.anim.length-1],this.anim.pop())}}finish(t,e){t===0?this.setTree(e,1):t===1?this.setSmall(this.bushMesh,this.bushes[e],e,1):t===2?this.setSmall(this.flowerMesh,this.flowers[e],e,1):t===3?this.setLitter(e,1):t===4?this.setSmall(this.grassMesh,this.grass[e],e,1):t===5&&this.setPond(e,1)}buildPuddles(t){let e=je(this.seed+404),n=[];for(let l=0;n.length<110&&l<4e3;l++){let c=e()*xn,h=Math.sqrt(Re((9.4+2)**2,(58-1.5)**2,e())),d=Math.cos(c)*h,u=Math.sin(c)*h,f=.35+e()*.5;if(!this.clearOf(t,d,u,f*1.9+.4))continue;let p=f>.64;if(p&&this.trees.some(m=>(m.x-d)**2+(m.z-u)**2<(f*1.9+.9)**2))continue;let x=[0,1].map(()=>({a:e()*xn,d:.35+e()*.3,s:.15+e()*.06,rot:e()*xn}));n.push({x:d,z:u,s:f,r:h,rot:e()*xn,sx:p?1+e()*.35:1.1+e()*.7,ox:(e()-.5)*1.2,oz:(e()-.5)*.8,pads:x,pond:p,pi:-1})}n.sort((l,c)=>l.r-c.r);let i=0;for(let l of n)l.pond&&(l.pi=i++);this.puddles=n;for(let l of[this.bushes,this.flowers,this.grass])for(let c of l)this.inPond(c.x,c.z,.25)&&(c.s=0);let r=new ie(_S(),new ue({vertexColors:!0}),Math.max(1,n.length*2));r.receiveShadow=!0,this.puddleMesh=r;let o=new ys(1,16,.35,xn-.7).rotateX(-ar);this.padMesh=new ie(o,new ue,Math.max(1,i*2)),this.shoreMesh=new ie(vS(),qf(.07,.12,{vertexColors:!0,flatShading:!0}),Math.max(1,i)),this.shoreMesh.castShadow=!0,this.oilC=[new lt("#2f2b27"),new lt("#4a4f55")],this.pondC=[new lt("#4f98a8"),new lt("#738a4c")];let a=[new lt("#3f7a2e"),new lt("#4f8c37")];n.forEach((l,c)=>{l.pond&&l.pads.forEach((h,d)=>this.padMesh.setColorAt(l.pi*2+d,a[(c+d)%2])),this.setPond(c,0)});for(let l of[r,this.padMesh,this.shoreMesh])l.instanceMatrix.needsUpdate=!0,l.computeBoundingSphere(),this.G.scene.add(l)}setPond(t,e){let n=this.puddles[t],i=this.puddleMesh,r=We(0,1,Math.min(1,e));if(Cs.set(0,n.rot,0),hi.setFromEuler(Cs),n.pond){let o=1+.35*r,a=n.s*n.sx*o,l=n.s*o;ln.compose(gn.set(n.x,.03,n.z),hi,ls.set(a,1,l)),i.setMatrixAt(t*2,ln),i.setColorAt(t*2,an.lerpColors(this.oilC[0],this.pondC[0],r));let c=Re(n.ox*n.s*.5,0,r),h=Re(n.oz*n.s*.5,0,r);ln.compose(gn.set(n.x+c,Re(.032,.02,r),n.z+h),hi,ls.set(Re(n.s*.55,a*1.16,r),1,Re(n.s*.3*n.sx,l*1.16,r))),i.setMatrixAt(t*2+1,ln),i.setColorAt(t*2+1,an.lerpColors(this.oilC[1],this.pondC[1],r));let d=e<=.4?0:Gn(Math.min(1,(e-.4)/.6));n.pads.forEach((u,f)=>{let p=Math.cos(u.a)*u.d*eo(u.a),x=Math.sin(u.a)*u.d*eo(u.a),m=Math.cos(n.rot),g=Math.sin(n.rot),M=p*a,v=x*l;Cs.set(0,u.rot,0),ln.compose(gn.set(n.x+M*m+v*g,.04,n.z-M*g+v*m),bS.setFromEuler(Cs),ls.set(u.s*d+.001,1,u.s*d+.001)),this.padMesh.setMatrixAt(n.pi*2+f,ln)}),ln.compose(gn.set(n.x,.02,n.z),hi,ls.set(a,Math.max(.001,d),l)),this.shoreMesh.setMatrixAt(n.pi,ln),this.padMesh.instanceMatrix.needsUpdate=!0,this.shoreMesh.instanceMatrix.needsUpdate=!0}else{let o=Math.max(.001,1-r);ln.compose(gn.set(n.x,.025,n.z),hi,ls.set(n.s*n.sx*o,1,n.s*o)),i.setMatrixAt(t*2,ln),ln.compose(gn.set(n.x+n.ox*n.s*.5,.03,n.z+n.oz*n.s*.5),hi,ls.set(n.s*.55*o,1,n.s*.3*n.sx*o)),i.setMatrixAt(t*2+1,ln),i.setColorAt(t*2,this.oilC[0]),i.setColorAt(t*2+1,this.oilC[1])}i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0,n.clean=e>=1}buildWalls(){let t=Em(),e=je(this.seed+303),n=Vf;this.walls=[];let i=0;for(let l=1;l<jt.length;l++){let c=jt[l].r0+mS,h=Math.round(xn*c/(n.w+.06)),d=[];for(let u=0;u<3;u++)for(let f=0;f<h;f++){if(u===2&&e()>.35)continue;let p=(f+(u===1?.5:0)+(e()-.5)*.05)/h*xn;d.push({a:p,r:c+(e()-.5)*.1,y:u*n.top,yaw:(e()-.5)*.1,tilt:(e()-.5)*.03,g:Math.floor(e()*t.length),tint:.72+e()*.24,id:-1,mode:0,t0:0,v:null})}this.walls.push({k:l,rc:c,blocks:d,state:0,t:0}),i+=d.length}let r=0;for(let l of t)r+=l.attributes.position.count;let o=new yi(i,r,0,this.G.mats.std);o.frustumCulled=!1,o.castShadow=!0,o.receiveShadow=!0;let a=t.map(l=>o.addGeometry(l));this.wallB=o;for(let l of this.walls)for(let c of l.blocks)c.id=o.addInstance(a[c.g]),o.setColorAt(c.id,an.setScalar(c.tint)),this.placeBlock(c,0,0,0,0,0);this.G.scene.add(o)}placeBlock(t,e,n,i,r,o){let a=Vf,l=Math.atan2(-Math.cos(t.a),-Math.sin(t.a))+t.yaw,c=Math.sin(l),h=Math.cos(l),d=a.d/2*Math.sin(e),u=-(a.d/2)+a.d/2*Math.cos(e);gn.set(Math.cos(t.a)*t.r+c*u+i,t.y+d-n,Math.sin(t.a)*t.r+h*u+r),Cs.set(-e+o*.7,l+o,t.tilt+o*.4,"YXZ"),hi.setFromEuler(Cs),ln.compose(gn,hi,ls.set(1,1,1)),this.wallB.setMatrixAt(t.id,ln)}breakWall(t,e,n){this.dropWalls(t-1);let i=this.walls.find(l=>l.k===t);if(!i||i.state)return;i.state=1,i.t=0;let r=this.G.relays.list.filter(l=>l.zone===t).map(l=>Math.atan2(l.z,l.x)),o=Math.atan2(n,e);r.length||r.push(o);let a=je(this.seed+505+t);for(let l of i.blocks){let c=1/0,h=1;for(let u of r){let f=l.a-u;f-=Math.round(f/xn)*xn,Math.abs(f)<c&&(c=Math.abs(f),h=f<0?-1:1)}let d=c*i.rc;if(d<3){let u=4+a()*4,f=Math.cos(l.a),p=Math.sin(l.a),x=-p*h,m=f*h;l.mode=1,l.t0=a()*.05,l.v={x:(f+x*.7)*u,y:5+a()*4+l.y*1.5,z:(p+m*.7)*u,w:(a()-.5)*12}}else l.mode=2,l.t0=(d-3)/40+a()*.04,l.v={tip:ar*(.85+a()*.3)}}this.G.sfx.crash(1.4,7)}dropWalls(t){for(let e of this.walls)if(!(e.k>t||e.state===2)){e.state=2;for(let n of e.blocks)this.wallB.setVisibleAt(n.id,!1)}}updateWall(t,e){let n=this.G;t.t+=e;let i=n.player,r=0;for(let o of t.blocks){if(o.mode===3)continue;r++;let a=t.t-o.t0;if(a<0)continue;let l=Math.cos(o.a)*o.r,c=Math.sin(o.a)*o.r,h=(l-i.x)**2+(c-i.z)**2<900;if(o.started||(o.started=!0,h&&(o.mode===1||o.id%5===0)&&n.fx.dust(l,.4+o.y,c,o.mode===1?4:2,1.1)),o.mode===1){let d=Math.min(a,(o.v.y+Math.sqrt(o.v.y*o.v.y+48*o.y))/24),u=o.v.y*d-12*d*d,f=Math.max(0,a-d-.8)*1.2;a>=d&&!o.landed&&(o.landed=!0,h&&(n.fx.dust(l+o.v.x*d,.3,c+o.v.z*d,5,1.2),n.sfx.thud(.8))),this.placeBlock(o,0,-u+f,o.v.x*d,o.v.z*d,o.v.w*d),f>1.3&&this.hideBlock(o)}else{let d=Math.min(1,a/.5),u=o.v.tip*d*d,f=Math.min(o.y,12*a*a),p=Math.max(0,a-.9)*1.1;this.placeBlock(o,u,f+p,0,0,0),p>1.3&&this.hideBlock(o)}}r||(t.state=2)}hideBlock(t){t.mode=3,this.wallB.setVisibleAt(t.id,!1)}nearestLock(t,e){let n=this.G.unlockedZone;if(n>=jt.length-1)return null;let i=jt[n+1].r0,r=Math.hypot(t,e)||1;if(i-r>4.5)return null;let o=this.lock;return o.x=t/r*i,o.z=e/r*i,o.need=this.G.projects?this.G.projects.openerName(n+1):"",o}applyState(){this.cleanR=qc(this.G.cleanKeys,this.G.built),this.clean=this.cleanTarget(),this.updateGroundColors(!0),this.updateDecor(0,!0),this.dropWalls(this.G.unlockedZone),this.checkBloom(!0)}update(t,e){var a;let n=this.G;this.clean=Te(this.clean,this.cleanTarget(),1.2,t),this.cleanR=Te(this.cleanR,qc(n.cleanKeys,n.built),1.6,t),this.updateGroundColors(!1),this.updateDecor(t,!1);for(let l of this.walls)l.state===1&&this.updateWall(l,t);if(Yf.value+=t,this.G.scenery.update(t,this.clean),(a=this.G.life)==null||a.update(t,this.clean),this.clouds.value=We(.35,.9,this.clean),this.bloomT=(this.bloomT||0)+t,this.bloomT>1&&(this.bloomT=0,this.checkBloom(!1)),this.sparkT=(this.sparkT||0)-t,this.sparkT<=0&&this.puddles){this.sparkT=.35;let l=n.player,c=this.puddles[Math.floor(Math.random()*this.puddles.length)];c.clean&&c.pond&&Math.abs(c.x-l.x)<14&&Math.abs(c.z-l.z)<16&&n.fx.glint(c.x+(Math.random()-.5)*c.s,.08,c.z+(Math.random()-.5)*c.s*.6)}let i=We(0,1,this.clean),r=this.smog,o=this.clear;n.scene.background.lerpColors(r.sky,o.sky,i),n.scene.fog.color.lerpColors(r.fog,o.fog,i),n.scene.fog.near=e*Re(.9,1.5,i),n.scene.fog.far=e*Re(1.75,5,i),this.hemi.color.lerpColors(r.hemiSky,o.hemiSky,i),this.hemi.groundColor.lerpColors(r.hemiGround,o.hemiGround,i),this.hemi.intensity=Re(1.45,1.7,i),this.sun.color.lerpColors(r.sun,o.sun,i),this.sun.intensity=Re(2,2.6,i)}follow(t,e){let n=36/this.sun.shadow.mapSize.x;gn.set(t,0,e-5);let i=Math.round(gn.dot(Zf)/n)*n,r=Math.round(gn.dot(Vm)/n)*n,o=gn.dot(lh);gn.set(0,0,0).addScaledVector(Zf,i).addScaledVector(Vm,r).addScaledVector(lh,o),this.sun.target.position.copy(gn),this.sun.position.copy(gn).add(Wm)}};var Nn=Math.PI*2,wa=62,ES=[[.62,67.5],[3.95,68]],TS=[2.3,71],AS=[[1.3,78],[4.7,80],[5.7,77]],hh=7,Xm=[[3.1,64.8,7],[5.2,65,6],[.05,65.2,5]],Kf=8,qm=["#3f7f35","#4f9440","#5fa64a","#356f30"];function RS(s){let t=new ue({vertexColors:!0,flatShading:!0});return t.onBeforeCompile=e=>{e.uniforms.uGreen=s,e.vertexShader=`varying float vUp;
`+e.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
  vUp = objectNormal.y;`),e.fragmentShader=`uniform float uGreen;
varying float vUp;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float lum = dot(diffuseColor.rgb, vec3(0.333));
  vec3 grass = mix(vec3(0.25, 0.46, 0.19), vec3(0.47, 0.68, 0.29), clamp(lum * 1.8, 0.0, 1.0));
  vec3 moss = diffuseColor.rgb * vec3(0.72, 0.95, 0.62);
  diffuseColor.rgb = mix(diffuseColor.rgb, mix(moss, grass, smoothstep(0.15, 0.55, vUp)), uGreen);`)},t.customProgramCacheKey=()=>"hill-green",t}var Qe=new Ht,Un=new D,yn=new le,zi=new D,Ym=new be,$m=new lt,Ps=(s,t)=>[Math.cos(s)*t,Math.sin(s)*t];function CS(s){let t=0;for(let n of s)t+=n.attributes.position.count;let e=new me;for(let n of["position","normal","color"]){let i=new Float32Array(t*3),r=0;for(let o of s)i.set(o.attributes[n].array,r),r+=o.attributes[n].array.length;e.setAttribute(n,new Me(i,3))}return e.computeBoundingSphere(),e}function PS(){let s=document.createElement("canvas");s.width=s.height=64;let t=s.getContext("2d");t.strokeStyle="#ffffff",t.lineWidth=3,t.beginPath(),t.moveTo(0,32),t.lineTo(32,0),t.lineTo(64,32),t.lineTo(32,64),t.closePath(),t.stroke();let e=new Ki(s);return e.wrapS=e.wrapT=Pr,e.repeat.set(6,4.4),e.colorSpace=$e,e}var uh=class{constructor(t){this.G=t,this.t=0,this.spots=[];let e=je(20261207+(t.site-1)*pn.seed+909),n=Am(),i=t.mats.std,r=u=>(t.scene.add(u),u),o=(u,f,p,x,m)=>{let g=new zt(u,i);return g.position.set(f,p,x),g.rotation.y=m,g.castShadow=!0,g.receiveShadow=!0,r(g)},a=[],l=(u,f,p,x,m,g)=>{for(let M=0;M<m;M++){let v=M/m,b=e()*Nn;a.push({x:u+Math.cos(b)*g,y:f+v*x,z:p+Math.sin(b)*g,s:.8+e()*.5,h:v,rot:e()*Nn})}};this.cranes=ES.map(([u,f],p)=>{let[x,m]=Ps(u,f),g=Mi(x,m),M=e()*Nn;o(n.mast,x,g,m,M);for(let[y,I]of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]]){let R=Math.cos(M),L=Math.sin(M);l(x+y*R+I*L,g+.5,m-y*L+I*R,6.5+p,22,.16)}let v=y=>Math.hypot(x+Math.cos(y)*Rs.hook,m-Math.sin(y)*Rs.hook),b=Math.atan2(-Math.cos(u),-Math.sin(u)),A=b+(v(b+.5)>v(b-.5)?.5:-.5),S=o(n.top,x,g+Rs.top,m,A),_=new zt(n.magnet,i);return _.position.set(Rs.hook,0,0),_.castShadow=!0,S.add(_),this.spots.push({x,z:m,r:4}),{top:S,mag:_,rot:A,ph:p*2.1}});{let[u,f]=TS,[p,x]=Ps(u,f),m=new Ve;m.position.set(p,Mi(p,x),x),m.rotation.y=-u-Math.PI/2;let g=new zt(n.shredder,i);g.castShadow=!0,g.receiveShadow=!0,m.add(g),this.bits=new ie(new Ye(.5,.35,.5).translate(0,.175,0),new ue({flatShading:!0}),14),this.bits.castShadow=!0,this.bitU=[];let M=["#4f9089","#ad4d3d","#d9c9a1","#8a4a2a","#5e7fa6","#8d97a1"];for(let b=0;b<14;b++)this.bitU.push(b/14),this.bits.setColorAt(b,$m.set(M[b%M.length]));m.add(this.bits),r(m),this.shredder=m,m.updateMatrixWorld();let v=m.localToWorld(Un.set(ih.belt[0]*.65,0,0));this.spots.push({x:p,z:x,r:5},{x:v.x,z:v.z,r:5})}this.stacks=AS.map(([u,f])=>{let[p,x]=Ps(u,f),m=Mi(p,x);return o(n.stack,p,m,x,e()*Nn),l(p,m+1.2,x,5.5,34,1.08),this.spots.push({x:p,z:x,r:2.5}),{x:p,y:m+Tm,z:x}});let c=12;this.smoke=new ie(new He(.5,0),new ue({color:"#8f8983",transparent:!0,opacity:.55,depthWrite:!1,flatShading:!0}),this.stacks.length*c),this.smoke.frustumCulled=!1,this.puffs=[],this.stacks.forEach((u,f)=>{for(let p=0;p<c;p++)this.puffs.push({s:u,age:p/c*6,rot:e()*Nn,j:e()})}),r(this.smoke),this.smokeOn=1;let h=new ie(n.flood,i,hh),d=new ie(n.floodLamps,t.mats.glow,hh);for(let u=0;u<hh;u++){let f=u/hh*Nn+.21,[p,x]=Ps(f,wa+1.6);yn.setFromAxisAngle(Un.set(0,1,0),-f-Math.PI/2),Qe.compose(Un.set(p,Mi(p,x),x),yn,zi.set(1,1,1)),h.setMatrixAt(u,Qe),d.setMatrixAt(u,Qe),l(p,Mi(p,x)+.4,x,4.5,14,.24),this.spots.push({x:p,z:x,r:1.5})}h.castShadow=!0,h.computeBoundingSphere(),d.computeBoundingSphere(),r(h),r(d);{let u=t.junkGeos.container,f=0;for(let[,,g]of Xm)f+=g*3;let p=0;for(let g of u)p+=g.attributes.position.count;let x=new yi(f,p,0,i);x.castShadow=!0,x.receiveShadow=!0;let m=u.map(g=>x.addGeometry(g));for(let[g,M,v]of Xm)for(let b=0;b<v;b++){let A=g+(b-v/2)*(1.62/M),[S,_]=Ps(A,M),y=1+Math.floor(e()*3);for(let I=0;I<y;I++){let R=x.addInstance(m[Math.floor(e()*3)]);yn.setFromAxisAngle(Un.set(0,1,0),-A+(I%2?Math.PI:0)+(e()-.5)*.05),Qe.compose(Un.set(S,Mi(S,_)+I*1.47,_),yn,zi.set(1,1,1)),x.setMatrixAt(R,Qe)}this.spots.push({x:S,z:_,r:2.6})}r(x)}{let u=Math.round(Nn*wa/3),f=new ie(new Ne(.06,.07,2.5,6).translate(0,1.25,0),new ue({color:"#5b6066",flatShading:!0}),u),p=new ie(new Ne(.035,.035,1,6).rotateZ(Math.PI/2),f.material,u),x=new ie(new _i(1,1).translate(0,.5,0),new ue({color:"#7a8086",map:PS(),alphaTest:.4,side:Ze}),u);for(let m=0;m<u;m++){let[g,M]=Ps(m/u*Nn,wa),[v,b]=Ps((m+1)/u*Nn,wa),A=Math.hypot(v-g,b-M),S=Math.atan2(-(b-M),v-g);yn.identity(),Qe.compose(Un.set(g,0,M),yn,zi.set(1,1,1)),f.setMatrixAt(m,Qe),yn.setFromAxisAngle(zi.set(0,1,0),S),Qe.compose(Un.set((g+v)/2,2.4,(M+b)/2),yn,zi.set(A,1,1)),p.setMatrixAt(m,Qe),Qe.compose(Un.set((g+v)/2,.05,(M+b)/2),yn,zi.set(A,2.3,1)),x.setMatrixAt(m,Qe)}f.castShadow=!0;for(let m of[f,p,x])m.computeBoundingSphere(),r(m)}{let u=[];for(let x=0;u.length<22&&x<600;x++){let m=e()*Nn,g=3.4+e()*3.6,M=wa+1.5+g+e()*24,[v,b]=Ps(m,M);this.spots.some(A=>(A.x-v)**2+(A.z-b)**2<(A.r+g*1.9)**2)||u.some(A=>(A.x-v)**2+(A.z-b)**2<((A.s+g)*1.5)**2)||u.push({x:v,z:b,s:g,a:m,seed:1201+x})}let f=Array.from({length:Kf},()=>[]);for(let x of u){let m=Rm(x.s,x.seed);yn.setFromAxisAngle(Un.set(0,1,0),e()*Nn),Qe.compose(Un.set(x.x,Mi(x.x,x.z)-.25*x.s,x.z),yn,zi.set(1,1,1)),m.applyMatrix4(Qe);let g=Math.floor((x.a%Nn+Nn)%Nn/(Nn/Kf))%Kf;f[g].push(m),this.spots.push({x:x.x,z:x.z,r:x.s*1.9})}this.green={value:0};let p=RS(this.green);for(let x of f){if(!x.length)continue;let m=new zt(CS(x),p);for(let g of x)g.dispose();m.castShadow=!0,m.receiveShadow=!0,r(m)}}this.vines=a,this.vineMesh=new ie(new He(.2,0).scale(1,.75,1),new ue({flatShading:!0}),a.length),a.forEach((u,f)=>this.vineMesh.setColorAt(f,$m.set(qm[Math.floor(u.rot*7)%qm.length]))),this.vineMesh.frustumCulled=!1,this.vineG=-1,this.setVines(0),r(this.vineMesh)}setVines(t){if(Math.abs(t-this.vineG)<.004)return;this.vineG=t;let e=this.vineMesh;this.vines.forEach((n,i)=>{let r=Math.min(1,Math.max(0,(t*1.2-n.h)*5)),o=r<=0?0:Gn(r)*n.s;yn.setFromAxisAngle(Un.set(0,1,0),n.rot),Qe.compose(Un.set(n.x,n.y,n.z),yn,zi.set(o,o,o)),e.setMatrixAt(i,Qe)}),e.instanceMatrix.needsUpdate=!0,e.visible=t>0}clearOf(t,e,n){for(let i of this.spots)if((i.x-t)**2+(i.z-e)**2<(i.r+n)**2)return!1;return!0}update(t,e=0){this.t+=t;let n=this.t;this.smokeOn=1-We(.6,.92,e),this.smoke.visible=this.smokeOn>.002,this.green.value=We(.5,.95,e),this.setVines(We(.55,.97,e));for(let c of this.cranes)c.top.rotation.y=c.rot+.42*Math.sin(n*.13+c.ph),c.mag.rotation.x=.07*Math.sin(n*1.05+c.ph),c.mag.rotation.z=.05*Math.sin(n*.83+c.ph*2);let[i,r,o,a]=ih.belt;for(let c=0;c<this.bitU.length;c++){let h=this.bitU[c]+t*.07;h>=1&&(h-=1),this.bitU[c]=h,yn.setFromAxisAngle(Un.set(0,1,0),c*1.3);let d=h>.95?(1-h)*20:h<.03?h*33:1;Qe.compose(Un.set(i+(o-i)*h,r+(a-r)*h+.09,(c%3-1)*.3),yn,zi.set(d,d,d)),this.bits.setMatrixAt(c,Qe)}this.bits.instanceMatrix.needsUpdate=!0;let l=0;for(let c of this.puffs){c.age+=t,c.age>6&&(c.age-=6);let h=c.age/6,d=(.8+h*3.2)*this.smokeOn*(h<.08?h/.08:h>.8?(1-h)/.2:1);Ym.set(c.rot,c.rot*2+h,0),yn.setFromEuler(Ym),Qe.compose(Un.set(c.s.x+h*7+(c.j-.5)*1.5*h,c.s.y+h*9,c.s.z+h*2.5),yn,zi.set(d,d*.8,d)),this.smoke.setMatrixAt(l++,Qe)}this.smoke.instanceMatrix.needsUpdate=!0}};var IS=Math.PI*2,LS=1;function Jf(s){let t=[];for(let e=1;e<jt.length;e++){let n=Wc[e]||0,i=.55+e*1.3+s*.4,r=jt[e].r0;for(let o=0;o<n;o++){let a=i+o/n*IS;t.push({zone:e,x:Math.cos(a)*r,z:Math.sin(a)*r})}}return t}var Zm=new Ht,fh=new le,Km=new be(0,0,0,"YXZ"),Is=new D,Jm=new D,dh=class{constructor(t){this.G=t,this.list=Jf(t.site).map(i=>({...i,yaw:Math.atan2(-i.x,-i.z),open:!1,k:0,wait:0,kick:0}));let e=Math.max(1,this.list.length);this.mesh=new ie(Bm(),t.mats.std,e),this.mesh.instanceMatrix.setUsage(Oe),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=0;let n=new li(Dn-.22,Dn,48).rotateX(-Math.PI/2);this.rings=new ie(n,new ue({color:"#f2c230"}),e),this.rings.instanceMatrix.setUsage(Oe),this.rings.receiveShadow=!0,this.rings.frustumCulled=!1,this.rings.count=0,t.scene.add(this.mesh,this.rings),this.sfxT=0,this.dirty=!0}open(t,e,n=null){let i=0;for(let r of this.list)r.zone>t||r.open||(r.open=!0,r.k=e?1:0,r.wait=e?0:r===n?.62:.9+i++*.2);this.dirty=!0}near(t,e){for(let n of this.list)if(n.open&&n.k>.5&&(n.x-t)**2+(n.z-e)**2<Dn*Dn)return n;return null}pushOut(t,e){for(let n of this.list)n.open&&n.k>0&&ki(t,n.x,n.z,LS,e)}nearestUnload(t,e,n,i=8.7,r=Dn){let o=null,a=Math.hypot(t-Ln.x,e-Ln.z)-i;n.x=Ln.x,n.z=Ln.z;for(let l of this.list){if(!l.open||l.k<=.5)continue;let c=Math.hypot(t-l.x,e-l.z)-r;c<a&&(a=c,o=l,n.x=l.x,n.z=l.z)}return o}mouth(t,e){return e.set(t.x+sh[0],sh[1],t.z+sh[2])}muzzle(t,e){let n=Math.sin(t.yaw),i=Math.cos(t.yaw);return e.set(t.x+n*rh[2],rh[1],t.z+i*rh[2])}fired(t){let e=this.G;if(t.kick=1,this.muzzle(t,Is),Math.random()<.35&&e.fx.dust(Is.x,Is.y,Is.z,1,.5),this.sfxT<=0){this.sfxT=.22;let n=e.player;(n.x-t.x)**2+(n.z-t.z)**2<400&&e.sfx.launch()}}update(t){let e=this.G;this.sfxT-=t;let n=0;for(let i of this.list)i.open&&(n++,i.wait>0?(i.wait-=t,i.wait<=0&&(e.fx.dust(i.x,.3,i.z,12,1.4),e.fx.ring(i.x,i.z,Dn+.8,"#f2c230",.5),e.sfx.thud(.7)),this.dirty=!0):i.k<1&&(i.k=Math.min(1,i.k+t*2.2),this.dirty=!0),i.kick>0&&(i.kick=Math.max(0,i.kick-t*7),this.dirty=!0));if(this.dirty){this.dirty=!1;for(let i=0;i<n;i++){let r=this.list[i],o=r.wait>0?1e-4:Math.max(1e-4,Gn(r.k)),a=r.kick;Km.set(-.06*a,r.yaw,0),fh.setFromEuler(Km),Is.set(r.x,0,r.z),this.mesh.setMatrixAt(i,Zm.compose(Is,fh,Jm.set(o*(1+.04*a),o*(1-.07*a),o*(1+.04*a)))),fh.identity(),Is.y=.05;let l=r.wait>0?1e-4:Math.min(1,r.k*1.4);this.rings.setMatrixAt(i,Zm.compose(Is,fh,Jm.set(l,1,l)))}this.mesh.count=n,this.rings.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.rings.instanceMatrix.needsUpdate=!0}}};var bi=1600,no=0,jm=1,jf=["#9a5434","#8a949e","#4a4f57","#b5483a","#4a73a3","#4e9a8f","#d1a03a","#d8cfb8"],Ea=jf.map(s=>new lt(s));function mh(s){let t=new lt(s),e=0,n=1/0;return Ea.forEach((i,r)=>{let o=(i.r-t.r)**2+(i.g-t.g)**2+(i.b-t.b)**2;o<n&&(n=o,e=r)}),e}var Qm=new Ht().makeScale(0,0,0),tg=new Ht,eg=new le,ng=new be,DS=new D,NS=new D,An={x:0,z:0},ph=class{constructor(t){this.G=t;let e=()=>new Float32Array(bi);this.px=e(),this.py=e(),this.pz=e(),this.vx=e(),this.vy=e(),this.vz=e(),this.rx=e(),this.ry=e(),this.rz=e(),this.wx=e(),this.wy=e(),this.wz=e(),this.sx=e(),this.sy=e(),this.sz=e(),this.gy=e(),this.at=e(),this.alive=new Uint8Array(bi),this.state=new Uint8Array(bi),this.rest=new Uint8Array(bi),this.col=new Uint8Array(bi),this.tgt=new Int8Array(bi),this.res=new Int8Array(bi).fill(-1),this.uid=new Uint32Array(bi),this.serial=0,this.freeList=[];for(let r=bi-1;r>=0;r--)this.freeList.push(r);this.backlog=[],this.hi=0,this.count=0;let n=new He(.17,0),i=new ue({flatShading:!0});this.mesh=new ie(n,i,bi),this.mesh.instanceMatrix.setUsage(Oe);for(let r=0;r<bi;r++)this.mesh.setMatrixAt(r,Qm),this.mesh.setColorAt(r,Ea[0]);this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,t.scene.add(this.mesh),this.colorDirty=!1}spawn(t,e,n,i,r,o,a){if(!this.freeList.length)return this.backlog.push([t,e,n,i,r,o,a]),-1;let l=this.freeList.pop(),c=Math.random;this.alive[l]=1,this.uid[l]=++this.serial,this.state[l]=no,this.rest[l]=0,this.res[l]=-1,this.at[l]=0,this.px[l]=t,this.py[l]=e,this.pz[l]=n,this.vx[l]=i,this.vy[l]=r,this.vz[l]=o;let h=.8+c()*.5;return this.sx[l]=h*(.8+c()*.5),this.sy[l]=h*(.5+c()*.35),this.sz[l]=h*(.8+c()*.5),this.gy[l]=.17*this.sy[l]*.75,this.rx[l]=c()*6.28,this.ry[l]=c()*6.28,this.rz[l]=c()*6.28,this.wx[l]=(c()-.5)*14,this.wy[l]=(c()-.5)*14,this.wz[l]=(c()-.5)*14,this.col[l]=a,this.mesh.setColorAt(l,Ea[a]),this.colorDirty=!0,l>=this.hi&&(this.hi=l+1),this.count++,this.writeMatrix(l),l}burst(t,e,n){let i=Math.random,r=t.h*t.mesh.scale.y;for(let o=0;o<e;o++){let a=(i()*2-1)*t.half,l=i()*Math.PI*2,c=Math.cos(l),h=Math.sin(l),d=t.x+t.ux*a+c*t.r*.8,u=t.z+t.uz*a+h*t.r*.8,f=Math.max(.3,t.y+r*(.35+i()*.5)),p=n?2.4+i()*3.2:1.6+i()*2.4,x=(n?4.5:4)+i()*3,m=i()<.5?t.paint:Math.floor(i()*Ea.length);this.spawn(d,f,u,c*p,x,h*p,m)}}kill(t){for(this.alive[t]=0,this.state[t]=no,this.rest[t]=0,this.res[t]=-1,this.mesh.setMatrixAt(t,Qm),this.freeList.push(t),this.count--;this.hi>0&&!this.alive[this.hi-1];)this.hi--}absorb(t){var n;let e=this.tgt[t];this.kill(t),e<0?this.G.player.receive():(n=this.G.drones.list[e])==null||n.receive()}grab(t,e){this.state[t]=jm,this.tgt[t]=e,this.at[t]=0,this.rest[t]=0,this.res[t]=-1}isFree(t){return this.alive[t]===1&&this.state[t]===no}nearestFree(t,e,n,i){let r=-1,o=n*n;for(let a=0;a<this.hi;a++){if(!this.alive[a]||this.state[a]!==no||i!==-2&&this.res[a]!==-1&&this.res[a]!==i)continue;let l=this.px[a]-t,c=this.pz[a]-e,h=l*l+c*c;h<o&&(o=h,r=a)}return r}knock(t,e,n,i){for(let r=0;r<this.hi;r++){if(!this.alive[r]||this.state[r]!==no)continue;let o=this.px[r]-t,a=this.pz[r]-e,l=Math.hypot(o,a);if(l>=n)continue;let c=(1-l/n)*i,h=l>.01?o/l:Math.random()-.5,d=l>.01?a/l:Math.random()-.5;this.vx[r]+=h*c,this.vz[r]+=d*c,this.vy[r]=Math.max(this.vy[r],2.5+c*.5),this.rest[r]=0}}writeMatrix(t){ng.set(this.rx[t],this.ry[t],this.rz[t]),eg.setFromEuler(ng),tg.compose(DS.set(this.px[t],this.py[t],this.pz[t]),eg,NS.set(this.sx[t],this.sy[t],this.sz[t])),this.mesh.setMatrixAt(t,tg)}settle(t){var i;An.x=this.px[t],An.z=this.pz[t],this.G.junk.pushOut(An.x,An.z,.2,An),ki(An,Ln.x,Ln.z,Ln.r,.2),this.G.base.pushOut(An,.2),(i=this.G.projects)==null||i.pushOut(An,.2);let e=this.G.world.limitR-.45,n=Math.hypot(An.x,An.z);n>e&&(An.x*=e/n,An.z*=e/n),this.px[t]=An.x,this.pz[t]=An.z,this.py[t]=this.gy[t]+this.G.rubble.heightAt(An.x,An.z),this.writeMatrix(t)}integrate(t,e,n,i){this.vy[t]-=24*e,this.px[t]+=this.vx[t]*e,this.py[t]+=this.vy[t]*e,this.pz[t]+=this.vz[t]*e,this.rx[t]+=this.wx[t]*e,this.ry[t]+=this.wy[t]*e,this.rz[t]+=this.wz[t]*e;let r=this.gy[t]+this.G.rubble.heightAt(this.px[t],this.pz[t]);if(this.py[t]<=r)if(this.py[t]=r,this.vy[t]<-2.5)this.vy[t]*=-.32,this.vx[t]*=.7,this.vz[t]*=.7,this.wx[t]*=.6,this.wy[t]*=.6,this.wz[t]*=.6;else{this.vy[t]=0;let a=Math.exp(-9*e);if(this.vx[t]*=a,this.vz[t]*=a,this.wx[t]*=a,this.wy[t]*=a,this.wz[t]*=a,this.vx[t]*this.vx[t]+this.vz[t]*this.vz[t]<.03){this.rest[t]=1,this.settle(t);return}}let o=this.px[t]*this.px[t]+this.pz[t]*this.pz[t];if(o>i){let a=Math.sqrt(o),l=this.px[t]/a,c=this.pz[t]/a;this.px[t]=l*n,this.pz[t]=c*n;let h=this.vx[t]*l+this.vz[t]*c;h>0&&(this.vx[t]-=1.5*h*l,this.vz[t]-=1.5*h*c)}this.writeMatrix(t)}update(t){let e=this.G,n=e.player;for(;this.backlog.length&&this.freeList.length;)this.spawn(...this.backlog.pop());let i=e.world.limitR-.45,r=i*i,o=n.magnet*n.magnet,a=4*o,l=n.capacity-n.carried-n.incoming,c=!1,h=0,d=!1;for(let u=0;u<this.hi;u++){if(!this.alive[u])continue;if(this.state[u]===jm){let m=this.tgt[u],g,M,v;if(m<0)g=n.backX,M=n.backY,v=n.backZ,h++,Math.random()<t*9&&e.fx.magnetSpark(this.px[u],this.py[u],this.pz[u]);else{let R=e.drones.list[m];g=R.x,M=R.y-.3,v=R.z}let b=this.at[u]+=t,A=1-Math.exp(-(6+b*26)*t),S=Math.max(0,1-b*3)*1.2;this.px[u]+=(g-this.px[u])*A,this.py[u]+=(M+S-this.py[u])*A,this.pz[u]+=(v-this.pz[u])*A,this.rx[u]+=9*t,this.ry[u]+=7*t;let _=g-this.px[u],y=M-this.py[u],I=v-this.pz[u];if(_*_+y*y+I*I<.12||b>.85){this.absorb(u),c=!0;continue}this.writeMatrix(u),c=!0;continue}this.rest[u]||(this.integrate(u,t,i,r),c=!0);let f=this.px[u]-n.x,p=this.pz[u]-n.z,x=f*f+p*p;x<a&&(d=!0),l>0&&x<o&&(this.grab(u,-1),n.incoming++,l--,c=!0)}n.pulling=h,n.scrapNear=d,this.mesh.count=this.hi,c&&(this.mesh.instanceMatrix.needsUpdate=!0),this.colorDirty&&(this.mesh.instanceColor.needsUpdate=!0,this.colorDirty=!1)}serialize(){let t=[];for(let e=0;e<this.hi;e++)!this.alive[e]||this.state[e]!==no||t.push(Math.round(this.px[e]*10)/10,Math.round(this.pz[e]*10)/10,this.col[e]);for(let e of this.backlog)t.push(Math.round(e[0]*10)/10,Math.round(e[2]*10)/10,e[6]);return t}restore(t){if(Array.isArray(t)){for(let e=0;e+2<t.length;e+=3){let n=Number(t[e]),i=Number(t[e+1]),r=Number(t[e+2]);if(!Number.isFinite(n)||!Number.isFinite(i))continue;let o=this.spawn(n,.2,i,0,0,0,r>=0&&r<Ea.length?r|0:0);o>=0&&(this.wx[o]=this.wy[o]=this.wz[o]=0,this.rest[o]=1,this.settle(o))}this.mesh.count=this.hi,this.mesh.instanceMatrix.needsUpdate=!0}}};var Qf=24,US=1.55,kS=1.55,OS=new lt("#24190f"),FS=new lt("#fff1c1"),zS=new lt("#7fb4e0"),BS=1.6,ig=new le,sg=new le,HS=new D,GS=new be;function ag(s,t){let e=0;for(let i of t)e+=i[i.length-1];let n=s()*e;for(let i of t)if(n-=i[i.length-1],n<=0)return i;return t[t.length-1]}var rg=(s,t)=>ag(s,t)[0];function Aa(s,t,e){let n=(t-s.x)*s.ux+(e-s.z)*s.uz;return n=oe(n,-s.half,s.half),Math.hypot(t-(s.x+s.ux*n),e-(s.z+s.uz*n))}function Ta(s,t){let e=1/0,n=s.half>0?6:0;for(let i=0;i<=n;i++){let r=n?-s.half+2*s.half*i/n:0,o=Aa(t,s.x+s.ux*r,s.z+s.uz*r);o<e&&(e=o)}return e}function VS(s,t){for(let e of[-1,1])if(Aa(t,s.x+s.ux*s.half*e,s.z+s.uz*s.half*e)+s.r>t.r+.1)return!1;return!0}function og(s,t){let e=-(s.x*s.ux+s.z*s.uz);e=oe(e,-s.half,s.half);let n=Math.hypot(s.x+s.ux*e,s.z+s.uz*e),i=Math.max(Math.hypot(s.x-s.ux*s.half,s.z-s.uz*s.half),Math.hypot(s.x+s.ux*s.half,s.z+s.uz*s.half));return n-s.r>=t.r0+.9&&i+s.r<=t.r1-.9}var gh={x:0,z:0,ux:0,uz:1,half:0},lg=4,cg=64,io=2*cg/lg,Ls=s=>Math.min(io-1,Math.max(0,Math.floor((s+cg)/lg))),xh=class{constructor(t){this.G=t,this.list=[],this.safes=[],this.booms=[],this.blasting=!1,this.hot=null,this.glintT=0,this.nearestDist=1/0;let e=t.site-1;this.hpMul=pn.hp**e,this.scrapMul=pn.scrap**e,this.wave=null,this.stuckT=0,this.relays=Jf(t.site),this.towers=[],this.tall=[],this.cells=Array.from({length:io*io},()=>[]),this.stamp=0,this.bufs=Array.from({length:8},()=>[]),this.bufI=0;let n=je(20261207+e*pn.seed);jt.forEach((i,r)=>{let o=[];for(let u=0;u<i.clusters;u++){let f=n()*Math.PI*2,p=i.r0+3+n()*(i.r1-i.r0-6);o.push([Math.cos(f)*p,Math.sin(f)*p])}this.placeTower(r,n);for(let[u,f]of i.tall||[])for(let p=0;p<f;p++)this.placeTall(u,r,n);let a=[];i.safe&&a.push(["safe"]);for(let u=0;u<i.fuel;u++)a.push(["fuel"]);let l=null,c=0,h=0,d=0;for(;h<i.count&&d<i.count*300;){if(d++,!l){if(a.length)l=a.shift();else if(i.rows&&n()<i.rowChance){let[x,m,g,M]=ag(n,i.rows);l={row:x,n:m+Math.floor(n()*(g-m+1)),tall:M}}else l=n()<i.piles?rg(n,i.recipes):[rg(n,i.mix)];c=0}let u,f;if(n()<.72){let x=o[Math.floor(n()*o.length)],m=n()*Math.PI*2,g=Math.sqrt(n())*6;u=x[0]+Math.cos(m)*g,f=x[1]+Math.sin(m)*g}else{let x=n()*Math.PI*2,m=Math.sqrt(i.r0*i.r0+n()*(i.r1*i.r1-i.r0*i.r0));u=Math.cos(x)*m,f=Math.sin(x)*m}if(l.row){if(!this.makeRow(l,u,f,r,n)){++c>80&&(l=null);continue}l=null,h++;continue}let p=this.makePile(l,u,f,r,n);if(!p){++c>80&&(l=null);continue}this.addPile(p,r),l=null,h++}}),this.totalScrap=this.list.reduce((i,r)=>i+r.scrap,0),this.buildBatches()}buildBatches(){let t=this.G,e=this.list.length,n=new Map,i=0,r=0;for(let a of this.list){let l=a.mesh.geometry;if(n.has(l))continue;let c=t.junkOutlines[a.type][a.variant];n.set(l,c),i+=l.attributes.position.count,r+=c.attributes.position.count}let o=(a,l,c)=>{let h=new yi(e,l,0,a);return h.frustumCulled=!1,h.castShadow=c,h.receiveShadow=c,h.ids=new Map,t.scene.add(h),h};this.openB=o(t.mats.std,i,!0),this.shutB=o(t.mats.locked,i,!0),this.rimB=o(t.mats.rim,r,!1);for(let[a,l]of n)this.openB.ids.set(a,this.openB.addGeometry(a)),this.shutB.ids.set(a,this.shutB.addGeometry(a)),this.rimB.ids.set(a,this.rimB.addGeometry(l));for(let a of this.list)a.ri=this.rimB.addInstance(this.rimB.ids.get(a.mesh.geometry)),this.setMat(a),this.sync(a)}sync(t){let e=t.mesh;e.updateMatrix(),t.bin.setMatrixAt(t.bi,e.matrix),this.rimB.setMatrixAt(t.ri,e.matrix)}unlist(t){t.removed=!0,this.gridRemove(t),t.bin.deleteInstance(t.bi),t.bin=null,this.rimB.deleteInstance(t.ri),t.solo&&this.G.scene.remove(t.mesh),t.solo=!1}gridAdd(t){let e=Math.abs(t.ux)*t.half+t.r,n=Math.abs(t.uz)*t.half+t.r;t.cells=[];for(let i=Ls(t.z-n),r=Ls(t.z+n);i<=r;i++)for(let o=Ls(t.x-e),a=Ls(t.x+e);o<=a;o++)this.cells[i*io+o].push(t),t.cells.push(i*io+o)}gridRemove(t){if(t.cells){for(let e of t.cells){let n=this.cells[e],i=n.indexOf(t);i>=0&&(n[i]=n[n.length-1],n.pop())}t.cells=null}}gather(t,e,n){let i=++this.stamp;this.bufI=this.bufI+1&7;let r=this.bufs[this.bufI];r.length=0;for(let o=Ls(e-n),a=Ls(e+n);o<=a;o++)for(let l=Ls(t-n),c=Ls(t+n);l<=c;l++)for(let h of this.cells[o*io+l])h.qs!==i&&(h.qs=i,r.push(h));return r}spotIn(t,e){let n=jt[t],i=e()*Math.PI*2,r=n.r0+3+e()*(n.r1-n.r0-6);return[Math.cos(i)*r,Math.sin(i)*r]}placeTower(t,e){let n=j0[t];if(n)for(let i=0;i<300;i++){let[r,o]=this.spotIn(t,e),a=this.makePile(n.stack,r,o,t,e,null,null,Df);if(!a||a.length<n.stack.length)continue;this.addPile(a,t);let l={zone:t,name:n.name,bolts:Math.round(n.bolts*this.scrapMul),x:a[0].x,z:a[0].z,paid:!1};for(let h of a)h.tower=l;this.towers.push(l),this.tall.push(a);let c=a[0];for(let h=0;h<16;h++){let d=e()*Math.PI*2,u=c.r+c.half+.97,f=this.makePile(["fuel"],c.x+Math.cos(d)*u,c.z+Math.sin(d)*u,t,e);if(f){this.addPile(f,t);break}}return}}placeTall(t,e,n){for(let i=0;i<150;i++){let[r,o]=this.spotIn(e,n),a=this.makePile(t,r,o,e,n,null,null,Df);if(!(!a||a.length<4)){this.addPile(a,e),this.tall.push(a);return}}}makeRow(t,e,n,i,r){let o=Math.atan2(n,e)+Math.PI/2+(r()-.5)*.6,a=Math.cos(o),l=Math.sin(o),c=2*sr[t.row].r+.1,h=Math.atan2(-a,-l),d=new Set,u=0;for(let f=0;f<t.n;f++){let p=1+Math.floor(r()*t.tall),x=this.makePile(Array(p).fill(t.row),e+a*c*f,n+l*c*f,i,r,h+(r()-.5)*.16,d);if(!x)break;this.addPile(x,i);for(let m of x)d.add(m);u++}return u}makePile(t,e,n,i,r,o=null,a=null,l=nm){let c=this.G.junkGeos,h=[],d=0;for(let u=0;u<t.length;u++){let f=t[u],p=sr[f],x=h[u-1],m=u<t.length-1&&p.bare!==void 0?p.bare:Math.floor(r()*3),g={type:f,def:p,zone:i,variant:m,x:e,z:n,rot:o??r()*Math.PI*2,ux:1,uz:0,half:p.half,r:p.r,y:d,tz:0};if(g.ux=Math.cos(g.rot),g.uz=-Math.sin(g.rot),x){let M=!1;for(let v=0;v<8&&!M;v++){let b=v===7;if(g.half>0&&x.half>0){let _=f==="container"&&x.type==="container"?.06:.1;g.rot=x.rot+(r()<.5?0:Math.PI)+(b?0:(r()-.5)*2*_)}else b||(g.rot=r()*Math.PI*2);g.ux=Math.cos(g.rot),g.uz=-Math.sin(g.rot);let A=b?0:(r()-.5)*1.2*x.half,S=b?0:(r()-.5)*.12;g.x=x.x+x.ux*A-x.uz*S,g.z=x.z+x.uz*A+x.ux*S,M=VS(g,x)}if(!M)break;g.tz=(r()-.5)*.08}if(g.h=c[f][m].boundingBox.max.y,g.deck=p.deck??g.h,u>0&&d+g.h>l)break;h.push(g),d+=g.deck}for(let u of h){if(!og(u,jt[i]))return null;for(let f of this.relays)if(Aa(u,f.x,f.z)<u.r+Dn+1.2)return null;for(let f of this.gather(u.x,u.z,u.half+u.r+Lf+.1)){let p=u.half>=f.half?Ta(u,f):Ta(f,u),x=a&&a.has(f)?.06:u.def.armor&&f.def.armor?Lf:.45;if(p<u.r+f.r+x)return null}}return h}addPile(t,e){let n=this.G,i=jt[e];t.forEach((r,o)=>{let a=new zt(n.junkGeos[r.type][r.variant],n.mats.std);a.position.set(r.x,r.y,r.z),a.rotation.set(0,r.rot,r.tz),a.castShadow=!0,a.receiveShadow=!0;let l=r.def.safe?i.safe:null,c=r.def.boom?1:i.each??1,h=(l?l.hp:r.def.hp*Q0[e]*c)*this.hpMul,d=Math.max(1,Math.round((l?l.scrap:r.def.scrap*$r[e]*c)*this.scrapMul)),u=r.def.armor||0;Object.assign(r,{id:this.list.length,mesh:a,bin:null,bi:-1,ri:-1,solo:!1,hp:h,maxHp:h,scrap:d,armor:u,locked:u>n.levels.hard,bolts:Math.round(l?l.bolts*this.hpMul:d*tm[e]),safe:!!l,emitted:0,alive:!0,removed:!1,punch:0,flash:0,dying:0,crushY:1,paint:mh(nh[r.type][r.variant]),pile:t.length>1?t:null,k:o,sup:o>0?t[o-1]:null,vy:0,falling:!1,fall0:0,ghost:!1}),l&&this.safes.push(r),this.list.push(r),this.gridAdd(r)})}surfaceDist(t,e,n){return Aa(t,e,n)-t.r}closest(t,e,n,i){let r=(e-t.x)*t.ux+(n-t.z)*t.uz;return r=oe(r,-t.half,t.half),i.x=t.x+t.ux*r,i.z=t.z+t.uz*r,i}pushOut(t,e,n,i){let r=t,o=e;for(let a of this.gather(t,e,n+.05)){if(!a.alive||a.sup||a.tumble)continue;let l=a.half+a.r+n,c=r-a.x,h=o-a.z;if(c>l||c<-l||h>l||h<-l)continue;let d=c*a.ux+h*a.uz;d=oe(d,-a.half,a.half);let u=a.x+a.ux*d,f=a.z+a.uz*d,p=r-u,x=o-f,m=a.r+n,g=p*p+x*x;if(g<m*m){let M=Math.sqrt(g);M<1e-5?(p=-a.uz,x=a.ux):(p/=M,x/=M),r=u+p*m,o=f+x*m}}return i.x=r,i.z=o,i}onGround(t){return t.alive&&!t.sup&&!t.falling}small(t){return t.def.hp<=4&&!t.safe}nearestTarget(t,e,n,i){let r=null,o=n;for(let a of this.gather(t,e,n)){if(a.zone>i||a.locked||!this.onGround(a))continue;let l=t-a.x,c=e-a.z,h=a.half+a.r+n;if(l>h||l<-h||c>h||c<-h)continue;let d=this.surfaceDist(a,t,e);d<o&&(o=d,r=a)}return r}nearestSmall(t,e,n,i){let r=null,o=n;for(let a of this.gather(t,e,n)){if(a.zone>i||a.locked||a.prey||!this.onGround(a)||!this.small(a)||Math.abs(a.x-t)>n+1||Math.abs(a.z-e)>n+1)continue;let l=this.surfaceDist(a,t,e);l<o&&(o=l,r=a)}return r}nearestEligible(t,e,n){let i=null,r=1/0;for(let o of this.list){if(o.zone>n||o.locked||!this.onGround(o))continue;let a=this.surfaceDist(o,t,e);a<r&&(r=a,i=o)}return this.nearestDist=r,i}forWithin(t,e,n,i,r,o=!1){let a=0;for(let l of this.gather(t,e,n))!l.alive||l.zone>i||o&&l.locked||this.surfaceDist(l,t,e)<=n&&(a++,r&&r(l));return a}forTouching(t,e,n,i,r){for(let o of this.gather(t,e,n)){if(o.zone>i||o.locked||!this.onGround(o))continue;let a=t-o.x,l=e-o.z,c=o.half+o.r+n;a>c||a<-c||l>c||l<-c||this.surfaceDist(o,t,e)<=n&&r(o)}}layoutKey(){let t=0;for(let e of this.list)for(let n of[e.type.length*31+e.type.charCodeAt(0),e.variant,Math.round(e.x*100),Math.round(e.z*100),e.k])t=Math.imul(t,31)+n>>>0;return`L3:${this.G.site}:${this.list.length}:${t.toString(36)}`}remaining(t=99){let e=0;for(let n of this.list)n.alive&&n.zone<=t&&e++;return e}pileTop(t){let e=t;if(t.pile)for(let n=t.k+1;n<t.pile.length;n++)t.pile[n].alive&&(e=t.pile[n]);return e.y+e.h*e.mesh.scale.y}crushOf(t){let e=t.def.crush??.55;return e+(1-e)*(t.hp/t.maxHp)}setMat(t){let e=this.G,n=t.zone<=e.unlockedZone,i=t.ghost||n&&t.flash>0,r=n?this.openB:this.shutB;r!==t.bin&&(t.bin&&t.bin.deleteInstance(t.bi),t.bin=r,t.bi=r.addInstance(r.ids.get(t.mesh.geometry)),t.mesh.updateMatrix(),r.setMatrixAt(t.bi,t.mesh.matrix)),r.setVisibleAt(t.bi,!i),i&&(t.mesh.material=t.ghost?e.mats.ghost:e.mats.flash),i!==t.solo&&(t.solo=i,i?e.scene.add(t.mesh):e.scene.remove(t.mesh)),this.rimB.setVisibleAt(t.ri,n&&!t.ghost),this.rimB.setColorAt(t.ri,t===this.hot?FS:t.locked?zS:OS)}harden(t,e){let n=this.G.player;this.wave={lv:t,r:0,x:n.x,z:n.z,sparks:0},this.G.ui.toast(e||`Hardness ${t}: ${Nf[t]} are breakable now!`,"big",3200),this.G.fx.ring(n.x,n.z,7,"#9fd0ff")}checkStuck(){let t=this.G;if(t.siteDone||t.levels.hard>=Nf.length-1||this.wave)return;let e=0;for(let r of this.list)if(!(!r.alive||r.zone>t.unlockedZone)){if(!r.locked&&this.onGround(r))return;r.locked&&e++}let n=t.player;if(!e||t.scrap.count>0||n.carried+n.incoming>0||t.base.heldScrap()>=10||t.drones.heldScrap()>0)return;let i=t.levels.hard+1;t.levels.hard=i,t.player.applyStats(),this.harden(i,`Only armour left: Hardness ${i} for free!`),t.sfx.buy(),t.ui.hud(!0),t.save()}nearestLocked(t,e,n,i){let r=null,o=n;for(let a of this.gather(t,e,n)){if(!a.alive||!a.locked||a.zone>i||Math.abs(a.x-t)>n+3||Math.abs(a.z-e)>n+3)continue;let l=this.surfaceDist(a,t,e);l<o&&(o=l,r=a)}return r}refreshMats(){for(let t of this.list)t.removed||this.setMat(t)}hit(t,e,n,i,r){var f;if(!t.alive)return!1;let o=this.G;t.hp-=e;let a=t.hp<=1e-4;a&&(t.hp=0);let l=a?t.scrap:Math.floor(t.scrap*(1-t.hp/t.maxHp)),c=l-t.emitted;c>0&&(t.emitted=l,o.scrap.burst(t,c,a)),t.punch=1,t.flash=.07,this.setMat(t),o.stats.hits++;let h=t.scrap>=20,d=t.x+(n-t.x)*.35,u=t.z+(i-t.z)*.35;if(o.fx.sparks(d,t.y+Math.min(t.h*.6,1.1),u,a?14:7),r||o.sfx.hit(h),t.pile)for(let p=t.k+1;p<t.pile.length;p++){let x=t.pile[p];x.alive&&(x.punch=Math.max(x.punch,.45))}return a?(t.alive=!1,t.dying=1e-4,o.stats.smashed++,(f=o.voice)==null||f.call(o,"hehe",.08),o.player.feed(h?3:this.small(t)?1:2),o.fx.dust(t.x,t.y+.3,t.z,h?14:7,h?1.5:.9),o.sfx.smash(h?1:0),o.fx.shake(h?.5:.22),h&&(o.hitstop=Math.max(o.hitstop,.06)),o.vibrate(h?30:14),t.def.boom&&this.booms.push({x:t.x,y:t.y,z:t.z,t:this.blasting?ss.delay:0}),t.bolts>0&&(t.safe?this.payout(t):this.drop(t)),t.pile&&this.checkCollapse(t,n,i)):(t.crushY=this.crushOf(t),r||o.vibrate(6)),a}explode(t){var n;let e=this.G;this.blasting=!0,this.forWithin(t.x,t.z,ss.r,e.unlockedZone,i=>{let r=Math.max(0,this.surfaceDist(i,t.x,t.z));this.hit(i,Math.max(5,.6*i.maxHp)*(1-.4*r/ss.r),t.x,t.z,!0)}),this.blasting=!1;for(let i of[...this.gather(t.x,t.z,ss.r)]){if(!i.alive||i.k!==0||!i.pile||i.zone>e.unlockedZone||this.surfaceDist(i,t.x,t.z)>ss.r)continue;let r=this.aliveAbove(i);(r>=2||i.tower&&r)&&(this.topple(i.pile,1,t.x,t.z),this.collapsed(i.tower,i.x,i.z,r))}e.scrap.knock(t.x,t.z,ss.r+1.5,6),(n=e.rubble)==null||n.blast(t.x,t.z,ss.r+.4,t.x,t.z),e.fx.explode(t.x,t.y+.5,t.z),e.fx.ring(t.x,t.z,ss.r+.6,"#ff9a3c"),e.fx.shake(.65),e.hitstop=Math.max(e.hitstop,.08),e.sfx.boom(),e.vibrate([30,40,30])}drop(t){let e=this.G;e.bolts+=t.bolts,e.stats.boltsEarned+=t.bolts,e.fx.float(`+${t.bolts}`,t.x,t.y+t.h+.4,t.z,"bolt"),t.bolts>=6&&e.fx.coins(t.x,t.y+.4,t.z,Math.min(16,t.bolts))}payout(t){var n;let e=this.G;e.bolts+=t.bolts,e.stats.boltsEarned+=t.bolts,e.fx.float(`+${t.bolts}`,t.x,t.y+t.h+.5,t.z,"big"),e.fx.coins(t.x,t.y+.5,t.z),e.sfx.coins(),(n=e.voice)==null||n.call(e,"wow"),e.ui.toast(`Safe cracked! +${t.bolts} bolts`,"gold"),e.save()}aliveAbove(t){let e=0;for(let n=t.k+1;n<t.pile.length;n++)t.pile[n].alive&&!t.pile[n].tumble&&e++;return e}checkCollapse(t,e,n){let i=this.aliveAbove(t);i<2&&!(t.tower&&i)||(this.topple(t.pile,t.k+1,e,n),this.collapsed(t.tower,t.x,t.z,i))}topple(t,e,n,i){let r=t[e-1],o=r.x-n,a=r.z-i,l=Math.hypot(o,a);if(l<.05){let h=Math.random()*Math.PI*2;o=Math.cos(h),a=Math.sin(h),l=1}o/=l,a/=l;let c=this.falls=(this.falls||0)+1;for(let h=e;h<t.length;h++){let d=t[h];if(d.pile=null,d.k=0,d.sup=null,!d.alive)continue;let u=h-e,f=(Math.random()-.5)*.6,p=o*Math.cos(f)-a*Math.sin(f),x=a*Math.cos(f)+o*Math.sin(f),m=Math.sqrt(2*Math.max(.3,d.y)/Qf),g=(.5+.85*d.y)/m*(.9+Math.random()*.2);d.tumble={vx:p*g,vz:x*g,vy:.3+Math.random()*.5,ax:x,az:-p,w:1.6+.45*u+Math.random()*.6,ang:0,y0:d.y},d.falling=!0,d.fall=c}t.length=e}collapsed(t,e,n,i){var l,c,h,d;let r=this.G,o=r.player,a=!!t||i>=4;(e-o.x)**2+(n-o.z)**2<625&&(r.slowmo=Math.max(r.slowmo,a?.55:.4),r.fx.shake(a?.9:.6),r.vibrate(a?[60,30,90,30,120]:[40,30,70])),r.sfx.crash(a?1.4:1,a?8:5),r.fx.dust(e,1.2,n,a?18:10,a?2.4:1.6),r.bot&&(r.bot.collapses=(r.bot.collapses||0)+1),t?(r.player.feed(r.player.feverNeed()/2),(l=r.voice)==null||l.call(r,"whoa")):(c=r.voice)==null||c.call(r,"whoa",.4),t&&!t.paid&&(t.paid=!0,r.bolts+=t.bolts,r.stats.boltsEarned+=t.bolts,r.fx.coins(e,1.5,n,40),r.fx.float(`+${t.bolts}`,e,3,n,"big"),r.sfx.coins(),r.ui.toast(`${t.name} toppled! +${t.bolts} bolts`,"gold",3e3),r.bot&&((d=(h=r.bot).markTower)==null||d.call(h,t)),r.save())}tumbleStep(t,e){let n=t.tumble;n.vy-=Qf*e,t.x+=n.vx*e,t.z+=n.vz*e,t.y+=n.vy*e,n.ang=Math.min(1.5,n.ang+n.w*e);let i=t.mesh;i.position.set(t.x,Math.max(0,t.y),t.z),ig.setFromAxisAngle(HS.set(n.ax,0,n.az),n.ang),sg.setFromEuler(GS.set(0,t.rot,t.tz)),i.quaternion.multiplyQuaternions(ig,sg),t.y<=0&&this.landTumble(t)}landTumble(t){var o;let e=this.G,n=t.tumble;if(t.tumble=null,t.y=0,!t.alive)return;let i=oe((t.r+t.half)/1.6,.25,1);e.fx.dust(t.x,.2,t.z,Math.round(6+10*i),.8+i),e.scrap.knock(t.x,t.z,t.r+t.half+1.5,2+3*i),e.sfx.thud(i),this.gridRemove(t),this.gridAdd(t),(o=e.rubble)==null||o.blast(t.x,t.z,t.r+t.half+.4,t.x,t.z);for(let a of this.gather(t.x,t.z,t.r+t.half+.6))a===t||!a.alive||a.locked||a.tumble||a.sup||a.def.boom||a.fall===t.fall||this.surfaceDist(a,t.x,t.z)<t.r+t.half+.5&&this.hit(a,Math.max(1,a.maxHp*.3),t.x,t.z,!0);let r=n.y0<=BS&&n.ang<1.1&&og(t,jt[t.zone])&&!this.overlaps(t);for(let a of this.relays)r&&Aa(t,a.x,a.z)<t.r+Dn&&(r=!1);if(!r){this.hit(t,t.hp+1,t.x,t.z,!0);return}this.hit(t,t.maxHp*Math.min(.5,.3*n.y0),t.x,t.z,!0)||(t.falling=!1,t.mesh.position.set(t.x,0,t.z),t.mesh.rotation.set(0,t.rot,t.tz),t.punch=1)}overlaps(t){for(let e of this.gather(t.x,t.z,t.r+t.half+.1)){if(e===t||!e.alive||e.sup||e.tumble)continue;if((t.half>=e.half?Ta(t,e):Ta(e,t))<t.r+e.r)return!0}return!1}clearance(t,e){let n=0;for(let i of this.tall){let r=i[0];if(!(Math.abs(r.x-t)>4||Math.abs(r.z-e)>4))for(let o of i)o.alive&&!o.tumble&&(n=Math.max(n,o.y+o.h))}return n?n+.9:0}towersPaid(){return this.towers.map(t=>t.paid?1:0)}applyTowers(t){Array.isArray(t)&&this.towers.forEach((e,n)=>e.paid=t[n]===1)}supportOf(t){for(let e=t.k-1;e>=0;e--)if(t.pile[e].alive)return t.pile[e];return null}stackStep(t,e){let n=t.y;t.sup&&!t.sup.alive&&(t.sup=this.supportOf(t),t.falling||(t.falling=!0,t.vy=0,t.fall0=t.y));let i=t.sup,r=i?i.y+i.deck*i.mesh.scale.y:0;return t.falling?(t.vy-=Qf*e,t.y+=t.vy*e,t.y<=r&&(t.y=r,t.vy=0,t.falling=!1,this.land(t,t.fall0-r))):t.y=r,t.mesh.position.y=t.y,t.y!==n}land(t,e){if(e<.12)return;let n=this.G,i=oe((t.r+t.half)/1.6,.25,1);n.fx.dust(t.x,t.y+.15,t.z,Math.round(5+9*i),.6+.9*i),t.punch=Math.max(t.punch,.8),!(e<.35)&&(n.sfx.thud(i),n.fx.shake(.12+.3*i),n.scrap.knock(t.x,t.z,t.r+t.half+1.2,2+2*i),n.vibrate(10+Math.round(14*i)),this.hit(t,t.maxHp*Math.min(.5,.3*e),t.x,t.z,!0))}settleAll(){for(let t of this.list)!t.alive||t.k===0||(t.sup=this.supportOf(t),t.y=t.sup?t.sup.y+t.sup.deck*t.sup.mesh.scale.y:0,t.falling=!1,t.vy=0,t.mesh.position.y=t.y);for(let t of this.list)t.removed||this.sync(t)}applyHp(t){if(Array.isArray(t)){for(let e of this.list){let n=t[e.id];if(typeof n!="number"||!(n>=0))continue;let i=Math.min(1,n);e.hp=i*e.maxHp,i<=0?(e.hp=0,e.alive=!1,e.emitted=e.scrap,this.unlist(e)):(e.emitted=Math.floor(e.scrap*(1-i)+1e-9),e.crushY=this.crushOf(e),e.mesh.scale.set(1,e.crushY,1))}this.settleAll()}}serializeHp(){return this.list.map(t=>t.hp>=t.maxHp?1:t.hp<=0?0:t.hp/t.maxHp)}updateGhosts(){let t=this.G.player,e=t.target&&t.target.alive?t.target:t.lastTarget&&t.lastTarget.alive?t.lastTarget:null;if(e!==this.hot){let n=this.hot;this.hot=e,n&&!n.removed&&this.setMat(n),e&&this.setMat(e)}for(let n of this.list){let i=!1;if(n.alive){let r=n.y+n.h*n.mesh.scale.y,o=n.half+n.r,a=n.z-t.z;if(r>US&&a>-o&&a<6+o&&Math.abs(n.x-t.x)<o+1){let l=(r-.9)/kS;gh.x=t.x,gh.z=t.z+l/2,gh.half=l/2,i=Ta(gh,n)<n.r+(n.ghost?.3:0)}}i!==n.ghost&&(n.ghost=i,n.removed||this.setMat(n))}}update(t){let e=this.G;this.stuckT+=t,this.stuckT>=2&&(this.stuckT=0,this.checkStuck());let n=this.wave;if(n){n.r+=t*32;for(let i of this.list)!i.locked||i.armor>n.lv||Math.hypot(i.x-n.x,i.z-n.z)>n.r||(i.locked=!1,i.punch=Math.max(i.punch,.7),i.removed||this.setMat(i),n.sparks++<24&&e.fx.glint(i.x,i.y+i.h*.8,i.z));n.r>140&&(this.wave=null)}if(this.booms.length){let i=this.booms;this.booms=[];for(let r of i)r.t-=t,r.t>0?this.booms.push(r):this.explode(r)}for(let i of this.list){if(i.removed)continue;let r=i.mesh;if(i.flash>0&&(i.flash-=t,i.flash<=0&&this.setMat(i)),i.dying>0){i.dying+=t;let a=i.dying/.2;if(a>=1)this.unlist(i);else{let l=1-a*a;r.scale.set(l*1.15,l*i.crushY*.6,l*1.15),r.rotation.y+=t*6,this.sync(i)}continue}let o=!1;if(i.tumble?(this.tumbleStep(i,t),o=!0):i.k>0&&(o=this.stackStep(i,t)),i.punch>0){i.punch=Math.max(0,i.punch-t*7);let a=i.punch;r.scale.set(1+.13*a,i.crushY*(1-.16*a),1+.13*a),i.tumble||(r.rotation.z=i.tz+Math.sin(a*18)*.05*a),o=!0}o&&this.sync(i)}if(this.glintT-=t,this.glintT<=0){this.glintT=.45;let i=e.player;for(let r of this.safes)!r.alive||Math.abs(r.x-i.x)>12||Math.abs(r.z-i.z)>14||Math.random()>.4||e.fx.glint(r.x+(Math.random()-.5)*.5,r.y+r.h*r.mesh.scale.y+.05,r.z+(Math.random()-.5)*.4)}}};var hg=Math.PI*2,Wn=64,hr=2,Ds=2*Wn/hr,cr=16,Ra=2*Wn/cr,ii=128,ug=48,WS=.42,XS=[1,1.05,1.1,1.16],qS=[[3,2.5,2.5,1.5,2,1,1.5,.6,.6,.6],[2,1.5,2.5,2,1.5,1.5,1.5,1.2,1,.8],[1.5,1,1.2,2.5,1,1,2,2,1.2,1.8],[1,.8,1,2,1,.8,2.2,2.2,2,2.2]],yh=As.map(s=>s.r),_h=As.map(s=>s.tier),YS=As.map(s=>s.pay),$S=new Ht,fg=new le,dg=new be,ZS=new D,KS=new D,td=new lt,Si={x:0,z:0},Ca=new D,JS=[[-1,-1],[1,-1],[1,1],[-1,1]],so=(s,t)=>{let e=Math.floor(s+Wn),n=Math.floor(t+Wn);return e<0||n<0||e>=ii||n>=ii?-1:n*ii+e},pg=(s,t)=>{let e=Math.min(Ds-1,Math.max(0,Math.floor((s+Wn)/hr)));return Math.min(Ds-1,Math.max(0,Math.floor((t+Wn)/hr)))*Ds+e};function jS(s,t){let e=0;for(let i of t)e+=i;let n=s()*e;for(let i=0;i<t.length;i++)if(n-=t[i],n<=0)return i;return t.length-1}var vh=class{constructor(t){this.G=t;let e=t.site-1;this.payMul=pn.scrap**e*Zr.pay,this.chipC=As.map(v=>v.paints.map(b=>new lt(b))),this.pal=As.map(v=>v.paints.map(b=>mh(b))),this.bank=0,this.fxN=0,this.crunched=0,this.texT=0,this.texDirty=!1,this.cnt=new Uint8Array(ii*ii);let n=je(20261207+e*pn.seed+515),i=t.junk,r=[],o=[],a=[],l=[],c=[],h=[],d=[],u=[],f=[],p=[],x=new Float32Array(ii*ii);jt.forEach((v,b)=>{let A=Math.PI*(v.r1*v.r1-v.r0*v.r0),S=Math.round(A*Zr.density[b]*1.9);for(let _=0;_<S;_++){let y=n()*hg,I=Math.sqrt(v.r0*v.r0+n()*(v.r1*v.r1-v.r0*v.r0));if(I<v.r0+.75||I>v.r1-.75)continue;let R=Math.cos(y)*I,L=Math.sin(y)*I,O=jS(n,qS[b]),Y=(.85+n()*.35)*XS[b],N=yh[O]*Y,H=!1,$=!1;for(let Pt of i.gather(R,L,1.3)){let J=i.surfaceDist(Pt,R,L);if(J<N*.55){H=!0;break}J<1.3&&($=!0)}if(H)continue;let G=!1;for(let Pt of i.relays)(Pt.x-R)**2+(Pt.z-L)**2<(Dn+.9)**2&&(G=!0);if(G)continue;let at=as(R*.09+13.1,L*.09-7.7),B=.22+.78*We(.25,.72,at);if($&&(B=Math.max(B,.9)),n()>B)continue;let K=so(R,L),Q=Math.min(.34,x[K]);x[K]+=As[O].h*.5*Y,this.cnt[K]<255&&this.cnt[K]++;let Et=Q>.03?.5:.08;r.push(R),o.push(L),a.push(Q),l.push(n()*hg),c.push((n()-.5)*Et),h.push((n()-.5)*Et),d.push(O),u.push(Math.floor(n()*3)),f.push(b),p.push(Y)}});let m=r.length;this.n=m,this.left=m,this.x=Float32Array.from(r),this.z=Float32Array.from(o),this.y=Float32Array.from(a),this.yaw=Float32Array.from(l),this.pit=Float32Array.from(c),this.rol=Float32Array.from(h),this.kind=Uint8Array.from(d),this.vari=Uint8Array.from(u),this.zone=Uint8Array.from(f),this.s=Float32Array.from(p),this.alive=new Uint8Array(m).fill(1),this.bid=new Int32Array(m),this.chunk=new Uint16Array(m),this.bright=new Float32Array(m);for(let v=0;v<m;v++)this.bright[v]=.86+n()*.22;this.cells=Array.from({length:Ds*Ds},()=>[]),this.cellOf=new Int32Array(m);for(let v=0;v<m;v++){let b=pg(this.x[v],this.z[v]);this.cellOf[v]=b,this.cells[b].push(v)}this.bufs=Array.from({length:4},()=>[]),this.bufI=0,this.texData=new Uint8Array(ii*ii);for(let v=0;v<ii*ii;v++)this.texData[v]=Math.min(255,this.cnt[v]*ug);this.tex=new ai(this.texData,ii,ii,Wr,wn),this.tex.magFilter=rn,this.tex.minFilter=rn,this.tex.needsUpdate=!0,t.world.setRubbleMap(this.tex);let g=Sm(),M=new Map;for(let v=0;v<m;v++){let b=Math.min(Ra-1,Math.floor((this.x[v]+Wn)/cr)),S=Math.min(Ra-1,Math.floor((this.z[v]+Wn)/cr))*Ra+b;M.has(S)||M.set(S,[]),M.get(S).push(v)}this.chunks=[],this.cx=[],this.cz=[];for(let[v,b]of M){let A=new Set(b.map(O=>this.kind[O]*3+this.vari[O])),S=0;for(let O of A)S+=g[Math.floor(O/3)][O%3].attributes.position.count;let _=new yi(b.length,S,0,t.mats.std);_.perObjectFrustumCulled=!1,_.sortObjects=!1,_.castShadow=!1,_.receiveShadow=!0;let y=(v%Ra+.5)*cr-Wn,I=(Math.floor(v/Ra)+.5)*cr-Wn;_.boundingSphere=new Pn(new D(y,.3,I),cr*.71+2);let R=new Map;for(let O of A)R.set(O,_.addGeometry(g[Math.floor(O/3)][O%3]));let L=this.chunks.length;for(let O of b)this.chunk[O]=L,this.bid[O]=_.addInstance(R.get(this.kind[O]*3+this.vari[O])),_.setMatrixAt(this.bid[O],this.matrixOf(O));this.chunks.push(_),this.cx.push(y),this.cz.push(I),t.scene.add(_)}this.refreshZones()}matrixOf(t){dg.set(this.pit[t],this.yaw[t],this.rol[t],"YXZ"),fg.setFromEuler(dg);let e=this.s[t];return $S.compose(ZS.set(this.x[t],this.y[t],this.z[t]),fg,KS.set(e,e,e))}refreshZones(){let t=this.G.unlockedZone;for(let e=0;e<this.n;e++){let n=this.bright[e];this.zone[e]<=t?td.setRGB(n,n,n):td.setRGB(n*.58,n*.58,n*.62),this.chunks[this.chunk[e]].setColorAt(this.bid[e],td)}}heightAt(t,e){let n=so(t,e);return n<0?0:Math.min(.3,this.cnt[n]*.055)}near(t,e,n){this.bufI=this.bufI+1&3;let i=this.bufs[this.bufI];i.length=0;let r=n+WS,o=Math.max(0,Math.floor((t-r+Wn)/hr)),a=Math.min(Ds-1,Math.floor((t+r+Wn)/hr)),l=Math.max(0,Math.floor((e-r+Wn)/hr)),c=Math.min(Ds-1,Math.floor((e+r+Wn)/hr));for(let h=l;h<=c;h++)for(let d=o;d<=a;d++)for(let u of this.cells[h*Ds+d])this.alive[u]&&i.push(u);return i}setTexel(t){this.texData[t]=Math.min(255,this.cnt[t]*ug),this.texDirty=!0}crush(t,e,n,i=1){if(!this.alive[t])return;let r=this.G;this.alive[t]=0,this.left--,this.chunks[this.chunk[t]].setVisibleAt(this.bid[t],!1);let o=this.x[t],a=this.z[t],l=this.y[t],c=so(o,a);c>=0&&this.cnt[c]>0&&(this.cnt[c]--,this.setTexel(c));let h=o-e,d=a-n,u=Math.hypot(h,d)||1;h/=u,d/=u;let f=this.kind[t],p=this.vari[t];for(this.fxN<24&&(this.fxN++,r.fx.chips(o,l+.12,a,this.chipC[f][p],3+_h[f]*2,h,d,i),_h[f]>=1&&Math.random()<.35&&r.fx.dust(o,l+.1,a,1,.5)),this.crunched++,this.bank+=YS[f]*$r[this.zone[t]]*this.payMul;this.bank>=1;){this.bank-=1;let x=(1.2+Math.random()*1.6)*i;r.scrap.spawn(o,l+.3,a,h*x+(Math.random()-.5),3.5+Math.random()*2.5,d*x+(Math.random()-.5),this.pal[f][p])}r.player.feed(.05)}shove(t,e,n,i){let r=this.G,o=this.x[t]-e,a=this.z[t]-n,l=Math.hypot(o,a)||1;o/=l,a/=l;let c=so(this.x[t],this.z[t]);Si.x=e+o*i,Si.z=n+a*i,r.junk.pushOut(Si.x,Si.z,yh[this.kind[t]]*this.s[t]*.6,Si);let h=r.world.limitR-.6,d=Math.hypot(Si.x,Si.z);d>h&&(Si.x*=h/d,Si.z*=h/d),this.x[t]=Si.x,this.z[t]=Si.z,this.yaw[t]+=(Math.random()-.5)*.5,this.y[t]=Math.max(0,this.y[t]-.05),this.chunks[this.chunk[t]].setMatrixAt(this.bid[t],this.matrixOf(t));let u=so(this.x[t],this.z[t]);u!==c&&(c>=0&&this.cnt[c]>0&&(this.cnt[c]--,this.setTexel(c)),u>=0&&this.cnt[u]<255&&(this.cnt[u]++,this.setTexel(u)));let f=pg(this.x[t],this.z[t]);if(f!==this.cellOf[t]){let p=this.cells[this.cellOf[t]],x=p.indexOf(t);x>=0&&(p[x]=p[p.length-1],p.pop()),this.cells[f].push(t),this.cellOf[t]=f}}plough(t){let e=this.G,n=t.monster>0,i=t.r*(n?1.35:.95),r=n?2:t.crushTier,o=e.unlockedZone,a=0;for(let l of this.near(t.x,t.z,i)){if(this.zone[l]>o)continue;let c=yh[this.kind[l]]*this.s[l]*.7;Math.hypot(this.x[l]-t.x,this.z[l]-t.z)-c>i||(_h[this.kind[l]]<=r?(this.crush(l,t.x,t.z,t.looks.size),a+=.6+_h[this.kind[l]]*.4):(this.shove(l,t.x,t.z,i+c+.02),a+=1.4))}return a}blast(t,e,n,i=t,r=e,o=1){let a=this.G.unlockedZone,l=0;for(let c of this.near(t,e,n))this.zone[c]>a||Math.hypot(this.x[c]-t,this.z[c]-e)-yh[this.kind[c]]*this.s[c]*.7>n||(this.crush(c,i,r,o),l++);return l}cull(t){t.updateMatrixWorld();let e=t.position,n=1/0,i=-1/0,r=1/0,o=-1/0;for(let[l,c]of JS){if(Ca.set(l,c,.5).unproject(t).sub(e),Ca.y>-.02){for(let f of this.chunks)f.visible=!0;return}let h=-e.y/Ca.y,d=e.x+Ca.x*h,u=e.z+Ca.z*h;n=Math.min(n,d),i=Math.max(i,d),r=Math.min(r,u),o=Math.max(o,u)}let a=cr/2+1.5;for(let l=0;l<this.chunks.length;l++){let c=this.cx[l],h=this.cz[l];this.chunks[l].visible=c+a>n&&c-a<i&&h+a>r&&h-a<o}}update(t){this.fxN=0,this.crunched&&(this.G.sfx.crunch(Math.min(1,this.crunched/6)),this.crunched=0),this.texT-=t,this.texDirty&&this.texT<=0&&(this.texT=.05,this.texDirty=!1,this.tex.needsUpdate=!0)}serialize(){let t=new Uint8Array(Math.ceil(this.n/8));for(let n=0;n<this.n;n++)this.alive[n]||(t[n>>3]|=1<<(n&7));let e="";for(let n=0;n<t.length;n+=4096)e+=String.fromCharCode(...t.subarray(n,n+4096));return btoa(e)}apply(t){if(typeof t!="string"||!t)return;let e;try{e=atob(t)}catch{return}if(e.length===Math.ceil(this.n/8)){for(let n=0;n<this.n;n++){if(!(e.charCodeAt(n>>3)&1<<(n&7))||!this.alive[n])continue;this.alive[n]=0,this.left--,this.chunks[this.chunk[n]].setVisibleAt(this.bid[n],!1);let i=so(this.x[n],this.z[n]);i>=0&&this.cnt[i]>0&&(this.cnt[i]--,this.setTexel(i))}this.tex.needsUpdate=!0}}};var wh=[{name:"Scrappy",at:0},{name:"Patched",at:8},{name:"Restored",at:20},{name:"Upgraded",at:34},{name:"Pro",at:54}],QS=["hammer","pack","treads","magnet","hard","heavy","ram","blast","launch","monster"],tw=mn.reduce((s,t)=>s+jn(t),0),mg=["#3f3a36","#5d5752","#5d5752","#8a8f96","#bfe9ff"],gg=["","I","II","III","IV","V","VI","VII","VIII"],Mh=4,ed=.3,bh=.95,ew=[.8,1.05],id=[2.7,3.5];function xg(s){let t=0;for(let r of mn)t+=s[r.id]||0;let e=0;for(let r=wh.length-1;r>0;r--)if(t>=wh[r].at){e=r;break}let n={...s},i=.8+.55*Math.sqrt(Math.min(1,t/tw))+.1*e;return{n:t,stage:e,lv:n,size:i,key:`${e}:${t}:${QS.map(r=>n[r]||0).join("")}`}}function nw(s=40,t=.9,e=.62,n=3){let i=[];for(let o=0;o<s;o++){let a=o/s*Math.PI*2,l=e/s*Math.PI*2/n;for(let c=0;c<n;c++){let h=a+c*l,d=h+l,u=[Math.cos(h),Math.sin(h),Math.cos(d),Math.sin(d)];i.push(u[0]*t,0,u[1]*t,u[2],0,u[3],u[0],0,u[1]),i.push(u[0]*t,0,u[1]*t,u[2]*t,0,u[3]*t,u[2],0,u[3])}}let r=new me;return r.setAttribute("position",new ne(i,3)),r}var yg=new Ht,Pa=new le,Sh=new D,_g=new D,nd=new lt,iw=Math.PI/2,Eh=class{constructor(t,e,n){this.G=t,this.P=e,this.r=n,this.look=xg(t.levels),this.applied=this.look,n.setLook(this.look),this.size=this.look.size,this.smokeC=new lt(mg[this.look.stage]),this.revealT=-1,this.big=!1,this.pop=0,this.flashT=0,this.flickOff=0,this.pullK=0,this.time=0,this.show=null,this.lift=0,this.spin=0,this.grow=null,this.chargeMat=new ue({vertexColors:!0,flatShading:!0,emissive:"#9ff0ff",emissiveIntensity:0}),this.cyan=new lt("#7ff6ff");let i=new Uint8Array(128);for(let a=0;a<32;a++)i.fill(Math.round(255*(1-a/31)**1.6),a*4,a*4+4);let r=new ai(i,1,32);r.needsUpdate=!0,this.pillarMat=new fn({color:"#bff6ff",alphaMap:r,transparent:!0,opacity:0,blending:Js,depthWrite:!1,side:Ze,fog:!1}),this.pillar=new zt(new Ne(1,1,1,24,1,!0).translate(0,.5,0),this.pillarMat),this.pillar.visible=!1,this.pillar.renderOrder=3,t.scene.add(this.pillar);let o=new fn({color:"#4fd6ff",transparent:!0,depthWrite:!1,side:Ze,fog:!1});o.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>","diffuseColor.a *= vColor.r;")},o.customProgramCacheKey=()=>"magnet-field",this.field=new ie(nw(),o,1+Mh),this.field.instanceMatrix.setUsage(Oe),this.field.frustumCulled=!1,this.field.renderOrder=1;for(let a=0;a<=Mh;a++)this.field.setColorAt(a,nd.setRGB(0,0,0));this.field.visible=!1,t.scene.add(this.field),this.ripples=Array.from({length:Mh},()=>({t:-1,spin:0})),this.rippleT=0,this.ringA=0}refresh(){var e;let t=this.G;this.look=xg(t.levels),this.look.key!==this.applied.key&&((e=t.ui)!=null&&e.sheetOpen&&!t.bot||this.reveal(0,!1))}pending(){return this.look.key!==this.applied.key}reveal(t,e){this.revealT=t,this.big=e}stageUp(){return this.look.stage>this.applied.stage}startShow(){this.revealT=-1,this.show={t:0,up:this.stageUp(),charged:!1,leapt:!1,applied:!1,landed:!1,from:this.applied}}apply(t=!1){var a;let e=this.G,n=this.P,i=this.applied,r=this.look;if(this.applied=r,this.r.setLook(r),this.smokeC.set(mg[r.stage]),e.bot||!e.playing)return;this.pop=1,this.flashT=t?.2:.16;for(let l of this.r.solid)l.material=e.mats.flash;if(this.grow={from:this.size,t:0},t)return;n.hop=1,e.fx.ring(n.x,n.z,2.6,"#a8f5dc",.8);let o=this.upText(i,r);o&&e.fx.float(o,n.x,2.6,n.z,"big"),r.stage>i.stage&&e.ui.toast(`Your robot glows up: ${wh[r.stage].name}!`,"big"),(a=e.voice)==null||a.call(e,"tada"),e.vibrate([20,30,40])}upText(t,e){let n=mn.filter(r=>(e.lv[r.id]||0)>(t.lv[r.id]||0));if(n.length>1)return`+${n.length} upgrades!`;if(!n.length)return"";let i=n[0];return jn(i)>1?`${i.name} ${gg[e.lv[i.id]]||e.lv[i.id]}!`:`${i.name}!`}card(t,e){let n=[];for(let r of mn){let o=t.lv[r.id]||0,a=e.lv[r.id]||0;if(a<=o)continue;let l=(jn(r)>1?`${r.name} ${gg[a]||a}`:r.name).toUpperCase();r.stat&&r.show?n.push([l,`${r.stat} ${r.show(r.vals[o])} \u2192 <em>${r.show(r.vals[a])}</em>`]):n.push([l,"<em>Unlocked!</em>"])}let i=Math.round((e.size/t.size-1)*100);return i>0&&n.push(["SIZE",`<em>+${i}%</em> bigger, stronger`,"size"]),n.slice(0,6)}showStep(t){let e=this.G,n=this.P,i=this.show;i.t+=t;let r=i.t,o=ew[i.up?1:0],a=this.size;if(r>=ed&&r<bh){if(!i.charged){i.charged=!0,e.sfx.charge();for(let h of this.r.solid)h.material=this.chargeMat;this.pillar.visible=!0,e.vibrate(12)}let l=(r-ed)/(bh-ed);this.lift=-.12*Math.sin(Math.min(1,l*1.6)*iw),this.chargeMat.emissiveIntensity=.9*l,this.pillarMat.opacity=.55*l;let c=Math.random;for(let h=0;h<3;h++){let d=c()*Math.PI*2,u=(1.8+c()*1.2)*a;e.fx.sparkP.emit(n.x+Math.cos(d)*u,.3+c()*1.4*a,n.z+Math.sin(d)*u,-Math.cos(d)*u/.32,.4,-Math.sin(d)*u/.32,this.cyan,.32,.2,.05,1,0,0)}}if(r>=bh&&!i.landed){i.leapt||(i.leapt=!0,e.slowmo=Math.max(e.slowmo,i.up?.75:.5),e.fx.dust(n.x,.2,n.z,12,1.2*a),e.fx.ring(n.x,n.z,1.8*a,"#bff6ff",.4));let l=Math.min(1,(r-bh)/o);if(this.lift=(i.up?1.9:1.4)*Math.sin(l*Math.PI),this.spin=i.up?Math.PI*2*(l<.5?2*l*l:1-(-2*l+2)**2/2):0,this.pillarMat.opacity=.55*(1-l),!i.applied&&l>=.42){i.applied=!0,this.apply(!0),this.chargeMat.emissiveIntensity=0,e.fx.ring(n.x,n.z,3*a,"#ffffff",.35);for(let c=0;c<12;c++){let h=c/12*Math.PI*2;e.fx.glint(n.x+Math.cos(h)*.9*a,(.9+this.lift)*a,n.z+Math.sin(h)*.9*a)}}l>=1&&this.land()}this.pillar.position.set(n.x,0,n.z),this.pillar.scale.set(.95*a*(1+.06*Math.sin(r*30)),9,.95*a*(1+.06*Math.sin(r*30))),r>=id[i.up?1:0]&&this.endShow()}land(){var l;let t=this.G,e=this.P,n=this.show;n.landed=!0,this.lift=0,this.spin=0,this.pillar.visible=!1,e.hop=.6;let i=this.applied.size,r=2.6+1.6*i+(n.up?1:0);t.rubble.blast(e.x,e.z,r,e.x,e.z,1.6),t.junk.forWithin(e.x,e.z,r,t.unlockedZone,c=>c.punch=Math.max(c.punch,.9)),t.scrap.knock(e.x,e.z,r,3),t.fx.ring(e.x,e.z,r,"#bff6ff",.55),t.fx.ring(e.x,e.z,r*.6,n.up?"#ffd34a":"#4fe3cf",.45),t.fx.dust(e.x,.25,e.z,20,1.8*i),t.fx.shake(.75),t.hitstop=Math.max(t.hitstop,.06),t.sfx.powerBoom(n.up),(l=t.voice)==null||l.call(t,"tada"),t.vibrate([40,30,90]);let o=this.applied,a=this.upText(n.from,o);n.up?(t.fx.confetti(e.x,1.6*i,e.z,80),t.fx.coins(e.x,1.4,e.z,30),t.ui.upCard("YOUR ROBOT GLOWS UP",`${wh[o.stage].name.toUpperCase()}!`,this.card(n.from,o),!0)):t.ui.upCard("UPGRADE",a.replace(/!$/,"").toUpperCase(),this.card(n.from,o),!1)}endShow(){this.show&&(this.show.applied||this.apply(!0),this.show.landed||this.land(),this.show=null,this.lift=0,this.spin=0,this.pillar.visible=!1)}update(t){let e=this.G,n=this.P;if(this.time+=t,this.revealT>=0&&(this.revealT-=t,this.revealT<0&&this.apply()),this.show&&this.showStep(t),this.grow){let i=this.grow;i.t+=t;let r=Math.min(1,i.t/.5);this.size=i.from+(this.applied.size-i.from)*Gn(r),r>=1&&(this.grow=null)}else this.size=Te(this.size,this.applied.size,3,t);if(this.pop=Math.max(0,this.pop-t*1.6),this.flashT>0&&(this.flashT-=t,this.flashT<=0))for(let i of this.r.solid)i.material=this.show&&!this.show.applied?this.chargeMat:e.mats.std;this.applied.stage===0&&(this.flickOff>0?this.flickOff-=t:Math.random()<t*.7&&(this.flickOff=.2+Math.random()*.35),this.r.flick.visible=this.flickOff<=0||Math.floor(this.flickOff*22)%2===0),this.updateField(t)}scale(){let t=1-this.pop;return this.size*(1+.22*Math.sin(Math.min(1,t*1.4)*Math.PI)*this.pop)}updateField(t){let e=this.P,n=e.magnet,i=e.pulling||0;this.pullK=Te(this.pullK,i>0?1:0,i>0?10:3,t),this.ringA=Te(this.ringA,i>0?.55:e.scrapNear?.28:0,5,t);let r=this.r.mag;if(r.visible){let l=this.pullK;r.rotation.z=Math.sin(this.time*47)*.07*l,r.scale.setScalar(1+.08*l*(.5+.5*Math.sin(this.time*18)))}if(i>0&&(this.rippleT-=t,this.rippleT<=0)){this.rippleT=oe(.36-.03*i,.14,.36);let l=this.ripples.find(c=>c.t<0);l&&(l.t=0,l.spin=Math.random()*Math.PI)}let o=this.ringA>.01,a=.34;Pa.identity(),Pa.setFromAxisAngle(Sh.set(0,1,0),this.time*.4),this.field.setMatrixAt(0,yg.compose(Sh.set(e.x,a,e.z),Pa,_g.set(n,1,n))),this.field.setColorAt(0,nd.setScalar(this.ringA*.8));for(let l=0;l<Mh;l++){let c=this.ripples[l],h=0,d=.01;if(c.t>=0){c.t+=t;let u=c.t/.6;u>=1?c.t=-1:(d=Math.max(.3,n*(1-u*u)),h=Math.sin(u*Math.PI)*.75,o=!0)}Pa.setFromAxisAngle(Sh.set(0,1,0),c.spin-(c.t>0?c.t*2:0)),this.field.setMatrixAt(l+1,yg.compose(Sh.set(e.x,a+.01*(l+1),e.z),Pa,_g.set(d,1,d))),this.field.setColorAt(l+1,nd.setScalar(h))}this.field.visible=o,o&&(this.field.instanceMatrix.needsUpdate=!0,this.field.instanceColor.needsUpdate=!0)}};var Ia=[{name:"Smash",icon:"i-hammer"},{name:"Haul",icon:"i-pack"},{name:"Drive",icon:"i-treads"},{name:"Crew",icon:"i-drone"},{name:"Power",icon:"i-press"}],vg=10,sw=[0,0,1,1,2,2,3,3,4,4],rw=[[0,1,"hammer",1,2,"Hammer I"],[0,2,"hammer",3,3,"Hammer II"],[0,3,"hard",1,1,"Hardness I"],[0,4,"hammer",4,4,"Hammer III"],[0,5,"hard",2,2,"Hardness II"],[0,6,"heavy",1,1,"Heavy Blow"],[0,7,"hard",3,3,"Hardness III"],[0,8,"hammer",5,6,"Hammer IV"],[0,9,"hammer",7,7,"Hammer V"],[0,10,"hammer",8,8,"Hammer VI"],[1,1,"pack",1,2,"Backpack I"],[1,2,"pack",3,3,"Backpack II"],[1,3,"pack",4,4,"Backpack III"],[1,4,"launch",2,2,"Launcher I"],[1,5,"pack",5,5,"Backpack IV"],[1,6,"launch",3,3,"Launcher II"],[1,7,"pack",6,6,"Backpack V"],[1,8,"launch",4,5,"Launcher III"],[1,9,"overflow",1,1,"Overflow"],[1,10,"pack",7,8,"Backpack VI"],[2,1,"treads",1,1,"Treads I"],[2,2,"magnet",1,2,"Magnet I"],[2,3,"treads",2,3,"Treads II"],[2,4,"magnet",3,3,"Magnet II"],[2,5,"treads",4,4,"Treads III"],[2,6,"monster",1,1,"Monster Mode"],[2,7,"ram",1,1,"Ram"],[2,8,"treads",5,6,"Treads IV"],[2,9,"magnet",4,7,"Magnet III"],[2,10,"treads",7,8,"Treads V"],[3,1,"drones",2,2,"Drones I"],[3,3,"drones",3,3,"Drones II"],[3,5,"drones",4,4,"Drones III"],[3,7,"drones",5,5,"Drones IV"],[3,8,"drones",6,6,"Drones V"],[3,9,"wreck",1,1,"Wreckers"],[3,10,"drones",7,8,"Drones VI"],[4,1,"press",1,2,"Press I"],[4,2,"press",3,3,"Press II"],[4,3,"blast",2,2,"Shockwave I"],[4,4,"press",4,4,"Press III"],[4,5,"blast",3,3,"Shockwave II"],[4,6,"after",1,1,"Aftershock"],[4,7,"saw",2,3,"Saws I"],[4,8,"press",5,6,"Press IV"],[4,9,"saw",4,5,"Saws II"],[4,10,"blast",4,5,"Shockwave III"]],cn=rw.map(([s,t,e,n,i,r],o)=>({i:o,lane:s,tier:t,line:e,from:n,to:i,name:r,u:ma[e]}));for(let s of cn)s.before=cn.filter(t=>t.lane===s.lane&&t.tier<s.tier);var ow=Object.fromEntries(Ni.filter(s=>s.up).map(s=>[s.up,s.name]));function Ns(s){return sw[s-1]}function sd(s,t){return s.site>1||Ns(t)<=s.unlockedZone}function rd(s){let t=Ns(s);return t>=jt.length?"Opens at site 2":`Opens with ${jt[t].name}`}var aw=(s,t)=>s.levels[t.line]>=t.to;function si(s,t){let e=s.levels[t.line],n=t.to-t.from+1,i=Math.max(0,Math.min(n,e-t.from+1)),r=i>=n,o=t.u.needs||(t.u.lock?t.line:null),a="";if(!r)if(!sd(s,t.tier))a=rd(t.tier);else if(o&&s.levels[o]===0)a=`Build the ${ow[o]}`;else{let h=t.before.find(d=>!aw(s,d));h?a=`Finish ${h.name} first`:e<t.from-1&&(a="Finish the levels before it first")}let l=!r&&!a&&e<jn(t.u),c=r?0:t.u.costs[e]??0;return{ranks:n,rank:i,done:r,avail:l,cost:c,can:l&&s.bolts>=c,why:a}}function La(s,t){return si(s,t).can?s.buy(t.line):!1}function Mg(s){let t=0;for(let e of cn)si(s,e).can&&t++;return t}function Th(s){let t=null,e=1/0;for(let n of cn){let i=si(s,n);i.avail&&i.cost<e&&(e=i.cost,t=n)}return t?{n:t,cost:e}:null}function bg(s,t){let e=t.u;if(e.key)return e.key;let n=s.levels[t.line];if(t.line==="hard"){let r=Math.min(3,n+(n<t.to?1:0)),o=["","fridges and vending machines","vans and buses","containers"][Math.max(1,Math.min(3,t.to))];return n>=t.to?`Breaks ${o}`:`Lets the hammer break ${o} (Hardness ${r})`}let i=e.show(e.vals[n]);return n>=t.to||n>=jn(e)?`${e.stat} <b>${i}</b>`:`${e.stat} ${i} \u2192 <b>${e.show(e.vals[n+1])}</b>`}var lw=Math.PI/2,ro=480,Sg=.16,wg=6,Eg=[{dust:"#d4cfc4",rate:.5,mark:.2},{dust:"#c6ad8b",rate:1,mark:.3},{dust:"#c9c9a2",rate:.4,mark:.24}],cw=`
attribute float aFade;
varying float vA;
varying vec2 vUv;
void main() {
  vA = aFade;
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
}`,hw=`
uniform vec3 uColor;
varying float vA;
varying vec2 vUv;
void main() {
  if (vA < 0.003) discard;
  float edge = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
  float lugs = 0.6 + 0.4 * step(0.45, fract(vUv.y * 2.0));
  gl_FragColor = vec4(uColor, vA * edge * lugs);
  #include <colorspace_fragment>
}`,od=new Ht,oo=new le,ad=new D,ld=new D(1,1,1),Tg=new D(1,0,0),uw=new D(0,1,0),Ah={z:0,y:0,a:0},Rh=class{constructor(t,e,n){this.G=t,this.P=e,this.chassis=n.chassis,this.ant=n.ant,this.wheels=n.wheels,this.cleats=n.cleats,this.dist=[0,0],this.prevRot=e.rot,this.pvx=0,this.pvz=0,this.vf=0,this.af=0,this.pitch=0,this.pitchV=0,this.roll=0,this.rollV=0,this.antX=0,this.antZ=0,this.antVX=0,this.antVZ=0,this.motor=0,this.rev=0,this.still=0,this.look=0,this.lookT=0,this.dustAcc=[0,0],this.bitAcc=0,this.exT=0,this.bumpT=0,this.blocked=!1,this.dustC=Eg.map(o=>new lt(o.dust)),this.bitC=new lt("#5f9a3e"),this.smokeC=new lt("#5d5752"),this.revC=new lt("#3f3a36");let i=new _i(.24,Sg+.03).rotateX(-lw);this.fade=new Float32Array(ro),this.fadeAttr=new Xs(this.fade,1).setUsage(Oe),i.setAttribute("aFade",this.fadeAttr);let r=new zn({uniforms:{uColor:{value:new lt("#1f150d")}},vertexShader:cw,fragmentShader:hw,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4});this.marks=new ie(i,r,ro),this.marks.instanceMatrix.setUsage(Oe),this.marks.frustumCulled=!1,this.marks.renderOrder=1,t.scene.add(this.marks),this.markBorn=new Float32Array(ro).fill(-99),this.markA=new Float32Array(ro),this.markI=0,this.lastMark=[null,null],this.time=0,this.pose()}ground(t,e){let n=Math.hypot(t,e);return n<9.4+.1?0:n<this.G.world.cleanR-.8?2:1}toWorld(t,e,n,i=this.P.rot){let r=this.P.root.scale.x;t*=r,e*=r;let o=Math.cos(i),a=Math.sin(i);return n.x=this.P.x+t*o+e*a,n.z=this.P.z-t*a+e*o,n}bump(t,e,n){if(this.bumpT>0)return;this.bumpT=.45;let i=this.G,r=this.P,o=r.x+t*.55,a=r.z+e*.55;i.fx.sparks(o,.4,a,4+Math.round(5*n)),i.fx.dust(o,.1,a,2,.5),i.sfx.bump(n),i.vibrate(6);let l=Math.cos(r.rot),c=Math.sin(r.rot),h=t*l-e*c,d=t*c+e*l;this.pitchV+=2.6*n*d,this.rollV-=2.6*n*h,this.antVX+=7*n*d,this.antVZ-=7*n*h}update(t){if(t<=0){this.pose();return}let e=this.G,n=this.P;this.time+=t,this.bumpT-=t;let i=Math.sin(n.rot),r=Math.cos(n.rot),o=n.vx*i+n.vz*r,a=n.rot-this.prevRot;a-=Math.PI*2*Math.round(a/(Math.PI*2)),a/=t,this.prevRot=n.rot;let l=oe(a*ei.x,-8,8);this.dist[0]+=(o-l)*t,this.dist[1]+=(o+l)*t;let c=(o-this.vf)/t;this.vf=o,this.af=Te(this.af,c,14,t);let h=oe(Math.abs(o)/n.speed,0,1),d=oe(Math.abs(a)/6,0,1),u=(n.vx-this.pvx)/t,f=(n.vz-this.pvz)/t;this.pvx=n.vx,this.pvz=n.vz;let p=n.rot+n.aim,x=Math.cos(p),m=Math.sin(p),g=u*x-f*m,M=u*m+f*x,v=oe(.05*h-.006*this.af,-.14,.14),b=oe(-.022*o*a,-.12,.12);this.pitchV+=(110*(v-this.pitch)-11*this.pitchV)*t,this.rollV+=(110*(b-this.roll)-11*this.rollV)*t,this.pitch=oe(this.pitch+this.pitchV*t,-.25,.25),this.roll=oe(this.roll+this.rollV*t,-.22,.22);let A=this.time,S=oe(-M*.004,-.45,.45)+Math.sin(A*1.3)*.05*(1-h)+Math.sin(A*31)*.025*h,_=oe(g*.004,-.45,.45)+Math.sin(A*.9+1)*.04*(1-h);this.antVX+=(150*(S-this.antX)-6*this.antVX)*t,this.antVZ+=(150*(_-this.antZ)-6*this.antVZ)*t,this.antX=oe(this.antX+this.antVX*t,-.6,.6),this.antZ=oe(this.antZ+this.antVZ*t,-.6,.6);let y=this.still>.35&&this.af>8;this.motor=Te(this.motor,Math.max(h,d*.6),6,t),this.rev=Math.max(this.rev-t*1.6,y?1:oe(Math.abs(this.af)/40,0,.6)),h<.08&&d<.05?this.still+=t:this.still=0,this.still>1.5?(this.lookT-=t,this.lookT<=0&&(this.lookT=1.4+Math.random()*2.2,this.look=Math.random()<.25?0:(Math.random()-.5)*1.7)):(this.look=0,this.lookT=.6),e.playing&&this.emit(t,h,d,y,i,r),this.updateMarks(),this.pose()}emit(t,e,n,i,r,o){let a=this.G,l=this.P,c=a.fx.dustP,h=Math.random,d={x:0,z:0},u=oe(Math.abs(this.af)/50,0,1);for(let f=0;f<2;f++){let p=f?-ei.x:ei.x,x=this.vf>=0?-.46:.46;this.toWorld(p,x,d);let m=this.ground(d.x,d.z),g=Eg[m],M=1+.12*(a.levels.treads||0);for(this.dustAcc[f]+=t*g.rate*(16*e*e+18*u+10*n)*M,i&&(this.dustAcc[f]+=3);this.dustAcc[f]>=1;){this.dustAcc[f]-=1;let b=this.vf>=0?-1:1,A=.4+h()*.8;c.emit(d.x+(h()-.5)*.25,.08+h()*.1,d.z+(h()-.5)*.25,r*b*A*(.5+e)+(h()-.5)*.7,.35+h()*.6,o*b*A*(.5+e)+(h()-.5)*.7,this.dustC[m],.55+h()*.45,(.24+h()*.08)*l.looks.size,(.75+h()*.3)*l.looks.size,.55,-.25,3)}if(m===2&&f===0)for(this.bitAcc+=t*5*e;this.bitAcc>=1;)this.bitAcc-=1,this.toWorld(h()<.5?ei.x:-ei.x,x,d),c.emit(d.x,.1,d.z,(h()-.5)*1.2,1.4+h()*1.2,(h()-.5)*1.2,this.bitC,.55,.09,.06,1,7,.5);this.toWorld(p,0,d);let v=this.lastMark[f]||(this.lastMark[f]={x:d.x,z:d.z});Math.hypot(d.x-v.x,d.z-v.z)>=Sg&&(v.x=d.x,v.z=d.z,this.addMark(d.x,d.z,l.rot,g.mark))}if(this.exT-=t,this.exT<=0||i){this.exT=.5-.34*e;let f=l.looks.applied.stage===0&&h()<.2,p=i?3:f?4:1,x=l.rot+l.aim;this.toWorld(rr[0],rr[2],d,x);let m=(rr[1]+this.P.body.position.y+Ma(l.looks.applied.lv.treads||0))*l.root.scale.x;if(f)for(let g=0;g<2;g++)a.fx.sparkP.emit(d.x,m,d.z,(h()-.5)*1.2,1+h(),(h()-.5)*1.2,a.fx.warm,.3,.1,.02,1,6,1);for(let g=0;g<p;g++)c.emit(d.x,m,d.z,-r*.35*e+(h()-.5)*.3,.7+h()*.5,-o*.35*e+(h()-.5)*.3,i?this.revC:l.looks.smokeC,.75+h()*.4,.12,.42+h()*.15,i?.6:.38,-1,1.6)}}addMark(t,e,n,i){let r=this.markI;this.markI=(r+1)%ro;let a=Math.hypot(t,e)<9.4+.25?.092:.012;oo.setFromAxisAngle(uw,n),this.marks.setMatrixAt(r,od.compose(ad.set(t,a,e),oo,ld)),this.marks.instanceMatrix.needsUpdate=!0,this.markBorn[r]=this.time,this.markA[r]=i}updateMarks(){let t=this.time;for(let e=0;e<ro;e++){let n=t-this.markBorn[e],i=n>=wg?0:1-n/wg;this.fade[e]=this.markA[e]*i*Math.sqrt(i)}this.fadeAttr.needsUpdate=!0}pose(){this.chassis.rotation.set(this.pitch,0,this.roll),this.ant.rotation.set(this.antX,0,this.antZ);let t=ei,e=0;for(let n=0;n<2;n++){let i=n?-1:1,r=this.dist[n]/t.wheelR;oo.setFromAxisAngle(Tg,r);for(let o of t.wheelZ)this.wheels.setMatrixAt(e++,od.compose(ad.set(i*t.wheelX,t.y,o),oo,ld))}this.wheels.instanceMatrix.needsUpdate=!0,e=0;for(let n=0;n<2;n++){let i=n?-t.x:t.x;for(let r=0;r<t.cleatN;r++)Cm(r/t.cleatN*_a+this.dist[n],Ah),oo.setFromAxisAngle(Tg,Ah.a),this.cleats.setMatrixAt(e++,od.compose(ad.set(i,Ah.y,Ah.z),oo,ld))}this.cleats.instanceMatrix.needsUpdate=!0}};var ud=Math.PI*2,Da=s=>s-ud*Math.floor((s+Math.PI)/ud),cd=70,ur=.085,Ag=.45,Rg=-.62,fw=.5,Cg=8,Ch=.46,Ae={x:0,z:0},Na=new Ht,ao=new le,lo=new be,co=new D,hd=new D,dw=new lt,Ph=class{constructor(t){this.G=t;let e=Im(t.mats);this.root=e.root,this.body=e.body,this.top=e.top,this.arm=e.arm,t.scene.add(this.root),this.x=is.x,this.z=is.z,this.rot=0,this.aim=0,this.vx=0,this.vz=0,this.time=0,this.moved=0,this.hop=0,this.atEdge=!1,this.carried=0,this.incoming=0,this.backX=this.x,this.backY=1,this.backZ=this.z,this.inRing=!1,this.relay=null,this.unloadT=0,this.wasFull=!1,this.swingT=-1,this.struck=!1,this.target=null,this.lastTarget=null,this.lastTargetT=0,this.armA=0,this.blastT=0,this.afterT=0,this.afterR=0,this.hits=0,this.ramT=0,this.launchT=0,this.stream=0,this.streamT=0,this.streamEvery=0,this.launchWait=0,this.sawA=0,this.saws=null,this.sawSfxT=0,this.swayX=0,this.swayZ=0,this.swayVX=0,this.swayVZ=0,this.pop=0;let n=new Ye(.42,ur*.92,.34);this.stack=new ie(n,t.mats.cube,cd),this.stack.instanceMatrix.setUsage(Oe);for(let o=0;o<cd;o++){let a=.78+.32*Bn(o,5);this.stack.setColorAt(o,dw.setRGB(a,a*(.94+.06*Bn(o,9)),a*.92))}this.stack.count=0,this.stack.castShadow=!0,this.stack.frustumCulled=!1,this.top.add(this.stack),this.arrowMat=new fn({color:"#ffc53d",transparent:!0,opacity:0,depthWrite:!1,fog:!1}),this.arrow=new zt(Nm(),this.arrowMat),this.arrow.renderOrder=2,this.arrow.visible=!1,t.scene.add(this.arrow),this.arrowOn=0,this.arrowDX=0,this.arrowDZ=1,this.seekT=0,this.nearest=null,this.nearestD=1/0,this.fever=0,this.monster=0,this.monsterK=0,this.mSpin=0,this.crushT=0;let i=new Ne(Ch,Ch,.3,18).rotateZ(Math.PI/2),r=new Ne(.19,.19,.36,10).rotateZ(Math.PI/2);this.mwTire=new ie(i,new ue({color:"#2a2a30",flatShading:!0}),4),this.mwHub=new ie(r,new ue({color:"#ffc53d",flatShading:!0}),4);for(let o of[this.mwTire,this.mwHub])o.instanceMatrix.setUsage(Oe),o.castShadow=!0,o.frustumCulled=!1,o.visible=!1,this.root.add(o);this.r=Xc,this.reach=Xc+Uf,this.crushTier=0,this.small=1,this.resist=0,this.drive=new Rh(t,this,e),this.pulling=0,this.scrapNear=!1,this.looks=new Eh(t,this,e),this.sizeStats(),this.applyStats(),this.syncVisual(0)}applyStats(){var n;let t=this.G;this.capacity=t.stat("pack"),this.magnet=t.stat("magnet"),this.speed=t.stat("treads"),this.damage=t.stat("hammer"),this.swing=im[t.levels.hammer],this.blastEvery=t.stat("blast");let e=this.launchEvery;this.launchEvery=t.stat("launch"),!e&&this.launchEvery&&(this.launchT=this.launchEvery),this.sawN=Math.min(Cg,t.stat("saw")),(n=this.looks)==null||n.refresh()}sizeStats(){let t=this.looks.size,e=oe((t-.8)/.95,0,1);this.r=Xc*(1+.5*e),this.reach=this.r+Uf*t,this.crushTier=t>=Zr.crushAt[2]?2:t>=Zr.crushAt[1]?1:0,this.small=oe((1.5-t)/.7,0,1)}place(t,e){Ae.x=t,Ae.z=e,this.collide(Ae),this.x=Ae.x,this.z=Ae.z,this.backX=this.x,this.backZ=this.z,this.syncVisual(0)}collide(t){var r,o;let e=this.G,n=this.r,i=e.world.limitR-n-.15;this.atEdge=!1;for(let a=0;a<2;a++){e.junk.pushOut(t.x,t.z,n,t),e.world.pushOutTrees(t.x,t.z,n,t),ki(t,Ln.x,Ln.z,Ln.r,n),e.base.pushOut(t,n),(r=e.projects)==null||r.pushOut(t,n),(o=e.relays)==null||o.pushOut(t,n);let l=Math.hypot(t.x,t.z);l>i&&(t.x*=i/l,t.z*=i/l,this.atEdge=!0)}}update(t,e){var I,R,L;if(t<=0)return;let n=this.G;this.time+=t,this.sizeStats();let i=0,r=0,o=this.speed*(this.monster>0?os.speed:1)*(1-Math.min(.3,this.resist)*this.small);e&&e.mag>0?(i=e.x*o*e.mag,r=e.z*o*e.mag,this.idleT=0,n.playing&&!n.moment&&(this.talkT=(this.talkT??8)-t)<=0&&(this.talkT=12+Math.random()*10,(I=n.voice)==null||I.call(n,"babble",.75))):n.playing&&!n.moment&&(this.idleT=(this.idleT||0)+t)>5&&(this.idleT=-4,(R=n.voice)==null||R.call(n,"hum"));let a=this.vx,l=this.vz,c=i||r?10:14,h=Te(this.vx,i,c,t),d=Te(this.vz,r,c,t);n.levels.ram&&this.monster<=0&&this.ram(t,a,l),this.updateMonster(t),Ae.x=this.x+h*t,Ae.z=this.z+d*t,this.collide(Ae);let u=Ae.x-this.x,f=Ae.z-this.z;this.x=Ae.x,this.z=Ae.z,this.resist=this.resist*Math.exp(-6*t)+.05*n.rubble.plough(this),this.moved+=Math.hypot(u,f),this.vx=u/t,this.vz=f/t;let p=Math.hypot(h,d),x=h-this.vx,m=d-this.vz,g=Math.hypot(x,m),M=p>1.5&&g>p*.5,v=Math.hypot(a,l);M&&!this.drive.blocked&&v>1.8&&this.drive.bump(x/g,m/g,oe(v/this.speed,.3,1)),this.drive.blocked=M;let b=Math.hypot(this.vx,this.vz),A=o*1.2;b>A&&(this.vx*=A/b,this.vz*=A/b),(i||r)&&(this.rot=Da(this.rot+Da(Math.atan2(i,r)-this.rot)*(1-Math.exp(-12*t)))),this.updateHammer(t),this.updateStack(t,(this.vx-a)/t,(this.vz-l)/t);let S=Math.hypot(this.x-Ln.x,this.z-Ln.z)<8.7;if(this.relay=S?null:n.relays.near(this.x,this.z),this.inRing=S||!!this.relay,this.inRing&&this.carried>0){this.carried>=6&&(this.bigLoad=!0),this.unloadT-=t;let O=oe(1.4/this.capacity,.018,.06);for(;this.unloadT<=0&&this.carried>0;)this.unloadT+=O,this.carried--,this.relay?n.base.relaySlab(this.backX,this.backY-.12-ur,this.backZ,this.relay,!0):n.base.addSlab(this.backX,this.backY-.12-ur,this.backZ,!0);this.carried===0&&this.bigLoad&&(this.bigLoad=!1,(L=n.voice)==null||L.call(n,"tada",.6))}else this.unloadT=0;let _=this.carried+this.incoming>=this.capacity;_&&!this.wasFull&&n.onFull(),this.wasFull=_;let y=_||n.levels.overflow>0&&this.carried+this.incoming>=this.capacity*.75;if(this.updateLauncher(t,y),this.updateSaws(t),this.blastEvery>0&&(this.blastT+=t,this.blastT>=this.blastEvery)){let O=sm(n.levels.blast);n.junk.forWithin(this.x,this.z,O,n.unlockedZone,null,!0)>0?(this.blastT=0,this.slam(O,1),n.levels.after&&(this.afterT=.35,this.afterR=O)):this.blastT=this.blastEvery}this.afterT>0&&(this.afterT-=t,this.afterT<=0&&this.slam(this.afterR,.6)),this.updateArrow(t,_),this.looks.update(t),this.syncVisual(t)}updateHammer(t){let e=this.G,n=this.reach;if(this.swingT<0){let a=e.junk.nearestTarget(this.x,this.z,n,e.unlockedZone);a&&(this.target=a,this.swingT=0,this.struck=!1)}let i=0;if(this.swingT>=0){this.swingT+=t;let a=this.swingT/this.swing;if(!this.struck&&a>=.6){this.struck=!0;let l=this.target;if(l&&l.alive&&e.junk.surfaceDist(l,this.x,this.z)<=n+.4){let c=e.levels.heavy>0&&++this.hits%5===0,h=e.junk.hit(l,this.damage*(c?3:1),this.x,this.z,!1);c&&this.heavyFx(l),this.blowFx(l,h,c),this.lastTarget=l,this.lastTargetT=2.5}}a<.45?i=-1.35*Hn(a/.45):a<.6?i=Re(-1.35,.55,((a-.45)/.15)**2):i=.55*(1-Hn(Math.min(1,(a-.6)/.4))),this.armA=i,a>=1&&(this.swingT=-1,this.target=null)}else this.armA=Te(this.armA,0,12,t);this.arm.rotation.x=this.armA,this.lastTargetT-=t,this.lastTarget&&(!this.lastTarget.alive||this.lastTargetT<=0)&&(this.lastTarget=null);let r=this.target&&this.target.alive?this.target:null,o=this.drive.look;if(r){e.junk.closest(r,this.x,this.z,Ae);let a=Ae.x-this.x,l=Ae.z-this.z,c=Math.max(.75,Math.hypot(a,l)-r.r+.15),h=fw+Wf(this.looks.applied.lv.hammer||0);o=Da(Math.atan2(a,l)-this.rot-Math.asin(Math.min(.9,h*this.root.scale.x/c)))}this.aim=Da(this.aim+Da(o-this.aim)*(1-Math.exp(-(r?16:this.drive.look?3:6)*t)))}updateStack(t,e,n){let i=this.rot+this.aim,r=Math.cos(i),o=Math.sin(i),a=e*r-n*o,l=e*o+n*r,c=oe(-a*.005,-.3,.3)+Math.sin(this.time*1.7)*.012,h=oe(-l*.005,-.3,.3);this.swayVX+=(60*(c-this.swayX)-7.5*this.swayVX)*t,this.swayVZ+=(60*(h-this.swayZ)-7.5*this.swayVZ)*t,this.swayX+=this.swayVX*t,this.swayZ+=this.swayVZ*t;let d=Math.min(this.carried,cd);this.pop=Math.max(0,this.pop-t*6);for(let g=0;g<d;g++){let M=g*ur,v=.6*M+.08*M*M,b=.6+.16*M;lo.set(this.swayZ*b,(Bn(g,3)-.5)*.3,-this.swayX*b),ao.setFromEuler(lo);let A=g===d-1?1+.4*this.pop:1;co.set(this.swayX*v+(Bn(g,1)-.5)*.04,Ag+M+ur/2,Rg+this.swayZ*v+(Bn(g,2)-.5)*.04),this.stack.setMatrixAt(g,Na.compose(co,ao,hd.set(A,A,A)))}this.stack.count=d,d&&(this.stack.instanceMatrix.needsUpdate=!0);let u=d*ur,f=.6*u+.08*u*u,p=this.swayX*f,x=Rg+this.swayZ*f,m=this.root.scale.x;this.backX=this.x+(p*r+x*o)*m,this.backZ=this.z+(-p*o+x*r)*m,this.backY=(this.body.position.y+Ma(this.looks.applied.lv.treads||0)+Ag+u+.12)*m}updateLauncher(t,e){let n=this.G;if(this.launchWait=0,this.launched=Math.max(0,(this.launched||0)-t),!!this.launchEvery){if(this.stream>0){for(this.streamT-=t;this.streamT<=0&&this.stream>0;){if(this.streamT+=this.streamEvery,this.stream--,this.carried<=0){this.stream=0;break}this.carried--,n.base.launchSlab(this.backX,this.backY-.12-ur,this.backZ)}return}if(this.launchT=Math.min(this.launchEvery,this.launchT+t),!(!e||this.inRing||this.carried<=0)){if(this.launchT<this.launchEvery){this.launchWait=Math.ceil(this.launchEvery-this.launchT);return}this.launchT=0,this.launched=1.4,this.stream=this.carried,this.streamEvery=om/this.carried,this.streamT=0,this.hop=Math.max(this.hop,.5),n.sfx.launch(),n.vibrate([12,40,12])}}}updateSaws(t){let e=this.G,n=this.sawN;if(!n){this.saws&&(this.saws.count=0);return}this.saws||(this.saws=new ie(e.projects.geos.saw,e.mats.std,Cg),this.saws.instanceMatrix.setUsage(Oe),this.saws.castShadow=!0,this.saws.frustumCulled=!1,e.scene.add(this.saws)),this.sawA+=t*rs.spin,this.sawSfxT-=t;let i=this.damage*rs.dmg,r=0;for(let o=0;o<n;o++){let a=this.sawA+o*ud/n,l=this.x+Math.sin(a)*rs.orbit,c=this.z+Math.cos(a)*rs.orbit;lo.set(0,-this.time*24+o,0),ao.setFromEuler(lo),co.set(l,rs.y+this.body.position.y*.5,c),this.saws.setMatrixAt(o,Na.compose(co,ao,hd.set(1,1,1))),e.rubble.blast(l,c,rs.r+.1,l,c,.8),e.junk.forTouching(l,c,rs.r,e.unlockedZone,h=>{this.time-(h.sawT??-9)<rs.every||(h.sawT=this.time,e.junk.hit(h,i,l,c,!0),r++)})}this.saws.count=n,this.saws.instanceMatrix.needsUpdate=!0,r&&this.sawSfxT<=0&&(this.sawSfxT=.12,e.sfx.saw())}slam(t,e){let n=this.G;n.projects.zap();let i=this.damage*rm(n.levels.blast)*e;n.junk.forWithin(this.x,this.z,t,n.unlockedZone,r=>n.junk.hit(r,i,this.x,this.z,!0),!0),n.rubble.blast(this.x,this.z,t,this.x,this.z,1.3),n.scrap.knock(this.x,this.z,t,2.5*e),n.fx.ring(this.x,this.z,t,e<1?"#9fe8ff":"#ffe7a0"),n.fx.dust(this.x,.2,this.z,Math.round(10*e),1.2),n.fx.shake(.4*e),n.sfx.blast(),n.vibrate(e<1?15:25),this.hop=Math.max(this.hop,e)}blowFx(t,e,n){let i=this.G,r=i.levels.hammer;i.junk.closest(t,this.x,this.z,Ae);let o=this.looks.size;i.rubble.blast(Ae.x,Ae.z,(.45+.05*r)*o,this.x,this.z,.8+.1*r);let a=t.y+Math.min(t.h*.6,1.1);i.fx.impact(Ae.x,a,Ae.z,1+.16*r+(n?.8:0)),i.fx.shake(.05+.025*r),e&&r>=3&&(i.hitstop=Math.max(i.hitstop,.02+.005*r))}heavyFx(t){let e=this.G;e.fx.sparks(t.x,t.y+Math.min(t.h*.6,1.1),t.z,16),e.fx.float("\xD73",t.x,t.y+Math.min(t.h,1.6)+.5,t.z,"big"),e.fx.shake(.3),e.hitstop=Math.max(e.hitstop,.05),e.vibrate(22)}ram(t,e,n){let i=this.G;this.ramT-=t;let r=Math.hypot(e,n);if(this.ramT>0||r<this.speed*.5)return;let o=this.x+e/r*(this.r+.1),a=this.z+n/r*(this.r+.1);i.rubble.blast(o,a,.5*this.looks.size,this.x,this.z,1.2),i.junk.forTouching(o,a,.3,i.unlockedZone,l=>{!l.alive||!i.junk.small(l)||(i.junk.hit(l,l.hp+1,this.x,this.z,!1),this.drive.bump(e/r,n/r,.6),this.ramT=.12)})}feverNeed(){return Math.round(os.need*(1+.6*(this.G.site-1)))}feed(t){!this.G.levels.monster||this.monster>0||(this.fever=Math.min(this.feverNeed(),this.fever+t),this.fever>=this.feverNeed()&&this.startMonster())}startMonster(){var e;let t=this.G;this.fever=0,this.monster=os.dur,t.stats.monsters=(t.stats.monsters||0)+1,t.fx.ring(this.x,this.z,3.2,"#ffc53d",.7),t.fx.dust(this.x,.3,this.z,18,1.6),t.fx.shake(.45),t.fx.float("MONSTER!",this.x,2.6,this.z,"big"),t.sfx.monster(),(e=t.voice)==null||e.call(t,"whee"),t.vibrate([60,40,100]),t.bot&&console.log(`[BOT] Monster mode at ${Math.round(t.stats.time)} s (${t.stats.monsters} so far)`)}updateMonster(t){var n;let e=this.G;if(this.monster>0){if(this.monster-=t,this.crushT-=t,this.crushT<=0){let i=0;e.junk.forTouching(this.x,this.z,this.r*(os.scale-1)+.35,e.unlockedZone,r=>{!r.alive||i>=3||(i++,e.junk.hit(r,r.hp+1,this.x,this.z,i>1))}),i&&(this.crushT=.07,e.fx.shake(.15))}this.monster<=0&&(this.monster=0,e.fx.dust(this.x,.3,this.z,14,1.2),e.sfx.thud(1),(n=e.voice)==null||n.call(e,"aww"))}this.monsterK=Te(this.monsterK,this.monster>0?1:0,this.monster>0?7:4,t)}updateArrow(t,e){let n=this.G;this.seekT-=t,this.seekT<=0&&(this.seekT=.3,this.nearest=n.junk.nearestEligible(this.x,this.z,n.unlockedZone),this.nearestD=n.junk.nearestDist);let i=0,r=0,o=!1,a=null;if(n.playing&&(e||this.carried>0&&!this.nearest?this.inRing||(n.relays.nearestUnload(this.x,this.z,Ae),i=Ae.x-this.x,r=Ae.z-this.z,o=!0):(a=n.projects.ready())&&!n.moment?(n.projects.padOf(a,Ae),i=Ae.x-this.x,r=Ae.z-this.z,o=i*i+r*r>.8):this.nearest&&this.nearest.alive&&this.nearestD>5&&(n.junk.closest(this.nearest,this.x,this.z,Ae),i=Ae.x-this.x,r=Ae.z-this.z,o=!0)),o){let l=Math.hypot(i,r)||1;this.arrowDX=i/l,this.arrowDZ=r/l}this.arrowOn=Te(this.arrowOn,o?1:0,8,t),this.arrowOn>.02?(this.arrow.visible=!0,this.arrow.position.set(this.x+this.arrowDX*1.55,.12,this.z+this.arrowDZ*1.55),this.arrow.rotation.y=Math.atan2(-this.arrowDX,-this.arrowDZ),this.arrow.scale.setScalar(.9*(1+.08*Math.sin(this.time*6))),this.arrowMat.opacity=.85*this.arrowOn):this.arrow.visible=!1}syncVisual(t){this.root.position.set(this.x,0,this.z),this.root.rotation.y=this.rot+this.looks.spin,this.top.rotation.y=this.aim;let e=oe(Math.hypot(this.vx,this.vz)/this.speed,0,1);this.hop=Math.max(0,this.hop-t*2.8),this.body.position.y=Math.abs(Math.sin(this.time*24))*.014*e+Math.sin(this.hop*Math.PI)*.3+this.looks.lift,this.drive.update(t),this.syncMonster(t)}syncMonster(t){let e=this.monsterK,n=e>.01;this.mwTire.visible=n,this.mwHub.visible=n;let i=n?Math.max(.001,Gn(Math.min(1,e))):0;if(this.root.scale.setScalar(this.looks.scale()*(1+(os.scale-1)*i)),!!n){this.body.position.y+=.32*i,this.mSpin+=Math.hypot(this.vx,this.vz)*t/(Ch*os.scale),lo.set(this.mSpin,0,0),ao.setFromEuler(lo);for(let r=0;r<4;r++)co.set(r<2?-.68:.68,Ch,r%2?-.42:.42),Na.compose(co,ao,hd.set(i,i,i)),this.mwTire.setMatrixAt(r,Na),this.mwHub.setMatrixAt(r,Na);this.mwTire.instanceMatrix.needsUpdate=!0,this.mwHub.instanceMatrix.needsUpdate=!0}}receive(){if(this.incoming=Math.max(0,this.incoming-1),this.carried>=this.capacity){let t=Math.random;this.G.scrap.spawn(this.backX,this.backY,this.backZ,(t()-.5)*3,3,(t()-.5)*3,Math.floor(t()*jf.length));return}this.carried++,this.pop=1,this.G.sfx.pickup(this.carried/this.capacity)}};var Ih=240,fd=64,pw=.85,mw=.7,Us=.62,dd=36,Lh=0,pd=1,md=3.3,gd=2.72,xd=0,Pg=1,Ig=2,yd=new Ht,ho=new le,Ua=new be,Vt=new D,_d=new D;function Lg(s,t,e,n){let i=2*e-(s+t)/2;return(1-n)*(1-n)*s+2*n*(1-n)*i+n*n*t}var Dh=class{constructor(t){this.G=t,this.mat=t.mats.std.clone(),this.mat.transparent=!0;let e=Dm(this.mat,t.mats.glow);this.group=e.group,this.ram=e.ram,this.lamp=e.lamp,t.scene.add(this.group),this.pending=0,this.flights=[],this.cubes=[],this.press=null,this.squash=0,this.fade=1,this.time=0;let n=(r,o)=>{let a=new ie(r,t.mats.cube,o);return a.instanceMatrix.setUsage(Oe),a.count=0,a.frustumCulled=!1,a.castShadow=!0,t.scene.add(a),a};this.fly=n(new Ye(.42,.08,.34),Ih),this.cubeFly=n(new Ye(Yr,Yr,Yr),fd),this.palMat=t.mats.std.clone(),this.palMat.transparent=!0,this.palMat.vertexColors=!1,this.palMat.color.set("#9a7048");let i=new zt(new Ye(2.2,.16,2.2),this.palMat);i.position.set(Jn.x,.08,Jn.z),i.castShadow=!0,i.receiveShadow=!0,t.scene.add(i),this.deck=i,this.stackMat=t.mats.cube.clone(),this.stackMat.transparent=!0,this.stack=new ie(new Ye(Us,Us,Us),this.stackMat,dd),this.stack.instanceMatrix.setUsage(Oe),this.stack.count=0,this.stack.castShadow=!0,this.stack.receiveShadow=!0,t.scene.add(this.stack),this.shownStack=-1,this.palFade=1,this.pour=null,this.syncStack()}syncStack(){let t=Math.max(0,Math.min(dd,this.G.stock));if(t!==this.shownStack){this.shownStack=t;for(let e=0;e<t;e++)this.slot(e,Vt),ho.setFromEuler(Ua.set(0,(Bn(e,5)-.5)*.12,0)),this.stack.setMatrixAt(e,yd.compose(Vt,ho,_d.set(1,1,1)));this.stack.count=t,this.stack.instanceMatrix.needsUpdate=!0}}slot(t,e){let n=Math.min(t,dd-1),i=Math.floor(n/9),r=n%9,o=Us+.04;return e.set(Jn.x+(r%3-1)*o,.16+Us/2+i*Us,Jn.z+(Math.floor(r/3)-1)*o)}toPallet(){let t=0;for(let e of this.cubes)e.to===Lh&&t++;return t}toBuild(){let t=this.pour?this.pour.left:0;for(let e of this.cubes)e.to===pd&&t++;return t}startPour(t,e){t<=0||(this.pour={left:t,every:e/t,t:0})}finishPour(){let t=this.G;if(this.pour){let e=this.pour.left;this.pour=null;for(let n=0;n<e;n++)t.stock--,t.projects.landing(t.built,Vt),t.addCube(Vt)}for(let e=this.cubes.length-1;e>=0;e--){let n=this.cubes[e];n.to===pd&&(this.cubes.splice(e,1),this.land(n))}}pushOut(t,e){ki(t,Jn.x,Jn.z,1.35,e)}flight(t,e,n,i,r,o,a,l,c,h,d=null){let u=Math.random;this.flights.push({kind:t,x0:e,y0:n,z0:i,x1:r,y1:o,z1:a,t:0,dur:l,peak:c,mine:h,q:d,a:u()*6.3,b:u()*6.3})}addSlab(t,e,n,i=!1){if(this.flights.length>=Ih){this.pending++;return}let r=Math.random,o=on.x+(r()-.5)*.7,a=on.z+(r()-.5)*.7,l=Math.hypot(o-t,a-n),c=on.y-.15;this.flight(xd,t,e,n,o,c,a,.36+r()*.14+Math.max(0,l-2)*.045,Math.max(e,c)+1.1+l*.06,i)}launchSlab(t,e,n){let i=Math.random;this.G.projects.mouth(Vt);let r=Vt.x+(i()-.5)*.9,o=Vt.z+(i()-.5)*.9,a=Math.hypot(r-t,o-n);if(this.flights.length>=Ih){this.pending++;return}this.flight(Pg,t,e,n,r,Vt.y,o,.8+Math.min(1.3,a*.028)+i()*.12,Math.min(9,Math.max(e,Vt.y)+2.5+a*.1),!1)}relaySlab(t,e,n,i,r=!1){if(this.flights.length>=Ih){this.pending++;return}let o=Math.random;this.G.relays.mouth(i,Vt);let a=Vt.x+(o()-.5)*.4,l=Vt.z+(o()-.5)*.4,c=Math.hypot(a-t,l-n);this.flight(Ig,t,e,n,a,Vt.y-.2,l,.3+o()*.1+c*.04,Math.max(e,Vt.y)+.8,r,i)}heldScrap(){let t=this.press&&!this.press.out?10:0;return this.pending+this.flights.length+this.toPallet()*10+t}update(t){let e=this.G;this.time+=t;let n=0,i=0,r=0;for(let f=this.flights.length-1;f>=0;f--){let p=this.flights[f];if(p.t+=t,!(p.t<p.dur))if(this.flights[f]=this.flights[this.flights.length-1],this.flights.pop(),p.kind===Ig){p.mine&&i++;let x=Math.random;e.relays.muzzle(p.q,Vt),e.relays.fired(p.q);let m=on.x+(x()-.5)*.7,g=on.z+(x()-.5)*.7,M=Math.hypot(m-Vt.x,g-Vt.z);this.flight(xd,Vt.x,Vt.y,Vt.z,m,on.y-.15,g,1.1+M*.022+x()*.12,Math.min(14,4+M*.16),!1)}else if(p.kind===Pg){r++;let x=Math.random;e.projects.mouth(Vt);let m=on.x+(x()-.5)*.7,g=on.z+(x()-.5)*.7,M=Math.hypot(m-Vt.x,g-Vt.z);this.flight(xd,Vt.x,Vt.y-1.2,Vt.z,m,on.y-.15,g,.5+M*.06+x()*.15,Math.max(Vt.y,on.y)+.8,!1)}else this.pending++,n++,p.mine&&i++}n&&(this.squash=Math.min(1,this.squash+.15*n),e.sfx.drop()),i&&e.vibrate(8),r&&e.projects.caught();let o=this.flights.length;for(let f=0;f<o;f++){let p=this.flights[f],x=p.t/p.dur;Ua.set(p.a+x*5,p.b+x*3,0),ho.setFromEuler(Ua);let m=x>.85?1-(x-.85)/.15*.6:1;Vt.set(Re(p.x0,p.x1,x),Lg(p.y0,p.y1,p.peak,x),Re(p.z0,p.z1,x)),this.fly.setMatrixAt(f,yd.compose(Vt,ho,_d.set(m,m,m)))}if(this.fly.count=o,o&&(this.fly.instanceMatrix.needsUpdate=!0),!this.press&&this.pending>=10){this.pending-=10;let f=Math.floor(this.pending/10);this.press={t:0,rate:1+Math.min(2.2,f*.4),hit:!1,out:!1}}let a=this.press;if(a){a.t+=t*a.rate;let f;a.t<.14?f=Re(md,gd,(a.t/.14)**2):a.t<.22?f=gd:f=Re(gd,md,Hn(Math.min(1,(a.t-.22)/.33))),this.ram.position.y=f,!a.hit&&a.t>=.14&&(a.hit=!0,this.squash=1,e.sfx.press(),e.fx.dust(on.x,on.y+.1,on.z,4,.5),Math.hypot(e.player.x,e.player.z)<9&&(e.fx.shake(.12),e.vibrate(15))),!a.out&&a.t>=.2&&(a.out=!0,this.launch()),a.t>=.55&&(this.press=null,this.ram.position.y=md)}let l=this.pour;if(l){for(l.t+=t;l.left>0&&l.t>=0;){l.t-=l.every,l.left--,e.stock--,this.slot(Math.max(0,e.stock),Vt);let f=Vt.x,p=Vt.y,x=Vt.z,m=e.built+this.toBuild()-l.left;if(e.projects.landing(m,Vt),this.cubes.length>=fd){e.addCube(Vt);continue}let g=Math.hypot(Vt.x-f,Vt.z-x);this.cubes.push({to:pd,t:0,dur:mw,x0:f,y0:p,z0:x,x1:Vt.x,y1:Vt.y,z1:Vt.z,s0:Us/Yr,peak:Math.min(9,Math.max(p,Vt.y)+1.4+g*.15),yaw:(Bn(m,17)-.5)*.3})}l.left<=0&&(this.pour=null)}for(let f=this.cubes.length-1;f>=0;f--){let p=this.cubes[f];p.t+=t,!(p.t<p.dur)&&(this.cubes.splice(f,1),this.land(p))}let c=this.cubes.length;for(let f=0;f<c;f++){let p=this.cubes[f],x=p.t/p.dur;Ua.set((1-x)*4,p.yaw+(1-x)*3,0),ho.setFromEuler(Ua);let m;p.to===Lh?m=x<.15?.6+x/.15*.4:Re(1,Us/Yr,Math.max(0,(x-.6)/.4)):m=x<.2?Re(p.s0,1,x/.2):x>.8?1-(x-.8)/.2*.7:1,Vt.set(Re(p.x0,p.x1,x),Lg(p.y0,p.y1,p.peak,x),Re(p.z0,p.z1,x)),this.cubeFly.setMatrixAt(f,yd.compose(Vt,ho,_d.set(m,m,m)))}this.cubeFly.count=c,c&&(this.cubeFly.instanceMatrix.needsUpdate=!0),this.syncStack(),this.squash=Math.max(0,this.squash-t*5),this.group.scale.set(1+.025*this.squash,1-.04*this.squash,1+.025*this.squash),this.lamp.scale.setScalar(a?1.3+.3*Math.sin(this.time*30):1);let h=e.player,d=h.z<-1&&h.z>-8&&Math.abs(h.x)<2.6;this.fade=Te(this.fade,d?.32:1,8,t),this.mat.opacity=this.fade;let u=h.z<Jn.z-.5&&h.z>Jn.z-5&&Math.abs(h.x-Jn.x)<1.8&&e.stock>9;this.palFade=Te(this.palFade,u?.35:1,8,t),this.stackMat.opacity=this.palFade,this.palMat.opacity=this.palFade}launch(){let t=this.G,e=t.stock+this.toPallet();if(this.slot(e,Vt),this.cubes.length>=fd){t.pressCube(Vt);return}let n=Math.hypot(Vt.x-ir.x,Vt.z-ir.z);this.cubes.push({to:Lh,t:0,dur:pw,x0:ir.x,y0:ir.y,z0:ir.z,x1:Vt.x,y1:Vt.y,z1:Vt.z,peak:Math.min(8.5,Math.max(ir.y,Vt.y)+1.5+n*.12),yaw:(Bn(e,17)-.5)*.3})}land(t){let e=this.G;Vt.set(t.x1,t.y1,t.z1),t.to===Lh?e.pressCube(Vt):e.addCube(Vt),e.sfx.cube()}};var wi={pur:{x:4.7,z:-.4,r:1.7,hw:1.55,px:4.7,pz:2.3},pad:{x:-4.5,z:3.5,r:1.45,hw:1.4,px:-4.5,pz:5.9},coil:{x:-3.9,z:-4.6,r:1.05,hw:.95,px:-3.9,pz:-2.6},catch:{x:3.3,z:-5.1,r:1.2,hw:1.3,px:3.3,pz:-2.95},saw:{x:-5.9,z:-.5,r:1.5,hw:1.5,px:-3.5,pz:-.4}},ka=.95,Ug={pad:[["i-drone","A drone flies out and brings loose scrap home for you"],["i-hammer","More drones: Skills \u2192 Crew"]],coil:[["i-blast","Your robot slams the ground now and then: every piece of junk around it takes a hit"],["i-hammer","Stronger slams: Skills \u2192 Power"]],catch:[["i-launch","The Launcher: away from the base, a full backpack fires itself into the Catcher"],["i-pack","Faster Launcher: Skills \u2192 Haul"]],saw:[["i-saw","Saw blades spin around your robot and grind the junk they touch"],["i-hammer","More saws: Skills \u2192 Power"]],pur:[["i-fan","Cleaner air: the clean land spreads further out"]]},gw=3.55,vd=Math.PI/2,xw={fan:9,radar:2.4,saw:11,orb:0,beacon:0},kg=s=>s.stage?"pur":s.id;function Og(s){let t=s>1?pn.cost**(s-1):1,e=0;return(s>1?Ni.filter(n=>n.stage):Ni).map(n=>{let i=Math.max(1,Math.round(n.cost*t)),r={...n,cost:i,building:kg(n),start:e,end:e+i};return e+=i,r})}function Fg(s){let t=[jt[0].r0,jt[1].r0+.5,jt[2].r0+.5,jt[3].r0+.5,jt[3].r1+.5,100],e=[[0,t[0]]];for(let n of s)n.stage&&(n.start>e[e.length-1][0]&&e.push([n.start,t[n.stage-1]]),e.push([n.end,t[n.stage]]));return e}function zg(s,t){let e=0;for(let n of s)n.zone&&t>=n.end&&(e=Math.max(e,n.zone));return e}var yw=new Ht,Dg=new le,Md=new be(0,0,0,"YXZ"),Ng=new D,_w=new D,Nh=class{constructor(t){this.G=t,this.chain=t.chain,this.b={},this.time=0,this.zapT=0,this.label={x:0,y:0,z:0,text:"",on:!1,go:!1},this.wasReady=!1,this.makePad(t);let e=Hm();this.geos=e;for(let n of Object.keys(wi)){let i=this.chain.filter(g=>g.building===n),r=i.length?i.map(g=>g.cost):Ni.filter(g=>kg(g)===n).map(g=>g.cost),o=Um(n,r),a=wi[n],l=Om(),c=new zt(o.geo,l);c.position.set(a.x,0,a.z),c.castShadow=!0,c.receiveShadow=!0,c.customDepthMaterial=Fm(l.userData.uShown);let h=zm(),d=new zt(o.geo,h);d.position.copy(c.position),d.renderOrder=1,d.visible=!1,t.scene.add(c,d);let u=t.mats.std.clone();u.transparent=!0;let f=[],p=0;for(let g of o.ends){let M=0;for(let v=p;v<g;v++)M=Math.max(M,o.lands[v].y);f.push(M),p=g}let x={id:n,S:a,m:o,mesh:c,mat:l,ghost:d,ghostMat:h,moverMat:u,own:i,tops:f,total:o.ends[o.ends.length-1],got:0,shown:0,stages:0,fade:1,flash:0,squash:0,movers:[],fans:null},m=o.movers.filter(g=>g.kind==="fan").length;m&&(x.fans=new ie(e.fan,u,m),x.fans.instanceMatrix.setUsage(Oe),x.fans.castShadow=!0,x.fans.frustumCulled=!1,t.scene.add(x.fans));for(let g of o.movers){let M={...g,k:0,spin:Math.random()*6,mesh:null};if(g.kind!=="fan"){let v=g.kind==="orb"||g.kind==="beacon";M.mesh=new zt(e[g.kind],v?t.mats.glow:u),M.mesh.position.set(a.x+g.x,g.y,a.z+g.z),g.kind==="saw"&&(M.mesh.rotation.order="ZXY"),M.mesh.castShadow=!v,M.mesh.visible=!1,t.scene.add(M.mesh)}x.movers.push(M)}this.b[n]=x}this.sync(!0)}makePad(t){let e=(i,r,o)=>{let a=new zt(i.rotateX(-vd),new fn({color:r,transparent:!0,opacity:o,depthWrite:!1,fog:!1}));return a.renderOrder=2,a};this.pad=new Ve,this.padRing=e(new li(ka-.2,ka,48),"#ffc53d",.9),this.padDisk=e(new ys(ka-.2,40),"#ffc53d",.25),this.padRing.position.y=.05,this.padDisk.position.y=.045;let n=new zt(new Pi(.3,.55,4).rotateX(Math.PI),new fn({color:"#ffc53d",fog:!1}));n.position.y=1.6,this.padMark=n,this.pad.add(this.padRing,this.padDisk,n),this.pad.visible=!1,t.scene.add(this.pad)}ready(){let t=this.current();return t&&this.G.stock>=t.end-this.G.built?t:null}have(t){return Math.min(t.cost,this.G.built-t.start+this.G.stock)}padOf(t,e){let n=wi[t.building];return e.x=n.px,e.z=n.pz,e}gotFor(t){if(!t.own.length)return t.total;let e=0;for(let n of t.own)e+=Math.min(n.cost,Math.max(0,this.G.built-n.start));return e}stagesFor(t){if(!t.own.length)return t.m.ends.length;let e=0;for(let n of t.own)this.G.built>=n.end&&e++;return e}localIdx(t,e,n){let i=0;for(let r of t.own){if(r===e)break;i+=r.cost}return i+n-e.start}sync(t){for(let e in this.b){let n=this.b[e];if(n.got=this.gotFor(n),n.stages=this.stagesFor(n),t){n.shown=n.got;for(let i of n.movers)i.k=i.stage<n.stages?1:0}}}current(){let t=this.G.built;for(let e of this.chain)if(t<e.end)return e;return null}projectAt(t){for(let e of this.chain)if(t>=e.start&&t<e.end)return e;return null}landing(t,e){let n=this.projectAt(t),i=this.b[n?n.building:"pur"];if(!n)return e.set(i.S.x,i.m.height+.4,i.S.z);let r=i.m.lands[Math.min(i.m.lands.length-1,this.localIdx(i,n,t))];return e.set(i.S.x+r.x,r.y+.15,i.S.z+r.z)}onCube(t,e,n){let i=this.G,r=this.projectAt(i.built-1);if(i.fx.dust(t,e,n,3,.45),!r){i.fx.glint(t,e+.3,n);return}let o=this.b[r.building];o.got=this.gotFor(o),o.squash=Math.max(o.squash,.35),i.built===r.end&&this.complete(r)}complete(t){var i;let e=this.G,n=this.b[t.building];n.stages=this.stagesFor(n),t.up&&e.levels[t.up]<1&&(e.levels[t.up]=1,e.player.applyStats(),t.up==="drones"&&e.drones.sync()),t.zone&&t.zone>e.unlockedZone&&(e.moment&&e.moment.kind==="build"?e.moment.zoneNext=t.zone:e.zoneMoment(t.zone)),e.moment&&e.moment.kind==="build"&&(e.moment.doneT=e.moment.t),n.flash=1,n.squash=1,e.fx.ring(n.S.x,n.S.z,4.5,"#a8f5dc"),e.fx.dust(n.S.x,.4,n.S.z,16,1.5),e.fx.shake(.3),e.sfx.built(),(i=e.voice)==null||i.call(e,"yay"),e.vibrate([35,50,70]),!t.zone&&!(e.moment&&e.moment.kind==="build")&&e.ui.toast(`${t.name} built! ${t.gives}`,"big"),e.ui.hud(!0),t===this.chain[this.chain.length-1]&&(e.siteDone=!0,e.sfx.win(),e.bot||setTimeout(()=>e.ui.showSite(),1600)),e.save(!0)}zap(){this.zapT=1}mouth(t){let e=this.b.catch.S;return t.set(e.x,gw,e.z)}caught(){let t=this.b.catch;t.squash=Math.min(1,t.squash+.2)}pushOut(t,e){for(let n in this.b){let i=this.b[n];i.shown>0&&ki(t,i.S.x,i.S.z,i.S.r,e)}}openerName(t){let e=this.chain.find(n=>n.zone===t);return e?e.name:""}update(t){let n=this.G.player;this.time+=t,this.zapT=Math.max(0,this.zapT-t*2.5);let i=this.current();for(let r in this.b){let o=this.b[r],a=o.got-o.shown;o.shown=a>0?Math.min(o.got,o.shown+t*(1.7+a*1.5)):o.got,o.mat.userData.uShown.value=o.shown,o.mesh.visible=o.shown>0;let l=!!i&&i.building===r;if(o.ghost.visible=l,l){let f=this.localIdx(o,i,i.start)+i.cost;o.ghostMat.userData.uShown.value=o.shown,o.ghostMat.userData.uMax.value=f,o.ghostMat.opacity=.24+.07*Math.sin(this.time*3);let p=o.tops[o.own.indexOf(i)]||o.m.height;this.label.x=o.S.x,this.label.y=p+.8,this.label.z=o.S.z,this.label.text=`${i.name} ${this.have(i)}/${i.cost}`}let c=o.S,h=o.shown>0&&n.z<c.z-.3&&n.z>c.z-7&&Math.abs(n.x-c.x)<c.hw+.7;o.fade=Te(o.fade,h?.32:1,8,t),o.mat.opacity=o.fade,o.moverMat.opacity=o.fade,o.flash>0&&(o.flash=Math.max(0,o.flash-t*1.4),o.mat.emissive.setScalar(o.flash*.75)),o.squash=Math.max(0,o.squash-t*4);let d=Math.sin(o.squash*Math.PI)*o.squash;o.mesh.scale.set(1+.035*d,1-.06*d,1+.035*d),o.stages=this.stagesFor(o);let u=0;for(let f of o.movers){f.stage<o.stages?f.k=Math.min(1,f.k+t*2.2):f.k=0;let p=f.k>0?Math.max(.001,Gn(f.k))*f.s:.001;if(f.spin+=t*xw[f.kind],f.kind==="fan"){f.axis==="y"?Md.set(-vd,f.spin,0):Md.set(0,0,f.spin),Dg.setFromEuler(Md),Ng.set(c.x+f.x,f.y,c.z+f.z),o.fans.setMatrixAt(u++,yw.compose(Ng,Dg,_w.set(p,p,p)));continue}let x=f.mesh;x.visible=f.k>0,x.visible&&(f.kind==="radar"?(x.rotation.y=f.spin,x.scale.setScalar(p)):f.kind==="saw"?(x.rotation.set(vd,0,f.spin),x.scale.setScalar(p)):f.kind==="beacon"?x.scale.setScalar(p*(Math.sin(this.time*5+o.S.x)>.2?1:.55)):f.kind==="orb"&&x.scale.setScalar(p*(1+.08*Math.sin(this.time*6)+.6*this.zapT)))}o.fans&&(o.fans.instanceMatrix.needsUpdate=!0)}this.label.on=!!i,this.updatePad(t,i)}updatePad(t,e){let n=this.G,i=this.ready(),r=!!n.moment;if(this.pad.visible=!!e&&!r&&n.playing,this.label.go=!!i&&!r,!e)return;let o=wi[e.building];this.pad.position.set(o.px,0,o.pz);let a=.5+.5*Math.sin(this.time*5);this.padRing.material.color.set(i?"#ffc53d":"#a8f5dc"),this.padDisk.material.color.copy(this.padRing.material.color),this.padRing.material.opacity=i?.7+.3*a:.35,this.padDisk.material.opacity=i?.18+.17*a:.08,this.padRing.scale.setScalar(i?1+.06*a:1),this.padMark.visible=!!i,this.padMark.position.y=1.45+.25*Math.abs(Math.sin(this.time*3.2)),this.padMark.rotation.y+=t*2,i&&(this.label.x=o.px,this.label.y=2.25,this.label.z=o.pz,this.label.text="Drive here to build!"),i&&!this.wasReady&&n.playing&&!r&&(n.ui.toast(`${i.name} is ready to build! Follow the arrow`,"gold"),n.sfx.ready()),this.wasReady=!!i;let l=n.player;i&&!r&&n.playing&&(l.x-o.px)**2+(l.z-o.pz)**2<ka*ka&&n.startBuild(i)}};var fr=0,bd=1,Uh=2,Sd=3,wd=4,vw=7,kh={x:0,z:0},Ed=class{constructor(t,e){this.G=t,this.idx=e;let n=Lm(t.mats);this.group=n.group,this.group.rotation.order="YXZ",this.rotors=n.rotors,this.cargo=n.cargo,t.scene.add(this.group),this.x=wi.pad.x+(Math.random()-.5)*.6,this.y=1.3,this.z=wi.pad.z+(Math.random()-.5)*.6,this.vx=0,this.vy=0,this.vz=0,this.yaw=0,this.state=fr,this.think=.2+e*.1,this.target=-1,this.load=0,this.incoming=0,this.drop=null,this.prey=null,this.pop=0,this.t=Math.random()*10}receive(){this.incoming=Math.max(0,this.incoming-1),this.load++,this.pop=1}scoop(t){let e=this.G.scrap;for(let n=0;n<e.hi&&t>0;n++){if(!e.isFree(n)||e.res[n]!==-1&&e.res[n]!==this.idx)continue;let i=e.px[n]-this.x,r=e.pz[n]-this.z;i*i+r*r<2.2&&(e.grab(n,this.idx),this.incoming++,t--)}return t}hunt(){let t=this.G,e=t.player,n=t.junk.nearestSmall(e.x,e.z,vw,t.unlockedZone);n&&(n.prey=!0,this.prey=n,this.state=wd)}release(){this.prey&&(this.prey.prey=!1),this.prey=null}update(t,e){let n=this.G,i=n.scrap,r=n.player;if(this.t+=t,this.think-=t,this.state===bd&&(this.target<0||!i.isFree(this.target)||i.res[this.target]!==this.idx)&&(this.target=-1,this.state=fr,this.think=0),(this.state===fr||this.state===Sd)&&this.think<=0)if(this.think=.35+Math.random()*.2,Ui.cap-this.load-this.incoming<=0)this.state=Uh;else{let x=i.nearestFree(this.x,this.z,45,this.idx);x>=0?(i.res[x]=this.idx,this.target=x,this.state=bd):this.load>0||this.incoming>0?this.state=Uh:(this.state=Sd,n.levels.wreck&&this.hunt())}this.state===wd&&(!this.prey||!this.prey.alive||this.prey.locked)&&(this.release(),this.state=fr,this.think=.1);let o=this.x,a=Ui.height,l=this.z,c=n.junk.clearance(this.x,this.z);if(this.state===bd){let x=this.target;o=i.px[x],l=i.pz[x];let m=o-this.x,g=l-this.z;if(m*m+g*g<.8&&this.y<Math.max(Ui.height,c)+.6){i.grab(x,this.idx),this.incoming++,this.target=-1;let M=this.scoop(Ui.cap-this.load-this.incoming);this.state=M>0?fr:Uh,this.think=.1}}else if(this.state===Uh){this.think<=0&&(this.think=.5,this.drop=n.relays.nearestUnload(this.x,this.z,kh,0,0));let x=this.drop;o=x?x.x:on.x,l=x?x.z:on.z;let m=o-this.x,g=l-this.z,M=x?4.3:on.y+1.9;a=m*m+g*g<2.5?M:x?Ui.height:Ui.base;let v=a-this.y;if(m*m+v*v+g*g<.5&&this.incoming===0){for(let b=0;b<this.load;b++){let A=this.x+(Math.random()-.5)*.2,S=this.y-.35-b*.06,_=this.z+(Math.random()-.5)*.2;x?n.base.relaySlab(A,S,_,x):n.base.addSlab(A,S,_)}this.load=0,this.drop=null,this.state=fr,this.think=.25}}else if(this.state===wd){let x=this.prey;n.junk.closest(x,this.x,this.z,kh),o=kh.x,l=kh.z,a=Math.max(x.y+x.h+.7,c);let m=o-this.x,g=l-this.z;m*m+g*g<.6&&this.y<a+.8&&(n.junk.hit(x,x.hp+1,this.x,this.z,!1),n.fx.sparks(this.x,this.y-.3,this.z,8),this.release(),this.state=fr,this.think=.4)}else if(this.state===Sd){let x=this.t*.6+this.idx*Math.PI*2/8;o=r.x+Math.cos(x)*2.4,a=Ui.height+.4,l=r.z+Math.sin(x)*2.4}a=Math.max(a,c),Math.hypot(this.x,this.z)<9.4+.8&&Math.hypot(o-this.x,l-this.z)>1.5&&(a=Math.max(a,Ui.base));let h=o-this.x,d=l-this.z,u=Math.hypot(h,d),f=Math.min(Ui.speed,u*2.5);this.vx=Te(this.vx,u>.001?h/u*f:0,4,t),this.vz=Te(this.vz,u>.001?d/u*f:0,4,t),this.vy=Te(this.vy,(a-this.y)*3,4,t);for(let x of e){if(x===this)continue;let m=this.x-x.x,g=this.z-x.z,M=m*m+g*g;if(M<1.2&&M>1e-6){let v=Math.sqrt(M);this.vx+=m/v*(1.1-v)*6*t,this.vz+=g/v*(1.1-v)*6*t}}this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t;let p=Math.hypot(this.vx,this.vz);p>.3&&(this.yaw=am(this.yaw,Math.atan2(this.vx,this.vz),1-Math.exp(-6*t))),this.group.position.set(this.x,this.y+Math.sin(this.t*3.1+this.idx)*.08,this.z),this.group.rotation.set(Math.min(.35,p*.05),this.yaw,0);for(let x of this.rotors)x.rotation.y+=t*45;this.pop=Math.max(0,this.pop-t*6),this.cargo.scale.setScalar(this.load>0?.16+.045*this.load+.08*this.pop:.001)}},Oh=class{constructor(t){this.G=t,this.list=[]}sync(){let t=this.G.stat("drones");for(;this.list.length<t;)this.list.push(new Ed(this.G,this.list.length))}update(t){for(let e of this.list)e.update(t,this.list)}heldScrap(){let t=0;for(let e of this.list)t+=e.load+e.incoming;return t}};var Mw=`
attribute vec3 aColor;
attribute float aSize;
attribute float aAlpha;
uniform float uScale;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vColor = aColor;
  vAlpha = aAlpha;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * uScale / max(0.5, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,bw=`
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  float r = dot(d, d);
  if (r > 0.25) discard;
  gl_FragColor = vec4(vColor, vAlpha * (1.0 - smoothstep(0.1, 0.25, r)));
  #include <colorspace_fragment>
}`,Oa=class{constructor(t,e,n){this.max=e,this.n=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.vel=new Float32Array(e*3),this.age=new Float32Array(e),this.life=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e);let i=new me,r=(o,a)=>new Me(o,a).setUsage(Oe);this.aPos=r(this.pos,3),this.aCol=r(this.col,3),this.aSize=r(this.size,1),this.aAlpha=r(this.alpha,1),i.setAttribute("position",this.aPos),i.setAttribute("aColor",this.aCol),i.setAttribute("aSize",this.aSize),i.setAttribute("aAlpha",this.aAlpha),i.setDrawRange(0,0),this.mat=new zn({uniforms:{uScale:{value:600}},vertexShader:Mw,fragmentShader:bw,transparent:!0,depthWrite:!1,blending:n}),this.points=new qs(i,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=4,t.add(this.points)}emit(t,e,n,i,r,o,a,l,c,h,d,u,f){if(this.n>=this.max)return;let p=this.n++,x=p*3;this.pos[x]=t,this.pos[x+1]=e,this.pos[x+2]=n,this.vel[x]=i,this.vel[x+1]=r,this.vel[x+2]=o,this.col[x]=a.r,this.col[x+1]=a.g,this.col[x+2]=a.b,this.age[p]=0,this.life[p]=l,this.s0[p]=c,this.s1[p]=h,this.a0[p]=d,this.grav[p]=u,this.drag[p]=f,this.size[p]=c,this.alpha[p]=d}move(t,e){let n=t*3,i=e*3;for(let r=0;r<3;r++)this.pos[i+r]=this.pos[n+r],this.vel[i+r]=this.vel[n+r],this.col[i+r]=this.col[n+r];this.age[e]=this.age[t],this.life[e]=this.life[t],this.s0[e]=this.s0[t],this.s1[e]=this.s1[t],this.a0[e]=this.a0[t],this.grav[e]=this.grav[t],this.drag[e]=this.drag[t]}update(t){let e=0;for(;e<this.n;){if(this.age[e]+=t,this.age[e]>=this.life[e]){this.n--,e<this.n&&this.move(this.n,e);continue}let n=e*3,i=Math.exp(-this.drag[e]*t);this.vel[n]*=i,this.vel[n+1]=this.vel[n+1]*i-this.grav[e]*t,this.vel[n+2]*=i,this.pos[n]+=this.vel[n]*t,this.pos[n+1]+=this.vel[n+1]*t,this.pos[n+2]+=this.vel[n+2]*t,this.pos[n+1]<.03&&(this.pos[n+1]=.03,this.vel[n+1]*=-.3);let r=this.age[e]/this.life[e];this.size[e]=this.s0[e]+(this.s1[e]-this.s0[e])*r,this.alpha[e]=this.a0[e]*(1-r)*(1-r),e++}this.points.geometry.setDrawRange(0,this.n),this.n&&(this.aPos.needsUpdate=!0,this.aCol.needsUpdate=!0,this.aSize.needsUpdate=!0,this.aAlpha.needsUpdate=!0)}},Fh=class{constructor(t){this.G=t,this.sparkP=new Oa(t.scene,320,Js),this.dustP=new Oa(t.scene,320,ji),this.chipP=new Oa(t.scene,480,ji),this.hot=new lt("#ffe08a"),this.warm=new lt("#ff8a3d"),this.dustC=new lt("#9a8a78"),this.fire=new lt("#ff5a1f"),this.smoke=new lt("#4a4440"),this.gold=new lt("#ffd34a"),this.mag=new lt("#3fb8ff"),this.ringGeo=new li(.86,1,48).rotateX(-Math.PI/2),this.rings=[],this.floats=[],this.trauma=0,this.time=0,this.shakeX=0,this.shakeY=0}setScale(t,e){let n=t/(2*Math.tan(e*Math.PI/360));this.sparkP.mat.uniforms.uScale.value=n,this.dustP.mat.uniforms.uScale.value=n,this.chipP.mat.uniforms.uScale.value=n}chips(t,e,n,i,r,o,a,l=1){let c=Math.random;for(let h=0;h<r;h++){let d=c()*Math.PI*2,u=(.8+c()*1.6)*l;this.chipP.emit(t,e,n,Math.cos(d)*u*.6+o*u,(2.2+c()*2.4)*Math.sqrt(l),Math.sin(d)*u*.6+a*u,i,.4+c()*.3,.13+c()*.06,.07,1,16,.6)}}sparks(t,e,n,i){let r=Math.random;for(let o=0;o<i;o++){let a=r()*Math.PI*2,l=3+r()*4,c=.3+r()*.9;this.sparkP.emit(t,e,n,Math.cos(a)*l,c*l,Math.sin(a)*l,r()<.5?this.hot:this.warm,.25+r()*.25,.14,.03,1,16,1.5)}}dust(t,e,n,i,r){let o=Math.random;for(let a=0;a<i;a++){let l=o()*Math.PI*2,c=(.5+o())*r;this.dustP.emit(t+Math.cos(l)*.3*r,e+o()*.3,n+Math.sin(l)*.3*r,Math.cos(l)*c,.6+o()*.8,Math.sin(l)*c,this.dustC,.6+o()*.4,.5*r,1.3*r,.55,-.4,2.2)}}impact(t,e,n,i){let r=Math.random;this.sparkP.emit(t,e,n,0,.3,0,this.hot,.11,.45*i,.1,1,0,2);let o=Math.round(3+3*i),a=Math.sqrt(i);for(let l=0;l<o;l++){let c=r()*Math.PI*2,h=(3+r()*4)*a;this.sparkP.emit(t,e,n,Math.cos(c)*h,(.4+r()*.9)*h,Math.sin(c)*h,r()<.5?this.hot:this.warm,.22+r()*.22,.12*a,.03,1,16,1.5)}}confetti(t,e,n,i=60){let r=Math.random,o=this.confC||(this.confC=["#ffd34a","#4fe3cf","#ff6b5a","#7fb2ff","#ffffff","#b98cff"].map(a=>new lt(a)));for(let a=0;a<i;a++){let l=r()*Math.PI*2,c=1+r()*3.5;this.chipP.emit(t,e,n,Math.cos(l)*c,5+r()*5,Math.sin(l)*c,o[a%o.length],1.4+r()*.8,.16,.12,1,6,2.2)}}explode(t,e,n){let i=Math.random;for(let r=0;r<6;r++)this.sparkP.emit(t+(i()-.5)*.6,e+i()*.5,n+(i()-.5)*.6,(i()-.5)*1.5,1+i()*1.5,(i()-.5)*1.5,r<2?this.hot:this.fire,.22+i()*.12,2+i()*.8,.5,1,0,3);for(let r=0;r<26;r++){let o=i()*Math.PI*2,a=2+i()*5,l=.4+i()*1.1;this.sparkP.emit(t,e,n,Math.cos(o)*a,l*a,Math.sin(o)*a,i()<.4?this.hot:this.fire,.35+i()*.35,.5+i()*.4,.1,1,9,2.2)}for(let r=0;r<14;r++){let o=i()*Math.PI*2,a=.6+i()*1.6;this.dustP.emit(t+Math.cos(o)*.4,e+i()*.6,n+Math.sin(o)*.4,Math.cos(o)*a,1.2+i()*1.6,Math.sin(o)*a,this.smoke,1+i()*.6,.9,2.4,.7,-.6,1.6)}}glint(t,e,n){let i=Math.random;this.sparkP.emit(t,e,n,0,.3,0,this.gold,.45,.4,.02,1,0,1);for(let r=0;r<2;r++)this.sparkP.emit(t,e,n,(i()-.5)*.8,.5+i()*.6,(i()-.5)*.8,this.hot,.5+i()*.3,.14,.02,1,0,1)}magnetSpark(t,e,n){let i=Math.random;this.sparkP.emit(t,e,n,(i()-.5)*.4,.2+i()*.3,(i()-.5)*.4,this.mag,.35,.13,.02,1,0,2)}coins(t,e,n,i=30){let r=Math.random;for(let o=0;o<i;o++){let a=r()*Math.PI*2,l=1.2+r()*2.8;this.sparkP.emit(t,e,n,Math.cos(a)*l,4+r()*4,Math.sin(a)*l,r()<.3?this.hot:this.gold,.7+r()*.5,.2,.08,1,14,.8)}}ring(t,e,n,i="#ffe7a0",r=.4,o=.3){let a=this.rings.find(l=>!l.on);if(!a){if(this.rings.length>=8)return;let l=new fn({transparent:!0,opacity:0,depthWrite:!1,fog:!1}),c=new zt(this.ringGeo,l);c.renderOrder=3,this.G.scene.add(c),a={m:c,mat:l,on:!1,t:0,dur:.4,R:1},this.rings.push(a)}a.on=!0,a.t=0,a.R=n,a.dur=r,a.from=o,a.mat.color.set(i),a.m.position.set(t,.32,e),a.m.scale.set(o,1,o),a.m.visible=!0}float(t,e,n,i,r=""){let o=this.G.ui&&this.G.ui.el.labels;if(!o)return;let a=this.floats.find(l=>!l.on);if(!a){if(this.floats.length>=14)return;let l=document.createElement("div");l.style.display="none",o.appendChild(l),a={d:l,on:!1,t:0,dur:1,x:0,y:0,z:0},this.floats.push(a)}a.on=!0,a.t=0,a.dur=r==="big"?1.7:1,a.x=e,a.y=n,a.z=i,a.d.className="lbl flt"+(r?" "+r:""),a.d.textContent=t}shake(t){this.trauma=Math.min(1,this.trauma+t)}update(t){this.time+=t,this.sparkP.update(t),this.dustP.update(t),this.chipP.update(t);for(let i of this.rings){if(!i.on)continue;i.t+=t;let r=Math.min(1,i.t/i.dur),o=i.from+(i.R-i.from)*Hn(r);i.m.scale.set(o,1,o),i.mat.opacity=.9*(1-r),r>=1&&(i.on=!1,i.m.visible=!1)}for(let i of this.floats)i.on&&(i.t+=t,i.t>=i.dur&&(i.on=!1));this.trauma=Math.max(0,this.trauma-t*1.8);let e=this.trauma*this.trauma,n=this.time;this.shakeX=e*.45*(Math.sin(n*47.3)+Math.sin(n*23.1)*.5),this.shakeY=e*.35*(Math.sin(n*41.7+1.3)+Math.sin(n*19.9)*.5)}};var Hg={a:[1150,1750],e:[750,2700],i:[480,3300],o:[780,1250],u:[520,1050]},Sw={yay:[[1,1.12,.09,"e"],[1.25,1.4,.09,"a"],[1.5,1.95,.22,"i"]],whee:[[1.1,1,.07,"u",.8],[1.15,2.3,.48,"i",.8]],whoa:[[1.7,1.25,.12,"o",.55],[1.15,.78,.32,"a",.55]],hm:[[.95,.92,.12,"u",.42],[.98,1.45,.22,"e",.42]],nngh:[[.8,.84,.2,"u",.6],[.84,.7,.32,"o",.6]],chirp:[[1.5,1.7,.06,"i",1.35],[1.8,2.15,.09,"i",1.35]],hum:[[.9,.95,.24,"u",.27],[1.05,1,.2,"u",.27],[.95,1.12,.32,"o",.27]],hehe:[[1.35,1.55,.06,"i",.75],[1.2,1.35,.06,"e",.75],[1.5,1.75,.09,"i",.75]],tada:[[1,1.02,.1,"a",.8],[1.5,1.56,.26,"a",.8]],wow:[[.95,1.6,.3,"o",.55],[1.55,1.3,.18,"u",.55]],aww:[[1.4,1,.22,"a",.38],[1.05,.76,.34,"u",.38]]},Bg=Object.keys(Hg);function ww(){let s=[],t=3+Math.floor(Math.random()*2),e=1+Math.random()*.3;for(let n=0;n<t;n++){let i=Math.min(1.8,Math.max(.85,e+(Math.random()-.45)*.5));s.push([e,i,.06+Math.random()*.06,Bg[Math.floor(Math.random()*Bg.length)],.5]),e=i}return s}var zh=class{constructor(t){this.G=t,this.ctx=null,this.on=!!t.settings.sound&&!t.muted,this.last=Object.create(null),this.birdT=4}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{this.ctx=null;return}let e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.on?.7:0;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=12,n.ratio.value=5,n.attack.value=.003,n.release.value=.15,this.out=e.createGain(),this.out.gain.value=.7,this.master.connect(n),n.connect(this.out),this.out.connect(e.destination);let i=Math.floor(e.sampleRate*1.5);this.noiseBuf=e.createBuffer(1,i,e.sampleRate);let r=this.noiseBuf.getChannelData(0);for(let o=0;o<i;o++)r[o]=Math.random()*2-1;this.startWind()}this.resume()}startWind(){let t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=380,n.Q.value=.7;let i=t.createOscillator();i.frequency.value=.13;let r=t.createGain();r.gain.value=160,i.connect(r),r.connect(n.frequency),this.windGain=t.createGain(),this.windGain.gain.value=0,e.connect(n),n.connect(this.windGain),this.windGain.connect(this.master),e.start(),i.start()}setOn(t){this.on=t&&!this.G.muted,this.master&&this.master.gain.setTargetAtTime(this.on?.7:0,this.ctx.currentTime,.05)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})}resume(){var e;let t=(e=this.ctx)==null?void 0:e.state;t&&t!=="running"&&t!=="closed"&&this.ctx.resume().catch(()=>{})}live(){return!!this.ctx&&this.on&&this.ctx.state==="running"}ok(t,e){if(!this.live())return!1;let n=this.ctx.currentTime;return n-(this.last[t]??-9)<e?!1:(this.last[t]=n,!0)}tone(t,e,n,i,r,o=0){let a=this.ctx,l=a.currentTime+o,c=a.createOscillator();c.type=i,c.frequency.setValueAtTime(t,l),e!==t&&c.frequency.exponentialRampToValueAtTime(e,l+n);let h=a.createGain();h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(r,l+.008),h.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(h),h.connect(this.master),c.start(l),c.stop(l+n+.03)}noise(t,e,n,i,r,o,a=0){let l=this.ctx,c=l.currentTime+a,h=l.createBufferSource();h.buffer=this.noiseBuf;let d=l.createBiquadFilter();d.type=n,d.frequency.setValueAtTime(i,c),r!==i&&d.frequency.exponentialRampToValueAtTime(r,c+t),d.Q.value=o;let u=l.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(e,c+.005),u.gain.exponentialRampToValueAtTime(1e-4,c+t),h.connect(d),d.connect(u),u.connect(this.master),h.start(c,Math.random()*Math.max(0,1.4-t),t+.05)}hit(t){if(!this.ok("hit",.05))return;let e=.85+Math.random()*.3;this.noise(.09,.35,"bandpass",2400*e,900,1.2),this.tone(t?140:190*e,60,.12,"sine",.45),this.tone(620*e,380,.07,"square",.05)}smash(t){if(this.ok("smash",.06)){this.noise(.35+t*.25,.5,"lowpass",3200,300,.8),this.tone(110-t*30,40,.3+t*.2,"sine",.55);for(let e of[523,659,932])this.tone(e*(.9+Math.random()*.2),e*.8,.25,"triangle",.05)}}crunch(t){if(!this.ok("crunch",.07))return;let e=.8+Math.random()*.4;this.noise(.07+.06*t,.1+.14*t,"bandpass",1800*e,700*e,.9),this.tone(160*e,70,.06,"triangle",.06+.06*t)}charge(){this.live()&&(this.tone(180,1250,.62,"sawtooth",.05),this.tone(360,2500,.62,"sine",.06),this.noise(.62,.12,"bandpass",600,5200,2))}powerBoom(t){if(!this.live())return;this.noise(.7,.5,"lowpass",3e3,120,.9),this.tone(90,30,.6,"sine",.7),(t?[523,659,784,1047,1319]:[659,784,1047]).forEach((n,i)=>this.tone(n,n*1.01,.3,"triangle",.13,.08+i*.07))}pickup(t){if(!this.ok("pick",.035))return;let e=520+520*t;this.tone(e,e*1.25,.07,"sine",.12)}full(){this.ok("full",.5)&&(this.tone(440,440,.1,"square",.06),this.tone(330,330,.16,"square",.06,.11))}drop(){if(!this.ok("drop",.045))return;let t=.8+Math.random()*.4;this.tone(240*t,120*t,.08,"triangle",.18),this.noise(.05,.12,"bandpass",1500,800,1)}press(){this.ok("press",.1)&&(this.tone(95,38,.32,"sine",.6),this.noise(.22,.35,"lowpass",1800,200,.7),this.tone(180,90,.1,"square",.06))}cube(){this.ok("cube",.06)&&(this.tone(880,880,.12,"triangle",.14),this.tone(1320,1320,.18,"sine",.1,.05))}buy(){this.live()&&[523,659,784,1047].forEach((t,e)=>this.tone(t,t,.14,"triangle",.16,e*.06))}unlockZone(){this.live()&&([392,523,659,784,1047].forEach((t,e)=>this.tone(t,t,.3,"triangle",.18,e*.09)),this.noise(.8,.1,"highpass",3e3,6e3,.5,.1))}blast(){this.ok("blast",.2)&&(this.noise(.45,.45,"lowpass",2500,150,.9),this.tone(70,32,.45,"sine",.6))}monster(){this.live()&&(this.tone(233,233,.22,"sawtooth",.12),this.tone(294,294,.22,"sawtooth",.1),this.tone(233,233,.42,"sawtooth",.12,.27),this.tone(294,294,.42,"sawtooth",.1,.27),this.noise(1.1,.32,"lowpass",220,700,1.2),this.tone(55,110,.9,"square",.12,.05))}ready(){this.ok("ready",1)&&(this.tone(784,784,.16,"triangle",.17),this.tone(1175,1175,.3,"triangle",.17,.13))}built(){this.live()&&(this.noise(.3,.3,"lowpass",900,120,.8),this.tone(110,70,.3,"sine",.45),[523,659,784,1047].forEach((t,e)=>this.tone(t,t*1.01,.28,"triangle",.15,.12+e*.08)))}launch(){this.ok("launch",.3)&&(this.tone(90,260,.22,"square",.12),this.noise(.5,.22,"bandpass",600,2400,1.2,.03))}saw(){this.ok("saw",.1)&&(this.noise(.09,.1,"bandpass",3200,2600,3),this.tone(220,200,.08,"sawtooth",.04))}bump(t){this.ok("bump",.15)&&(this.tone(150,70,.12,"triangle",.16+.14*t),this.noise(.08,.18,"lowpass",1400,300,.8))}engine(t,e,n){if(!this.ctx||!this.master)return;let i=this.ctx;if(!this.eng){let l=i.createGain();l.gain.value=0;let c=i.createBiquadFilter();c.type="lowpass",c.frequency.value=300,c.Q.value=2;let h=i.createOscillator();h.type="sawtooth",h.frequency.value=40;let d=i.createOscillator();d.type="square",d.frequency.value=60;let u=i.createGain();u.gain.value=.35,h.connect(c),d.connect(u),u.connect(c),c.connect(l),l.connect(this.master);let f=i.createBufferSource();f.buffer=this.noiseBuf,f.loop=!0;let p=i.createBiquadFilter();p.type="bandpass",p.frequency.value=1300,p.Q.value=1.4;let x=i.createGain();x.gain.value=.5;let m=i.createOscillator();m.type="square",m.frequency.value=8;let g=i.createGain();g.gain.value=.5,m.connect(g),g.connect(x.gain);let M=i.createGain();M.gain.value=0,f.connect(p),p.connect(x),x.connect(M),M.connect(this.master),h.start(),d.start(),f.start(),m.start(),this.eng={g:l,lp:c,o1:h,o2:d,rg:M,lfo:m}}let r=this.eng,o=i.currentTime,a=38+44*e+26*n;r.o1.frequency.setTargetAtTime(a,o,.08),r.o2.frequency.setTargetAtTime(a*1.505,o,.08),r.lp.frequency.setTargetAtTime(220+650*e+650*n,o,.08),r.g.gain.setTargetAtTime(t?.35*(.02+.045*e+.04*n):0,o,.12),r.rg.gain.setTargetAtTime(t?.35*.045*e:0,o,.08),r.lfo.frequency.setTargetAtTime(5+15*e,o,.1)}thud(t){this.ok("thud",.07)&&(this.tone(85-25*t,34,.22+.18*t,"sine",.35+.25*t),this.noise(.16+.1*t,.3,"lowpass",900,150,.8))}crash(t=1.2,e=6){if(this.ok("crash",.4)){this.noise(Math.min(1.4,t),.42,"lowpass",1800,140,.7);for(let n=0;n<e;n++){let i=n/e*t*.8+Math.random()*.06;this.tone(70+Math.random()*30,32,.28,"sine",.36,i),this.noise(.18,.2,"bandpass",1800+Math.random()*1500,600,1.4,i),Math.random()<.5&&this.tone(700+Math.random()*500,500,.12,"square",.03,i)}}}boom(){this.ok("boom",.09)&&(this.noise(.9,.6,"lowpass",4200,120,.7),this.tone(62,26,.7,"sine",.75),this.noise(.25,.25,"highpass",2500,900,.6))}coins(){this.live()&&[1319,1568,1976,2637,1976,2637].forEach((t,e)=>this.tone(t,t,.12,"triangle",.1,e*.055))}bloom(){this.live()&&([659,784,988,1175,1319,1568].forEach((t,e)=>this.tone(t,t*1.005,.5,"sine",.12,e*.07)),this.noise(1.1,.05,"highpass",5e3,9e3,.4,.15))}win(){this.live()&&[523,659,784,1047,784,1047,1319].forEach((t,e)=>this.tone(t,t,.35,"triangle",.16,e*.12))}tap(){this.ok("tap",.04)&&this.tone(660,660,.04,"sine",.08)}voice(t){let e=t==="babble"?ww():Sw[t];if(!e||!this.live())return;let n=480+Math.random()*100,i=this.ctx.currentTime+.02;for(let[r,o,a,l,c=1]of e){let h=.97+Math.random()*.06;this.blip(i,n*r*h,n*o*h,a,l,.22*c),i+=a+.035}}blip(t,e,n,i,r,o){let a=this.ctx,l=a.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(e,t),l.frequency.exponentialRampToValueAtTime(n,t+i);let c=a.createOscillator();c.frequency.value=23;let h=a.createGain();h.gain.value=e*.03,c.connect(h),h.connect(l.frequency);let d=a.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.exponentialRampToValueAtTime(o,t+.015),d.gain.setValueAtTime(o,t+i*.55),d.gain.exponentialRampToValueAtTime(1e-4,t+i),Hg[r].forEach((u,f)=>{let p=a.createBiquadFilter();p.type="bandpass",p.frequency.value=u,p.Q.value=4.5;let x=a.createGain();x.gain.value=f?1.1:2,l.connect(p),p.connect(x),x.connect(d)}),d.connect(this.master),l.start(t),c.start(t),l.stop(t+i+.03),c.stop(t+i+.03)}chirp(){let t=2600+Math.random()*1600,e=2+Math.floor(Math.random()*3);for(let n=0;n<e;n++)this.tone(t,t*(1.15+Math.random()*.2),.07,"sine",.035,n*.11)}ambience(t,e){!this.ctx||!this.windGain||(this.windGain.gain.setTargetAtTime(.02+.1*(1-e),this.ctx.currentTime,.5),!(!this.live()||e<.2)&&(this.birdT-=t,this.birdT<=0&&(this.birdT=(2+Math.random()*5)/(.3+e),this.chirp())))}};var Gg={KeyW:"u",ArrowUp:"u",KeyS:"d",ArrowDown:"d",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r"},Bh=class{constructor(t,e,n){this.app=t,this.canvas=e,this.joy=n,this.knob=n.querySelector("i"),this.dir={x:0,z:0,mag:0},this.enabled=!1,this.pid=null,this.cx=0,this.cy=0,this.px=0,this.py=0,this.lx=0,this.ly=0,this.keys=new Set,this.kx=0,this.kz=0,e.addEventListener("pointerdown",i=>this.down(i)),window.addEventListener("pointermove",i=>this.move(i),{passive:!0}),window.addEventListener("pointerup",i=>this.up(i)),window.addEventListener("pointercancel",i=>this.up(i)),window.addEventListener("keydown",i=>this.key(i,!0)),window.addEventListener("keyup",i=>this.key(i,!1)),window.addEventListener("blur",()=>{this.keys.clear(),this.recount(),this.release()}),t.addEventListener("contextmenu",i=>i.preventDefault())}local(t){let e=this.app.getBoundingClientRect();this.lx=t.clientX-e.left,this.ly=t.clientY-e.top}down(t){if(!(!this.enabled||this.pid!==null||t.pointerType==="mouse"&&t.button!==0)){t.preventDefault(),this.pid=t.pointerId;try{this.canvas.setPointerCapture(t.pointerId)}catch{}this.local(t),this.cx=this.px=this.lx,this.cy=this.py=this.ly,this.joy.classList.add("on"),this.draw()}}move(t){t.pointerId===this.pid&&(this.local(t),this.px=this.lx,this.py=this.ly,this.draw())}up(t){t.pointerId===this.pid&&this.release()}release(){this.pid=null,this.joy.classList.remove("on")}draw(){let t=this.px-this.cx,e=this.py-this.cy,n=Math.hypot(t,e),i=n>34?34/n:1;this.joy.style.transform=`translate(${this.cx}px, ${this.cy}px)`,this.knob.style.transform=`translate(${t*i}px, ${e*i}px)`}key(t,e){if(!e&&t.key==="Meta"){this.keys.clear(),this.recount();return}if(Gg[t.code]){if(e){if(t.metaKey||t.ctrlKey||t.altKey)return;this.keys.add(t.code),this.enabled&&t.preventDefault()}else this.keys.delete(t.code);this.recount()}}recount(){let t=0,e=0,n=0,i=0;for(let r of this.keys){let o=Gg[r];o==="u"?t=1:o==="d"?e=1:o==="l"?n=1:i=1}this.kx=i-n,this.kz=e-t}read(){let t=0,e=0,n=0;if(this.enabled){if(this.kx||this.kz){t=this.kx,e=this.kz;let i=Math.hypot(t,e);i>0&&(t/=i,e/=i,n=1)}if(!n&&this.pid!==null){let i=this.px-this.cx,r=this.py-this.cy,o=Math.hypot(i,r);o>5&&(t=i/o,e=r/o,n=Math.max(0,Math.min(1,(o/46-.08)/.55)))}}return this.dir.x=t,this.dir.z=e,this.dir.mag=n,this.dir}};var Vg=2*Math.PI*8,Fa=6,Ew=["app","smog","labels","btnBolts","bolts","btnProj","pIcon","pName","pN","pOf","pBar","btnSet","toasts","hint","hintText","fever","feverBar","feverT","btnUp","badge","backdrop","sheetUp","sBolts","upList","sheetProj","pSite","projList","projFoot","btnSheetNext","sheetSet","togSound","togVib","togVoice","btnReset","confirmReset","btnResetNo","btnResetYes","saveNote","title","btnPlay","titleNote","win","wTime","wJunk","wBolts","btnNext","btnKeep","lanes","nCard","ncIcon","ncName","ncRank","ncText","ncWhy","ncBuy","zcard","zcKind","zcTitle","zcList","upcard","ucKind","ucTitle","ucList"],ks=new D,Hh=class{constructor(t){this.G=t,this.el={};for(let e of Ew)this.el[e]=document.getElementById(e);this.w=1,this.h=1,this.shown={bolts:-1,built:-1,stock:-1,smog:-1,levels:""},this.affordable=0,this.sheetOpen=null,this.opener=null,this.modalOpen=!1,this.hintNow="",this.fullToasts=0,this.edgeT=-99,this.saveT=0,this.el.toasts.setAttribute("aria-live","polite"),this.toastList=[],this.sel=null,this.buildSkills(),this.makeLabels(),this.bind();for(let e of[this.el.sheetUp,this.el.sheetProj,this.el.sheetSet,document.getElementById("sheetCheat")])this.swipe(e)}setSize(t,e){this.w=t,this.h=e}bind(){let t=this.el,e=this.G,n=(r,o)=>r.addEventListener("click",()=>{e.sfx.tap(),this.open(o,r)});n(t.btnUp,t.sheetUp),n(t.btnBolts,t.sheetUp),n(t.btnProj,t.sheetProj),n(t.btnSet,t.sheetSet),t.backdrop.addEventListener("click",()=>this.close()),this.lastTap=0,t.upList.addEventListener("click",r=>{let o=r.target.closest(".node");if(!o)return;let a=cn[Number(o.dataset.i)],l=performance.now();if(a===this.sel&&l-this.lastTap<400){this.lastTap=0,this.buySel();return}this.lastTap=l,e.sfx.tap(),this.select(a)}),t.ncBuy.addEventListener("click",()=>this.buySel()),t.zcard.addEventListener("pointerdown",()=>this.hideZone());for(let r of document.querySelectorAll("[data-close]"))r.addEventListener("click",()=>this.close());window.addEventListener("keydown",r=>{r.key==="Escape"&&this.close()}),t.togSound.addEventListener("click",()=>{e.settings.sound=!e.settings.sound,e.settings.sound&&e.sfx.unlock(),e.sfx.setOn(e.settings.sound),this.syncToggles(),e.save()}),t.togVoice.addEventListener("click",()=>{e.settings.voice=!e.settings.voice,this.syncToggles(),e.settings.voice&&(e.sfx.unlock(),e.sfx.voice("chirp")),e.save()}),t.togVib.addEventListener("click",()=>{e.settings.vib=!e.settings.vib,this.syncToggles(),e.settings.vib&&e.vibrate(20),e.save()}),t.btnReset.addEventListener("click",()=>{t.confirmReset.classList.add("on"),t.btnReset.style.display="none",t.btnResetNo.focus({preventScroll:!0})}),t.btnResetNo.addEventListener("click",()=>{this.hideConfirm(),t.btnReset.focus({preventScroll:!0})}),t.btnResetYes.addEventListener("click",()=>{t.btnResetYes.disabled||(t.btnResetYes.disabled=!0,t.btnResetNo.disabled=!0,t.btnResetYes.textContent="Wiping\u2026",e.reset())});let i=r=>r.addEventListener("click",()=>{r.disabled||(r.disabled=!0,r.textContent="Travelling\u2026",e.nextSite())});i(t.btnNext),i(t.btnSheetNext),t.btnPlay.addEventListener("click",()=>e.play()),t.btnKeep.addEventListener("click",()=>this.hideSite()),this.syncToggles()}syncToggles(){this.el.togSound.setAttribute("aria-pressed",String(!!this.G.settings.sound)),this.el.togVib.setAttribute("aria-pressed",String(!!this.G.settings.vib)),this.el.togVoice.setAttribute("aria-pressed",String(!!this.G.settings.voice))}hideConfirm(){this.el.confirmReset.classList.remove("on"),this.el.btnReset.style.display=""}open(t,e){this.close(!0),this.opener=e,this.sheetOpen=t,t.style.transform="",this.el.backdrop.style.opacity="",t.classList.add("on"),this.el.backdrop.classList.add("on"),this.G.input.release(),t===this.el.sheetUp&&this.openSkills(),t===this.el.sheetProj&&this.renderProjects(),t===this.el.sheetSet&&this.saveStatus(!0);let n=t.querySelector("[data-close]");n&&n.focus({preventScroll:!0})}close(t){var n,i,r,o;if(!this.sheetOpen)return;let e=this.sheetOpen;e.classList.remove("on"),e.style.transform="",this.el.backdrop.classList.remove("on"),this.el.backdrop.style.opacity="",this.sheetOpen=null,this.hideConfirm(),!t&&this.opener&&this.opener.focus({preventScroll:!0}),(i=(n=this.G).showDrones)==null||i.call(n),(o=(r=this.G).showLook)==null||o.call(r)}swipe(t){let e=this.el.backdrop,n=t.querySelector(".list, .set"),i=null,r=!1,o=(h,d,u,f,p)=>{this.sheetOpen!==t||i||(i={id:h,x0:d,y0:u,dy:0,drag:!1,fromList:!!n&&n.contains(p),pts:[[f,u]]})},a=(h,d,u,f)=>{if(!i||i.id!==h)return!1;let p=d-i.x0,x=u-i.y0;if(i.pts.push([f,u]),i.pts.length>8&&i.pts.shift(),!i.drag){if(Math.abs(p)>10&&Math.abs(p)>Math.abs(x)||x<-6)return i=null,!1;if(x<6)return!1;if(i.fromList&&n.scrollTop>0)return i=null,!1;i.drag=!0,i.y0=u,t.style.transition="none",e.style.transition="none"}return i.dy=Math.max(0,u-i.y0),t.style.transform=`translateY(${i.dy.toFixed(1)}px)`,e.style.opacity=String(1-.9*Math.min(1,i.dy/(t.offsetHeight||1))),!0},l=(h,d)=>{if(!i||i.id!==h)return;let u=i;if(i=null,!u.drag)return;r=!0,setTimeout(()=>r=!1,0);let f=u.pts,p=f.length-1;for(;p>0&&d-f[p-1][0]<100;)p--;let x=Math.max(1,f[f.length-1][0]-f[p][0]),m=(f[f.length-1][1]-f[p][1])/x;t.style.transition="",e.style.transition="",u.dy>(t.offsetHeight||1)*.25||m>.5&&u.dy>12?this.close():(t.style.transform="",e.style.opacity="")};t.addEventListener("touchstart",h=>{let d=h.changedTouches[0];h.touches.length===1&&o(d.identifier,d.clientX,d.clientY,h.timeStamp,h.target)},{passive:!0}),t.addEventListener("touchmove",h=>{for(let d of h.changedTouches)a(d.identifier,d.clientX,d.clientY,h.timeStamp)&&h.cancelable&&h.preventDefault()},{passive:!1});let c=h=>{for(let d of h.changedTouches)l(d.identifier,h.timeStamp)};t.addEventListener("touchend",c),t.addEventListener("touchcancel",c),t.addEventListener("pointerdown",h=>{h.pointerType!=="mouse"||h.button!==0||o("m",h.clientX,h.clientY,h.timeStamp,h.target)}),window.addEventListener("pointermove",h=>{h.pointerType==="mouse"&&a("m",h.clientX,h.clientY,h.timeStamp)&&h.preventDefault()}),window.addEventListener("pointerup",h=>{h.pointerType==="mouse"&&l("m",h.timeStamp)}),t.addEventListener("click",h=>{r&&(h.stopPropagation(),h.preventDefault())},!0)}buildSkills(){let t=this.el;t.lanes.innerHTML=Ia.map(l=>`<div><svg><use href="#${l.icon}"/></svg>${l.name}</div>`).join("");let e=new Map(cn.map(l=>[`${l.lane}:${l.tier}`,l])),n=l=>cn.filter(c=>c.lane===l).map(c=>c.tier),i=Ia.map((l,c)=>Math.min(...n(c))),r=Ia.map((l,c)=>Math.max(...n(c))),o=(l,c)=>cn.filter(h=>h.lane===l&&h.tier<c).pop()||null,a="";for(let l=1;l<=vg;l++){let c=l>1&&Ns(l)!==Ns(l-1);a+=`<div class="tier${c?" gate":""}" data-t="${l}">`,c&&(a+='<div class="gate-l"><svg><use href="#i-lock"/></svg><span></span></div>');for(let h=0;h<Ia.length;h++){let d=e.get(`${h}:${l}`),u=l>i[h]?o(h,l):null;if(d){let f=d.to>d.from?`<span class="pp">${"<i></i>".repeat(d.to-d.from+1)}</span>`:"";a+=`<div class="cell">${u?`<i class="ln lu" data-d="${u.i}"></i>`:""}${l<r[h]?`<i class="ln ld" data-d="${d.i}"></i>`:""}<button class="node" data-i="${d.i}"><svg><use href="#${d.u.icon}"/></svg>${f}<span class="lk"><svg><use href="#i-lock"/></svg></span></button><span class="nm">${d.name}</span></div>`}else a+=`<div class="cell">${u&&l<r[h]?`<i class="ln lt" data-d="${u.i}"></i>`:""}</div>`}a+="</div>"}t.upList.innerHTML=a,this.nodeEls=cn.map(l=>{let c=t.upList.querySelector(`.node[data-i="${l.i}"]`);return{n:l,btn:c,nm:c.parentElement.querySelector(".nm"),pips:[...c.querySelectorAll(".pp i")],key:""}}),this.links=[...t.upList.querySelectorAll(".ln")].map(l=>({el:l,d:cn[Number(l.dataset.d)],on:null})),this.tierEls=[...t.upList.querySelectorAll(".tier")].map(l=>({el:l,t:Number(l.dataset.t),lbl:l.querySelector(".gate-l span"),key:""}))}openSkills(){let t=this.G,e=Th(t);this.sel=e?e.n:this.sel||cn[0],this.renderSkills(!0);let n=1;for(let o of cn)si(t,o).avail&&(n=Math.max(n,o.tier));let i=this.tierEls[n-1].el,r=this.el.upList;r.scrollTop=Math.max(0,i.offsetTop-r.clientHeight*.4)}select(t){this.sel=t,this.renderSkills(!1)}buySel(){let t=this.sel;if(!t)return;let e=this.nodeEls.find(i=>i.n===t),n=La(this.G,t);if(e&&this.flash(e.btn,n?"pop":"no"),!!n){if(si(this.G,t).done){let i=null;for(let r of cn)r.lane===t.lane&&r.tier>t.tier&&(!i||r.tier<i.tier)&&(i=r);if(i){this.sel=i;let r=this.nodeEls.find(o=>o.n===i);r&&this.reveal(r.btn)}}this.renderSkills(!0)}}reveal(t){let e=this.el.upList,n=e.getBoundingClientRect(),i=t.getBoundingClientRect(),r=0;i.top<n.top+12?r=i.top-n.top-12:i.bottom>n.bottom-12&&(r=i.bottom-n.bottom+12),r&&e.scrollTo({top:e.scrollTop+r,behavior:"smooth"})}flash(t,e){t.classList.remove("pop","no"),t.offsetWidth,t.classList.add(e),clearTimeout(t._fl),t._fl=setTimeout(()=>t.classList.remove(e),420)}renderSkills(t){let e=this.G,n=this.el;for(let a of this.nodeEls){let l=si(e,a.n),c=a.n===this.sel,h=`${l.rank}|${l.done}|${l.can}|${!!l.why}|${c}`;if(h===a.key&&!t)continue;a.key=h;let d=a.btn.classList;d.toggle("done",l.done),d.toggle("part",!l.done&&l.rank>0),d.toggle("can",l.can),d.toggle("shut",!!l.why),d.toggle("sel",c),a.pips.forEach((u,f)=>u.classList.toggle("on",f<l.rank)),a.nm.classList.toggle("on",l.done||l.avail),a.btn.setAttribute("aria-label",`${a.n.name}${l.done?", bought":l.why?`, ${l.why}`:`, ${l.cost} bolts`}`)}for(let a of this.links){let l=e.levels[a.d.line]>=a.d.to;l!==a.on&&(a.on=l,a.el.classList.toggle("lit",l))}for(let a of this.tierEls){if(!a.lbl)continue;let l=sd(e,a.t),c=Ns(a.t),h=l?c<jt.length?jt[c].name:`Site ${e.site}`:rd(a.t),d=`${l}|${h}`;d!==a.key&&(a.key=d,a.el.classList.toggle("shut",!l),a.lbl.textContent=h)}let i=this.sel;if(!i)return;let r=si(e,i);n.ncIcon.setAttribute("href",`#${i.u.icon}`),n.ncName.textContent=i.name,n.ncRank.textContent=r.ranks>1?`${r.rank}/${r.ranks}`:"",n.ncText.innerHTML=bg(e,i),n.ncWhy.textContent=r.why;let o=n.ncBuy;r.done?(o.className="buy max",o.disabled=!0,o.textContent="OWNED",o.setAttribute("aria-label",`${i.name} is bought`)):r.why?(o.className="buy",o.disabled=!0,o.innerHTML='<svg><use href="#i-lock"/></svg>',o.setAttribute("aria-label",`${i.name}: ${r.why}`)):(o.className="buy",o.disabled=!r.can,o.innerHTML=`<svg><use href="#i-nut"/></svg>${Es(r.cost)}`,o.setAttribute("aria-label",`Buy ${i.name} for ${r.cost} bolts`))}zoneCard(t,e){let n=jt[t],i=Math.max(0,...this.G.junk.list.filter(o=>o.zone===t).map(o=>sr[o.type].armor||0)),r=[["i-hammer","Two new rows of skills"],["i-launch",`${Wc[t]} relay cannons at the gate: unload there`],["i-cube",`Junk pays <b>+${Math.round(($r[t]-1)*100)}%</b> scrap and drops bolts`]];i&&r.push(["i-hard",`Steel-blue junk needs <b>Hardness ${i}</b>`]),r.push(["i-nut",`<b>+${Es(e)}</b> bolts`]),this.card("NEW ZONE OPEN",n.name,r)}buildCard(t){let e=Ug[t.building]||[[t.icon,t.gives]];this.card("NEW BUILDING",t.name,t.stage?[[t.icon,t.gives],...e]:e,!0)}card(t,e,n,i=!1){let r=this.el;r.zcard.classList.toggle("low",i),r.zcKind.textContent=t,r.zcTitle.textContent=e,r.zcList.innerHTML=n.map(([o,a])=>`<li><svg><use href="#${o}"/></svg><span>${a}</span></li>`).join(""),this.close(!0),r.zcard.classList.add("on")}upCard(t,e,n,i){let r=this.el;r.ucKind.textContent=t,r.ucTitle.textContent=e,r.ucList.innerHTML=n.map(([o,a,l])=>`<li${l?` class="${l}"`:""}><b>${o}</b><span>${a}</span></li>`).join(""),r.upcard.classList.toggle("stage",!!i),r.upcard.classList.add("on"),clearTimeout(this.upT),this.upT=setTimeout(()=>r.upcard.classList.remove("on"),i?3400:2600),r.upcard.onclick=()=>r.upcard.classList.remove("on")}hideZone(){this.el.zcard.classList.contains("on")&&(this.el.zcard.classList.remove("on"),this.G.endMoment())}renderProjects(){let t=this.G,e=this.el,n=t.projects.current();e.pSite.textContent=`Site ${t.site}`,e.projList.innerHTML=t.chain.map(i=>{let r=t.built>=i.end,o=i===n,a=o?t.projects.have(i):Math.max(0,t.built-i.start),l=o&&a>=i.cost,c=r?'<svg><use href="#i-check"/></svg>':o?`${a}/${i.cost}`:`<svg><use href="#i-cube"/></svg>${i.cost}`,h=o?`<div class="bar"><i style="width:${(a/i.cost*100).toFixed(1)}%"></i></div>`:"",d=o?`<p class="how">${l?"Ready! Drive onto its gold pad at the base to build it":"Pressed cubes stack up by the press until there are enough"}</p>`:"";return`<div class="pj ${r?"done":o?"cur":"next"}${l?" ready":""}"><div class="ico"><svg><use href="#${i.icon}"/></svg></div><div><h3>${i.name}</h3><p>${i.gives}</p>${h}${d}</div><div class="st">${c}</div></div>`}).join(""),e.projFoot.classList.toggle("on",t.siteDone),e.btnSheetNext.textContent=`Go to site ${t.site+1}`,this.shown.projBuilt=t.built}hud(t=!1){let e=this.G,n=this.el,i=mn.map(a=>e.levels[a.id]).join();if(e.bolts!==this.shown.bolts||i!==this.shown.levels||t){let a=this.shown.bolts>=0&&e.bolts>this.shown.bolts;this.shown.bolts=e.bolts,this.shown.levels=i,n.bolts.textContent=Es(e.bolts),n.sBolts.textContent=Es(e.bolts),a&&n.btnBolts.animate&&n.btnBolts.animate([{transform:"scale(1.12)"},{transform:"scale(1)"}],{duration:220,easing:"ease-out"});let l=Mg(e);this.affordable=l,n.badge.textContent=String(l),n.btnUp.classList.toggle("has",l>0),this.sheetOpen===n.sheetUp&&this.renderSkills(t)}let r=!!e.projects.ready();if(e.built!==this.shown.built||e.stock!==this.shown.stock||t){this.shown.built=e.built,this.shown.stock=e.stock;let a=e.projects.current();if(n.btnProj.classList.toggle("ready",r),a){let l=e.projects.have(a);n.pIcon.setAttribute("href",`#${a.icon}`),n.pName.textContent=a.name,n.pN.textContent=Es(l),n.pOf.textContent=`/${a.cost}`,n.pBar.style.width=`${(l/a.cost*100).toFixed(1)}%`}else n.pIcon.setAttribute("href","#i-check"),n.pName.textContent="Site restored",n.pN.textContent="",n.pOf.textContent="",n.pBar.style.width="100%";n.btnProj.setAttribute("aria-label",a?`Base projects: ${a.name}, ${e.projects.have(a)} of ${a.cost} cubes${r?", ready to build":""}`:"Base projects: site restored"),this.sheetOpen===n.sheetProj&&this.renderProjects()}let o=Math.round(Math.min(1,Math.max(0,1-e.world.clean*1.15))*100)/100;o!==this.shown.smog&&(this.shown.smog=o,n.smog.style.opacity=String(o))}saveText(){let t=this.G;if(t.noSave)return"Test game: progress is not saved.";let e=t.store;if(e.kind==="none")return"This viewer can't save. Open the game in Chrome or Safari, or play from the artifact link.";if(!e.savedAt)return"Progress saves on this device.";let n=Math.max(0,Math.round((Date.now()-e.savedAt)/1e3));return`Saved on this device \xB7 ${n<60?`${n} s`:`${Math.floor(n/60)} min`} ago`}saveStatus(t){if(this.saveT-=1,!t&&this.saveT>0)return;this.saveT=30;let e=this.saveText();this.el.saveNote.textContent!==e&&(this.el.saveNote.textContent=e)}toast(t,e="",n=0){let i=Math.max(n,e==="big"||e==="gold"?6e3:4e3,1200+t.length*70),r=this.toastList.find(a=>a.text===t&&!a.out);if(r){r.el&&(r.until=Math.max(r.until,performance.now()+i));return}this.toastList.push({text:t,kind:e,dur:i,el:null,until:0,out:!1});let o=this.toastList.filter(a=>!a.el).length;for(let a=0;a<this.toastList.length&&o>4;a++)this.toastList[a].el||(this.toastList.splice(a--,1),o--);this.pumpToasts()}pumpToasts(){let t=performance.now(),e=0;for(let n of this.toastList)!n.el||n.out||(t>=n.until?this.dropToast(n):e++);for(let n of this.toastList){if(e>=2)break;if(n.el)continue;let i=document.createElement("div");i.className="toast"+(n.kind?" "+n.kind:""),i.textContent=n.text,i.addEventListener("pointerdown",r=>{r.stopPropagation(),this.dropToast(n)}),this.el.toasts.appendChild(i),n.el=i,n.until=t+n.dur,e++}}dropToast(t){t.out||(t.out=!0,t.el.classList.add("out"),setTimeout(()=>{t.el.remove();let e=this.toastList.indexOf(t);e>=0&&this.toastList.splice(e,1),this.pumpToasts()},320))}setHint(t){t!==this.hintNow&&(this.hintNow=t,t&&(this.el.hintText.textContent=t),this.el.hint.classList.toggle("on",!!t))}stepDone(t){let e=this.G,n=e.player;switch(t){case 0:return n.moved>2.5;case 1:return e.stats.smashed>=1;case 2:return n.carried>=Math.min(4,n.capacity)||e.stats.cubes>=1;case 3:return e.stats.cubes>=1;case 4:return e.built>=1;default:return mn.some(i=>!i.lock&&e.levels[i.id]>0)}}tutorial(){let t=this.G,e=t.player;if(!t.playing)return;let n=t.tut;for(;n<Fa&&this.stepDone(n);)n++;n!==t.tut&&(t.tut=n,n===Fa&&this.toast("Nice! Keep smashing: every cube builds your base","big"));let i="";if(n===0)i="Drag anywhere to drive";else if(n===1)i="Drive up to junk. Your hammer swings by itself";else if(n===2)i="Drive near the scrap to collect it";else if(n===3)i=e.carried+e.incoming>0?"Bring the scrap to the yellow ring":`Smash more junk: every ${10} scrap makes a cube`;else if(n===4){let r=t.projects.current();r&&(i=t.projects.ready()?"Follow the arrow and drive onto the gold pad to build":`Cubes stack up by the press: ${t.projects.have(r)}/${r.cost} for the ${r.name}`)}else n===5&&this.affordable>0&&!this.sheetOpen&&(i="Tap Skills to spend your bolts");if(this.setHint(this.sheetOpen||this.modalOpen?"":i),this.el.btnUp.classList.toggle("pulse",n===5&&this.affordable>0),e.atEdge&&t.unlockedZone<jt.length-1&&t.stats.time-this.edgeT>8){this.edgeT=t.stats.time;let r=jt[t.unlockedZone+1],o=t.projects.openerName(t.unlockedZone+1);this.toast(o?`Build the ${o} to open ${r.name}`:`${r.name} is closed`,"warn")}}makeLabels(){let t=(e,n)=>{let i=document.createElement("div");return i.className="lbl "+e,n&&(i.innerHTML=n),i.style.display="none",i._on=!1,this.el.labels.appendChild(i),i};this.lCarry=t("carry",`<span></span><span class="lch" style="display:none"><i><svg class="rg" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8"/><circle class="arc" cx="10" cy="10" r="8" stroke-dasharray="${Vg.toFixed(1)}"/></svg><svg class="ic"><use href="#i-launch"/></svg></i><b></b></span>`),this.lCarryText=this.lCarry.firstChild,this.lCarryLn=this.lCarry.lastChild,this.lCarryArc=this.lCarryLn.querySelector(".arc"),this.lCarrySec=this.lCarryLn.querySelector("b"),this.lCmp=t("cmp"),this.lSite=t("bsite"),this.lPal=t("cmp pal",'<svg><use href="#i-cube"/></svg><span></span>'),this.lPalN=this.lPal.lastChild,this.lHp=t("hpb","<i></i>"),this.lHpBar=this.lHp.firstChild,this.lLock=t("lock",'<svg><use href="#i-lock"/></svg><span></span>'),this.lLockText=this.lLock.querySelector("span"),this.lArmor=t("lock armor",'<svg><use href="#i-hard"/></svg><span></span>'),this.lArmorText=this.lArmor.querySelector("span"),this.armorT=0,this.armorIt=null,this.lBub=t("bub"),this.bubEnd=0}bubble(t,e){this.lBub.textContent=t,this.lBub.className=`lbl bub ${e}`,this.bubEnd=performance.now()+1150}pin(t,e,n,i,r,o){let a=r;if(a&&(ks.set(e,n,i).project(this.G.camera),a=ks.z<1&&ks.x>-1.2&&ks.x<1.2&&ks.y>-1.2&&ks.y<1.2,a)){let l=((ks.x+1)/2*this.w).toFixed(1),c=((1-ks.y)/2*this.h).toFixed(1);t.style.transform=`translate(${l}px, ${c}px) translate(-50%, ${o?"-50%":"-100%"})`}return a!==t._on&&(t._on=a,t.style.display=a?"":"none"),a}text(t,e){t._t!==e&&(t._t=e,t.textContent=e)}labels(){var u;let t=this.G,e=t.player,n=t.base,i=e.carried>=e.capacity;if(this.pin(this.lCarry,e.backX,e.backY+.45,e.backZ,t.playing&&(e.carried>0||e.incoming>0))){let f=i&&e.launchWait>0,p=e.launched>0?"Launched!":i?"FULL":`${e.carried}/${e.capacity}`;if(this.text(this.lCarryText,p),this.lCarry._wait!==f&&(this.lCarry._wait=f,this.lCarryLn.style.display=f?"":"none"),f){this.text(this.lCarrySec,`${e.launchWait}s`);let m=Math.min(1,e.launchT/e.launchEvery),g=(Vg*(1-m)).toFixed(1);this.lCarryArc._o!==g&&(this.lCarryArc._o=g,this.lCarryArc.style.strokeDashoffset=g),!this.launchTip&&t.tut>=Fa&&(this.launchTip=!0,this.toast(`Your Launcher fires a full backpack home every ${Math.round(e.launchEvery)} s. Skills \u2192 Haul makes it faster`))}let x=i||e.launched>0;this.lCarry._full!==x&&(this.lCarry._full=x,this.lCarry.classList.toggle("full",x))}if(this.pin(this.lCmp,0,4.75,0,t.playing&&(n.pending>0||!!n.press))){let f=Math.floor(n.pending/10);this.text(this.lCmp,f>0?`Pressing \xD7${f+1}`:`${n.pending}/${10}`)}let r=t.stock;this.pin(this.lPal,Jn.x,.9+Math.ceil(Math.min(r,36)/9)*.62,Jn.z,t.playing&&r>0&&!t.moment)&&this.text(this.lPalN,String(r));let o=t.projects.label;this.pin(this.lSite,o.x,o.y,o.z,t.playing&&o.on&&!t.moment)&&(this.text(this.lSite,o.text),this.lSite._go!==o.go&&(this.lSite._go=o.go,this.lSite.classList.toggle("go",o.go)));let a=e.lastTarget,l=!!a&&a.alive&&a.maxHp>=8;if(this.pin(this.lHp,l?a.x:0,l?t.junk.pileTop(a)+.4:0,l?a.z:0,l)){let f=Math.max(0,a.hp/a.maxHp);this.lHp._w!==f&&(this.lHp._w=f,this.lHpBar.style.width=`${(f*100).toFixed(1)}%`)}if(--this.armorT<=0){this.armorT=6;let f=this.armorIt;this.armorIt=t.playing?t.junk.nearestLocked(e.x,e.z,4.5,t.unlockedZone):null,this.armorIt&&this.armorIt!==f&&!f&&((u=t.voice)==null||u.call(t,"hm",.9))}let c=this.armorIt&&this.armorIt.alive&&this.armorIt.locked?this.armorIt:null;this.pin(this.lArmor,c?c.x:0,c?t.junk.pileTop(c)+.35:0,c?c.z:0,!!c)&&this.text(this.lArmorText,`Hardness ${c.armor}`);let h=t.playing?t.world.nearestLock(e.x,e.z):null;this.pin(this.lLock,h?h.x:0,1.9,h?h.z:0,!!h)&&this.text(this.lLockText,h.need?`Build ${h.need}`:"Closed");let d=(this.bubEnd-performance.now())/1e3;if(this.pin(this.lBub,e.x,1.75*e.root.scale.y,e.z,d>0)){let f=1.15-d;this.lBub.style.transform+=` scale(${(f<.14?.4+f/.14*.75:f<.24?1.15-(f-.14)*1.5:1).toFixed(2)})`,this.lBub.style.opacity=d<.25?(d/.25).toFixed(2):"1"}for(let f of t.fx.floats){if(!f.d._on&&!f.on)continue;let p=Math.min(1,f.t/f.dur),x=f.y+1.3*(1-(1-p)**3);if(this.pin(f.d,f.x,x,f.z,f.on,!0)){let m=p<.12?.7+p*2.5:1;f.d.style.transform+=` scale(${m.toFixed(2)})`,f.d.style.opacity=p<.7?"1":((1-p)/.3).toFixed(2)}}}feverMeter(){let t=this.G,e=t.player,n=this.el,i=t.playing&&t.levels.monster>0&&!this.sheetOpen,r=e.monster>0,o=r?e.monster/os.dur:e.fever/e.feverNeed(),a=`${i}|${r}|${o.toFixed(3)}`;a!==this.feverKey&&(this.feverKey=a,n.fever.classList.toggle("on",i),n.fever.classList.toggle("go",r),n.fever.classList.toggle("near",!r&&o>=.8),n.feverBar.style.width=`${(o*100).toFixed(1)}%`,this.text(n.feverT,r?`${Math.ceil(e.monster)}s`:""))}frame(){this.pumpToasts(),this.feverMeter(),this.hud(),this.labels(),this.tutorial(),this.sheetOpen===this.el.sheetSet&&this.saveStatus(!1)}ready(t,e=""){let n=this.G,i=this.el;i.btnPlay.disabled=!1,i.btnPlay.textContent=t?"Continue":"Play";let r=n.projects.current(),o=n.site>1?`Site ${n.site} \xB7 `:"",a=[t?r?`${o}${r.name} ${n.built-r.start}/${r.cost}`:`${o}site restored`:i.titleNote.textContent];!n.noSave&&n.store.kind==="none"&&a.push(this.saveText()),e&&a.push(e),i.titleNote.textContent=a.join(`
`),this.saveStatus(!0)}hideTitle(){let t=this.el.title;t.classList.add("off"),document.body.classList.remove("titling"),setTimeout(()=>{t.style.display="none"},500)}showSite(){let t=this.G,e=this.el;e.wTime.textContent=Ts(t.stats.time),e.wJunk.textContent=Es(t.stats.smashed),e.wBolts.textContent=Es(t.stats.boltsEarned),e.btnNext.textContent=`Go to site ${t.site+1}`,this.close(!0),this.modalOpen=!0,e.win.classList.add("on"),e.btnNext.focus({preventScroll:!0})}hideSite(){this.modalOpen=!1,this.el.win.classList.remove("on"),this.el.btnUp.focus({preventScroll:!0})}};var Tw=500,Td=[1,2,4,8],Gh=class{constructor(t){this.G=t,this.sheet=document.getElementById("sheetCheat"),this.list=document.getElementById("cheatList"),this.badge=document.getElementById("fps"),this.fps=!1,this.frames=0,this.fpsT=0,this.t0=0,this.fired=!1,this.swallowUntil=0,this.build(),this.listen()}listen(){window.addEventListener("touchstart",t=>{let e=performance.now();t.touches.length===t.changedTouches.length&&(this.t0=e,this.fired=!1),!(this.fired||t.touches.length<3||e-this.t0>Tw)&&(this.fired=!0,this.swallowUntil=e+800,this.toggle())},{capture:!0,passive:!0}),window.addEventListener("touchend",t=>{this.fired&&t.touches.length===0&&(this.swallowUntil=Math.max(this.swallowUntil,performance.now()+350))},{capture:!0,passive:!0}),window.addEventListener("click",t=>{performance.now()<this.swallowUntil&&(t.preventDefault(),t.stopPropagation())},!0),window.addEventListener("keydown",t=>{t.code==="Backquote"&&!t.repeat&&this.toggle()})}toggle(){let t=this.G.ui;t.sheetOpen===this.sheet?t.close():(t.hideZone(),this.sync(),t.open(this.sheet))}build(){let t=this.G,e=[["Bolts",[["+1K",()=>this.bolts(1e3)],["+10K",()=>this.bolts(1e4)],["+100K",()=>this.bolts(1e5)],["+1M",()=>this.bolts(1e6)]],4],["Build",[["Fill pallet",()=>this.fillPallet()],["Build now",()=>this.buildNow()]]],["Robot",[["Fill backpack",()=>this.fillPack()],["Monster now",()=>this.monster()],["Back to base",()=>this.home()]]],["Skills",[["Max all skills",()=>this.maxSkills()]]],["Site",[["Next site",()=>this.nextSite()],["Skip tutorial",()=>this.skipTut()]]]],n=document.createDocumentFragment(),i=c=>{let h=document.createElement("h3");h.textContent=c,n.append(h)},r=c=>{let h=document.createElement("div");return h.className="cgrid"+(c===4?" four":""),n.append(h),h},o=(c,h,d)=>{let u=document.createElement("button");return u.className="ghost",u.textContent=h,u.addEventListener("click",()=>{d(),t.vibrate(10)}),c.append(u),u};for(let[c,h,d]of e){i(c);let u=r(d);for(let[f,p]of h)o(u,f,p)}i("Game speed");let a=r(4);this.speedBtns=Td.map(c=>o(a,`${c}\xD7`,()=>this.setSpeed(c))),i("Display"),this.fpsBtn=o(r(2),"FPS counter",()=>this.toggleFps());let l=document.createElement("p");l.className="ver",l.textContent="Tap with 3 fingers to open or close. Cheats change your save; Settings \u2192 Reset progress undoes them.",n.append(l),this.list.append(n)}sync(){for(let t=0;t<Td.length;t++)this.speedBtns[t].setAttribute("aria-pressed",String(this.G.speed===Td[t]));this.fpsBtn.setAttribute("aria-pressed",String(this.fps))}done(t,e=!1){let n=this.G;e&&n.ui.close(),n.ui.hud(),t&&n.ui.toast(t),n.save()}bolts(t){this.G.bolts+=t,this.done(`+${t.toLocaleString("en-US")} bolts`)}fillPallet(){let t=this.G,e=this.stack();if(!e)return this.done("Every building here is built");this.done(t.projects.wasReady?`${e.name} is ready to build`:"")}buildNow(){let t=this.G;if(t.moment)return this.done("Wait for the current moment to finish");let e=this.stack();if(!e)return this.done("Every building here is built");t.ui.close(),t.startBuild(e)}stack(){let t=this.G,e=t.projects.current();return e&&(t.stock=Math.max(t.stock,e.end-t.built)),e}fillPack(){let t=this.G.player;t.carried=Math.max(t.carried,t.capacity-t.incoming),this.done("Backpack full",!0)}monster(){this.G.player.startMonster(),this.G.ui.close()}home(){let t=this.G.player;t.place(is.x,is.z),t.vx=t.vz=0,this.done("Back at the base",!0)}maxSkills(){let t=this.G,e=0;for(let n of mn)n.lock&&t.levels[n.id]===0||(t.levels[n.id]=jn(n));for(let n of mn)n.needs&&t.levels[n.needs]===0?(t.levels[n.id]=0,e++):n.lock&&t.levels[n.id]===0&&e++;t.player.applyStats(),t.drones.sync(),t.junk.harden(t.levels.hard),t.bot&&(t.bot.hard=t.levels.hard),this.done(e?"Skills maxed (lines from unbuilt buildings stay locked)":"Every skill maxed")}nextSite(){this.G.ui.close(),this.G.nextSite()}skipTut(){this.G.tut=Fa,this.done("Tutorial skipped")}setSpeed(t){this.G.speed=t,this.sync(),this.G.ui.toast(`Game speed ${t}\xD7`)}toggleFps(){this.fps=!this.fps,this.badge.classList.toggle("on",this.fps),this.frames=0,this.fpsT=0,this.sync()}frame(t,e){this.fps&&(this.frames++,this.fpsT+=t,!(this.fpsT<.5)&&(this.badge.textContent=`${Math.round(this.frames/this.fpsT)} fps \xB7 ${e.info.render.calls} draws`,this.frames=0,this.fpsT=0))}};var cs={x:0,z:0},Vh=class{constructor(t){this.G=t,this.dir={x:0,z:0,mag:0},this.home=!1,this.want=!1,this.escapeT=0,this.ex=0,this.ez=0,this.checkT=0,this.lastX=t.player.x,this.lastZ=t.player.z,this.chase=-1,this.chaseT=0,this.skip=new Map,this.logT=0,this.lastBuilt=t.built+t.stock,this.stallT=0,this.marks={},this.zone=t.unlockedZone,this.hard=t.levels.hard,this.armour=!1,this.armourT=0,this.done=!1,window.__bot={done:!1,time:0,built:t.built,marks:this.marks,stalls:0}}buy(){let t=this.G;if(this.armourT-=1,this.armourT<=0&&(this.armourT=30,this.armour=t.junk.list.some(n=>n.alive&&n.locked&&n.zone<=t.unlockedZone)),this.armour){let n=cn.find(r=>r.line==="hard"&&!si(t,r).done&&!si(t,r).why.startsWith("Opens")),i=n&&[...n.before,n].find(r=>!si(t,r).done);if(i&&si(t,i).avail){La(t,i);return}}let e=Th(t);e&&t.bolts>=e.cost&&La(t,e.n)}nearestScrap(t){let e=this.G.scrap,n=this.G.player,i=this.G.stats.time,r=-1,o=t*t;for(let a=0;a<e.hi;a++){if(!e.isFree(a))continue;let l=this.skip.get(e.uid[a]);if(l!==void 0&&l>i)continue;let c=e.px[a]-n.x,h=e.pz[a]-n.z,d=c*c+h*h;d<o&&(o=d,r=a)}return r}markTower(t){this.marks[`tower${t.zone}`]=Math.round(this.G.stats.time),console.log(`[BOT] ${t.name} toppled at ${Ts(this.G.stats.time)} (+${t.bolts} bolts, ${this.collapses||0} collapses so far)`)}report(t){let e=this.G,n=e.player,i=window.__bot;for(let a of e.chain)e.built>=a.end&&this.marks[a.id]===void 0&&(this.marks[a.id]=Math.round(e.stats.time),console.log(`[BOT] ${a.name} built at ${Ts(e.stats.time)} (cube ${a.end}, ${e.stock} left on the pallet)`));let r=(a,l)=>{this.marks[a]=Math.round(e.stats.time),console.log(`[BOT] ${l} at ${Ts(e.stats.time)}`)};if(e.unlockedZone!==this.zone&&(this.zone=e.unlockedZone,r(`zone${this.zone}`,`zone ${this.zone} open`)),e.levels.hard!==this.hard&&(this.hard=e.levels.hard,this.armour=!1,this.armourT=0,r(`hard${this.hard}`,`Hardness ${this.hard}`)),this.logT+=t,this.logT>=60){this.logT=0;let a=mn.map(l=>e.levels[l.id]).join("");console.log(`[BOT] ${Ts(e.stats.time)} built=${e.built} stock=${e.stock} bolts=${e.bolts} zone=${e.unlockedZone} pack=${n.carried}/${n.capacity} levels=${a} drones=${e.drones.list.length} loose=${e.scrap.count}`)}let o=e.built+e.stock;if(o!==this.lastBuilt)this.lastBuilt=o,this.stallT=0;else if(!this.done&&(this.stallT+=t,this.stallT>120)){this.stallT=0,i.stalls++;let a=e.junk.list.filter(l=>l.alive&&l.locked&&l.zone<=e.unlockedZone).length;console.warn(`[BOT] STALL built=${e.built} junk left=${e.junk.remaining(e.unlockedZone)} (armoured ${a}) loose=${e.scrap.count} pack=${n.carried} hopper=${e.base.pending}`)}this.done||(i.time=Math.round(e.stats.time),e.siteDone&&(this.done=!0,i.done=!0,console.log(`[BOT] SITE ${e.site} restored (${e.chainTotal} cubes) at ${Ts(e.stats.time)} smashed=${e.stats.smashed} bolts earned=${e.stats.boltsEarned} collapses=${this.collapses||0}`))),i.built=e.built,i.zone=e.unlockedZone,i.bolts=e.bolts,i.levels=mn.map(a=>e.levels[a.id]).join("")}update(t){let e=this.G,n=e.player;if(t<=0)return this.dir;this.buy(),this.report(t),n.capacity-n.carried-n.incoming<=0&&(this.home=!0),this.home&&n.carried===0&&n.incoming===0&&(this.home=!1);let r=null,o=null,a=e.projects.ready();if(a&&!this.home&&!e.moment)e.projects.padOf(a,cs),r=cs.x,o=cs.z;else if(this.home)n.inRing||(e.relays.nearestUnload(n.x,n.z,cs),r=cs.x,o=cs.z);else{let c=this.nearestScrap(7);if(c>=0){let h=e.scrap.uid[c];if(h!==this.chase&&(this.chase=h,this.chaseT=0),this.chaseT+=t,this.chaseT>4&&(this.skip.set(h,e.stats.time+30),this.skip.size>64))for(let[d,u]of this.skip)u<=e.stats.time&&this.skip.delete(d);r=e.scrap.px[c],o=e.scrap.pz[c]}else{this.chase=-1,this.chaseT=0;let h=e.junk.nearestEligible(n.x,n.z,e.unlockedZone);if(h)e.junk.surfaceDist(h,n.x,n.z)>n.reach-.15&&(e.junk.closest(h,n.x,n.z,cs),r=cs.x,o=cs.z);else if(n.carried>0)this.home=!0;else{let d=this.nearestScrap(200);d>=0&&(r=e.scrap.px[d],o=e.scrap.pz[d])}}}if(this.checkT+=t,this.checkT>=1.5){let c=Math.hypot(n.x-this.lastX,n.z-this.lastZ);if(this.want&&c<.4){this.escapeT=.7;let h=Math.random()*Math.PI*2;this.ex=Math.cos(h),this.ez=Math.sin(h)}this.checkT=0,this.lastX=n.x,this.lastZ=n.z}let l=this.dir;if(this.escapeT>0)this.escapeT-=t,l.x=this.ex,l.z=this.ez,l.mag=1,this.want=!0;else if(r!==null){let c=r-n.x,h=o-n.z,d=Math.hypot(c,h);d>.3?(l.x=c/d,l.z=h/d,l.mag=1,this.want=!0):(l.mag=0,this.want=!1)}else l.mag=0,this.want=!1;return l}};var Wh=22,Ad=9,Rd=90,ui={x:13,y:4,z:17},Wg=["#ffd23f","#fff4e0","#ff9a3c","#8fd3ff","#ff8fb1","#c9a7ff"],Xg="#e4e9ee",qg=new Ht,Yg=new D,$g=new le,Cd=new le,Zg=new D,Kg=new be,Xh=new lt,Aw=new D(0,0,1),Rw=new D(0,1,0),Cw=new le;function Pw(){let s=[[0,-.02],[.06,-.09],[.12,-.07],[.13,0],[.1,.07],[.04,.09],[0,.03]],t=[];for(let n=1;n<s.length-1;n++)t.push(s[0][0],0,s[0][1],s[n][0],0,s[n][1],s[n+1][0],0,s[n+1][1]);let e=new me;return e.setAttribute("position",new ne(t,3)),e.setAttribute("normal",new ne(t.map((n,i)=>i%3===1?1:0),3)),e}function Iw(){let s=document.createElement("canvas");s.width=s.height=32;let t=s.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,0.8)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32);let n=new Ki(s);return n.colorSpace=$e,n}var qh=class{constructor(t){this.G=t,this.t=0;let e=(Wh+Ad)*2;this.wings=new ie(Pw(),new ue({side:Ze}),e),this.wings.frustumCulled=!1,this.wings.castShadow=!0,this.flies=[];for(let r=0;r<Wh;r++){let o=Wg[r%Wg.length];this.wings.setColorAt(r*2,Xh.set(o)),this.wings.setColorAt(r*2+1,Xh.set(o)),this.flies.push({x:0,y:0,z:0,a:0,head:0,anchor:null,t:0,ph:Math.random()*10,r:.4+Math.random()*.5,w:.8+Math.random()*.8})}this.birds=[];for(let r=0;r<Ad;r++){let o=(Wh+r)*2;this.wings.setColorAt(o,Xh.set(Xg)),this.wings.setColorAt(o+1,Xh.set(Xg)),this.birds.push({ang:r/Ad*Math.PI*2+Math.random()*.4,r:9+Math.random()*7,y:13+Math.random()*3,sp:.22+Math.random()*.08,ph:Math.random()*10})}this.birdA=0,this.home={x:0,z:0},t.scene.add(this.wings);let n=new Float32Array(Rd*3);this.pv=[];for(let r=0;r<Rd;r++)n[r*3]=(Math.random()*2-1)*ui.x,n[r*3+1]=.3+Math.random()*ui.y,n[r*3+2]=(Math.random()*2-1)*ui.z,this.pv.push(.25+Math.random()*.35,(Math.random()-.5)*.12,Math.random()*10);let i=new me;i.setAttribute("position",new Me(n,3)),this.pollen=new qs(i,new kr({color:"#fff3c4",map:Iw(),size:.26,transparent:!0,opacity:0,depthWrite:!1})),this.pollen.frustumCulled=!1,this.pollen.visible=!1,t.scene.add(this.pollen),this.local=0}pickFlower(){let t=this.G.world,e=this.G.player,n=t.ptr.flowers,i=t.bloomFlowers,r=n+i.length;if(!r)return null;for(let o=0;o<10;o++){let a=Math.floor(Math.random()*r),l=a<n?t.flowers[a]:i[a-n];if(l.s>0&&Math.abs(l.x-e.x)<13&&Math.abs(l.z-e.z)<17)return l}return null}setWings(t,e,n,i,r,o,a,l=0,c=1,h=0){Kg.set(l,r,0,"YXZ"),$g.setFromEuler(Kg),Zg.set(a*c,a,a/Math.sqrt(c)),Yg.set(e,n,i);for(let d of[1,-1])Cd.setFromAxisAngle(Aw,d>0?o:Math.PI-o).premultiply($g),h&&Cd.multiply(Cw.setFromAxisAngle(Rw,h)),qg.compose(Yg,Cd,Zg),this.wings.setMatrixAt(d>0?t:t+1,qg)}update(t,e){let n=this.G,i=n.player;this.t+=t;let r=this.t,o=Math.hypot(i.x,i.z);this.local=Te(this.local,We(-1,3,n.world.cleanR-o),1.5,t);for(let l=0;l<this.flies.length;l++){let c=this.flies[l];if(c.t-=t,c.t<=0||c.anchor&&(Math.abs(c.anchor.x-i.x)>16||Math.abs(c.anchor.z-i.z)>20)){let g=e>.15?this.pickFlower():null;c.t=3+Math.random()*5,g&&(!c.anchor||c.a<.05)&&(c.x=g.x+(Math.random()-.5)*2,c.y=.6+Math.random()*.6,c.z=g.z+(Math.random()-.5)*2),c.anchor=g,g||(c.t=1)}if(c.a=Te(c.a,c.anchor?1:0,3,t),c.a<.01){this.setWings(l*2,0,-50,0,0,0,0);continue}let h=c.anchor||c;c.ph+=t;let d=h.x+Math.cos(c.ph*c.w)*c.r,u=h.z+Math.sin(c.ph*c.w*1.3)*c.r,f=.35+.35*(.5+.5*Math.sin(c.ph*1.7)),p=d-c.x,x=u-c.z;c.x+=p*Math.min(1,t*2.2),c.y+=(f-c.y)*Math.min(1,t*2.5),c.z+=x*Math.min(1,t*2.2),p*p+x*x>1e-4&&(c.head=Math.atan2(p,x));let m=.25+.95*(.5+.5*Math.sin(r*26+l*1.7));this.setWings(l*2,c.x,c.y+Math.sin(r*13+l)*.04,c.z,c.head,m,c.a*1.8)}this.birdA=Te(this.birdA,We(.45,.8,e),.6,t),this.home.x+=(i.x+4-this.home.x)*Math.min(1,t*.15),this.home.z+=(i.z-6-this.home.z)*Math.min(1,t*.15);for(let l=0;l<this.birds.length;l++){let c=this.birds[l],h=(Wh+l)*2;if(this.birdA<.01){this.setWings(h,0,-50,0,0,0,0);continue}c.ang+=c.sp*t*9/c.r;let d=this.home.x+Math.cos(c.ang)*c.r,u=this.home.z+Math.sin(c.ang)*c.r*.8,f=Math.atan2(-Math.sin(c.ang),Math.cos(c.ang)*.8),p=Math.sin(r*.7+c.ph)>.55?Math.sin(r*11+c.ph*3)*.55:.12;this.setWings(h,d,c.y+Math.sin(r*.9+c.ph)*.3,u,f,p,1.9*this.birdA,.1,2.6,.35)}this.wings.instanceMatrix.needsUpdate=!0;let a=.85*this.local*e;if(this.pollen.visible=a>.02,this.pollen.visible){this.pollen.material.opacity=a;let l=this.pollen.geometry.attributes.position,c=l.array;for(let h=0;h<Rd;h++){let d=h*3;c[d]+=this.pv[d]*t,c[d+1]+=(this.pv[d+1]+Math.sin(r*.8+this.pv[d+2])*.08)*t,c[d+2]+=Math.sin(r*.5+this.pv[d+2])*.1*t;let u=c[d]-i.x,f=c[d+2]-i.z;u>ui.x?c[d]-=ui.x*2:u<-ui.x&&(c[d]+=ui.x*2),f>ui.z?c[d+2]-=ui.z*2:f<-ui.z&&(c[d+2]+=ui.z*2),c[d+1]=oe(c[d+1],.2,ui.y+.3)}l.needsUpdate=!0}}};var Ge={kind:"none",db:null,savedAt:0,last:null};function Lw(){try{let s=ns+"-probe";localStorage.setItem(s,"1");let t=localStorage.getItem(s)==="1";return localStorage.removeItem(s),t}catch{return!1}}function Dw(){return new Promise(s=>{let t;try{if(!window.indexedDB)return s(null);t=indexedDB.open("scrapworks",1)}catch{return s(null)}let e=setTimeout(()=>s(null),3e3);t.onupgradeneeded=()=>t.result.createObjectStore("kv"),t.onsuccess=()=>{clearTimeout(e),s(t.result)},t.onerror=()=>{clearTimeout(e),s(null)}})}function $h(s,t){return new Promise((e,n)=>{let i=Ge.db.transaction("kv",s),r=t(i.objectStore("kv"));i.oncomplete=()=>e(r.result),i.onerror=i.onabort=()=>n(i.error)})}async function jg(){var s;if(Lw())Ge.kind="local";else try{Ge.db=await Dw(),Ge.db&&await $h("readwrite",t=>t.put("1",ns+"-probe")),Ge.kind=Ge.db?"idb":"none"}catch{Ge.kind="none"}return Ge.kind!=="none"&&navigator.userAgentData&&((s=navigator.storage)!=null&&s.persist)&&navigator.storage.persist().catch(()=>{}),Ge.kind}async function Qg(){try{let s=null;return Ge.kind==="local"?s=localStorage.getItem(ns):Ge.kind==="idb"&&(s=await $h("readonly",t=>t.get(ns))),typeof s=="string"?JSON.parse(s):null}catch{return null}}function Zh(s){try{let t=JSON.stringify(s);if(Ge.kind==="local")return localStorage.setItem(ns,t),Ge.savedAt=Date.now(),!0;if(Ge.kind==="idb")return Ge.last=$h("readwrite",e=>e.put(t,ns)).then(()=>{Ge.savedAt=Date.now()},()=>{}),!0}catch{}return!1}function Pd(){return Ge.last||Promise.resolve()}function tx(){try{Ge.kind==="local"?localStorage.removeItem(ns):Ge.kind==="idb"&&(Ge.last=$h("readwrite",s=>s.delete(ns)).catch(()=>{}))}catch{}}var uo=(s,t,e,n)=>typeof s=="number"&&Number.isFinite(s)?Math.min(n,Math.max(e,s)):t,fi=(s,t,e,n)=>Math.floor(uo(s,t,e,n)),Yh=s=>s&&typeof s=="object"&&!Array.isArray(s)?s:{},Nw={2:{k:1.25,costs:{pad:6,pur1:10,coil:12,catch:14,pur2:16,saw:26,pur3:38,pur4:58,pur5:70}},3:{k:1.25,costs:{pad:6,pur1:10,coil:12,catch:14,pur2:20,saw:26,pur3:50,pur4:90,pur5:150}}};function Jg(s,t,e){let n=s>1?e**(s-1):1;return Ni.filter(i=>s===1||i.stage).map(i=>Math.max(1,Math.round(t(i)*n)))}function Uw(s,t,e=2){let n=Nw[e],i=Jg(s,l=>n.costs[l.id]??l.cost,n.k),r=Jg(s,l=>l.cost,pn.cost),o=0,a=0;for(let l=0;l<i.length;l++){if(t<o+i[l])return a+Math.floor((t-o)/i[l]*r[l]);o+=i[l],a+=r[l]}return a+(t-o)}function ex(s){let t=Yh(s),e=!(t.v>=2),n=t.v>=4?4:t.v>=3?3:2,i=fi(t.site,1,1,999),r=fi(e?t.tower:t.built,0,0,1e6),o=Yh(t.levels),a=Yh(t.stats),l=Yh(t.settings);return{layout:typeof t.layout=="string"?t.layout:"",resetAt:uo(t.resetAt,0,0,1e15),site:i,built:n<4&&s?Uw(i,r,n):r,bolts:fi(t.bolts,0,0,1e12),pending:fi(t.pending,0,0,1e6),stock:fi(t.stock,0,0,1e6),carried:fi(t.carried,0,0,1e4),fever:uo(t.fever,0,0,1e3),levels:Object.fromEntries(mn.map(c=>[c.id,fi(o[c.id],0,0,jn(c))])),hp:!e&&Array.isArray(t.hp)?t.hp:null,towers:Array.isArray(t.towers)?t.towers.slice(0,8).map(c=>c===1?1:0):[],scrap:Array.isArray(t.scrap)?t.scrap:null,rub:typeof t.rub=="string"?t.rub:null,px:uo(t.px,is.x,-200,200),pz:uo(t.pz,is.z,-200,200),tut:fi(t.tut,0,0,6),done:t.done===!0||e&&t.won===!0,settings:{sound:l.sound!==!1,vib:l.vib!==!1,voice:l.voice!==!1},stats:{time:uo(a.time,0,0,1e9),smashed:fi(a.smashed,0,0,1e9),hits:fi(a.hits,0,0,1e12),boltsEarned:fi(a.boltsEarned,0,0,1e12),cubes:fi(a.cubes,0,0,1e9)}}}function Id(s){let t=s.player;return{v:4,at:Date.now(),resetAt:s.resetAt||void 0,layout:s.layout,site:s.site,built:s.built,bolts:s.bolts,pending:s.base.heldScrap()+s.drones.heldScrap(),stock:s.stock+s.base.toBuild(),carried:t.carried+t.incoming,fever:Math.round(t.fever),levels:{...s.levels},hp:s.junk.serializeHp(),towers:s.junk.towersPaid(),scrap:s.scrap.serialize(),rub:s.rubble.serialize(),px:Math.round(t.x*10)/10,pz:Math.round(t.z*10)/10,tut:s.tut,done:s.siteDone,settings:{...s.settings},stats:{...s.stats}}}function nx(s){return{v:4,at:Date.now(),resetAt:s.resetAt||void 0,layout:"",site:s.site+1,built:0,bolts:s.bolts,pending:0,stock:0,carried:0,levels:{...s.levels},hp:null,towers:[],scrap:null,rub:null,tut:s.tut,done:!1,settings:{...s.settings},stats:{...s.stats}}}var Ld={},ix={};function sx(s){return JSON.stringify({...s,at:0,stats:{...s.stats,time:0}})}var Kh=class{constructor(t){this.enabled=t&&!!window.claude&&typeof window.claude.use=="function",this.status="off",this.ref=null,this.done="",this.want="",this.queue=null,this.inflight=null,this.lastT=-1/0}async open(){let[t,e]=await Promise.all([window.claude.use("db"),window.claude.use("user")]),n=t&&e?await e.id():null;return n?t.collection("data/users/"+n).doc("save"):null}async load(){if(!this.enabled)return null;let t,e=new Promise(r=>{t=setTimeout(()=>r(Ld),1e4)}),n=(async()=>{var a;let r=await this.open();if(!r)return{ref:null,json:null};let o=await r.get();return{ref:r,json:o.exists?(a=o.data())==null?void 0:a.json:null}})().catch(()=>ix),i=await Promise.race([n,e]);if(clearTimeout(t),i===Ld||i===ix)return this.status=i===Ld?"late":"error",null;if(!i.ref||(this.status="ok",this.ref=i.ref,typeof i.json!="string"))return null;try{let r=JSON.parse(i.json);return!r||typeof r!="object"?null:(this.done=this.want=sx(r),r)}catch{return null}}drop(){this.done=this.want="",!(!this.ref||this.inflight)&&(this.inflight=this.ref.delete().catch(()=>{}).finally(()=>{this.inflight=null,this.flush()}))}save(t,e=!1){if(!this.ref)return;let n=sx(t);if(n===this.want)return;let i=performance.now();!e&&i-this.lastT<2e4||(this.lastT=i,this.want=n,this.queue={data:t,key:n},this.flush())}flush(){if(this.inflight||!this.queue||!this.ref)return;let{data:t,key:e}=this.queue;this.queue=null,this.inflight=this.ref.set({json:JSON.stringify(t)}).then(()=>{this.done=e}).catch(n=>{this.want===e&&(this.want=this.done);let i=n&&n.code;i!=="unavailable"&&i!=="resource_exhausted"&&(this.ref=null)}).finally(()=>{this.inflight=null,this.flush()})}async settle(t=2500){let e=performance.now()+t;for(;this.ref&&(this.inflight||this.queue)&&performance.now()<e;)await Promise.race([this.inflight||Promise.resolve(),new Promise(n=>setTimeout(n,100))])}async clear(){if(!this.enabled)return;let t=this.ref;this.ref=null,this.queue=null;let e=n=>new Promise(i=>setTimeout(i,n));try{await Promise.race([(async()=>{this.inflight&&await this.inflight;let n=t||await this.open();n&&await n.delete()})(),e(6e3)])}catch{}}};function rx(s,t){let e=n=>n&&typeof n=="object"&&n.stats&&typeof n.stats.time=="number"?n.stats.time:-1;return e(t)>e(s)?t:s}var ox=!0,Dd=40,ax=kc.degToRad(47),kw=11,lx=1,cx=1/30;function dx(s){var e,n;let t=document.getElementById("fatalText");t&&s&&(t.textContent=s),(e=document.getElementById("fatal"))==null||e.classList.add("on"),(n=document.getElementById("title"))==null||n.classList.add("off")}function Ow(s,t){let e=jt.map(()=>0);for(let a of s.list)e[a.zone]+=a.scrap;let n=[],i=a=>e.slice(0,a).reduce((l,c)=>l+c,0);for(let a of t){if(!a.zone)continue;let l=a.end*10,c=i(a.zone);c<l*1.15&&n.push(`${a.name} needs ${l} scrap but the zones before ${jt[a.zone].name} hold ${c}`)}for(let a=0;a<jt.length;a++){let l=Math.max(0,...s.list.filter(h=>h.zone===a).map(h=>sr[h.type].armor||0));if(!l)continue;let c=cn.find(h=>h.line==="hard"&&h.to>=l);(!c||Ns(c.tier)>a)&&n.push(`armour ${l} shows up in ${jt[a].name} before a Hardness node can break it`)}let r=i(jt.length),o=t[t.length-1].end*10;r<o*1.1&&n.push(`the site needs ${o} scrap but the yard holds ${r}`),console.info(`[ScrapWorks] ${s.list.length} junk items; scrap per zone ${e.join(" / ")}; total ${r}; the site takes ${o}`);for(let a of n)console.warn("[ScrapWorks] economy:",a);return n.length===0}var hx=!1;async function ux(s){if(hx)return;hx=!0;let t=new URLSearchParams(location.search),e=t.get("bot")==="1"||t.get("fresh")==="1",n=new Kh(!e),[i,r]=await Promise.all([n.load(),jg().then(()=>e?null:Qg())]);try{Fw(s,n,i,r)}catch(o){console.error(o),dx("Something went wrong while starting the game. Reload the page to try again.")}}function Fw(s,t,e,n){var st,ut,dt;let i=document.getElementById("app"),r=new URLSearchParams(location.search),o=r.get("bot")==="1",a=oe(Number(r.get("speed"))||1,1,40),l=o||r.get("fresh")==="1",c=(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=4,h;try{h=new Bc({antialias:!c,powerPreference:"high-performance",stencil:!0})}catch(U){console.error(U),dx("This browser could not start 3D graphics. Try another browser, or turn on hardware acceleration.");return}let d={pr:Math.min(window.devicePixelRatio||1,c?1.5:2),acc:0,frames:0,slow:0,before:0,undo:null,done:!1};h.setPixelRatio(d.pr),h.shadowMap.enabled=!0,h.shadowMap.type=Zs;let u=h.domElement;u.setAttribute("role","img"),u.setAttribute("aria-label","The junkyard seen from above, with your robot in the middle"),i.prepend(u);let f=new Do,p=new Cn(Dd,1,8,320);try{let U=h.getContext();console.info(`[ScrapWorks] depth buffer: ${U.getParameter(U.DEPTH_BITS)} bits`)}catch{}let x=s&&typeof s=="object"&&s.save&&typeof s.save=="object"?s.save:null,m=n&&typeof n.resetAt=="number"?n.resetAt:0,g=e;g&&m>0&&!(typeof g.at=="number"&&g.at>m)&&(t.drop(),g=null);let M=l?null:x||rx(n,g),v=ex(M),b=Math.floor(Number(r.get("site"))),A=l&&b>=1&&b<=99?b:v.site,S=Og(A),_=S[S.length-1].end;A!==v.site&&(v.built=0);for(let U of Ni){let X=S.find(rt=>rt.id===U.id);U.up&&(!X||v.built>=X.end)&&(v.levels[U.up]=Math.max(1,v.levels[U.up]))}let y={scene:f,camera:p,renderer:h,lowPower:c,mats:Mm(),junkGeos:bm(),junkOutlines:wm(),site:A,built:v.built,stock:A===v.site?v.stock:0,chain:S,chainTotal:_,cleanKeys:Fg(S),siteDone:v.done||v.built>=_,bolts:v.bolts,levels:v.levels,unlockedZone:zg(S,v.built),stats:v.stats,tut:v.tut,settings:v.settings,muted:o||r.get("mute")==="1",hitstop:0,slowmo:0,playing:!1,resetting:!1,noSave:l,resetAt:Math.max(m,v.resetAt),layout:"",bot:null,store:Ge,speed:a};y.stat=U=>ma[U].vals[y.levels[U]];let I=0;y.vibrate=U=>{if(!y.settings.vib||y.bot||!navigator.vibrate||navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;let X=performance.now();if(!(X-I<60)){I=X;try{navigator.vibrate(U)}catch{}}},y.fx=new Fh(y),y.sfx=new zh(y),y.world=new ch(y),y.scenery=new uh(y),y.junk=new xh(y),y.relays=new dh(y),y.rubble=new vh(y),y.world.buildDecor(y.junk),y.world.buildLitter(y.junk),y.world.buildPuddles(y.junk),y.life=new qh(y),y.world.buildWalls(),y.scrap=new ph(y),y.player=new Ph(y),y.base=new Dh(y),y.drones=new Oh(y),y.projects=new Nh(y),y.ui=new Hh(y),y.input=new Bh(i,u,document.getElementById("joy")),y.cheats=new Gh(y),y.layout=`${y.junk.layoutKey()}:R${y.rubble.n}`,Ow(y.junk,S),v.layout===y.layout&&(y.junk.applyHp(v.hp),y.junk.applyTowers(v.towers),y.rubble.apply(v.rub)),y.junk.refreshMats(),y.scrap.restore(v.scrap),y.world.applyState(),y.relays.open(y.unlockedZone,!0),y.base.pending=v.pending,y.player.carried=Math.min(v.carried,y.player.capacity),y.player.fever=v.fever,M&&y.player.place(v.px,v.pz),y.drones.sync();let R=performance.now(),L=0;y.save=(U=!1)=>{if(y.noSave||y.resetting||!y.playing)return;let X=Id(y);Zh(X),t.save(X,U)},y.reset=()=>{if(!y.resetting){if(y.resetting=!0,y.noSave){location.reload();return}tx(),Zh({settings:{...y.settings},resetAt:Date.now()}),Promise.all([Pd(),t.clear()]).finally(()=>location.reload())}},y.nextSite=()=>{if(y.resetting)return;y.resetting=!0;let U=nx(y);if(y.noSave){let X=new URL(location.href);X.searchParams.set("site",String(U.site)),location.href=X.href;return}Zh(U),t.save(U,!0),Promise.all([Pd(),t.settle()]).finally(()=>location.reload())},y.play=()=>{y.playing||(y.playing=!0,y.sfx.unlock(),y.ui.hideTitle(),R=performance.now())},y.buy=U=>{var yt;let X=ma[U];if(!X)return!1;let rt=y.levels[U];return rt>=jn(X)||y.bolts<X.costs[rt]?!1:(y.bolts-=X.costs[rt],y.levels[U]=rt+1,y.player.applyStats(),U==="drones"&&(y.ui.sheetOpen&&!y.bot?y.droneShow=!0:y.drones.sync()),U==="hard"&&y.junk.harden(rt+1),U==="monster"&&!y.bot&&y.ui.toast("Smash junk to fill the Monster meter (bottom left). Full: Monster mode!","gold"),y.sfx.buy(),(yt=y.voice)==null||yt.call(y,"chirp"),y.vibrate(12),y.ui.hud(),y.save(),!0)},y.pressCube=U=>{y.stock++,y.stats.cubes++;let X=y.stat("press");y.bolts+=X,y.stats.boltsEarned+=X,y.fx.float(`+${X}`,U.x,U.y+.6,U.z)},y.addCube=U=>{y.built++,y.projects.onCube(U.x,U.y,U.z)},y.startBuild=U=>{let X=U.end-y.built,rt=wi[U.building];y.base.startPour(X,Math.min(2.4,.25+X*.09)),y.moment={kind:"build",p:U,t:0,f:0,gx:rt.x,gz:rt.z,lean:.85,zoom:-.18,doneT:-1,card:!1,zoneNext:0,leaveT:-1},y.sfx.tap(),y.vibrate(20),y.input.release()},y.moment=null,y.zoneMoment=U=>{y.unlockedZone=U,y.junk.refreshMats(),y.rubble.refreshZones();let X=y.player,rt=null,yt=1/0;for(let Kt of y.relays.list){let ye=(Kt.x-X.x)**2+(Kt.z-X.z)**2;Kt.zone===U&&ye<yt&&(yt=ye,rt=Kt)}y.relays.open(U,!1,rt),y.sfx.unlockZone(),y.voice("wow");let kt=Math.hypot(X.x,X.z),te=jt[U].r0,de=rt?rt.x:kt>1?X.x/kt*te:0,z=rt?rt.z:kt>1?X.z/kt*te:te,Ce={kind:"zone",k:U,t:0,f:0,dur:2.6,gx:de,gz:z,lean:.6,zoom:.55,boom:!1,card:!1,bonus:0};Ce.bonus=Math.round(em[U]*pn.scrap**(y.site-1)),y.bot?O(Ce):y.moment=Ce};function O(U){U.boom=!0;let X=y.player;y.world.breakWall(U.k,U.gx,U.gz),y.fx.explode(U.gx,.8,U.gz),y.fx.sparks(U.gx,1.2,U.gz,24),y.fx.dust(U.gx,.4,U.gz,18,2.2),y.fx.ring(0,0,jt[U.k].r1+1,"#a8f5dc",1.9,jt[U.k].r0),y.fx.shake(.6),y.sfx.boom(),y.bolts+=U.bonus,y.stats.boltsEarned+=U.bonus,y.fx.coins(X.x,1.4,X.z,40),y.fx.float(`+${U.bonus}`,X.x,2.4,X.z,"big"),y.sfx.coins(),y.vibrate([40,60,40,60,90]),y.save(!0)}y.showDrones=()=>{if(!y.droneShow||(y.droneShow=!1,y.drones.sync(),y.moment||!y.playing))return;let U=wi.pad;y.moment={kind:"look",t:0,f:0,dur:1.8,gx:U.x,gz:U.z,lean:.8,zoom:-.12},y.fx.ring(U.x,U.z,2.2,"#a8f5dc",.9)},y.showLook=()=>{let U=y.player.looks;if(!U.pending()||U.revealT>=0||U.show)return;if(y.bot||!y.playing||y.moment){U.reveal(y.moment?.3:0,!1);return}let X=y.player,rt=id[U.stageUp()?1:0];y.moment={kind:"look",t:0,f:0,dur:rt,tin:.35,tout:.55,gx:X.x,gz:X.z,lean:1,zoom:-.42},U.startShow()},y.endMoment=()=>{let U=y.moment;if(U){if(U.kind==="look"){y.moment=null;return}if(U.kind==="build"){y.base.finishPour(),y.moment=null,U.zoneNext&&y.zoneMoment(U.zoneNext);return}U.boom||O(U),y.moment=null}};let Y={yay:["\u2665",""],chirp:["\u2665",""],tada:["\u2665",""],hehe:["\u266A",""],whee:["!","x"],whoa:["!","x"],wow:["!","x"],hm:["?","q"],nngh:[">_<","x"],aww:["T_T","q"],hum:["\u266A","q"],babble:["\u266A","q"]},N=new Set(["yay","whee","wow","whoa"]),H=-9;y.voice=(U,X=1)=>{!y.settings.voice||y.muted||!y.playing||Math.random()>X||y.stats.time-H<(N.has(U)?.6:1.6)||(H=y.stats.time,y.sfx.voice(U),y.ui.bubble(...Y[U]))},y.onFull=()=>{y.voice("nngh",.8),y.sfx.full(),y.vibrate(18),y.playing&&y.ui.fullToasts<2&&y.tut!==3&&(y.ui.fullToasts++,y.ui.toast("Backpack full! Follow the arrow to the base","warn"))},o&&(y.bot=new Vh(y)),(o||!ox||r.has("debug"))&&(window.__game=y),(dt=(ut=(st=window.claude)==null?void 0:st.hot)==null?void 0:ut.snapshot)==null||dt.call(ut,()=>y.resetting||y.noSave?null:{save:Id(y)});let $=30,G=30,at={x:y.player.x,z:y.player.z};function B(U,X){let rt=y.player,yt=X?1:1-Math.exp(-6*U);at.x+=(rt.x-at.x)*yt,at.z+=(rt.z-at.z)*yt;let kt=y.moment,te=kt?kt.f:0,de=kt?(kt.gx-at.x)*kt.lean*te:0,z=kt?(kt.gz-at.z)*kt.lean*te:0;G=$*(1+(kt?kt.zoom:0)*te)*(1+.16*y.player.monsterK)*(1+.3*(y.player.looks.size-1));let Ce=at.x+de+y.fx.shakeX,Kt=y.fx.shakeY,ye=at.z+z-lx;p.position.set(Ce,Kt+G*Math.sin(ax),ye+G*Math.cos(ax)),p.lookAt(Ce,Kt,ye),y.world.follow(at.x+de,at.z+z-lx),y.rubble.cull(p)}function K(){let U=Math.max(1,i.clientWidth),X=Math.max(1,i.clientHeight);h.setSize(U,X,!1),p.aspect=U/X;let rt=Math.tan(kc.degToRad(Dd/2));$=oe(Math.max(kw/(2*p.aspect*rt),22),22,46),p.near=Math.max(4,$*.3),p.updateProjectionMatrix(),y.fx.setScale(u.height,Dd),y.ui.setSize(U,X)}window.ResizeObserver?new ResizeObserver(K).observe(i):window.addEventListener("resize",K),K();function Q(U){d.pr=U,h.setPixelRatio(U),K()}function Et(U){if(d.done||!y.playing||document.hidden||U>.25||(d.acc+=U,d.frames++,d.acc<2))return;let X=d.frames/d.acc;if(d.acc=0,d.frames=0,d.undo){let rt=d.undo;if(d.undo=null,X<d.before*1.15){rt(),d.done=!0,console.info(`[ScrapWorks] lower quality didn't help (${d.before.toFixed(0)} -> ${X.toFixed(0)} fps): undone`);return}}if(X>=44){d.slow=0;return}if(!(++d.slow<2))if(d.slow=0,d.before=X,d.pr>1.01){let rt=d.pr;Q(Math.max(1,rt-.35)),d.undo=()=>Q(rt),console.info(`[ScrapWorks] low frame rate (${X.toFixed(0)} fps): pixel ratio now ${d.pr.toFixed(2)}`)}else y.world.sun.castShadow?(y.world.sun.castShadow=!1,d.undo=()=>{y.world.sun.castShadow=!0},console.info(`[ScrapWorks] low frame rate (${X.toFixed(0)} fps): shadows off`)):d.done=!0}document.addEventListener("visibilitychange",()=>{document.hidden?(y.save(!0),y.sfx.suspend(),y.input.release()):(y.sfx.resume(),R=performance.now())}),window.addEventListener("pagehide",()=>y.save(!0));let Pt=()=>y.sfx.resume();window.addEventListener("pointerup",Pt,{passive:!0}),window.addEventListener("keydown",Pt);let J={x:0,z:0,mag:0};function mt(U){if(U.leaveT<0){U.f=Hn(Math.min(1,U.t/.6)),U.doneT<0&&U.t>8&&y.base.finishPour(),U.doneT>=0&&(!U.card&&U.t>=U.doneT+.45&&(U.card=!0,It(U.p),!y.bot&&!U.zoneNext&&!y.siteDone&&y.ui.buildCard(U.p)),U.t>=U.doneT+(U.zoneNext?1:1.7)&&(U.leaveT=U.t));return}let X=Math.min(1,(U.t-U.leaveT)/.5);U.f=1-Hn(X),X>=1&&(y.moment=null,U.zoneNext&&y.zoneMoment(U.zoneNext))}function It(U){let X=wi[U.building];U.building==="coil"?(y.projects.zap(),y.fx.ring(X.x,X.z,5,"#9fe8ff",1.2),y.sfx.blast()):U.building==="catch"?y.fx.ring(X.x,X.z,3,"#ffc53d",.9):U.building==="saw"&&y.fx.ring(y.player.x,y.player.z,2.4,"#ffc53d",.8)}function Ft(U){if(U<=0)return;if(y.input.enabled=y.playing&&!y.ui.sheetOpen&&!y.ui.modalOpen&&!y.moment,!y.playing){y.fx.update(U);return}let X=y.bot?y.bot.update(U):y.input.read();if(y.moment&&y.moment.kind==="look"&&y.input.pid!==null&&y.moment.t>.8&&(y.player.looks.endShow(),y.moment.t=Math.max(y.moment.t,y.moment.dur-(y.moment.tout??y.moment.dur*.3))),y.moment&&(X=J),y.player.update(U,X),y.moment){let rt=y.moment;if(rt.t+=U,rt.kind==="build")mt(rt);else if(rt.kind==="look"){let yt=rt.tin??rt.dur*.3,kt=rt.tout??rt.dur*.3;rt.f=rt.t<yt?Hn(rt.t/yt):rt.t>rt.dur-kt?Hn(Math.max(0,rt.dur-rt.t)/kt):1,rt.t>=rt.dur&&(y.moment=null)}else{let yt=rt.t/rt.dur;rt.f=yt<.25?Hn(yt/.25):yt>.8?Hn((1-yt)/.2):1,!rt.boom&&rt.t>=.6&&O(rt),!rt.card&&rt.t>=1&&(rt.card=!0,y.ui.zoneCard(rt.k,rt.bonus)),rt.t>=rt.dur&&(y.moment=null)}}y.junk.update(U),y.rubble.update(U),y.relays.update(U),y.scrap.update(U),y.drones.update(U),y.base.update(U),y.projects.update(U),y.fx.update(U),y.stats.time+=U}function Tt(U){requestAnimationFrame(Tt);let X=Math.min(.1,Math.max(0,(U-R)/1e3));R=U;let rt=X*y.speed;y.hitstop>0&&(y.hitstop-=X,rt*=.12),y.slowmo>0&&(y.slowmo-=X,rt*=.3);let yt=Math.min(120,Math.max(1,Math.ceil(rt/cx)));for(let kt=0;kt<yt;kt++)Ft(rt/yt);y.junk.updateGhosts(),y.world.update(rt,G),y.sfx.ambience(X,y.world.clean),y.sfx.engine(y.playing&&!y.ui.modalOpen,y.player.drive.motor,y.player.drive.rev),B(rt,!1),y.ui.frame(),we(),y.cheats.frame(X,h),y.bot||Et(X),L+=X,L>=4&&(L=0,y.save())}function Bt(){f.traverseVisible(U=>{if(!U.isInstancedMesh||!U.frustumCulled)return;let X=U.instanceMatrix.version;U.boundingSphere&&U.boundsVer===X&&U.boundsN===U.count||(U.boundsVer=X,U.boundsN=U.count,U.computeBoundingSphere())})}function we(){Bt(),h.render(f,p)}function Wt(U){let X=U,rt=0;for(;X>1e-6;){let yt=Math.min(cx,X);X-=yt,y.hitstop>0&&(y.hitstop-=yt),Ft(yt),rt+=yt,(rt>=.1||X<=1e-6)&&(y.junk.updateGhosts(),y.world.update(rt,G),B(rt,!1),y.ui.frame(),rt=0)}we()}window.__game&&(y.advance=Wt),B(0,!0),y.junk.updateGhosts(),y.world.update(0,G),y.ui.frame(),we();let se=t.status==="late"||t.status==="error"?"Your cloud save didn't load. Reload to try again.":"";y.ui.ready(v.built>0||v.bolts>0||v.stats.time>5||A>1,se),o&&y.play(),requestAnimationFrame(Tt);let he=/^https?:$/.test(location.protocol);if(ox&&he&&"serviceWorker"in navigator&&window.isSecureContext&&window.top===window){let U=()=>navigator.serviceWorker.register("sw.js").catch(()=>{});document.readyState==="complete"?U():window.addEventListener("load",U)}}var fx,dr=(fx=window.claude)==null?void 0:fx.hot;dr!=null&&dr.ready?dr.ready(ux):ux((dr==null?void 0:dr.data)??{});})();
