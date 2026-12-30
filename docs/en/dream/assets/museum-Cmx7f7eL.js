import{s as V,l as Nn,j as Us,t as jr,p as yn,a as xe,c as Zn,f as ri,i as bs,b as Ho,d as Wc,e as Rr,g as Br,r as ju,h as ro,k as tf,m as Pi,n as pi,o as ef,q as nf,u as wl,v as sf,w as Cr,x as rf,y as Vo,z as of,A as oo,B as af,C as Ts,D as lf,E as Wo,F as cf,G as uf}from"./index-CP2EfiMY.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const za="188",ff=0,Tl=1,hf=2,As=1,df=2,Es=3,Si=0,Ze=1,xn=2,Qi=0,Rs=1,Fs=2,Al=3,Rl=4,pf=5,Ji=100,mf=101,gf=102,_f=103,xf=104,vf=200,Mf=201,Sf=202,yf=203,Xc=204,qc=205,bf=206,Ef=207,wf=208,Tf=209,Af=210,Rf=211,Cf=212,Pf=213,Lf=214,Xo=0,qo=1,Yo=2,Os=3,Ko=4,Zo=5,Jo=6,$o=7,ka=0,Df=1,If=2,Yn=0,Yc=1,Kc=2,Zc=3,Jc=4,$c=5,Qc=6,jc=7,tu=300,ai=301,yi=302,Pr=303,Lr=304,Qo=1e3,Xn=1001,jo=1002,we=1003,ao=1004,Cl=1005,$e=1006,Nf=1007,ts=1008,nn=1009,eu=1010,nu=1011,Bs=1012,Ga=1013,Un=1014,sn=1015,Fn=1016,Ha=1017,Va=1018,es=1020,iu=35902,su=35899,ru=1021,ou=1022,In=1023,Jn=1026,Vn=1027,Wa=1028,Xa=1029,bi=1030,qa=1031,Ya=1033,Dr=33776,Ir=33777,Nr=33778,Ur=33779,ta=35840,ea=35841,na=35842,ia=35843,sa=36196,ra=37492,oa=37496,aa=37488,la=37489,zr=37490,ca=37491,ua=37808,fa=37809,ha=37810,da=37811,pa=37812,ma=37813,ga=37814,_a=37815,xa=37816,va=37817,Ma=37818,Sa=37819,ya=37820,ba=37821,Ea=36492,wa=36494,Ta=36495,Aa=36283,Ra=36284,kr=36285,Ca=36286,Uf=3200,Gr=0,Ff=1,si="",en="srgb",Hr="srgb-linear",Vr="linear",_e="srgb",lo=7680,Of=519,Bf=512,zf=513,kf=514,au=515,Gf=516,Hf=517,lu=518,cu=519,uu=35044,Pl="300 es",vn=2e3,zs=2001;function Vf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wf(){const i=ks("canvas");return i.style.display="block",i}const Ll={};function Wr(...i){const t="THREE."+i.shift();console.log(t,...i)}function fu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=fu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function de(...i){i=fu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Mn(...i){const t=i.join(" ");t in Ll||(Ll[t]=!0,ee(...i))}function Xf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const qf={[Xo]:Xo,[Yo]:Jo,[Ko]:Ko,[Os]:Zo,[qo]:qo,[Jo]:Yo,[$o]:$o,[Zo]:Os};class Ti{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Dl=1234567;const Cs=Math.PI/180,Gs=180/Math.PI;function ci(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function Ka(i,t){return(i%t+t)%t}function Yf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Kf(i,t,e){return i!==t?(e-i)/(t-i):0}function Ps(i,t,e){return(1-e)*i+e*t}function Zf(i,t,e,n){return Ps(i,t,1-Math.exp(-e*n))}function Jf(i,t=1){return t-Math.abs(Ka(i,t*2)-t)}function $f(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function th(i,t){return i+Math.random()*(t-i)}function eh(i){return i*(.5-Math.random())}function nh(i){i!==void 0&&(Dl=i);let t=Dl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ih(i){return i*Cs}function sh(i){return i*Gs}function rh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function oh(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Xr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ah(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),h=o((t-n)/2),m=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*_,l*m,a*c);break;case"YXY":i.set(l*m,a*u,l*_,a*c);break;case"ZYZ":i.set(l*_,l*m,a*u,a*c);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function to(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Za(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=to(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ja(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=to(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Hs={DEG2RAD:Cs,RAD2DEG:Gs,generateUUID:ci,clamp:se,euclideanModulo:Ka,mapLinear:Yf,inverseLerp:Kf,lerp:Ps,damp:Zf,pingpong:Jf,smoothstep:$f,smootherstep:Qf,randInt:jf,randFloat:th,randFloatSpread:eh,seededRandom:nh,degToRad:ih,radToDeg:sh,isPowerOfTwo:rh,ceilPowerOfTwo:oh,floorPowerOfTwo:Xr,setQuaternionFromProperEuler:ah,normalize:Ja,denormalize:Za},ml=class ml{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ml.prototype.isVector2=!0;let Bt=ml;class rs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],m=r[o+1],_=r[o+2],v=r[o+3];if(f!==v||l!==h||c!==m||u!==_){let p=l*h+c*m+u*_+f*v;p<0&&(h=-h,m=-m,_=-_,v=-v,p=-p);let d=1-a;if(p<.9995){const x=Math.acos(p),y=Math.sin(x);d=Math.sin(d*x)/y,a=Math.sin(a*x)/y,l=l*d+h*a,c=c*d+m*a,u=u*d+_*a,f=f*d+v*a}else{l=l*d+h*a,c=c*d+m*a,u=u*d+_*a,f=f*d+v*a;const x=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=x,c*=x,u*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],m=r[o+2],_=r[o+3];return t[e]=a*_+u*f+l*m-c*h,t[e+1]=l*_+u*h+c*f-a*m,t[e+2]=c*_+u*m+a*h-l*f,t[e+3]=u*_-a*f-l*h-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),m=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f-h*m*_;break;case"YXZ":this._x=h*u*f+c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f+h*m*_;break;case"ZXY":this._x=h*u*f-c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f-h*m*_;break;case"ZYX":this._x=h*u*f-c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f+h*m*_;break;case"YZX":this._x=h*u*f+c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f-h*m*_;break;case"XZY":this._x=h*u*f-c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f+h*m*_;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+a+f;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>f){const m=2*Math.sqrt(1+n-a-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){const m=2*Math.sqrt(1+a-n-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const gl=class gl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Il.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Il.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return co.copy(this).projectOnVector(t),this.sub(co)}reflect(t){return this.sub(co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gl.prototype.isVector3=!0;let K=gl;const co=new K,Il=new rs,_l=class _l{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],m=n[5],_=n[8],v=s[0],p=s[3],d=s[6],x=s[1],y=s[4],M=s[7],E=s[2],S=s[5],g=s[8];return r[0]=o*v+a*x+l*E,r[3]=o*p+a*y+l*S,r[6]=o*d+a*M+l*g,r[1]=c*v+u*x+f*E,r[4]=c*p+u*y+f*S,r[7]=c*d+u*M+f*g,r[2]=h*v+m*x+_*E,r[5]=h*p+m*y+_*S,r[8]=h*d+m*M+_*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,h=a*l-u*r,m=c*r-o*l,_=e*f+n*h+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=f*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=h*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uo.makeScale(t,e)),this}rotate(t){return Mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uo.makeRotation(-t)),this}translate(t,e){return Mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};_l.prototype.isMatrix3=!0;let ie=_l;const uo=new ie,Nl=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ul=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lh(){const i={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hr]:{primaries:t,whitePoint:n,transfer:Vr,toXYZ:Nl,fromXYZ:Ul,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Nl,fromXYZ:Ul,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}const fe=lh();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Li;class ch{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Li===void 0&&(Li=ks("canvas")),Li.width=t.width,Li.height=t.height;const s=Li.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Li}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ks("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Kn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let uh=0;class $a{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fo(s[o].image)):r.push(fo(s[o]))}else r=fo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ch.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}let fh=0;const ho=new K;class Oe extends Ti{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,n=Xn,s=Xn,r=$e,o=ts,a=In,l=nn,c=Oe.DEFAULT_ANISOTROPY,u=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fh++}),this.uuid=ci(),this.name="",this.source=new $a(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ho).x}get height(){return this.source.getSize(ho).y}get depth(){return this.source.getSize(ho).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qo:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qo:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=tu;Oe.DEFAULT_ANISOTROPY=1;const xl=class xl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=se(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],m=l[5],_=l[9],v=l[2],p=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(m+1)/2,E=(d+1)/2,S=(u+h)/4,g=(f+v)/4,b=(_+p)/4;return y>M&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=g/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-_)*(p-_)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(p-_)/x,this.y=(f-v)/x,this.z=(h-u)/x,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xl.prototype.isVector4=!0;let ye=xl;class hh extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Oe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){const a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new $a(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends hh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class hu extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class dh extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Qr=class Qr{constructor(t,e,n,s,r,o,a,l,c,u,f,h,m,_,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,h,m,_,v,p)}set(t,e,n,s,r,o,a,l,c,u,f,h,m,_,v,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=m,d[7]=_,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Di.setFromMatrixColumn(t,0).length(),r=1/Di.setFromMatrixColumn(t,1).length(),o=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const h=o*u,m=o*f,_=a*u,v=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=m+_*c,e[5]=h-v*c,e[9]=-a*l,e[2]=v-h*c,e[6]=_+m*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*u,m=l*f,_=c*u,v=c*f;e[0]=h+v*a,e[4]=_*a-m,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=m*a-_,e[6]=v+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*u,m=l*f,_=c*u,v=c*f;e[0]=h-v*a,e[4]=-o*f,e[8]=_+m*a,e[1]=m+_*a,e[5]=o*u,e[9]=v-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*u,m=o*f,_=a*u,v=a*f;e[0]=l*u,e[4]=_*c-m,e[8]=h*c+v,e[1]=l*f,e[5]=v*c+h,e[9]=m*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,m=o*c,_=a*l,v=a*c;e[0]=l*u,e[4]=v-h*f,e[8]=_*f+m,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*f+_,e[10]=h-v*f}else if(t.order==="XZY"){const h=o*l,m=o*c,_=a*l,v=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+v,e[5]=o*u,e[9]=m*f-_,e[2]=_*f-m,e[6]=a*u,e[10]=v*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ph,t,mh)}lookAt(t,e,n){const s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),ti.crossVectors(n,je),ti.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),ti.crossVectors(n,je)),ti.normalize(),Zs.crossVectors(je,ti),s[0]=ti.x,s[4]=Zs.x,s[8]=je.x,s[1]=ti.y,s[5]=Zs.y,s[9]=je.y,s[2]=ti.z,s[6]=Zs.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],m=n[13],_=n[2],v=n[6],p=n[10],d=n[14],x=n[3],y=n[7],M=n[11],E=n[15],S=s[0],g=s[4],b=s[8],U=s[12],w=s[1],D=s[5],I=s[9],R=s[13],G=s[2],O=s[6],k=s[10],F=s[14],H=s[3],L=s[7],$=s[11],dt=s[15];return r[0]=o*S+a*w+l*G+c*H,r[4]=o*g+a*D+l*O+c*L,r[8]=o*b+a*I+l*k+c*$,r[12]=o*U+a*R+l*F+c*dt,r[1]=u*S+f*w+h*G+m*H,r[5]=u*g+f*D+h*O+m*L,r[9]=u*b+f*I+h*k+m*$,r[13]=u*U+f*R+h*F+m*dt,r[2]=_*S+v*w+p*G+d*H,r[6]=_*g+v*D+p*O+d*L,r[10]=_*b+v*I+p*k+d*$,r[14]=_*U+v*R+p*F+d*dt,r[3]=x*S+y*w+M*G+E*H,r[7]=x*g+y*D+M*O+E*L,r[11]=x*b+y*I+M*k+E*$,r[15]=x*U+y*R+M*F+E*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],m=t[14],_=t[3],v=t[7],p=t[11],d=t[15],x=l*m-c*h,y=a*m-c*f,M=a*h-l*f,E=o*m-c*u,S=o*h-l*u,g=o*f-a*u;return e*(v*x-p*y+d*M)-n*(_*x-p*E+d*S)+s*(_*y-v*E+d*g)-r*(_*M-v*S+p*g)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],m=t[11],_=t[12],v=t[13],p=t[14],d=t[15],x=e*a-n*o,y=e*l-s*o,M=e*c-r*o,E=n*l-s*a,S=n*c-r*a,g=s*c-r*l,b=u*v-f*_,U=u*p-h*_,w=u*d-m*_,D=f*p-h*v,I=f*d-m*v,R=h*d-m*p,G=x*R-y*I+M*D+E*w-S*U+g*b;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/G;return t[0]=(a*R-l*I+c*D)*O,t[1]=(s*I-n*R-r*D)*O,t[2]=(v*g-p*S+d*E)*O,t[3]=(h*S-f*g-m*E)*O,t[4]=(l*w-o*R-c*U)*O,t[5]=(e*R-s*w+r*U)*O,t[6]=(p*M-_*g-d*y)*O,t[7]=(u*g-h*M+m*y)*O,t[8]=(o*I-a*w+c*b)*O,t[9]=(n*w-e*I-r*b)*O,t[10]=(_*S-v*M+d*x)*O,t[11]=(f*M-u*S-m*x)*O,t[12]=(a*U-o*D-l*b)*O,t[13]=(e*D-n*U+s*b)*O,t[14]=(v*y-_*E-p*x)*O,t[15]=(u*E-f*y+h*x)*O,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,h=r*c,m=r*u,_=r*f,v=o*u,p=o*f,d=a*f,x=l*c,y=l*u,M=l*f,E=n.x,S=n.y,g=n.z;return s[0]=(1-(v+d))*E,s[1]=(m+M)*E,s[2]=(_-y)*E,s[3]=0,s[4]=(m-M)*S,s[5]=(1-(h+d))*S,s[6]=(p+x)*S,s[7]=0,s[8]=(_+y)*g,s[9]=(p-x)*g,s[10]=(1-(h+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Di.set(s[0],s[1],s[2]).length();const a=Di.set(s[4],s[5],s[6]).length(),l=Di.set(s[8],s[9],s[10]).length();r<0&&(o=-o),dn.copy(this);const c=1/o,u=1/a,f=1/l;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=u,dn.elements[5]*=u,dn.elements[6]*=u,dn.elements[8]*=f,dn.elements[9]*=f,dn.elements[10]*=f,e.setFromRotationMatrix(dn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=vn,l=!1){const c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),m=(n+s)/(n-s);let _,v;if(l)_=r/(o-r),v=o*r/(o-r);else if(a===vn)_=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===zs)_=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vn,l=!1){const c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),m=-(n+s)/(n-s);let _,v;if(l)_=1/(o-r),v=o/(o-r);else if(a===vn)_=-2/(o-r),v=-(o+r)/(o-r);else if(a===zs)_=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Qr.prototype.isMatrix4=!0;let pe=Qr;const Di=new K,dn=new pe,ph=new K(0,0,0),mh=new K(1,1,1),ti=new K,Zs=new K,je=new K,Fl=new pe,Ol=new rs;class $n{constructor(t=0,e=0,n=0,s=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ol.setFromEuler(this),this.setFromQuaternion(Ol,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class Qa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gh=0;const Bl=new K,Ii=new rs,On=new pe,Js=new K,fs=new K,_h=new K,xh=new rs,zl=new K(1,0,0),kl=new K(0,1,0),Gl=new K(0,0,1),Hl={type:"added"},vh={type:"removed"},Ni={type:"childadded",child:null},po={type:"childremoved",child:null};let mo=!0,go=!0;class ze extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new K,e=new $n,n=new rs,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ie}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=mo,this.matrixWorldAutoUpdate=go,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(zl,t)}rotateY(t){return this.rotateOnAxis(kl,t)}rotateZ(t){return this.rotateOnAxis(Gl,t)}translateOnAxis(t,e){return Bl.copy(t).applyQuaternion(this.quaternion),this.position.add(Bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zl,t)}translateY(t){return this.translateOnAxis(kl,t)}translateZ(t){return this.translateOnAxis(Gl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Js.copy(t):Js.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(fs,Js,this.up):On.lookAt(Js,fs,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(On),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hl),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vh),po.child=t,this.dispatchEvent(po),po.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hl),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,_h),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,xh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),m=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),go}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),go=t}}ze.DEFAULT_UP=new K(0,1,0);class Re extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mh={type:"move"};class _o{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),d=this._getHandJoint(c,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&h>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mh)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pn={h:0,s:0,l:0},mi={h:0,s:0,l:0};function xo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Ka(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xo(o,r,t+1/3),this.g=xo(o,r,t),this.b=xo(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){const n=du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return fe.workingToColorSpace(Ve.copy(this),t),Math.round(se(Ve.r*255,0,255))*65536+Math.round(se(Ve.g*255,0,255))*256+Math.round(se(Ve.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Ve.copy(this),e);const n=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=en){fe.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,s=Ve.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(pn),this.setHSL(pn.h+t,pn.s+e,pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pn),t.getHSL(mi),pn.s===0&&(pn.h=mi.h),mi.s===0&&(mi.h=pn.h);const n=Ps(pn.h,mi.h,e),s=Ps(pn.s,mi.s,e),r=Ps(pn.l,mi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Jt;Jt.NAMES=du;class qs{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Jt(t),this.density=e}clone(){return new qs(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class eo extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const mn=new K,Bn=new K,vo=new K,zn=new K,Ui=new K,Fi=new K,Vl=new K,Mo=new K,So=new K,yo=new K,bo=new ye,Eo=new ye,wo=new ye;class Wn{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mn.subVectors(s,e),Bn.subVectors(n,e),vo.subVectors(t,e);const o=mn.dot(mn),a=mn.dot(Bn),l=mn.dot(vo),c=Bn.dot(Bn),u=Bn.dot(vo),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,m=(c*l-a*u)*h,_=(o*u-a*l)*h;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(o,zn.y),l.addScaledVector(a,zn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return bo.setScalar(0),Eo.setScalar(0),wo.setScalar(0),bo.fromBufferAttribute(t,e),Eo.fromBufferAttribute(t,n),wo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bo,r.x),o.addScaledVector(Eo,r.y),o.addScaledVector(wo,r.z),o}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),Bn.subVectors(t,e),mn.cross(Bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),mn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Wn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ui.subVectors(s,n),Fi.subVectors(r,n),Mo.subVectors(t,n);const l=Ui.dot(Mo),c=Fi.dot(Mo);if(l<=0&&c<=0)return e.copy(n);So.subVectors(t,s);const u=Ui.dot(So),f=Fi.dot(So);if(u>=0&&f<=u)return e.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Ui,o);yo.subVectors(t,r);const m=Ui.dot(yo),_=Fi.dot(yo);if(_>=0&&m<=_)return e.copy(r);const v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Fi,a);const p=u*_-m*f;if(p<=0&&f-u>=0&&m-_>=0)return Vl.subVectors(r,s),a=(f-u)/(f-u+(m-_)),e.copy(s).addScaledVector(Vl,a);const d=1/(p+v+h);return o=v*d,a=h*d,e.copy(n).addScaledVector(Ui,o).addScaledVector(Fi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ai{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$s.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(t.matrixWorld),this.union($s)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hs),Qs.subVectors(this.max,hs),Oi.subVectors(t.a,hs),Bi.subVectors(t.b,hs),zi.subVectors(t.c,hs),!To(Sh,Oi,Bi,zi,Qs)))return!1;ei.subVectors(Bi,Oi),ni.subVectors(zi,Bi),gi.subVectors(Oi,zi);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-gi.z,gi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,gi.z,0,-gi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-gi.y,gi.x,0];return To(e,Oi,Bi,zi,Qs)?(js.crossVectors(ei,ni),e=[js.x,js.y,js.z],To(e,Oi,Bi,zi,Qs)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const kn=[new K,new K,new K,new K,new K,new K,new K,new K],gn=new K,$s=new Ai,Oi=new K,Bi=new K,zi=new K,ei=new K,ni=new K,gi=new K,hs=new K,Qs=new K,js=new K,_i=new K,Sh=[1,0,0,0,1,0,0,0,1];function To(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_i.fromArray(i,r);const a=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),l=t.dot(_i),c=e.dot(_i),u=n.dot(_i);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Pe=new K,tr=new Bt;let yh=0;class En extends Ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uu,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=t!==void 0?to(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tr.fromBufferAttribute(this,e),tr.applyMatrix3(t),this.setXY(e,tr.x,tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Za(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ja(t,this.array)}}class pu extends En{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class mu extends En{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ce extends En{constructor(t,e,n){super(new Float32Array(t),e,n)}}const bh=new Ai,ds=new K,Ao=new K;class os{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):bh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);const e=ds.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ds,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ao.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(Ao)),this.expandByPoint(ds.copy(t.center).sub(Ao))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Eh=0;const ln=new pe,Ro=new ze,ki=new K,tn=new Ai,ps=new Ai,Rn=new K,er=new K,nr=new K;class Ae extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vf(t)?mu:pu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return Ro.lookAt(t),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(er.addVectors(this.boundingBox.min,tn.min),nr.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(er),this.boundingBox.expandByPoint(nr)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ps.setFromBufferAttribute(a),this.morphTargetsRelative?(er.addVectors(tn.min,ps.min),nr.addVectors(tn.max,ps.max),tn.expandByPoint(er),tn.expandByPoint(nr)):(tn.expandByPoint(ps.min),tn.expandByPoint(ps.max))}tn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Rn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Rn.fromBufferAttribute(a,c),l&&(ki.fromBufferAttribute(t,c),Rn.add(ki)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new En(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)a[U]=new K,l[U]=new K;const u=new K,f=new K,h=new K,m=new Bt,_=new Bt,v=new Bt,p=new K,d=new K;function x(U,w,D){c[U]=c[w]=c[D]=1,u.fromBufferAttribute(n,U),f.fromBufferAttribute(n,w),h.fromBufferAttribute(n,D),m.fromBufferAttribute(r,U),_.fromBufferAttribute(r,w),v.fromBufferAttribute(r,D),f.sub(u),h.sub(u),_.sub(m),v.sub(m);const I=1/(_.x*v.y-v.x*_.y);isFinite(I)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(h,-_.y).multiplyScalar(I),d.copy(h).multiplyScalar(_.x).addScaledVector(f,-v.x).multiplyScalar(I),a[U].add(p),a[w].add(p),a[D].add(p),l[U].add(d),l[w].add(d),l[D].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let U=0,w=y.length;U<w;++U){const D=y[U],I=D.start,R=D.count;for(let G=I,O=Math.min(t.count,I+R);G<O;G+=3)x(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const M=new K,E=new K,S=new K,g=new K;function b(U){S.fromBufferAttribute(s,U),g.copy(S);const w=a[U];M.copy(w),M.sub(S.multiplyScalar(S.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),E.crossVectors(g,w);const I=E.dot(l[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,I)}for(let U=0,w=n.count;U<w;++U)c[U]&&b(U);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new En(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);const s=new K,r=new K,o=new K,a=new K,l=new K,c=new K,u=new K,f=new K;if(t)for(let h=0,m=t.count;h<m;h+=3){const _=t.getX(h+0),v=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,m=e.count;h<m;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let m=0,_=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*u;for(let d=0;d<u;d++)h[_++]=c[m++]}return new En(h,u,f)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],m=t(h,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const m=c[f];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],f=r[c];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uu,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Wl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Wl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Wl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ci()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const qe=new K;class qr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?to(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new En(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new qr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Za(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ja(t,this.data.array)}}const Co=new K,Th=new K,Ah=new ie;class _n{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Co.subVectors(n,e).cross(Th.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Co),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ah.getNormalMatrix(t),s=this.coplanarPoint(Co).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Rh=0;class ui extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Rs,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=qc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _n().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class gu extends ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Gi;const ms=new K,Hi=new K,Vi=new K,Wi=new Bt,gs=new Bt,_u=new pe,ir=new K,_s=new K,sr=new K,Xl=new Bt,Po=new Bt,ql=new Bt;class Ch extends ze{constructor(t=new gu){if(super(),this.isSprite=!0,this.type="Sprite",Gi===void 0){Gi=new Ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wh(e,5);Gi.setIndex([0,1,2,0,2,3]),Gi.setAttribute("position",new qr(n,3,0,!1)),Gi.setAttribute("uv",new qr(n,2,3,!1))}this.geometry=Gi,this.material=t,this.center=new Bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&de('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hi.setFromMatrixScale(this.matrixWorld),_u.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hi.multiplyScalar(-Vi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;rr(ir.set(-.5,-.5,0),Vi,o,Hi,s,r),rr(_s.set(.5,-.5,0),Vi,o,Hi,s,r),rr(sr.set(.5,.5,0),Vi,o,Hi,s,r),Xl.set(0,0),Po.set(1,0),ql.set(1,1);let a=t.ray.intersectTriangle(ir,_s,sr,!1,ms);if(a===null&&(rr(_s.set(-.5,.5,0),Vi,o,Hi,s,r),Po.set(0,1),a=t.ray.intersectTriangle(ir,sr,_s,!1,ms),a===null))return;const l=t.ray.origin.distanceTo(ms);l<t.near||l>t.far||e.push({distance:l,point:ms.clone(),uv:Wn.getInterpolation(ms,ir,_s,sr,Xl,Po,ql,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function rr(i,t,e,n,s,r){Wi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(gs.x=r*Wi.x-s*Wi.y,gs.y=s*Wi.x+r*Wi.y):gs.copy(Wi),i.copy(t),i.x+=gs.x,i.y+=gs.y,i.applyMatrix4(_u)}const Gn=new K,Lo=new K,or=new K,ar=new K;class ja{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lo.copy(t).add(e).multiplyScalar(.5),or.copy(e).sub(t).normalize(),ar.copy(this.origin).sub(Lo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(or),a=ar.dot(this.direction),l=-ar.dot(or),c=ar.lengthSq(),u=Math.abs(1-o*o);let f,h,m,_;if(u>0)if(f=o*l-a,h=o*a-l,_=r*u,f>=0)if(h>=-_)if(h<=_){const v=1/u;f*=v,h*=v,m=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Lo).addScaledVector(or,h),m}intersectSphere(t,e){if(t.radius<0)return null;Gn.subVectors(t.center,this.origin);const n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=t.x-o.x,h=t.y-o.y,m=t.z-o.z,_=e.x-o.x,v=e.y-o.y,p=e.z-o.z,d=n.x-o.x,x=n.y-o.y,y=n.z-o.z,M=Math.abs(l),E=Math.abs(c),S=Math.abs(u);let g,b,U,w,D,I,R,G,O,k,F,H;if(M>=E&&M>=S?(U=l,I=f,O=_,H=d,l>=0?(g=c,b=u,w=h,D=m,R=v,G=p,k=x,F=y):(g=u,b=c,w=m,D=h,R=p,G=v,k=y,F=x)):E>=S?(U=c,I=h,O=v,H=x,c>=0?(g=u,b=l,w=m,D=f,R=p,G=_,k=y,F=d):(g=l,b=u,w=f,D=m,R=_,G=p,k=d,F=y)):(U=u,I=m,O=p,H=y,u>=0?(g=l,b=c,w=f,D=h,R=_,G=v,k=d,F=x):(g=c,b=l,w=h,D=f,R=v,G=_,k=x,F=d)),U===0)return null;const L=g/U,$=b/U,dt=1/U,ft=w-L*I,bt=D-$*I,et=R-L*O,at=G-$*O,Tt=k-L*H,j=F-$*H,nt=Tt*at-j*et,Q=ft*j-bt*Tt,mt=et*bt-at*ft;if(s){if(nt<0||Q<0||mt<0)return null}else if((nt<0||Q<0||mt<0)&&(nt>0||Q>0||mt>0))return null;const X=nt+Q+mt;if(X===0)return null;const J=dt*(nt*I+Q*O+mt*H);return(X>0?J<0:J>0)?null:this.at(J/X,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Te extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Yl=new pe,xi=new ja,lr=new os,Kl=new K,cr=new K,ur=new K,fr=new K,Zl=new K,Jl=new K,$l=new K,hr=new Bt,dr=new Bt,pr=new Bt,Do=new ye,mr=new ye,Ql=new K,gr=new K;class le extends ze{constructor(t=new Ae,e=new Te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(o&&l){mr.setScalar(0);for(let c=0,u=o.length;c<u;c++){const f=l[c];f!==0&&(Do.fromBufferAttribute(o[c],e),a?mr.addScaledVector(Do,f):mr.addScaledVector(Do.sub(n),f))}n.add(mr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(r),xi.copy(t.ray).recast(t.near),!(lr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(lr,Kl)===null||xi.origin.distanceToSquared(Kl)>(t.far-t.near)**2))&&(Yl.copy(r).invert(),xi.copy(t.ray).applyMatrix4(Yl),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=h.length;_<v;_++){const p=h[_],d=o[p.materialIndex],x=Math.max(p.start,m.start),y=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,E=y;M<E;M+=3){const S=a.getX(M),g=a.getX(M+1),b=a.getX(M+2);s=_r(this,d,t,n,c,u,f,S,g,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=_,d=v;p<d;p+=3){const x=a.getX(p),y=a.getX(p+1),M=a.getX(p+2);s=_r(this,o,t,n,c,u,f,x,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,v=h.length;_<v;_++){const p=h[_],d=o[p.materialIndex],x=Math.max(p.start,m.start),y=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,E=y;M<E;M+=3){const S=M,g=M+1,b=M+2;s=_r(this,d,t,n,c,u,f,S,g,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=_,d=v;p<d;p+=3){const x=p,y=p+1,M=p+2;s=_r(this,o,t,n,c,u,f,x,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Ph(i,t,e,n,s,r,o,a){let l;if(t.side===Ze?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Si,a),l===null)return null;gr.copy(a),gr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(gr);return c<e.near||c>e.far?null:{distance:c,point:gr.clone(),object:i}}function _r(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,cr),i.getVertexAttribute("position",l,ur),i.getVertexAttribute("position",c,fr);const u=Ph(i,t,e,n,cr,ur,fr,Ql);if(u){const f=new K;Wn.getBarycoord(Ql,cr,ur,fr,f),s&&(i.getVertexAttribute("uv",a,hr),i.getVertexAttribute("uv",l,dr),i.getVertexAttribute("uv",c,pr),u.uv=new Bt().addScaledVector(hr,f.x).addScaledVector(dr,f.y).addScaledVector(pr,f.z)),r&&(i.getVertexAttribute("uv1",a,hr),i.getVertexAttribute("uv1",l,dr),i.getVertexAttribute("uv1",c,pr),u.uv1=new Bt().addScaledVector(hr,f.x).addScaledVector(dr,f.y).addScaledVector(pr,f.z)),o&&(i.getVertexAttribute("normal",a,Zl),i.getVertexAttribute("normal",l,Jl),i.getVertexAttribute("normal",c,$l),u.normal=new K().addScaledVector(Zl,f.x).addScaledVector(Jl,f.y).addScaledVector($l,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new K,materialIndex:0};Wn.getNormal(cr,ur,fr,h.normal),u.face=h,u.barycoord=f}return u}class xu extends Oe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=we,u=we,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jl extends En{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Xi=new pe,tc=new pe,xr=[],ec=new Ai,Lh=new pe,xs=new le,vs=new os;class Yr extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),ec.copy(t.boundingBox).applyMatrix4(Xi),this.boundingBox.union(ec)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),vs.copy(t.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(n),t.ray.intersectsSphere(vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xi),tc.multiplyMatrices(n,Xi),xs.matrixWorld=tc,xs.raycast(t,xr);for(let o=0,a=xr.length;o<a;o++){const l=xr[o];l.instanceId=r,l.object=this,e.push(l)}xr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new jl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xu(new Float32Array(s*this.count),s,this.count,Wa,sn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const vi=new os,Dh=new Bt(.5,.5),vr=new K;class Vs{constructor(t=new _n,e=new _n,n=new _n,s=new _n,r=new _n,o=new _n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],m=r[7],_=r[8],v=r[9],p=r[10],d=r[11],x=r[12],y=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-o,m-u,d-_,E-x).normalize(),s[1].setComponents(c+o,m+u,d+_,E+x).normalize(),s[2].setComponents(c+a,m+f,d+v,E+y).normalize(),s[3].setComponents(c-a,m-f,d-v,E-y).normalize(),n)s[4].setComponents(l,h,p,M).normalize(),s[5].setComponents(c-l,m-h,d-p,E-M).normalize();else if(s[4].setComponents(c-l,m-h,d-p,E-M).normalize(),e===vn)s[5].setComponents(c+l,m+h,d+p,E+M).normalize();else if(e===zs)s[5].setComponents(l,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){vi.center.set(0,0,0);const e=Dh.distanceTo(t.center);return vi.radius=.7071067811865476+e,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(vr.x=s.normal.x>0?t.max.x:t.min.x,vr.y=s.normal.y>0?t.max.y:t.min.y,vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const nc=new pe;class tl{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];nc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vs),n[s].setFromProjectionMatrix(nc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new tl().copy(this)}}class el extends ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ic=new pe,Pa=new ja,Mr=new os,Sr=new K;class vu extends ze{constructor(t=new Ae,e=new el){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(s),Mr.radius+=r,t.ray.intersectsSphere(Mr)===!1)return;ic.copy(s).invert(),Pa.copy(t.ray).applyMatrix4(ic);const a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const h=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let _=h,v=m;_<v;_++){const p=c.getX(_);Sr.fromBufferAttribute(f,p),sc(Sr,p,l,s,t,e,this)}}else{const h=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=h,v=m;_<v;_++)Sr.fromBufferAttribute(f,_),sc(Sr,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function sc(i,t,e,n,s,r,o){const a=Pa.distanceSqToPoint(i);if(a<e){const l=new K;Pa.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Mu extends Oe{constructor(t=[],e=ai,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ih extends Oe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ns extends Oe{constructor(t,e,n=Un,s,r,o,a=we,l=we,c,u=Jn,f=1){if(u!==Jn&&u!==Vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $a(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Su extends ns{constructor(t,e=Un,n=ai,s,r,o=we,a=we,l,c=Jn){const u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class yu extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ke extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,m=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(f,2));function _(v,p,d,x,y,M,E,S,g,b,U){const w=M/g,D=E/b,I=M/2,R=E/2,G=S/2,O=g+1,k=b+1;let F=0,H=0;const L=new K;for(let $=0;$<k;$++){const dt=$*D-R;for(let ft=0;ft<O;ft++){const bt=ft*w-I;L[v]=bt*x,L[p]=dt*y,L[d]=G,c.push(L.x,L.y,L.z),L[v]=0,L[p]=0,L[d]=S>0?1:-1,u.push(L.x,L.y,L.z),f.push(ft/g),f.push(1-$/b),F+=1}}for(let $=0;$<b;$++)for(let dt=0;dt<g;dt++){const ft=h+dt+O*$,bt=h+dt+O*($+1),et=h+(dt+1)+O*($+1),at=h+(dt+1)+O*$;l.push(ft,bt,at),l.push(bt,et,at),H+=6}a.addGroup(m,H,U),m+=H,h+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class nl extends Ae{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],u=e/2,f=Math.PI/2*t,h=e,m=2*f+h,_=n*2+r,v=s+1,p=new K,d=new K;for(let x=0;x<=_;x++){let y=0,M=0,E=0,S=0;if(x<=n){const U=x/n,w=U*Math.PI/2;M=-u-t*Math.cos(w),E=t*Math.sin(w),S=-t*Math.cos(w),y=U*f}else if(x<=n+r){const U=(x-n)/r;M=-u+U*e,E=t,S=0,y=f+U*h}else{const U=(x-n-r)/n,w=U*Math.PI/2;M=u+t*Math.sin(w),E=t*Math.cos(w),S=t*Math.sin(w),y=f+h+U*f}const g=Math.max(0,Math.min(1,y/m));let b=0;x===0?b=-.5/s:x===_&&(b=.5/s);for(let U=0;U<=s;U++){const w=U/s,D=w*Math.PI*2,I=Math.sin(D),R=Math.cos(D);d.x=-E*R,d.y=M,d.z=E*I,a.push(d.x,d.y,d.z),p.set(-E*R,S,E*I),p.normalize(),l.push(p.x,p.y,p.z),c.push(w+b,g)}if(x>0){const U=(x-1)*v;for(let w=0;w<s;w++){const D=U+w,I=U+w+1,R=x*v+w,G=x*v+w+1;o.push(D,I,R),o.push(I,G,R)}}}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class is extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new K,u=new Bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const m=n+f/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new is(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class De extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],h=[],m=[];let _=0;const v=[],p=n/2;let d=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(m,2));function x(){const M=new K,E=new K;let S=0;const g=(e-t)/n;for(let b=0;b<=r;b++){const U=[],w=b/r,D=w*(e-t)+t;for(let I=0;I<=s;I++){const R=I/s,G=R*l+a,O=Math.sin(G),k=Math.cos(G);E.x=D*O,E.y=-w*n+p,E.z=D*k,f.push(E.x,E.y,E.z),M.set(O,g,k).normalize(),h.push(M.x,M.y,M.z),m.push(R,1-w),U.push(_++)}v.push(U)}for(let b=0;b<s;b++)for(let U=0;U<r;U++){const w=v[U][b],D=v[U+1][b],I=v[U+1][b+1],R=v[U][b+1];(t>0||U!==0)&&(u.push(w,D,R),S+=3),(e>0||U!==r-1)&&(u.push(D,I,R),S+=3)}c.addGroup(d,S,0),d+=S}function y(M){const E=_,S=new Bt,g=new K;let b=0;const U=M===!0?t:e,w=M===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,p*w,0),h.push(0,w,0),m.push(.5,.5),_++;const D=_;for(let I=0;I<=s;I++){const G=I/s*l+a,O=Math.cos(G),k=Math.sin(G);g.x=U*k,g.y=p*w,g.z=U*O,f.push(g.x,g.y,g.z),h.push(0,w,0),S.x=O*.5+.5,S.y=k*.5*w+.5,m.push(S.x,S.y),_++}for(let I=0;I<s;I++){const R=E+I,G=D+I;M===!0?u.push(G,G+1,R):u.push(G+1,G,R),b+=3}c.addGroup(d,b,M===!0?1:2),d+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wn extends De{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new wn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ys extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new K,M=new K,E=new K;for(let S=0;S<e.length;S+=3)m(e[S+0],y),m(e[S+1],M),m(e[S+2],E),l(y,M,E,x)}function l(x,y,M,E){const S=E+1,g=[];for(let b=0;b<=S;b++){g[b]=[];const U=x.clone().lerp(M,b/S),w=y.clone().lerp(M,b/S),D=S-b;for(let I=0;I<=D;I++)I===0&&b===S?g[b][I]=U:g[b][I]=U.clone().lerp(w,I/D)}for(let b=0;b<S;b++)for(let U=0;U<2*(S-b)-1;U++){const w=Math.floor(U/2);U%2===0?(h(g[b][w+1]),h(g[b+1][w]),h(g[b][w])):(h(g[b][w+1]),h(g[b+1][w+1]),h(g[b+1][w]))}}function c(x){const y=new K;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){const x=new K;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const M=p(x)/2/Math.PI+.5,E=d(x)/Math.PI+.5;o.push(M,1-E)}_(),f()}function f(){for(let x=0;x<o.length;x+=6){const y=o[x+0],M=o[x+2],E=o[x+4],S=Math.max(y,M,E),g=Math.min(y,M,E);S>.9&&g<.1&&(y<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function m(x,y){const M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function _(){const x=new K,y=new K,M=new K,E=new K,S=new Bt,g=new Bt,b=new Bt;for(let U=0,w=0;U<r.length;U+=9,w+=6){x.set(r[U+0],r[U+1],r[U+2]),y.set(r[U+3],r[U+4],r[U+5]),M.set(r[U+6],r[U+7],r[U+8]),S.set(o[w+0],o[w+1]),g.set(o[w+2],o[w+3]),b.set(o[w+4],o[w+5]),E.copy(x).add(y).add(M).divideScalar(3);const D=p(E);v(S,w+0,x,D),v(g,w+2,y,D),v(b,w+4,M,D)}}function v(x,y,M,E){E<0&&x.x===1&&(o[y]=x.x-1),M.x===0&&M.z===0&&(o[y]=E/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.vertices,t.indices,t.radius,t.detail)}}class Ws extends Ys{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ws(t.radius,t.detail)}}class Qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],h=n[s+1]-u,m=(o-u)/h;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Bt:new K);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new K,s=[],r=[],o=[],a=new K,l=new pe;for(let m=0;m<=t;m++){const _=m/t;s[m]=this.getTangentAt(_,new K)}r[0]=new K,o[0]=new K;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(se(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,_))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(se(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class bu extends Qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Bt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,m=c-this.aY;l=h*u-m*f+this.aX,c=h*f+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Nh extends bu{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function il(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,m*=u,s(o,a,h,m)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const rc=new K,oc=new K,Io=new il,No=new il,Uo=new il;class Eu extends Qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new K){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(oc.subVectors(s[0],s[1]).add(s[0]),c=oc);const f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(rc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=rc),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),m),v=Math.pow(f.distanceToSquared(h),m),p=Math.pow(h.distanceToSquared(u),m);v<1e-4&&(v=1),_<1e-4&&(_=v),p<1e-4&&(p=v),Io.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,_,v,p),No.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,_,v,p),Uo.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,_,v,p)}else this.curveType==="catmullrom"&&(Io.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),No.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Uo.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Io.calc(l),No.calc(l),Uo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ac(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Uh(i,t){const e=1-i;return e*e*t}function Fh(i,t){return 2*(1-i)*i*t}function Oh(i,t){return i*i*t}function Ls(i,t,e,n){return Uh(i,t)+Fh(i,e)+Oh(i,n)}function Bh(i,t){const e=1-i;return e*e*e*t}function zh(i,t){const e=1-i;return 3*e*e*i*t}function kh(i,t){return 3*(1-i)*i*i*t}function Gh(i,t){return i*i*i*t}function Ds(i,t,e,n,s){return Bh(i,t)+zh(i,e)+kh(i,n)+Gh(i,s)}class Hh extends Qn{constructor(t=new Bt,e=new Bt,n=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Bt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ds(t,s.x,r.x,o.x,a.x),Ds(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vh extends Qn{constructor(t=new K,e=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new K){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ds(t,s.x,r.x,o.x,a.x),Ds(t,s.y,r.y,o.y,a.y),Ds(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wh extends Qn{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xh extends Qn{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qh extends Qn{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ls(t,s.x,r.x,o.x),Ls(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wu extends Qn{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ls(t,s.x,r.x,o.x),Ls(t,s.y,r.y,o.y),Ls(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sl extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(ac(a,l.x,c.x,u.x,f.x),ac(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}}var Yh=Object.freeze({__proto__:null,ArcCurve:Nh,CatmullRomCurve3:Eu,CubicBezierCurve:Hh,CubicBezierCurve3:Vh,EllipseCurve:bu,LineCurve:Wh,LineCurve3:Xh,QuadraticBezierCurve:qh,QuadraticBezierCurve3:wu,SplineCurve:sl});class as extends Ys{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new as(t.radius,t.detail)}}class rl extends Ae{constructor(t=[new Bt(0,-.5),new Bt(.5,0),new Bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/e,f=new K,h=new Bt,m=new K,_=new K,v=new K;let p=0,d=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,m.x=d*1,m.y=-p,m.z=d*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,m.x=d*1,m.y=-p,m.z=d*0,_.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(_)}for(let x=0;x<=e;x++){const y=n+x*u*s,M=Math.sin(y),E=Math.cos(y);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*M,f.y=t[S].y,f.z=t[S].x*E,o.push(f.x,f.y,f.z),h.x=x/e,h.y=S/(t.length-1),a.push(h.x,h.y);const g=l[3*S+0]*M,b=l[3*S+1],U=l[3*S+0]*E;c.push(g,b,U)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const M=y+x*t.length,E=M,S=M+t.length,g=M+t.length+1,b=M+1;r.push(E,S,b),r.push(g,b,S)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rl(t.points,t.segments,t.phiStart,t.phiLength)}}class ge extends Ys{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ge(t.radius,t.detail)}}class li extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,h=e/l,m=[],_=[],v=[],p=[];for(let d=0;d<u;d++){const x=d*h-o;for(let y=0;y<c;y++){const M=y*f-r;_.push(M,-x,0),v.push(0,0,1),p.push(y/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){const y=x+c*d,M=x+c*(d+1),E=x+1+c*(d+1),S=x+1+c*d;m.push(y,M,S),m.push(M,E,S)}this.setIndex(m),this.setAttribute("position",new ce(_,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.width,t.height,t.widthSegments,t.heightSegments)}}class ol extends Ae{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let f=t;const h=(e-t)/s,m=new K,_=new Bt;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){const d=r+p/n*o;m.x=f*Math.cos(d),m.y=f*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,u.push(_.x,_.y)}f+=h}for(let v=0;v<s;v++){const p=v*(n+1);for(let d=0;d<n;d++){const x=d+p,y=x,M=x+n+1,E=x+n+2,S=x+1;a.push(y,M,S),a.push(M,E,S)}}this.setIndex(a),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ol(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Be extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new K,h=new K,m=[],_=[],v=[],p=[];for(let d=0;d<=n;d++){const x=[],y=d/n,M=o+y*a,E=t*Math.cos(M),S=Math.sqrt(t*t-E*E);let g=0;d===0&&o===0?g=.5/e:d===n&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){const U=b/e,w=s+U*r;f.x=-S*Math.cos(w),f.y=E,f.z=S*Math.sin(w),_.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),p.push(U+g,1-y),x.push(c++)}u.push(x)}for(let d=0;d<n;d++)for(let x=0;x<e;x++){const y=u[d][x+1],M=u[d][x],E=u[d+1][x],S=u[d+1][x+1];(d!==0||o>0)&&m.push(y,M,S),(d!==n-1||l<Math.PI)&&m.push(M,E,S)}this.setIndex(m),this.setAttribute("position",new ce(_,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ce extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],f=[],h=new K,m=new K,_=new K;for(let v=0;v<=n;v++){const p=o+v/n*a;for(let d=0;d<=s;d++){const x=d/s*r;m.x=(t+e*Math.cos(p))*Math.cos(x),m.y=(t+e*Math.cos(p))*Math.sin(x),m.z=e*Math.sin(p),c.push(m.x,m.y,m.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),_.subVectors(m,h).normalize(),u.push(_.x,_.y,_.z),f.push(d/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){const d=(s+1)*v+p-1,x=(s+1)*(v-1)+p-1,y=(s+1)*(v-1)+p,M=(s+1)*v+p;l.push(d,x,M),l.push(x,y,M)}this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ce(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class al extends Ae{constructor(t=new wu(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new K,l=new K,c=new Bt;let u=new K;const f=[],h=[],m=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(m,2));function v(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),x(),d()}function p(y){u=t.getPointAt(y/e,u);const M=o.normals[y],E=o.binormals[y];for(let S=0;S<=s;S++){const g=S/s*Math.PI*2,b=Math.sin(g),U=-Math.cos(g);l.x=U*M.x+b*E.x,l.y=U*M.y+b*E.y,l.z=U*M.z+b*E.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){const E=(s+1)*(y-1)+(M-1),S=(s+1)*y+(M-1),g=(s+1)*y+M,b=(s+1)*(y-1)+M;_.push(E,S,b),_.push(S,g,b)}}function x(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new al(new Yh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function ss(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(lc(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(lc(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ye(i){const t={};for(let e=0;e<i.length;e++){const n=ss(i[e]);for(const s in n)t[s]=n[s]}return t}function lc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Tu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const Zh={clone:ss,merge:Ye};var Jh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$h=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tn extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jh,this.fragmentShader=$h,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=Kh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Qh extends Tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qe extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gr,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class jh extends Qe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Mn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Mn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class td extends ui{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Jt(16777215),this.specular=new Jt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gr,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=ka,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ed extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class nd extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Fo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(cc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!cc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function cc(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class id{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){const m=c[f],_=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const sd=new id;class ll{constructor(t){this.manager=t!==void 0?t:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}ll.DEFAULT_MATERIAL_NAME="__DEFAULT";const qi=new WeakMap;class rd extends ll{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Fo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=qi.get(o);f===void 0&&(f=[],qi.set(o,f)),f.push({onLoad:e,onError:s})}return o}const a=ks("img");function l(){u(),e&&e(this);const f=qi.get(this)||[];for(let h=0;h<f.length;h++){const m=f[h];m.onLoad&&m.onLoad(this)}qi.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),Fo.remove(`image:${t}`);const h=qi.get(this)||[];for(let m=0;m<h.length;m++){const _=h[m];_.onError&&_.onError(f)}qi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Fo.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class od extends ll{constructor(t){super(t)}load(t,e,n,s){const r=new Oe,o=new rd(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class cl extends ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class no extends cl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Oo=new pe,uc=new K,fc=new K;class Au{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;uc.setFromMatrixPosition(t.matrixWorld),e.position.copy(uc),fc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Oo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Oo,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===zs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Oo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const yr=new K,br=new rs,Cn=new K;class Ru extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yr,br,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yr,br,Cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(yr,br,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yr,br,Cn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ii=new K,hc=new Bt,dc=new Bt;class Je extends Ru{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,hc,dc),e.subVectors(dc,hc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class ad extends Au{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0}}class ld extends cl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ad}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class ul extends Ru{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class cd extends Au{constructor(){super(new ul(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xs extends cl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new cd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Yi=-90,Ki=1;class fl extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Je(Yi,Ki,t,e);s.layers=this.layers,this.add(s);const r=new Je(Yi,Ki,t,e);r.layers=this.layers,this.add(r);const o=new Je(Yi,Ki,t,e);o.layers=this.layers,this.add(o);const a=new Je(Yi,Ki,t,e);a.layers=this.layers,this.add(a);const l=new Je(Yi,Ki,t,e);l.layers=this.layers,this.add(l);const c=new Je(Yi,Ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class ud extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const pc=new pe;class hl{constructor(t,e,n=0,s=1/0){this.ray=new ja(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Qa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):de("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pc),this}intersectObject(t,e=!0,n=[]){return La(t,this,n,e),n.sort(mc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)La(t[s],this,n,e);return n.sort(mc),n}}function mc(i,t){return i.distance-t.distance}function La(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)La(r[o],t,e,!0)}}function gc(i,t,e,n){const s=fd(n);switch(e){case ru:return i*t;case Wa:return i*t/s.components*s.byteLength;case Xa:return i*t/s.components*s.byteLength;case bi:return i*t*2/s.components*s.byteLength;case qa:return i*t*2/s.components*s.byteLength;case ou:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case Ya:return i*t*4/s.components*s.byteLength;case Dr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ea:case ia:return Math.max(i,16)*Math.max(t,8)/4;case ta:case na:return Math.max(i,8)*Math.max(t,8)/2;case sa:case ra:case aa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oa:case zr:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ha:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case da:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ga:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ea:case wa:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Aa:case Ra:return Math.ceil(i/4)*Math.ceil(t/4)*8;case kr:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fd(i){switch(i){case nn:case eu:return{byteLength:1,components:1};case Bs:case nu:case Fn:return{byteLength:2,components:1};case Ha:case Va:return{byteLength:2,components:4};case Un:case Ga:case sn:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:za}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=za);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hd(i){const t=new WeakMap;function e(l,c){const u=l.array,f=l.usage,h=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,f),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){const f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let m=0;for(let _=1;_<h.length;_++){const v=h[m],p=h[_];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++m,h[m]=p)}h.length=m+1;for(let _=0,v=h.length;_<v;_++){const p=h[_];i.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pd=`#ifdef USE_ALPHAHASH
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
#endif`,md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vd=`#ifdef USE_AOMAP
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
#endif`,Md=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sd=`#ifdef USE_BATCHING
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
#endif`,yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Td=`#ifdef USE_IRIDESCENCE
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
#endif`,Ad=`#ifdef USE_BUMPMAP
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Id=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fd=`#define PI 3.141592653589793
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
} // validated`,Od=`vec3 transformedNormal = objectNormal;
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
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jd=`#ifdef USE_GRADIENTMAP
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
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ip=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sp=`#ifdef USE_ANISOTROPY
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
#endif`,rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cp=`PhysicalMaterial material;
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
#endif`,up=`uniform sampler2D dfgLUT;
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
}`,fp=`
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yp=`#if defined( USE_POINTS_UV )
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
#endif`,bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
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
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$p=`float getShadowMask() {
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
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,t0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,n0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const h0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`uniform float backgroundBlurriness;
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`#include <common>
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
}`,v0=`#if DEPTH_PACKING == 3200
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
}`,M0=`#define DISTANCE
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
}`,S0=`#define DISTANCE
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`uniform float scale;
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
}`,w0=`uniform vec3 diffuse;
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
}`,T0=`#include <common>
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#define LAMBERT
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
}`,C0=`#define LAMBERT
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
}`,P0=`#define MATCAP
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
}`,L0=`#define MATCAP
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
}`,D0=`#define NORMAL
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
}`,I0=`#define NORMAL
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
}`,N0=`#define PHONG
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
}`,U0=`#define PHONG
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
}`,F0=`#define STANDARD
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
}`,O0=`#define STANDARD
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
}`,B0=`#define TOON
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
}`,z0=`#define TOON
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
}`,k0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,V0=`uniform vec3 color;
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
}`,W0=`uniform float rotation;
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
}`,X0=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:dd,alphahash_pars_fragment:pd,alphamap_fragment:md,alphamap_pars_fragment:gd,alphatest_fragment:_d,alphatest_pars_fragment:xd,aomap_fragment:vd,aomap_pars_fragment:Md,batching_pars_vertex:Sd,batching_vertex:yd,begin_vertex:bd,beginnormal_vertex:Ed,bsdfs:wd,iridescence_fragment:Td,bumpmap_pars_fragment:Ad,clipping_planes_fragment:Rd,clipping_planes_pars_fragment:Cd,clipping_planes_pars_vertex:Pd,clipping_planes_vertex:Ld,color_fragment:Dd,color_pars_fragment:Id,color_pars_vertex:Nd,color_vertex:Ud,common:Fd,defaultnormal_vertex:Od,displacementmap_pars_vertex:Bd,displacementmap_vertex:zd,emissivemap_fragment:kd,emissivemap_pars_fragment:Gd,colorspace_fragment:Hd,colorspace_pars_fragment:Vd,envmap_fragment:Wd,envmap_common_pars_fragment:Xd,envmap_pars_fragment:qd,envmap_pars_vertex:Yd,envmap_physical_pars_fragment:sp,envmap_vertex:Kd,fog_vertex:Zd,fog_pars_vertex:Jd,fog_fragment:$d,fog_pars_fragment:Qd,gradientmap_pars_fragment:jd,lightmap_pars_fragment:tp,lights_lambert_fragment:ep,lights_lambert_pars_fragment:np,lights_pars_begin:ip,lights_toon_fragment:rp,lights_toon_pars_fragment:op,lights_phong_fragment:ap,lights_phong_pars_fragment:lp,lights_physical_fragment:cp,lights_physical_pars_fragment:up,lights_fragment_begin:fp,lights_fragment_maps:hp,lights_fragment_end:dp,lightprobes_pars_fragment:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:_p,logdepthbuf_vertex:xp,map_fragment:vp,map_pars_fragment:Mp,map_particle_fragment:Sp,map_particle_pars_fragment:yp,metalnessmap_fragment:bp,metalnessmap_pars_fragment:Ep,morphinstance_vertex:wp,morphcolor_vertex:Tp,morphnormal_vertex:Ap,morphtarget_pars_vertex:Rp,morphtarget_vertex:Cp,normal_fragment_begin:Pp,normal_fragment_maps:Lp,normal_pars_fragment:Dp,normal_pars_vertex:Ip,normal_vertex:Np,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:zp,opaque_fragment:kp,packing:Gp,premultiplied_alpha_fragment:Hp,project_vertex:Vp,dithering_fragment:Wp,dithering_pars_fragment:Xp,roughnessmap_fragment:qp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:Kp,shadowmap_pars_vertex:Zp,shadowmap_vertex:Jp,shadowmask_pars_fragment:$p,skinbase_vertex:Qp,skinning_pars_vertex:jp,skinning_vertex:t0,skinnormal_vertex:e0,specularmap_fragment:n0,specularmap_pars_fragment:i0,tonemapping_fragment:s0,tonemapping_pars_fragment:r0,transmission_fragment:o0,transmission_pars_fragment:a0,uv_pars_fragment:l0,uv_pars_vertex:c0,uv_vertex:u0,worldpos_vertex:f0,background_vert:h0,background_frag:d0,backgroundCube_vert:p0,backgroundCube_frag:m0,cube_vert:g0,cube_frag:_0,depth_vert:x0,depth_frag:v0,distance_vert:M0,distance_frag:S0,equirect_vert:y0,equirect_frag:b0,linedashed_vert:E0,linedashed_frag:w0,meshbasic_vert:T0,meshbasic_frag:A0,meshlambert_vert:R0,meshlambert_frag:C0,meshmatcap_vert:P0,meshmatcap_frag:L0,meshnormal_vert:D0,meshnormal_frag:I0,meshphong_vert:N0,meshphong_frag:U0,meshphysical_vert:F0,meshphysical_frag:O0,meshtoon_vert:B0,meshtoon_frag:z0,points_vert:k0,points_frag:G0,shadow_vert:H0,shadow_frag:V0,sprite_vert:W0,sprite_frag:X0};class dl extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Mu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Qi});r.uniforms.tEquirect.value=e;const o=new le(s,r),a=e.minFilter;return e.minFilter===ts&&(e.minFilter=$e),new fl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Pu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new fl(1,10,null),this._boxMesh=new le(new Ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ai||t.mapping===yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=xc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_c(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_c(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Kr(i,t,e){return new dl(i,{minFilter:ts,generateMipmaps:t,type:Fn,colorSpace:Hr,depthBuffer:e})}function ls(i,t,e){return new Tn({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:Ze,blending:Qi,depthTest:!1,depthWrite:!1})}function _c(i){return ls(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xc(i){return ls(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const q0=256,vc=256,Y0=512;class K0{constructor(t){this._cubeMapGenerator=new Pu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Xr(6/r),16),q0),a=Math.min(2*o,vc),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Kr(o,!1,!1),n.texture.minFilter=$e);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Z0());const h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===ai||t.mapping===yi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Xr(s),vc),Y0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kr(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Z0(){return ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const kt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Dn={basic:{uniforms:Ye([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Ye([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Ye([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Ye([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Ye([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Ye([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Ye([kt.points,kt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Ye([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Ye([kt.common,kt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Ye([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Ye([kt.sprite,kt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:Ye([kt.common,kt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:Ye([kt.lights,kt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Dn.physical={uniforms:Ye([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const Er={r:0,b:0,g:0},J0=new pe,Lu=new ie;Lu.set(-1,0,0,0,1,0,0,0,1);function $0(i,t,e,n,s,r){const o=new Jt(0);let a=s===!0?0:1,l,c,u=null,f=0,h=null,m=new WeakMap,_=null;function v(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){const g=S.mapping;(g===ai||g===yi||g===Pr||g===Lr)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(E):S=t.get(S)}return S}function p(E){const S=E.background;let g=m.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(E,g));const b=E.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==b){const U=S.image;if(!(U&&(S.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;_===null&&(_=new K0(i)),g.renderTarget=_.fromTexture(S,b,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function d(E){let S=!1;const g=v(E);g===null?y(o,a):g&&g.isColor&&(y(g,1),S=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,S){const g=v(S);g&&g.isCubeTexture?(c===void 0&&(c=new le(new Ke(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:ss(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,U,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(J0.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lu),c.material.toneMapped=fe.getTransfer(g.colorSpace)!==_e,(u!==g||f!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new le(new li(2,2),new Tn({name:"BackgroundMaterial",uniforms:ss(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=fe.getTransfer(g.colorSpace)!==_e,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function y(E,S){E.getRGB(Er,Tu(i)),e.buffers.color.setClear(Er.r,Er.g,Er.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),a=S,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,y(o,a)},render:d,addToRenderList:x,dispose:M}}function Q0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,o=!1;function a(D,I,R,G,O){let k=!1;const F=f(D,G,R,I);r!==F&&(r=F,c(r.object)),k=m(D,G,R,O),k&&_(D,G,R,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(D,I,R,G),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function f(D,I,R,G){const O=G.wireframe===!0;let k=n[I.id];k===void 0&&(k={},n[I.id]=k);const F=D.isInstancedMesh===!0?D.id:0;let H=k[F];H===void 0&&(H={},k[F]=H);let L=H[R.id];L===void 0&&(L={},H[R.id]=L);let $=L[O];return $===void 0&&($=h(l()),L[O]=$),$}function h(D){const I=[],R=[],G=[];for(let O=0;O<e;O++)I[O]=0,R[O]=0,G[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:R,attributeDivisors:G,object:D,attributes:{},index:null}}function m(D,I,R,G){const O=r.attributes,k=I.attributes;let F=0;const H=R.getAttributes();for(const L in H)if(H[L].location>=0){const dt=O[L];let ft=k[L];if(ft===void 0&&(L==="instanceMatrix"&&D.instanceMatrix&&(ft=D.instanceMatrix),L==="instanceColor"&&D.instanceColor&&(ft=D.instanceColor)),dt===void 0||dt.attribute!==ft||ft&&dt.data!==ft.data)return!0;F++}return r.attributesNum!==F||r.index!==G}function _(D,I,R,G){const O={},k=I.attributes;let F=0;const H=R.getAttributes();for(const L in H)if(H[L].location>=0){let dt=k[L];dt===void 0&&(L==="instanceMatrix"&&D.instanceMatrix&&(dt=D.instanceMatrix),L==="instanceColor"&&D.instanceColor&&(dt=D.instanceColor));const ft={};ft.attribute=dt,dt&&dt.data&&(ft.data=dt.data),O[L]=ft,F++}r.attributes=O,r.attributesNum=F,r.index=G}function v(){const D=r.newAttributes;for(let I=0,R=D.length;I<R;I++)D[I]=0}function p(D){d(D,0)}function d(D,I){const R=r.newAttributes,G=r.enabledAttributes,O=r.attributeDivisors;R[D]=1,G[D]===0&&(i.enableVertexAttribArray(D),G[D]=1),O[D]!==I&&(i.vertexAttribDivisor(D,I),O[D]=I)}function x(){const D=r.newAttributes,I=r.enabledAttributes;for(let R=0,G=I.length;R<G;R++)I[R]!==D[R]&&(i.disableVertexAttribArray(R),I[R]=0)}function y(D,I,R,G,O,k,F){F===!0?i.vertexAttribIPointer(D,I,R,O,k):i.vertexAttribPointer(D,I,R,G,O,k)}function M(D,I,R,G){v();const O=G.attributes,k=R.getAttributes(),F=I.defaultAttributeValues;for(const H in k){const L=k[H];if(L.location>=0){let $=O[H];if($===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){const dt=$.normalized,ft=$.itemSize,bt=t.get($);if(bt===void 0)continue;const et=bt.buffer,at=bt.type,Tt=bt.bytesPerElement,j=at===i.INT||at===i.UNSIGNED_INT||$.gpuType===Ga;if($.isInterleavedBufferAttribute){const nt=$.data,Q=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,mt=$.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let X=0;X<L.locationSize;X++)d(L.location+X,nt.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let X=0;X<L.locationSize;X++)p(L.location+X);i.bindBuffer(i.ARRAY_BUFFER,et);for(let X=0;X<L.locationSize;X++)y(L.location+X,ft/L.locationSize,at,dt,Q*Tt,(mt+ft/L.locationSize*X)*Tt,j)}else{if($.isInstancedBufferAttribute){for(let nt=0;nt<L.locationSize;nt++)d(L.location+nt,$.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let nt=0;nt<L.locationSize;nt++)p(L.location+nt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let nt=0;nt<L.locationSize;nt++)y(L.location+nt,ft/L.locationSize,at,dt,ft*Tt,ft/L.locationSize*nt*Tt,j)}}else if(F!==void 0){const dt=F[H];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(L.location,dt);break;case 3:i.vertexAttrib3fv(L.location,dt);break;case 4:i.vertexAttrib4fv(L.location,dt);break;default:i.vertexAttrib1fv(L.location,dt)}}}}x()}function E(){U();for(const D in n){const I=n[D];for(const R in I){const G=I[R];for(const O in G){const k=G[O];for(const F in k)u(k[F].object),delete k[F];delete G[O]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;const I=n[D.id];for(const R in I){const G=I[R];for(const O in G){const k=G[O];for(const F in k)u(k[F].object),delete k[F];delete G[O]}}delete n[D.id]}function g(D){for(const I in n){const R=n[I];for(const G in R){const O=R[G];if(O[D.id]===void 0)continue;const k=O[D.id];for(const F in k)u(k[F].object),delete k[F];delete O[D.id]}}}function b(D){for(const I in n){const R=n[I],G=D.isInstancedMesh===!0?D.id:0,O=R[G];if(O!==void 0){for(const k in O){const F=O[k];for(const H in F)u(F[H].object),delete F[H];delete O[k]}delete R[G],Object.keys(R).length===0&&delete n[I]}}}function U(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function j0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function tm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==In&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){const b=g===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==nn&&g!==sn&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(ee("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:E,samples:S}}function em(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new _n,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const m=f.length!==0||h||n!==0||s;return s=h,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,m){const _=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||_===null||_.length===0||r&&!p)r?u(null):c();else{const x=r?0:n,y=x*4;let M=d.clippingState||null;l.value=M,M=u(_,h,y,m);for(let E=0;E!==y;++E)M[E]=e[E];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,m,_){const v=f!==null?f.length:0;let p=null;if(v!==0){if(p=l.value,_!==!0||p===null){const d=m+v*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<d)&&(p=new Float32Array(d));for(let y=0,M=m;y!==v;++y,M+=4)o.copy(f[y]).applyMatrix4(x,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}const Mc=256,nm=3,im=20,Du=256,Iu=16,sm=3,rm=new K,om=new Jt;class Zr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=rm}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(om));const p=new fl(n,s,u);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=_,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mc,Xr(t))}_fromTexture(t,e){t.mapping===ai||t.mapping===yi?this._setSize(t.image.length===0?Mc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Kr(t,!1,!1),n=Math.log2(t)-nm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kr(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=am(),this._integrationMaterial=lm());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Iu);for(let o=0;o<=n;o++){const a=Zr.lodToRoughness(o,n);if(o>n-sm)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(Du*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=cm());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function am(){return ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Du}u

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
	`)}function lm(){return ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Iu}},`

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
	`)}function cm(){return ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${im}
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
	`)}function um(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?o(h):r(h)}function r(h){if(h&&h.isTexture){const m=h.mapping;if(m===Pr||m===Lr)if(t.has(h)){const _=t.get(h).texture;return a(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const v=new dl(_.height);return v.fromEquirectangularTexture(i,h),t.set(h,v),h.addEventListener("dispose",c),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const m=h.mapping,_=m===Pr||m===Lr,v=m===ai||m===yi;if(_||v){let p=e.get(h);const d=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new Zr(i)),p=_?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const x=h.image;return _&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Zr(i)),p=_?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function a(h,m){return m===Pr?h.mapping=ai:m===Lr&&(h.mapping=yi),h}function l(h){let m=0;const _=6;for(let v=0;v<_;v++)h[v]!==void 0&&m++;return m===_}function c(h){const m=h.target;m.removeEventListener("dispose",c);const _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function u(h){const m=h.target;m.removeEventListener("dispose",u);const _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function fm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Mn("WebGLRenderer: "+n+" extension not supported."),s}}}function hm(i,t,e,n){const s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(const p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);const v=r.get(_);v&&(t.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function u(_){const v=_.attributes;for(const p in v)t.update(v[p],i.ARRAY_BUFFER)}function f(_){const v=_.index,p=_.attributes.position;let d=0;if(p===void 0)return;const x=v!==null?v.count:p.count-1,y=p.count>=65535?mu:pu,M=new y(Math.ceil(x/3)*6,1),E=M.array;if(v!==null){const g=v.array;d=v.version;for(let b=0,U=0;b<x;b+=3){const w=g[b+0],D=g[b+1],I=g[b+2];E[U++]=w,E[U++]=D,E[U++]=D,E[U++]=I,E[U++]=I,E[U++]=w}}else{d=p.version;for(let g=0,b=0;g<x;g+=3){const U=g+0,w=g+1,D=g+2;E[b++]=U,E[b++]=w,E[b++]=w,E[b++]=D,E[b++]=D,E[b++]=U}}M.version=d;const S=r.get(_);S&&t.remove(S),r.set(_,M)}function h(_){const v=r.get(_);if(v){const p=_.index;p!==null&&v.version<p.version&&f(_)}else f(_);return r.get(_)}function m(){for(const _ in s){const v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function dm(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),e.update(h,n,1)}function c(f,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,f*o,m),e.update(h,n,m))}function u(f,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,m);let v=0;for(let p=0;p<m;p++)v+=h[p];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function pm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:de("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mm(i,t,e){const n=new WeakMap,s=new ye;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let U=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),_===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const S=new Float32Array(M*E*4*f),g=new hu(S,M,E,f);g.type=sn,g.needsUpdate=!0;const b=y*4;for(let w=0;w<f;w++){const D=p[w],I=d[w],R=x[w],G=M*E*4*w;for(let O=0;O<D.count;O++){const k=O*b;m===!0&&(s.fromBufferAttribute(D,O),S[G+k+0]=s.x,S[G+k+1]=s.y,S[G+k+2]=s.z,S[G+k+3]=0),_===!0&&(s.fromBufferAttribute(I,O),S[G+k+4]=s.x,S[G+k+5]=s.y,S[G+k+6]=s.z,S[G+k+7]=0),v===!0&&(s.fromBufferAttribute(R,O),S[G+k+8]=s.x,S[G+k+9]=s.y,S[G+k+10]=s.z,S[G+k+11]=R.itemSize===4?s.w:1)}}h={count:f,texture:g,size:new Bt(M,E)},n.set(a,h),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function gm(i,t,e,n,s){let r=new WeakMap;function o(c){const u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function a(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}const _m={[Yc]:"LINEAR_TONE_MAPPING",[Kc]:"REINHARD_TONE_MAPPING",[Zc]:"CINEON_TONE_MAPPING",[Jc]:"ACES_FILMIC_TONE_MAPPING",[Qc]:"AGX_TONE_MAPPING",[jc]:"NEUTRAL_TONE_MAPPING",[$c]:"CUSTOM_TONE_MAPPING"};function xm(i,t,e,n,s,r){const o=new bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Ae;u.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ce([0,2,0,0,2,0],2));const f=new Qh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new le(u,f),m=new ul(-1,1,1,-1,0,1);let _=null,v=null,p=!1,d,x=null,y=[],M=!1,E=performance.now();this.setSize=function(S,g){o.setSize(S,g),a!==null&&a.setSize(S,g),l!==null&&l.setSize(S,g);for(let b=0;b<y.length;b++){const U=y[b];U.setSize&&U.setSize(S,g)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;const g=o.width,b=o.height;y.length>0&&a===null&&(a=new bn(g,b,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new bn(g,b,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));const U=s===!0&&y.some(w=>w.needsDepthTexture===!0);U!==(o.depthTexture!==null)&&(U===!0&&c===null&&(c=new ns(g,b),r===!0&&(c.format=Vn,c.type=es)),o.dispose(),o.depthTexture=U?c:null,o.resolveDepthBuffer=U,o.storeMultisampledDepthBuffer=U);for(let w=0;w<y.length;w++){const D=y[w];D.setSize&&D.setSize(g,b),U&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,g){if(p||S.toneMapping===Yn&&y.length===0)return!1;if(x=g,g!==null){const b=g.width,U=g.height;(o.width!==b||o.height!==U)&&this.setSize(b,U)}return M===!1&&S.setRenderTarget(o),d=S.toneMapping,S.toneMapping=Yn,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=d,p=!0;const g=performance.now(),b=(g-E)/1e3;E=g;let U=o,w=a;for(let D=0;D<y.length;D++){const I=y[D];I.enabled!==!1&&(I.render(S,w,U,b),I.needsSwap!==!1&&(U=w,w=w===a?l:a))}if(_!==S.outputColorSpace||v!==S.toneMapping){_=S.outputColorSpace,v=S.toneMapping,f.defines={},fe.getTransfer(_)===_e&&(f.defines.SRGB_TRANSFER="");const D=_m[v];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=U.texture,S.setRenderTarget(x),S.render(h,m),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}const Nu=new Oe,Uu=new ns(1,1),Fu=new Su(1),Ou=new hu,Bu=new dh,zu=new Mu,Sc=[],yc=[],bc=new Float32Array(16),Ec=new Float32Array(9),wc=new Float32Array(4);function cs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Sc[s];if(r===void 0&&(r=new Float32Array(s),Sc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function io(i,t){let e=yc[t];e===void 0&&(e=new Int32Array(t),yc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function Sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function bm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,n))return;wc.set(n),i.uniformMatrix2fv(this.addr,!1,wc),Ne(e,n)}}function Em(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,n))return;Ec.set(n),i.uniformMatrix3fv(this.addr,!1,Ec),Ne(e,n)}}function wm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,n))return;bc.set(n),i.uniformMatrix4fv(this.addr,!1,bc),Ne(e,n)}}function Tm(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function Rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function Cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function Pm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function Dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function Im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function so(i){return i.version===0&&(i.compareFunction=cu,i.needsUpdate=!0),i}function Nm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=so(Uu):r=Nu,e.setTexture2D(t||r,s)}function Um(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bu,s)}function Fm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=so(Fu):r=zu,e.setTextureCube(t||r,s)}function Om(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ou,s)}function Bm(i){switch(i){case 5126:return vm;case 35664:return Mm;case 35665:return Sm;case 35666:return ym;case 35674:return bm;case 35675:return Em;case 35676:return wm;case 5124:case 35670:return Tm;case 35667:case 35671:return Am;case 35668:case 35672:return Rm;case 35669:case 35673:return Cm;case 5125:return Pm;case 36294:return Lm;case 36295:return Dm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Om}}function zm(i,t){i.uniform1fv(this.addr,t)}function km(i,t){const e=cs(t,this.size,2);i.uniform2fv(this.addr,e)}function Gm(i,t){const e=cs(t,this.size,3);i.uniform3fv(this.addr,e)}function Hm(i,t){const e=cs(t,this.size,4);i.uniform4fv(this.addr,e)}function Vm(i,t){const e=cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wm(i,t){const e=cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xm(i,t){const e=cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qm(i,t){i.uniform1iv(this.addr,t)}function Ym(i,t){i.uniform2iv(this.addr,t)}function Km(i,t){i.uniform3iv(this.addr,t)}function Zm(i,t){i.uniform4iv(this.addr,t)}function Jm(i,t){i.uniform1uiv(this.addr,t)}function $m(i,t){i.uniform2uiv(this.addr,t)}function Qm(i,t){i.uniform3uiv(this.addr,t)}function jm(i,t){i.uniform4uiv(this.addr,t)}function tg(i,t,e){const n=this.cache,s=t.length,r=io(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=so(Uu):o=Nu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function eg(i,t,e){const n=this.cache,s=t.length,r=io(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bu,r[o])}function ng(i,t,e){const n=this.cache,s=t.length,r=io(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=so(Fu):o=zu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function ig(i,t,e){const n=this.cache,s=t.length,r=io(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ou,r[o])}function sg(i){switch(i){case 5126:return zm;case 35664:return km;case 35665:return Gm;case 35666:return Hm;case 35674:return Vm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return Km;case 35669:case 35673:return Zm;case 5125:return Jm;case 36294:return $m;case 36295:return Qm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}class rg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bm(e.type)}}class og{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sg(e.type)}}class ag{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Bo=/(\w+)(\])?(\[|\.)?/g;function Tc(i,t){i.seq.push(t),i.map[t.id]=t}function lg(i,t,e){const n=i.name,s=n.length;for(Bo.lastIndex=0;;){const r=Bo.exec(n),o=Bo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Tc(e,c===void 0?new rg(a,i,t):new og(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new ag(a),Tc(e,f)),e=f}}}class Fr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);lg(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Ac(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const cg=37297;let ug=0;function fg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Rc=new ie;function hg(i){fe._getMatrix(Rc,fe.workingColorSpace,i);const t=`mat3( ${Rc.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Vr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+fg(i.getShaderSource(t),a)}else return r}function dg(i,t){const e=hg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const pg={[Yc]:"Linear",[Kc]:"Reinhard",[Zc]:"Cineon",[Jc]:"ACESFilmic",[Qc]:"AgX",[jc]:"Neutral",[$c]:"Custom"};function mg(i,t){const e=pg[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const wr=new K;function gg(){fe.getLuminanceCoefficients(wr);const i=wr.x.toFixed(4),t=wr.y.toFixed(4),e=wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _g(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function xg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ws(i){return i!==""}function Pc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Da(i){return i.replace(Mg,Sg)}function Sg(i,t){const e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Da(e)}const yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dc(i){return i.replace(yg,bg)}function bg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ic(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const Eg={[As]:"SHADOWMAP_TYPE_PCF",[Es]:"SHADOWMAP_TYPE_VSM"};function wg(i){return Eg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Tg={[yi]:"ENVMAP_MODE_REFRACTION"};function Ag(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Rg={[ka]:"ENVMAP_BLENDING_MULTIPLY",[Df]:"ENVMAP_BLENDING_MIX",[If]:"ENVMAP_BLENDING_ADD"};function Cg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Rg[i.combine]||"ENVMAP_BLENDING_NONE"}function Pg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=wg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ag(e),f=Cg(e),h=_g(e),m=xg(r),_=s.createProgram();let v,p,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ws).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ws).join(`
`),p.length>0&&(p+=`
`)):(v=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),p=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?re.tonemapping_pars_fragment:"",e.toneMapping!==Yn?mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,dg("linearToOutputTexel",e.outputColorSpace),gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ws).join(`
`)),o=Da(o),o=Pc(o,e),o=Lc(o,e),a=Da(a),a=Pc(a,e),a=Lc(a,e),o=Dc(o),a=Dc(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=d+v+o,y=d+p+a,M=Ac(s,s.VERTEX_SHADER,x),E=Ac(s,s.FRAGMENT_SHADER,y);s.attachShader(_,M),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(w){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",I=s.getShaderInfoLog(M)||"",R=s.getShaderInfoLog(E)||"",G=D.trim(),O=I.trim(),k=R.trim();let F=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,E);else{const L=Cc(s,M,"vertex"),$=Cc(s,E,"fragment");de("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+G+`
`+L+`
`+$)}else G!==""?ee("WebGLProgram: Program Info Log:",G):(O===""||k==="")&&(H=!1);H&&(w.diagnostics={runnable:F,programLog:G,vertexShader:{log:O,prefix:v},fragmentShader:{log:k,prefix:p}})}s.deleteShader(M),s.deleteShader(E),g=new Fr(s,_),b=vg(s,_)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(_,cg)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ug++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=E,this}let Lg=0;class Dg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ig(t),e.set(t,n)),n}}class Ig{constructor(t){this.id=Lg++,this.code=t,this.usedTimes=0}}function Ng(i){return i===bi||i===zr||i===kr}function Ug(i,t,e,n,s,r){const o=new Qa,a=new Dg,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,b,U,w,D,I){const R=w.fog,G=D.geometry,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,F=t.get(g.envMap||O,k),H=h[g.type];let L=n.precision;g.precision!==null&&(L=n.getMaxPrecision(g.precision),L!==g.precision&&ee("WebGLProgram.getParameters:",g.precision,"not supported, using",L,"instead."));const $=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,dt=$!==void 0?$.length:0;let ft=0;G.morphAttributes.position!==void 0&&(ft=1),G.morphAttributes.normal!==void 0&&(ft=2),G.morphAttributes.color!==void 0&&(ft=3);let bt,et,at,Tt;if(H){const It=Dn[H];bt=It.vertexShader,et=It.fragmentShader}else{bt=g.vertexShader,et=g.fragmentShader;const It=a.getVertexShaderStage(g),Zt=a.getFragmentShaderStage(g);a.update(g,It,Zt),at=It.id,Tt=Zt.id}const j=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),Q=D.isInstancedMesh===!0,mt=D.isBatchedMesh===!0,X=!!g.map,J=!!g.matcap,_t=!!F,St=_t&&F.isPMREMTexture===!0,wt=!!g.aoMap,ct=!!g.lightMap,Dt=!!g.bumpMap&&g.wireframe===!1,Et=!!g.normalMap,Lt=!!g.displacementMap,st=!!g.emissiveMap,Ct=!!g.metalnessMap,ht=!!g.roughnessMap,yt=g.anisotropy>0,B=g.clearcoat>0,$t=g.diffuseRoughness>0,zt=g.dispersion>0,qt=g.retroreflectivity>0,Rt=g.iridescence>0,Qt=g.sheen>0,Vt=g.transmission>0,Yt=yt&&!!g.anisotropyMap,N=B&&!!g.clearcoatMap,T=B&&!!g.clearcoatNormalMap,rt=B&&!!g.clearcoatRoughnessMap,Pt=$t&&!!g.diffuseRoughnessMap,Z=Rt&&!!g.iridescenceMap,xt=Rt&&!!g.iridescenceThicknessMap,z=Qt&&!!g.sheenColorMap,Y=Qt&&!!g.sheenRoughnessMap,W=!!g.specularMap,ot=!!g.specularColorMap,gt=!!g.specularIntensityMap,P=Vt&&!!g.transmissionMap,C=Vt&&!!g.thicknessMap,q=!!g.gradientMap,it=!!g.alphaMap,Mt=g.alphaTest>0,At=!!g.alphaHash,Ut=!!g.extensions;let lt=Yn;g.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=i.toneMapping);const Ht=St?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Nt={shaderID:H,shaderType:g.type,shaderName:g.name,vertexShader:bt,fragmentShader:et,defines:g.defines,customVertexShaderID:at,customFragmentShaderID:Tt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:L,batching:mt,batchingColor:mt&&D._colorsTexture!==null,instancing:Q,instancingColor:Q&&D.instanceColor!==null,instancingMorph:Q&&D.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:X,matcap:J,envMap:_t,envMapMode:_t&&F.mapping,envMapPMREM:St,envMapMaxLod:St?Ht.length-1:null,envMapSize:St?Ht[0].width:null,aoMap:wt,lightMap:ct,bumpMap:Dt,normalMap:Et,displacementMap:Lt,emissiveMap:st,normalMapObjectSpace:Et&&g.normalMapType===Ff,normalMapTangentSpace:Et&&g.normalMapType===Gr,packedNormalMap:Et&&g.normalMapType===Gr&&Ng(g.normalMap.format),metalnessMap:Ct,roughnessMap:ht,anisotropy:yt,anisotropyMap:Yt,clearcoat:B,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:rt,diffuseRoughness:$t,diffuseRoughnessMap:Pt,dispersion:zt,retroreflection:qt,iridescence:Rt,iridescenceMap:Z,iridescenceThicknessMap:xt,sheen:Qt,sheenColorMap:z,sheenRoughnessMap:Y,specularMap:W,specularColorMap:ot,specularIntensityMap:gt,transmission:Vt,transmissionMap:P,thicknessMap:C,gradientMap:q,opaque:g.transparent===!1&&g.blending===Rs&&g.alphaToCoverage===!1,alphaMap:it,alphaTest:Mt,alphaHash:At,combine:g.combine,mapUv:X&&m(g.map.channel),aoMapUv:wt&&m(g.aoMap.channel),lightMapUv:ct&&m(g.lightMap.channel),bumpMapUv:Dt&&m(g.bumpMap.channel),normalMapUv:Et&&m(g.normalMap.channel),displacementMapUv:Lt&&m(g.displacementMap.channel),emissiveMapUv:st&&m(g.emissiveMap.channel),metalnessMapUv:Ct&&m(g.metalnessMap.channel),roughnessMapUv:ht&&m(g.roughnessMap.channel),anisotropyMapUv:Yt&&m(g.anisotropyMap.channel),clearcoatMapUv:N&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pt&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:z&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&m(g.sheenRoughnessMap.channel),specularMapUv:W&&m(g.specularMap.channel),specularColorMapUv:ot&&m(g.specularColorMap.channel),specularIntensityMapUv:gt&&m(g.specularIntensityMap.channel),transmissionMapUv:P&&m(g.transmissionMap.channel),thicknessMapUv:C&&m(g.thicknessMap.channel),alphaMapUv:it&&m(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Et||yt),vertexNormals:!!G.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(X||it),fog:!!R,useFog:g.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||G.attributes.normal===void 0&&Et===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:nt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:ft,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:X&&g.map.isVideoTexture===!0&&fe.getTransfer(g.map.colorSpace)===_e,decodeVideoTextureEmissive:st&&g.emissiveMap.isVideoTexture===!0&&fe.getTransfer(g.emissiveMap.colorSpace)===_e,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===xn,flipSided:g.side===Ze,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ut&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&g.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function v(g){const b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(const U in g.defines)b.push(U),b.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(p(b,g),d(b,g)),b.push(g.customProgramCacheKey),b.join()}function p(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function d(g,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function x(g){const b=h[g.type];let U;if(b){const w=Dn[b];U=Zh.clone(w.uniforms)}else U=g.uniforms;return U}function y(g,b){let U=u.get(b);return U!==void 0?++U.usedTimes:(U=new Pg(i,b,g,s),c.push(U),u.set(b,U)),U}function M(g){if(--g.usedTimes===0){const b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function E(g){a.remove(g)}function S(){a.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:S}}function Fg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Og(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Nc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Uc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function a(h,m,_,v,p,d){let x=i[t];return x===void 0?(x={id:h.id,object:h,geometry:m,material:_,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:d},i[t]=x):(x.id=h.id,x.object=h,x.geometry=m,x.material=_,x.materialVariant=o(h),x.groupOrder=v,x.renderOrder=h.renderOrder,x.z=p,x.group=d),t++,x}function l(h,m,_,v,p,d,x){x.reversedDepth===!0&&(p=-p);const y=a(h,m,_,v,p,d);_.transmission>0?n.push(y):_.transparent===!0?s.push(y):e.push(y)}function c(h,m,_,v,p,d){const x=a(h,m,_,v,p,d);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):e.unshift(x)}function u(h,m){e.length>1&&e.sort(h||Og),n.length>1&&n.sort(m||Nc),s.length>1&&s.sort(m||Nc)}function f(){for(let h=t,m=i.length;h<m;h++){const _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Bg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Uc,i.set(n,[o])):s>=r.length?(o=new Uc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function zg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new Jt};break;case"SpotLight":e={position:new K,direction:new K,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function kg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Gg=0;function Hg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vg(i){const t=new zg,e=kg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new K,r=new pe,o=new pe;function a(c){let u=0,f=0,h=0,m=0,_=0,v=0,p=0,d=0,x=0,y=0,M=0,E=0,S=0,g=0,b=0,U=0;c.sort(Hg);for(let D=0,I=c.length;D<I;D++){const R=c[D],G=R.color,O=R.intensity,k=R.distance;let F=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===bi?F=R.shadow.map.texture:F=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=G.r*O,f+=G.g*O,h+=G.b*O;else if(R.isSunLight){const H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const L=R.shadow,$=e.get(R);$.shadowIntensity=L.intensity,$.shadowBias=L.bias,$.shadowNormalBias=L.normalBias,$.shadowRadius=L.radius,$.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[_]=$,n.sunShadowMap[_]=F;const dt=L.getViewportCount();for(let ft=0;ft<dt;ft++)n.sunShadowMatrix[v+ft]=L.getMatrix(ft),n.sunShadowCascade[v+ft]=L._cascadeData[ft];v+=dt,_++}n.sun[m]=H,m++}else if(R.isDirectionalLight){const H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const L=R.shadow,$=e.get(R);$.shadowIntensity=L.intensity,$.shadowBias=L.bias,$.shadowNormalBias=L.normalBias,$.shadowRadius=L.radius,$.shadowMapSize=L.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=R.shadow.matrix,E++}n.directional[p]=H,p++}else if(R.isSpotLight){const H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(G).multiplyScalar(O),H.distance=k,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[x]=H;const L=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,L.updateMatrices(R),R.castShadow&&U++),n.spotLightMatrix[x]=L.matrix,R.castShadow){const $=e.get(R);$.shadowIntensity=L.intensity,$.shadowBias=L.bias,$.shadowNormalBias=L.normalBias,$.shadowRadius=L.radius,$.shadowMapSize=L.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=F,g++}x++}else if(R.isRectAreaLight){const H=t.get(R);H.color.copy(G).multiplyScalar(O),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),n.rectArea[y]=H,y++}else if(R.isPointLight){const H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){const L=R.shadow,$=e.get(R);$.shadowIntensity=L.intensity,$.shadowBias=L.bias,$.shadowNormalBias=L.normalBias,$.shadowRadius=L.radius,$.shadowMapSize=L.mapSize,$.shadowCameraNear=L.camera.near,$.shadowCameraFar=L.camera.far,n.pointShadow[d]=$,n.pointShadowMap[d]=F,n.pointShadowMatrix[d]=R.shadow.matrix,S++}n.point[d]=H,d++}else if(R.isHemisphereLight){const H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(O),H.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[M]=H,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const w=n.hash;(w.sunLength!==m||w.directionalLength!==p||w.pointLength!==d||w.spotLength!==x||w.rectAreaLength!==y||w.hemiLength!==M||w.numSunShadows!==_||w.numDirectionalShadows!==E||w.numPointShadows!==S||w.numSpotShadows!==g||w.numSpotMaps!==b)&&(n.sun.length=m,n.directional.length=p,n.spot.length=x,n.rectArea.length=y,n.point.length=d,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-U,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=U,w.sunLength=m,w.directionalLength=p,w.pointLength=d,w.spotLength=x,w.rectAreaLength=y,w.hemiLength=M,w.numSunShadows=_,w.numDirectionalShadows=E,w.numPointShadows=S,w.numSpotShadows=g,w.numSpotMaps=b,n.version=Gg++)}function l(c,u){let f=0,h=0,m=0,_=0,v=0,p=0;const d=u.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const M=c[x];if(M.isSunLight){const E=n.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),f++}else if(M.isDirectionalLight){const E=n.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),h++}else if(M.isSpotLight){const E=n.spot[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),_++}else if(M.isRectAreaLight){const E=n.rectArea[v];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),o.identity(),r.copy(M.matrixWorld),r.premultiply(d),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){const E=n.point[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),m++}else if(M.isHemisphereLight){const E=n.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),p++}}}return{setup:a,setupView:l,state:n}}function Fc(i){const t=new Vg(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Wg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Fc(i),t.set(s,[a])):r>=o.length?(a=new Fc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qg=`uniform sampler2D shadow_pass;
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
}`,Yg=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],Kg=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Oc=new pe,Ms=new K,zo=new K;function Zg(i,t,e){let n=new Vs;const s=new Bt,r=new Bt,o=new ye,a=new ed,l=new nd,c={},u=e.maxTextureSize,f={[Si]:Ze,[Ze]:Si,[xn]:xn},h=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Xg,fragmentShader:qg}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const _=new Ae;_.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new le(_,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let d=this.type;this.render=function(S,g,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===df&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);const U=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Qi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const R=d!==this.type;R&&g.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(O=>O.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,O=S.length;G<O;G++){const k=S[G],F=k.shadow;if(F===void 0){ee("WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const H=F.getFrameExtents();s.multiply(H),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,F.mapSize.y=r.y));const L=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=L,F.map===null||R===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Es){if(k.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new bn(s.x,s.y,{format:bi,type:Fn,minFilter:$e,magFilter:$e,generateMipmaps:!1}),F.map.texture.name=k.name+".shadowMap",F.map.depthTexture=new ns(s.x,s.y,sn),F.map.depthTexture.name=k.name+".shadowMapDepth",F.map.depthTexture.format=Jn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=we,F.map.depthTexture.magFilter=we}else k.isPointLight?(F.map=new dl(s.x),F.map.depthTexture=new Su(s.x,Un)):(F.map=new bn(s.x,s.y),F.map.depthTexture=new ns(s.x,s.y,Un)),F.map.depthTexture.name=k.name+".shadowMap",F.map.depthTexture.format=Jn,this.type===As?(F.map.depthTexture.compareFunction=L?lu:au,F.map.depthTexture.minFilter=$e,F.map.depthTexture.magFilter=$e):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=we,F.map.depthTexture.magFilter=we);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);const $=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();k.isPointLight!==!0&&F.updateMatrices(k,b);const dt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let ft=0;ft<$;ft++){const bt=F.getCamera(ft);if(k.isPointLight){const et=F.camera,at=F.matrix,Tt=k.distance||et.far;Tt!==et.far&&(et.far=Tt,et.updateProjectionMatrix()),Ms.setFromMatrixPosition(k.matrixWorld),et.position.copy(Ms),zo.copy(et.position),zo.add(Yg[ft]),et.up.copy(Kg[ft]),et.lookAt(zo),et.updateMatrixWorld(),at.makeTranslation(-Ms.x,-Ms.y,-Ms.z),Oc.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Oc,et.coordinateSystem,et.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(F.map),i.clear());const et=F.getViewport(ft);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),I.viewport(o)}n=F.getFrustum(ft),M(g,b,bt,k,dt,this.type)}F.isPointLightShadow!==!0&&this.type===Es&&x(F,b),F.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(U,w,D)};function x(S,g){const b=t.update(v);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new bn(s.x,s.y,{format:bi,type:Fn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,b,h,v,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,b,m,v,null)}function y(S,g,b,U){let w=null;const D=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)w=D;else if(w=b.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const I=w.uuid,R=g.uuid;let G=c[I];G===void 0&&(G={},c[I]=G);let O=G[R];O===void 0&&(O=w.clone(),G[R]=O,g.addEventListener("dispose",E)),w=O}if(w.visible=g.visible,w.wireframe=g.wireframe,U===Es?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:f[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const I=i.properties.get(w);I.light=b}return w}function M(S,g,b,U,w,D){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Es)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);const G=t.update(S),O=S.material;if(Array.isArray(O)){const k=G.groups;for(let F=0,H=k.length;F<H;F++){const L=k[F],$=O[L.materialIndex];if($&&$.visible){const dt=y(S,$,U,D);S.onBeforeShadow(i,S,g,b,G,dt,L),i.renderBufferDirect(b,null,G,dt,S,L),S.onAfterShadow(i,S,g,b,G,dt,L)}}}else if(O.visible){const k=y(S,O,U,D);S.onBeforeShadow(i,S,g,b,G,k,null),i.renderBufferDirect(b,null,G,k,S,null),S.onAfterShadow(i,S,g,b,G,k,null)}}const R=S.children;for(let G=0,O=R.length;G<O;G++)M(R[G],g,b,U,w,D)}function E(S){S.target.removeEventListener("dispose",E);for(const b in c){const U=c[b],w=S.target.uuid;w in U&&(U[w].dispose(),delete U[w])}}}function Jg(i,t){function e(){let P=!1;const C=new ye;let q=null;const it=new ye(0,0,0,0);return{setMask:function(Mt){q!==Mt&&!P&&(i.colorMask(Mt,Mt,Mt,Mt),q=Mt)},setLocked:function(Mt){P=Mt},setClear:function(Mt,At,Ut,lt,Ht){Ht===!0&&(Mt*=lt,At*=lt,Ut*=lt),C.set(Mt,At,Ut,lt),it.equals(C)===!1&&(i.clearColor(Mt,At,Ut,lt),it.copy(C))},reset:function(){P=!1,q=null,it.set(-1,0,0,0)}}}function n(){let P=!1,C=!1,q=null,it=null,Mt=null;return{setReversed:function(At){if(C!==At){const Ut=t.get("EXT_clip_control");At?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),C=At;const lt=Mt;Mt=null,this.setClear(lt)}},getReversed:function(){return C},setTest:function(At){At?nt(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(At){q!==At&&!P&&(i.depthMask(At),q=At)},setFunc:function(At){if(C&&(At=qf[At]),it!==At){switch(At){case Xo:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case Ko:i.depthFunc(i.EQUAL);break;case Zo:i.depthFunc(i.GEQUAL);break;case Jo:i.depthFunc(i.GREATER);break;case $o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=At}},setLocked:function(At){P=At},setClear:function(At){Mt!==At&&(Mt=At,C&&(At=1-At),i.clearDepth(At))},reset:function(){P=!1,q=null,it=null,Mt=null,C=!1}}}function s(){let P=!1,C=null,q=null,it=null,Mt=null,At=null,Ut=null,lt=null,Ht=null;return{setTest:function(Nt){P||(Nt?nt(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(Nt){C!==Nt&&!P&&(i.stencilMask(Nt),C=Nt)},setFunc:function(Nt,It,Zt){(q!==Nt||it!==It||Mt!==Zt)&&(i.stencilFunc(Nt,It,Zt),q=Nt,it=It,Mt=Zt)},setOp:function(Nt,It,Zt){(At!==Nt||Ut!==It||lt!==Zt)&&(i.stencilOp(Nt,It,Zt),At=Nt,Ut=It,lt=Zt)},setLocked:function(Nt){P=Nt},setClear:function(Nt){Ht!==Nt&&(i.clearStencil(Nt),Ht=Nt)},reset:function(){P=!1,C=null,q=null,it=null,Mt=null,At=null,Ut=null,lt=null,Ht=null}}}const r=new e,o=new n,a=new s;let l={};const c=new WeakMap;let u={},f={},h={},m=new WeakMap,_=[],v=null,p=!1,d=null,x=null,y=null,M=null,E=null,S=null,g=null,b=new Jt(0,0,0),U=0,w=!1,D=null,I=null,R=null,G=null,O=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,H=0;const L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(L)[1]),F=H>=1):L.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),F=H>=2);let $=null,dt={};const ft=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),et=new ye().fromArray(ft),at=new ye().fromArray(bt);function Tt(P,C,q,it){const Mt=new Uint8Array(4),At=i.createTexture();i.bindTexture(P,At),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<q;Ut++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(C,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(C+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return At}const j={};j[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(Os),Et(!1),Lt(Tl),nt(i.CULL_FACE),ct(Qi);function nt(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function Q(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function mt(P,C){return P===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===C&&h[i.READ_FRAMEBUFFER]===C?!1:(i.bindFramebuffer(i.FRAMEBUFFER,C),h[i.DRAW_FRAMEBUFFER]=C,h[i.READ_FRAMEBUFFER]=C,!0):h[P]===C?!1:(i.bindFramebuffer(P,C),h[P]=C,!0)}function X(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),h[P]||null}function J(P,C){let q=_,it=!1;if(P){q=m.get(C),q===void 0&&(q=[],m.set(C,q));const Mt=P.textures;if(q.length!==Mt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Ut=Mt.length;At<Ut;At++)q[At]=i.COLOR_ATTACHMENT0+At;q.length=Mt.length,it=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,it=!0);it&&i.drawBuffers(q)}function _t(P){return v!==P?(i.useProgram(P),v=P,!0):!1}const St={[Ji]:i.FUNC_ADD,[mf]:i.FUNC_SUBTRACT,[gf]:i.FUNC_REVERSE_SUBTRACT};St[_f]=i.MIN,St[xf]=i.MAX;const wt={[vf]:i.ZERO,[Mf]:i.ONE,[Sf]:i.SRC_COLOR,[Xc]:i.SRC_ALPHA,[Af]:i.SRC_ALPHA_SATURATE,[wf]:i.DST_COLOR,[bf]:i.DST_ALPHA,[yf]:i.ONE_MINUS_SRC_COLOR,[qc]:i.ONE_MINUS_SRC_ALPHA,[Tf]:i.ONE_MINUS_DST_COLOR,[Ef]:i.ONE_MINUS_DST_ALPHA,[Rf]:i.CONSTANT_COLOR,[Cf]:i.ONE_MINUS_CONSTANT_COLOR,[Pf]:i.CONSTANT_ALPHA,[Lf]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(P,C,q,it,Mt,At,Ut,lt,Ht,Nt){if(P===Qi){p===!0&&(Q(i.BLEND),p=!1);return}if(p===!1&&(nt(i.BLEND),p=!0),P!==pf){if(P!==d||Nt!==w){if((x!==Ji||E!==Ji)&&(i.blendEquation(i.FUNC_ADD),x=Ji,E=Ji),Nt)switch(P){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fs:i.blendFunc(i.ONE,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:de("WebGLState: Invalid blending: ",P);break}else switch(P){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Al:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rl:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",P);break}y=null,M=null,S=null,g=null,b.set(0,0,0),U=0,d=P,w=Nt}return}Mt=Mt||C,At=At||q,Ut=Ut||it,(C!==x||Mt!==E)&&(i.blendEquationSeparate(St[C],St[Mt]),x=C,E=Mt),(q!==y||it!==M||At!==S||Ut!==g)&&(i.blendFuncSeparate(wt[q],wt[it],wt[At],wt[Ut]),y=q,M=it,S=At,g=Ut),(lt.equals(b)===!1||Ht!==U)&&(i.blendColor(lt.r,lt.g,lt.b,Ht),b.copy(lt),U=Ht),d=P,w=!1}function Dt(P,C){P.side===xn?Q(i.CULL_FACE):nt(i.CULL_FACE);let q=P.side===Ze;C&&(q=!q),Et(q),P.blending===Rs&&P.transparent===!1?ct(Qi):ct(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);const it=P.stencilWrite;a.setTest(it),it&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ct(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function Lt(P){P!==ff?(nt(i.CULL_FACE),P!==I&&(P===Tl?i.cullFace(i.BACK):P===hf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),I=P}function st(P){P!==R&&(F&&i.lineWidth(P),R=P)}function Ct(P,C,q){P?(nt(i.POLYGON_OFFSET_FILL),(G!==C||O!==q)&&(G=C,O=q,o.getReversed()&&(C=-C,q=-q),i.polygonOffset(C,q))):Q(i.POLYGON_OFFSET_FILL)}function ht(P){P?nt(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function yt(P){P===void 0&&(P=i.TEXTURE0+k-1),$!==P&&(i.activeTexture(P),$=P)}function B(P,C,q){q===void 0&&($===null?q=i.TEXTURE0+k-1:q=$);let it=dt[q];it===void 0&&(it={type:void 0,texture:void 0},dt[q]=it),(it.type!==P||it.texture!==C)&&($!==q&&(i.activeTexture(q),$=q),i.bindTexture(P,C||j[P]),it.type=P,it.texture=C)}function $t(){const P=dt[$];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function zt(){try{i.compressedTexImage2D(...arguments)}catch(P){de("WebGLState:",P)}}function qt(){try{i.compressedTexImage3D(...arguments)}catch(P){de("WebGLState:",P)}}function Rt(){try{i.texSubImage2D(...arguments)}catch(P){de("WebGLState:",P)}}function Qt(){try{i.texSubImage3D(...arguments)}catch(P){de("WebGLState:",P)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){de("WebGLState:",P)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){de("WebGLState:",P)}}function N(){try{i.texStorage2D(...arguments)}catch(P){de("WebGLState:",P)}}function T(){try{i.texStorage3D(...arguments)}catch(P){de("WebGLState:",P)}}function rt(){try{i.texImage2D(...arguments)}catch(P){de("WebGLState:",P)}}function Pt(){try{i.texImage3D(...arguments)}catch(P){de("WebGLState:",P)}}function Z(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function xt(P,C){f[P]!==C&&(i.pixelStorei(P,C),f[P]=C)}function z(P){et.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),et.copy(P))}function Y(P){at.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),at.copy(P))}function W(P,C){let q=c.get(C);q===void 0&&(q=new WeakMap,c.set(C,q));let it=q.get(P);it===void 0&&(it=i.getUniformBlockIndex(C,P.name),i.uniformBlockBinding(C,it,it),q.set(P,it))}function ot(P,C,q){const Mt=c.get(C).get(P);l[Mt]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,q),l[Mt]=q)}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},$=null,dt={},h={},l={},m=new WeakMap,_=[],v=null,p=!1,d=null,x=null,y=null,M=null,E=null,S=null,g=null,b=new Jt(0,0,0),U=0,w=!1,D=null,I=null,R=null,G=null,O=null,et.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:Q,bindFramebuffer:mt,getBoundFramebuffer:X,drawBuffers:J,useProgram:_t,setBlending:ct,setMaterial:Dt,setFlipSided:Et,setCullFace:Lt,setLineWidth:st,setPolygonOffset:Ct,setScissorTest:ht,activeTexture:yt,bindTexture:B,unbindTexture:$t,compressedTexImage2D:zt,compressedTexImage3D:qt,texImage2D:rt,texImage3D:Pt,pixelStorei:xt,getParameter:Z,updateUBOMapping:W,uniformBlockBinding:ot,texStorage2D:N,texStorage3D:T,texSubImage2D:Rt,texSubImage3D:Qt,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Yt,scissor:z,viewport:Y,reset:gt}}function $g(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,u=new WeakMap,f=new Set;let h;const m=new WeakMap,_=new Set,v=new FinalizationRegistry(N=>_.delete(N));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(N,T){return p?new OffscreenCanvas(N,T):ks("canvas")}function x(N,T,rt){let Pt=1;const Z=Yt(N);if((Z.width>rt||Z.height>rt)&&(Pt=rt/Math.max(Z.width,Z.height)),Pt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const xt=Math.floor(Pt*Z.width),z=Math.floor(Pt*Z.height);h===void 0&&(h=d(xt,z));const Y=T?d(xt,z):h;return Y.width=xt,Y.height=z,Y.getContext("2d").drawImage(N,0,0,xt,z),ee("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+xt+"x"+z+")."),Y}else return"data"in N&&ee("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),N;return N}function y(N){return N.type===sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function M(N){i.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(N,T,rt,Pt,Z,xt=!1){if(N!==null){if(i[N]!==void 0)return i[N];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let z;Pt&&(z=t.get("EXT_texture_norm16"),z||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=T;if(T===i.RED&&(rt===i.FLOAT&&(Y=i.R32F),rt===i.HALF_FLOAT&&(Y=i.R16F),rt===i.UNSIGNED_BYTE&&(Y=i.R8),rt===i.UNSIGNED_SHORT&&z&&(Y=z.R16_EXT),rt===i.SHORT&&z&&(Y=z.R16_SNORM_EXT)),T===i.RED_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Y=i.R8UI),rt===i.UNSIGNED_SHORT&&(Y=i.R16UI),rt===i.UNSIGNED_INT&&(Y=i.R32UI),rt===i.BYTE&&(Y=i.R8I),rt===i.SHORT&&(Y=i.R16I),rt===i.INT&&(Y=i.R32I)),T===i.RG&&(rt===i.FLOAT&&(Y=i.RG32F),rt===i.HALF_FLOAT&&(Y=i.RG16F),rt===i.UNSIGNED_BYTE&&(Y=i.RG8),rt===i.UNSIGNED_SHORT&&z&&(Y=z.RG16_EXT),rt===i.SHORT&&z&&(Y=z.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Y=i.RG8UI),rt===i.UNSIGNED_SHORT&&(Y=i.RG16UI),rt===i.UNSIGNED_INT&&(Y=i.RG32UI),rt===i.BYTE&&(Y=i.RG8I),rt===i.SHORT&&(Y=i.RG16I),rt===i.INT&&(Y=i.RG32I)),T===i.RGB_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),rt===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),rt===i.UNSIGNED_INT&&(Y=i.RGB32UI),rt===i.BYTE&&(Y=i.RGB8I),rt===i.SHORT&&(Y=i.RGB16I),rt===i.INT&&(Y=i.RGB32I)),T===i.RGBA_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),rt===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),rt===i.UNSIGNED_INT&&(Y=i.RGBA32UI),rt===i.BYTE&&(Y=i.RGBA8I),rt===i.SHORT&&(Y=i.RGBA16I),rt===i.INT&&(Y=i.RGBA32I)),T===i.RGB&&(rt===i.UNSIGNED_SHORT&&z&&(Y=z.RGB16_EXT),rt===i.SHORT&&z&&(Y=z.RGB16_SNORM_EXT),rt===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),rt===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),T===i.RGBA){const W=xt?Vr:fe.getTransfer(Z);rt===i.FLOAT&&(Y=i.RGBA32F),rt===i.HALF_FLOAT&&(Y=i.RGBA16F),rt===i.UNSIGNED_BYTE&&(Y=W===_e?i.SRGB8_ALPHA8:i.RGBA8),rt===i.UNSIGNED_SHORT&&z&&(Y=z.RGBA16_EXT),rt===i.SHORT&&z&&(Y=z.RGBA16_SNORM_EXT),rt===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),rt===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function g(N,T){let rt;return N?T===null||T===Un||T===es?rt=i.DEPTH24_STENCIL8:T===sn?rt=i.DEPTH32F_STENCIL8:T===Bs&&(rt=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Un||T===es?rt=i.DEPTH_COMPONENT24:T===sn?rt=i.DEPTH_COMPONENT32F:T===Bs&&(rt=i.DEPTH_COMPONENT16),rt}function b(N,T){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==we&&N.minFilter!==$e?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function U(N){const T=new WeakRef(N);n.get(N).__ref=T,_.add(T),v.register(N,T,T)}function w(N){const T=n.get(N).__ref;T!==void 0&&(_.delete(T),v.unregister(T))}function D(N){R(N.target)}function I(N){G(N.target)}function R(N){N.removeEventListener("dispose",D),w(N),k(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&f.delete(N)}function G(N){N.removeEventListener("dispose",I),w(N),H(N)}function O(){for(const N of _){const T=N.deref();T!==void 0&&(T.isRenderTarget===!0?G(T):R(T))}_.clear(),f.clear()}function k(N){const T=n.get(N);if(T.__webglInit===void 0)return;const rt=N.source,Pt=m.get(rt);if(Pt){const Z=Pt[T.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&F(N),Object.keys(Pt).length===0&&m.delete(rt)}n.remove(N)}function F(N){const T=n.get(N);i.deleteTexture(T.__webglTexture);const rt=N.source,Pt=m.get(rt);delete Pt[T.__cacheKey],o.memory.textures--}function H(N){const T=n.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();const rt=N.depthTexture;if(rt&&rt.renderTarget===N&&R(rt),N.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let xt=0;xt<T.__webglFramebuffer[Z].length;xt++)i.deleteFramebuffer(T.__webglFramebuffer[Z][xt]);else i.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)i.deleteFramebuffer(T.__webglFramebuffer[Z]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Pt=N.textures;for(let Z=0,xt=Pt.length;Z<xt;Z++){const z=n.get(Pt[Z]);z.__webglTexture&&(i.deleteTexture(z.__webglTexture),o.memory.textures--),n.remove(Pt[Z])}n.remove(N)}let L=0;function $(){L=0}function dt(){return L}function ft(N){L=N}function bt(){const N=L;return N>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,N}function et(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function at(N,T){const rt=n.get(N);if(N.isVideoTexture&&Qt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&rt.__version!==N.version){const Pt=N.image;if(Pt===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(Pt.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(rt,N,T);return}}else N.isExternalTexture&&(rt.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture,i.TEXTURE0+T)}function Tt(N,T){const rt=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&rt.__version!==N.version){ct(rt,N,T);return}else N.isExternalTexture&&(rt.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,rt.__webglTexture,i.TEXTURE0+T)}function j(N,T){const rt=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&rt.__version!==N.version){ct(rt,N,T);return}e.bindTexture(i.TEXTURE_3D,rt.__webglTexture,i.TEXTURE0+T)}function nt(N,T){const rt=n.get(N);if(N.version>0&&rt.__version!==N.version){Dt(rt,N,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture,i.TEXTURE0+T)}const Q={[Qo]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},mt={[we]:i.NEAREST,[ao]:i.NEAREST_MIPMAP_NEAREST,[Cl]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[Nf]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},X={[Bf]:i.NEVER,[cu]:i.ALWAYS,[zf]:i.LESS,[au]:i.LEQUAL,[kf]:i.EQUAL,[lu]:i.GEQUAL,[Gf]:i.GREATER,[Hf]:i.NOTEQUAL};function J(N,T){let rt=T.magFilter,Pt=T.minFilter;if(T.type===sn&&T.format!==Jn&&T.format!==Vn&&t.has("OES_texture_float_linear")===!1&&((rt!==we||Pt!==we&&Pt!==ao)&&Mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),rt=we,Pt=Pt!==we&&Pt!==$e&&T.mipmaps.length>0?ao:we),i.texParameteri(N,i.TEXTURE_WRAP_S,Q[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Q[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Q[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,mt[rt]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,mt[Pt]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,X[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===we||T.minFilter!==Cl&&T.minFilter!==ts||T.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function _t(N,T){let rt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",D),U(T));const Pt=T.source;let Z=m.get(Pt);Z===void 0&&(Z={},m.set(Pt,Z));const xt=et(T);if(xt!==N.__cacheKey){Z[xt]===void 0&&(Z[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,rt=!0),Z[xt].usedTimes++;const z=Z[N.__cacheKey];z!==void 0&&(Z[N.__cacheKey].usedTimes--,z.usedTimes===0&&F(T)),N.__cacheKey=xt,N.__webglTexture=Z[xt].texture}return rt}function St(N,T,rt){return Math.floor(Math.floor(N/rt)/T)}function wt(N,T,rt,Pt){const xt=N.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,rt,Pt,T.data);else{xt.sort((gt,P)=>gt.start-P.start);let z=0;for(let gt=1;gt<xt.length;gt++){const P=xt[z],C=xt[gt],q=P.start+P.count,it=St(C.start,T.width,4),Mt=St(P.start,T.width,4);C.start<=q+1&&it===Mt&&St(C.start+C.count-1,T.width,4)===it?P.count=Math.max(P.count,C.start+C.count-P.start):(++z,xt[z]=C)}xt.length=z+1;const Y=e.getParameter(i.UNPACK_ROW_LENGTH),W=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let gt=0,P=xt.length;gt<P;gt++){const C=xt[gt],q=Math.floor(C.start/4),it=Math.ceil(C.count/4),Mt=q%T.width,At=Math.floor(q/T.width),Ut=it,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,Mt,At,Ut,lt,rt,Pt,T.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,W),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function ct(N,T,rt){let Pt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Pt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Pt=i.TEXTURE_3D);const Z=_t(N,T),xt=T.source;e.bindTexture(Pt,N.__webglTexture,i.TEXTURE0+rt);const z=n.get(xt);if(xt.version!==z.__version||Z===!0){if(e.activeTexture(i.TEXTURE0+rt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const lt=fe.getPrimaries(fe.workingColorSpace),Ht=T.colorSpace===si?null:fe.getPrimaries(T.colorSpace),Nt=T.colorSpace===si||lt===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let W=x(T.image,!1,s.maxTextureSize);W=Vt(T,W);const ot=r.convert(T.format,T.colorSpace),gt=r.convert(T.type);let P=S(T.internalFormat,ot,gt,T.normalized,T.colorSpace,T.isVideoTexture);J(Pt,T);let C;const q=T.mipmaps,it=T.isVideoTexture!==!0,Mt=z.__version===void 0||Z===!0,At=xt.dataReady,Ut=b(T,W);if(T.isDepthTexture)P=g(T.format===Vn,T.type),Mt&&(it?e.texStorage2D(i.TEXTURE_2D,1,P,W.width,W.height):e.texImage2D(i.TEXTURE_2D,0,P,W.width,W.height,0,ot,gt,null));else if(T.isDataTexture)if(q.length>0){it&&Mt&&e.texStorage2D(i.TEXTURE_2D,Ut,P,q[0].width,q[0].height);for(let lt=0,Ht=q.length;lt<Ht;lt++)C=q[lt],it?At&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,C.width,C.height,ot,gt,C.data):e.texImage2D(i.TEXTURE_2D,lt,P,C.width,C.height,0,ot,gt,C.data);T.generateMipmaps=!1}else it?(Mt&&e.texStorage2D(i.TEXTURE_2D,Ut,P,W.width,W.height),At&&wt(T,W,ot,gt)):e.texImage2D(i.TEXTURE_2D,0,P,W.width,W.height,0,ot,gt,W.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){it&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,P,q[0].width,q[0].height,W.depth);for(let lt=0,Ht=q.length;lt<Ht;lt++)if(C=q[lt],T.format!==In)if(ot!==null)if(it){if(At)if(T.layerUpdates.size>0){const Nt=gc(C.width,C.height,T.format,T.type);for(const It of T.layerUpdates){const Zt=C.data.subarray(It*Nt/C.data.BYTES_PER_ELEMENT,(It+1)*Nt/C.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,It,C.width,C.height,1,ot,Zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,C.width,C.height,W.depth,ot,C.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,P,C.width,C.height,W.depth,0,C.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,C.width,C.height,W.depth,ot,gt,C.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,P,C.width,C.height,W.depth,0,ot,gt,C.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{it&&Mt&&e.texStorage2D(i.TEXTURE_2D,Ut,P,q[0].width,q[0].height);for(let lt=0,Ht=q.length;lt<Ht;lt++)C=q[lt],T.format!==In?ot!==null?it?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,C.width,C.height,ot,C.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,P,C.width,C.height,0,C.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?At&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,C.width,C.height,ot,gt,C.data):e.texImage2D(i.TEXTURE_2D,lt,P,C.width,C.height,0,ot,gt,C.data)}else if(T.isDataArrayTexture)if(it){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,P,W.width,W.height,W.depth),At)if(T.layerUpdates.size>0){const lt=gc(W.width,W.height,T.format,T.type);for(const Ht of T.layerUpdates){const Nt=W.data.subarray(Ht*lt/W.data.BYTES_PER_ELEMENT,(Ht+1)*lt/W.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,W.width,W.height,1,ot,gt,Nt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,ot,gt,W.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,W.width,W.height,W.depth,0,ot,gt,W.data);else if(T.isData3DTexture)it?(Mt&&e.texStorage3D(i.TEXTURE_3D,Ut,P,W.width,W.height,W.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,ot,gt,W.data)):e.texImage3D(i.TEXTURE_3D,0,P,W.width,W.height,W.depth,0,ot,gt,W.data);else if(T.isFramebufferTexture){if(Mt)if(it)e.texStorage2D(i.TEXTURE_2D,Ut,P,W.width,W.height);else{let lt=W.width,Ht=W.height;for(let Nt=0;Nt<Ut;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,P,lt,Ht,0,ot,gt,null),lt>>=1,Ht>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),W.hasAttribute("drawable")||W.setAttribute("drawable",""),W.parentNode!==lt){lt.appendChild(W),f.add(T),lt.onpaint=Zt=>{const oe=Zt.changedElements;for(const ne of f)oe.includes(ne.image)&&(ne.needsUpdate=!0)},lt.requestPaint();return}let Ht;try{Ht=lt.getElementImageDefaultSize(W)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;lt.requestPaint();return}const Nt=Math.ceil(Ht.width),It=Math.ceil(Ht.height);if(Nt===0||It===0)return;(Mt||N.__width!==Nt||N.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,It,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Nt,N.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,W,{width:Nt,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(q.length>0){if(it&&Mt){const lt=Yt(q[0]);e.texStorage2D(i.TEXTURE_2D,Ut,P,lt.width,lt.height)}for(let lt=0,Ht=q.length;lt<Ht;lt++)C=q[lt],it?At&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,ot,gt,C):e.texImage2D(i.TEXTURE_2D,lt,P,ot,gt,C);T.generateMipmaps=!1}else if(it){if(Mt){const lt=Yt(W);e.texStorage2D(i.TEXTURE_2D,Ut,P,lt.width,lt.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,gt,W)}else e.texImage2D(i.TEXTURE_2D,0,P,ot,gt,W);y(T)&&T.mipmapsAutoUpdate===!0&&M(Pt),z.__version=xt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Dt(N,T,rt){if(T.image.length!==6)return;const Pt=_t(N,T),Z=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+rt);const xt=n.get(Z);if(Z.version!==xt.__version||Pt===!0){e.activeTexture(i.TEXTURE0+rt);const z=fe.getPrimaries(fe.workingColorSpace),Y=T.colorSpace===si?null:fe.getPrimaries(T.colorSpace),W=T.colorSpace===si||z===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);const ot=T.isCompressedTexture||T.image[0].isCompressedTexture,gt=T.image[0]&&T.image[0].isDataTexture,P=[];for(let It=0;It<6;It++)!ot&&!gt?P[It]=x(T.image[It],!0,s.maxCubemapSize):P[It]=gt?T.image[It].image:T.image[It],P[It]=Vt(T,P[It]);const C=P[0],q=r.convert(T.format,T.colorSpace),it=r.convert(T.type);let Mt=S(T.internalFormat,q,it,T.normalized,T.colorSpace);const At=T.isVideoTexture!==!0,Ut=xt.__version===void 0||Pt===!0,lt=Z.dataReady;let Ht=b(T,C);J(i.TEXTURE_CUBE_MAP,T);let Nt;if(T.isDepthTexture){if(Mt=g(T.format===Vn,T.type),Ut)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,C.width,C.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Mt,C.width,C.height,0,q,it,null)}else if(ot){At&&Ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,Mt,C.width,C.height);for(let It=0;It<6;It++){Nt=P[It].mipmaps;for(let Zt=0;Zt<Nt.length;Zt++){const oe=Nt[Zt];T.format!==In?q!==null?At?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Zt,0,0,oe.width,oe.height,q,oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Zt,Mt,oe.width,oe.height,0,oe.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Zt,0,0,oe.width,oe.height,q,it,oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Zt,Mt,oe.width,oe.height,0,q,it,oe.data)}}}else{if(Nt=T.mipmaps,At&&Ut){Nt.length>0&&Ht++;const It=Yt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,Mt,It.width,It.height)}for(let It=0;It<6;It++)if(gt){At?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,P[It].width,P[It].height,q,it,P[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Mt,P[It].width,P[It].height,0,q,it,P[It].data);for(let Zt=0;Zt<Nt.length;Zt++){const ne=Nt[Zt].image[It].image;At?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Zt+1,0,0,ne.width,ne.height,q,it,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Zt+1,Mt,ne.width,ne.height,0,q,it,ne.data)}}else{At?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,q,it,P[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Mt,q,it,P[It]);for(let Zt=0;Zt<Nt.length;Zt++){const oe=Nt[Zt];At?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Zt+1,0,0,q,it,oe.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Zt+1,Mt,q,it,oe.image[It])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),xt.__version=Z.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Et(N,T,rt,Pt,Z,xt){const z=r.convert(rt.format,rt.colorSpace),Y=r.convert(rt.type),W=S(rt.internalFormat,z,Y,rt.normalized,rt.colorSpace),ot=n.get(T),gt=n.get(rt);if(gt.__renderTarget=T,!ot.__hasExternalTextures){const P=Math.max(1,T.width>>xt),C=Math.max(1,T.height>>xt);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,xt,W,P,C,T.depth,0,z,Y,null):e.texImage2D(Z,xt,W,P,C,0,z,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Rt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,Z,gt.__webglTexture,0,qt(T)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Pt,Z,gt.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(N,T,rt){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){const Pt=T.depthTexture,Z=Pt&&Pt.isDepthTexture?Pt.type:null,xt=g(T.stencilBuffer,Z),z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Rt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(T),xt,T.width,T.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(T),xt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,xt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,N)}else{const Pt=T.textures;for(let Z=0;Z<Pt.length;Z++){const xt=Pt[Z],z=r.convert(xt.format,xt.colorSpace),Y=r.convert(xt.type),W=S(xt.internalFormat,z,Y,xt.normalized,xt.colorSpace);Rt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(T),W,T.width,T.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(T),W,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,W,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(N,T,rt){const Pt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=n.get(T.depthTexture);Z.__renderTarget=T;const xt=Pt?T.depthTexture.image[0]:T.depthTexture.image;(!Z.__webglTexture||xt.width!==T.width||xt.height!==T.height)&&(xt.width=T.width,xt.height=T.height,T.depthTexture.needsUpdate=!0),Pt?nt(T.depthTexture,0):at(T.depthTexture,0);const z=Z.__webglTexture,Y=qt(T),W=Pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+rt:i.TEXTURE_2D,ot=T.depthTexture.format===Vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Jn)Rt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,W,z,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ot,W,z,0);else if(T.depthTexture.format===Vn)Rt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,W,z,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ot,W,z,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ct(N){const T=n.get(N),rt=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const Pt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Pt){const Z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Pt.removeEventListener("dispose",Z)};Pt.addEventListener("dispose",Z),T.__depthDisposeCallback=Z}T.__boundDepthTexture=Pt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(rt)for(let Pt=0;Pt<6;Pt++)st(T.__webglFramebuffer[Pt],N,Pt);else N.texture.mipmaps.length>0?st(T.__webglFramebuffer[0],N,0):st(T.__webglFramebuffer,N,0);else if(rt){T.__webglDepthbuffer=[];for(let Pt=0;Pt<6;Pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Pt]),T.__webglDepthbuffer[Pt]===void 0)T.__webglDepthbuffer[Pt]=i.createRenderbuffer(),Lt(T.__webglDepthbuffer[Pt],N,!1);else{const Z=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer[Pt];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,xt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Lt(T.__webglDepthbuffer,N,!1);else{const Z=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(N,T,rt){const Pt=n.get(N);T!==void 0&&Et(Pt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),rt!==void 0&&Ct(N)}function yt(N){const T=N.texture,rt=n.get(N),Pt=n.get(T);N.addEventListener("dispose",I),U(N);const Z=N.textures,xt=N.isWebGLCubeRenderTarget===!0,z=Z.length>1;if(z||(Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture()),Pt.__version=T.version,o.memory.textures++),xt){rt.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0){rt.__webglFramebuffer[Y]=[];for(let W=0;W<T.mipmaps.length;W++)rt.__webglFramebuffer[Y][W]=i.createFramebuffer()}else rt.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(T.mipmaps.length>0){rt.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)rt.__webglFramebuffer[Y]=i.createFramebuffer()}else rt.__webglFramebuffer=i.createFramebuffer();if(z)for(let Y=0,W=Z.length;Y<W;Y++){const ot=n.get(Z[Y]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Rt(N)===!1){rt.__webglMultisampledFramebuffer=i.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let Y=0;Y<Z.length;Y++){const W=Z[Y];rt.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,rt.__webglColorRenderbuffer[Y]);const ot=r.convert(W.format,W.colorSpace),gt=r.convert(W.type),P=S(W.internalFormat,ot,gt,W.normalized,W.colorSpace,N.isXRRenderTarget===!0),C=qt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,C,P,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,rt.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(rt.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(rt.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,Pt.__webglTexture),J(i.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0)for(let W=0;W<T.mipmaps.length;W++)Et(rt.__webglFramebuffer[Y][W],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,W);else Et(rt.__webglFramebuffer[Y],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(z){for(let Y=0,W=Z.length;Y<W;Y++){const ot=Z[Y],gt=n.get(ot);let P=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(P=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,gt.__webglTexture),J(P,ot),Et(rt.__webglFramebuffer,N,ot,i.COLOR_ATTACHMENT0+Y,P,0),y(ot)&&M(P)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Y=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,Pt.__webglTexture),J(Y,T),T.mipmaps.length>0)for(let W=0;W<T.mipmaps.length;W++)Et(rt.__webglFramebuffer[W],N,T,i.COLOR_ATTACHMENT0,Y,W);else Et(rt.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,Y,0);y(T)?M(Y):T.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Ct(N)}function B(N){const T=N.textures;for(let rt=0,Pt=T.length;rt<Pt;rt++){const Z=T[rt];if(y(Z)&&Z.mipmapsAutoUpdate===!0){const xt=E(N),z=n.get(Z).__webglTexture;e.bindTexture(xt,z),M(xt),e.unbindTexture()}}}const $t=[];function zt(N){if(N.samples>0){if(Rt(N)===!1){const T=N.textures,rt=N.width,Pt=N.height;let Z=i.COLOR_BUFFER_BIT;const xt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=n.get(N),Y=T.length>1;if(Y)for(let ot=0;ot<T.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,z.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let ot=0;ot<T.length;ot++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,z.__webglColorRenderbuffer[ot]);const gt=n.get(T[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,rt,Pt,0,0,rt,Pt,Z,i.NEAREST),l===!0&&($t.length=0,$t.push(i.COLOR_ATTACHMENT0+ot),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&$t.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ot=0;ot<T.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,z.__webglColorRenderbuffer[ot]);const gt=n.get(T[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function qt(N){return Math.min(s.maxSamples,N.samples)}function Rt(N){const T=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Qt(N){const T=o.render.frame;u.get(N)!==T&&(u.set(N,T),N.update())}function Vt(N,T){const rt=N.colorSpace,Pt=N.format,Z=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||rt!==Hr&&rt!==si&&(fe.getTransfer(rt)===_e?(Pt!==In||Z!==nn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",rt)),T}function Yt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=bt,this.resetTextureUnits=$,this.getTextureUnits=dt,this.setTextureUnits=ft,this.setTexture2D=at,this.setTexture2DArray=Tt,this.setTexture3D=j,this.setTextureCube=nt,this.rebindTextures=ht,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Rt,this.dispose=O}function Qg(i,t){function e(n,s=si){let r;const o=fe.getTransfer(s);if(n===nn)return i.UNSIGNED_BYTE;if(n===Ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eu)return i.BYTE;if(n===nu)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===Ga)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===ru)return i.ALPHA;if(n===ou)return i.RGB;if(n===In)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===Vn)return i.DEPTH_STENCIL;if(n===Wa)return i.RED;if(n===Xa)return i.RED_INTEGER;if(n===bi)return i.RG;if(n===qa)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===Dr||n===Ir||n===Nr||n===Ur)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ta||n===ea||n===na||n===ia)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sa||n===ra||n===oa||n===aa||n===la||n===zr||n===ca)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sa||n===ra)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===aa)return r.COMPRESSED_R11_EAC;if(n===la)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zr)return r.COMPRESSED_RG11_EAC;if(n===ca)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ua||n===fa||n===ha||n===da||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===Ma||n===Sa||n===ya||n===ba)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ua)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ha)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===da)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ma)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ga)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_a)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===va)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ma)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ya)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ba)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ea||n===wa||n===Ta)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ea)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Aa||n===Ra||n===kr||n===Ca)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const jg=`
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

}`;class e_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new yu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Tn({vertexShader:jg,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class n_ extends Ti{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,m=null,_=null;const v=typeof XRWebGLBinding<"u",p=new e_,d={},x=e.getContextAttributes();let y=null,M=null;const E=[],S=[],g=new Bt;let b=null,U=null;const w=new Je;w.viewport=new ye;const D=new Je;D.viewport=new ye;const I=[w,D],R=new ud;let G=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let at=E[et];return at===void 0&&(at=new _o,E[et]=at),at.getTargetRaySpace()},this.getControllerGrip=function(et){let at=E[et];return at===void 0&&(at=new _o,E[et]=at),at.getGripSpace()},this.getHand=function(et){let at=E[et];return at===void 0&&(at=new _o,E[et]=at),at.getHandSpace()};function k(et){const at=S.indexOf(et.inputSource);if(at===-1)return;const Tt=E[at];Tt!==void 0&&(Tt.update(et.inputSource,et.frame,c||o),Tt.dispatchEvent({type:et.type,data:et.inputSource}))}function F(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",H);for(let et=0;et<E.length;et++){const at=S[et];at!==null&&(S[et]=null,E[et].disconnect(at))}G=null,O=null,p.reset();for(const et in d)delete d[et];if(t.setRenderTarget(y),m=null,h=null,f=null,s=null,M=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),U!==null){const et=U.camera;et.fov=U.fov,et.zoom=U.zoom,et.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",F),s.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,j=null,nt=null;x.depth&&(nt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=x.stencil?Vn:Jn,j=x.stencil?es:Un);const Q={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Q),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new bn(h.textureWidth,h.textureHeight,{format:In,type:nn,depthTexture:new ns(h.textureWidth,h.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Tt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new bn(m.framebufferWidth,m.framebufferHeight,{format:In,type:nn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(et){for(let at=0;at<et.removed.length;at++){const Tt=et.removed[at],j=S.indexOf(Tt);j>=0&&(S[j]=null,E[j].disconnect(Tt))}for(let at=0;at<et.added.length;at++){const Tt=et.added[at];let j=S.indexOf(Tt);if(j===-1){for(let Q=0;Q<E.length;Q++)if(Q>=S.length){S.push(Tt),j=Q;break}else if(S[Q]===null){S[Q]=Tt,j=Q;break}if(j===-1)break}const nt=E[j];nt&&nt.connect(Tt)}}function L(et,at){at===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(at.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let at=et.near,Tt=et.far;p.texture!==null&&(p.depthNear>0&&(at=p.depthNear),p.depthFar>0&&(Tt=p.depthFar)),R.near=D.near=w.near=at,R.far=D.far=w.far=Tt,(G!==R.near||O!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),G=R.near,O=R.far),R.layers.mask=et.layers.mask|6,w.layers.mask=R.layers.mask&-5,D.layers.mask=R.layers.mask&-3;const j=et.parent,nt=R.cameras;L(R,j);for(let Q=0;Q<nt.length;Q++)L(nt[Q],j);R.projectionMatrix.copy(w.projectionMatrix),R.projectionMatrixInverse.copy(w.projectionMatrixInverse),U===null&&et.isPerspectiveCamera&&(U={camera:et,fov:et.fov,zoom:et.zoom}),$(et,R,j)};function $(et,at,Tt){Tt===null?et.matrix.copy(at.matrixWorld):(et.matrix.copy(Tt.matrixWorld),et.matrix.invert(),et.matrix.multiply(at.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(at.projectionMatrix),et.projectionMatrixInverse.copy(at.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Gs*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(et){l=et,h!==null&&(h.fixedFoveation=et),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=et)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(et){return d[et]};let dt=null;function ft(et,at){if(u=at.getViewerPose(c||o),_=at,u!==null){const Tt=u.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let j=!1;Tt.length!==R.cameras.length&&(R.cameras.length=0,j=!0);for(let X=0;X<Tt.length;X++){const J=Tt[X];let _t=null;if(m!==null)_t=m.getViewport(J);else{const wt=f.getViewSubImage(h,J);_t=wt.viewport,X===0&&(t.setRenderTargetTextures(M,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(M))}let St=I[X];St===void 0&&(St=new Je,St.layers.enable(X),St.viewport=new ye,I[X]=St),St.matrix.fromArray(J.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(J.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(_t.x,_t.y,_t.width,_t.height),X===0&&(R.matrix.copy(St.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),j===!0&&R.cameras.push(St)}const nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const X=f.getDepthInformation(Tt[0]);X&&X.isValid&&X.texture&&p.init(X,s.renderState)}if(nt&&nt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let X=0;X<Tt.length;X++){const J=Tt[X].camera;if(J){let _t=d[J];_t||(_t=new yu,d[J]=_t);const St=f.getCameraImage(J);_t.sourceTexture=St}}}}for(let Tt=0;Tt<E.length;Tt++){const j=S[Tt],nt=E[Tt];j!==null&&nt!==void 0&&nt.update(j,at,c||o)}dt&&dt(et,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),_=null}const bt=new Cu;bt.setAnimationLoop(ft),this.setAnimationLoop=function(et){dt=et},this.dispose=function(){}}}const i_=new pe,ku=new ie;ku.set(-1,0,0,0,1,0,0,0,1);function s_(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Tu(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,x,y,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),h(p,d),d.isMeshPhysicalMaterial&&m(p,d,M)):d.isMeshMatcapMaterial?(r(p,d),_(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),v(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,x,y):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Ze&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Ze&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const x=t.get(d),y=x.envMap,M=x.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ku),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,x,y){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*x,p.scale.value=y*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,x){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ze&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){const x=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r_(i,t,e,n){let s={},r={};function o(x,y){const M=y.program;n.uniformBlockBinding(x,M,s[x.id])}function a(x,y){let M=s[x.id];M===void 0&&(_(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",p));const E=y.program;n.updateUBOMapping(x,E);const S=t.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){const y=i.createBuffer(),M=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(x){const y=s[x.id],M=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,g=M.length;S<g;S++){const b=M[S];if(Array.isArray(b))for(let U=0,w=b.length;U<w;U++)u(b[U],S,U,E);else u(b,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,y,M,E){if(h(x,y,M,E)===!0){const S=x.__offset,g=x.value;if(Array.isArray(g)){let b=0;for(let U=0;U<g.length;U++){const w=g[U],D=v(w,!0);f(w,x.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function f(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function h(x,y,M,E){const S=x.value,g=y+"_"+M;if(Array.isArray(S)){E[g]===void 0&&(E[g]=[]);const b=E[g];let U=!1;for(let w=0;w<S.length;w++)m(S[w],b,w)===!0&&(U=!0);return U}return m(S,E,g)}function m(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{const E=y[M];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function _(x){const y=x.uniforms;let M=0;const E=16;for(let g=0,b=y.length;g<b;g++){const U=Array.isArray(y[g])?y[g]:[y[g]];for(let w=0,D=U.length;w<D;w++){const I=U[w],R=Array.isArray(I.value)?I.value:[I.value],G=Array.isArray(y[g])||Array.isArray(I.value);let O=M;for(let F=0,H=R.length;F<H;F++){const L=R[F],$=v(L,G),dt=M%E,ft=dt%$.boundary,bt=dt+ft;M+=ft,bt!==0&&E-bt<$.storage&&(M+=E-bt),F===0&&(O=M),M+=$.storage}const k=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new k((M-O)/Float32Array.BYTES_PER_ELEMENT),I.__offset=O}}const S=M%E;return S>0&&(M+=E-S),x.__size=M,x.__cache={},this}function v(x,y){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(x){const y=x.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:d}}const o_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pn=null;function a_(){return Pn===null&&(Pn=new xu(o_,16,16,bi,Fn),Pn.name="DFG_LUT",Pn.minFilter=$e,Pn.magFilter=$e,Pn.wrapS=Xn,Pn.wrapT=Xn,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}class l_{constructor(t={}){const{canvas:e=Wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:m=nn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;const v=m,p=new Set([Ya,qa,Xa]),d=new Set([nn,Un,Bs,es,Ha,Va]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let E=null,S=null;const g=[],b=[];let U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let D=!1,I=null,R=null,G=null,O=null;this._outputColorSpace=en;let k=0,F=0,H=null,L=-1,$=null;const dt=new ye,ft=new ye;let bt=null;const et=new Jt(0);let at=0,Tt=e.width,j=e.height,nt=1,Q=null,mt=null;const X=new ye(0,0,Tt,j),J=new ye(0,0,Tt,j);let _t=!1;const St=new Vs,wt=new tl;let ct=!1,Dt=!1;const Et=new pe,Lt=new K,st=new ye,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function yt(){return H===null?nt:1}let B=n;function $t(A,tt){return e.getContext(A,tt)}let zt,qt,Rt,Qt,Vt,Yt,N,T,rt,Pt,Z,xt,z,Y,W,ot,gt,P,C,q,it,Mt,At;try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${za}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",It,!1),B===null){const tt="webgl2";if(B=$t(tt,A),B===null)throw $t(tt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(A){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),de("WebGLRenderer: "+A.message),A}function Ut(){zt=new fm(B),zt.init(),it=new Qg(B,zt),qt=new tm(B,zt,t,it),Rt=new Jg(B,zt),qt.reversedDepthBuffer&&h&&Rt.buffers.depth.setReversed(!0),R=B.createFramebuffer(),G=B.createFramebuffer(),O=B.createFramebuffer(),Qt=new pm(B),Vt=new Fg,Yt=new $g(B,zt,Rt,Vt,qt,it,Qt),N=new um(w),T=new hd(B),Mt=new Q0(B,T),rt=new hm(B,T,Qt,Mt),Pt=new gm(B,rt,T,Mt,Qt),P=new mm(B,qt,Yt),W=new em(Vt),Z=new Ug(w,N,zt,qt,Mt,W),xt=new s_(w,Vt),z=new Bg,Y=new Wg(zt),gt=new $0(w,N,Rt,Pt,_,l),ot=new Zg(w,Pt,qt),At=new r_(B,Qt,qt,Rt),C=new j0(B,zt,Qt),q=new dm(B,zt,Qt),Qt.programs=Z.programs,w.capabilities=qt,w.extensions=zt,w.properties=Vt,w.renderLists=z,w.shadowMap=ot,w.state=Rt,w.info=Qt}v!==nn&&(U=new xm(v,e.width,e.height,a,s,r));const lt=new n_(w,B);this.xr=lt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=zt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=zt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(A){A===void 0||A===nt||(nt=A,this.setSize(Tt,j,!1))},this.getSize=function(A){return A.set(Tt,j)},this.setSize=function(A,tt,vt=!0){if(lt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=A,j=tt,e.width=Math.floor(A*nt),e.height=Math.floor(tt*nt),vt===!0&&(e.style.width=A+"px",e.style.height=tt+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,A,tt)},this.getDrawingBufferSize=function(A){return A.set(Tt*nt,j*nt).floor()},this.setDrawingBufferSize=function(A,tt,vt){Tt=A,j=tt,nt=vt,e.width=Math.floor(A*vt),e.height=Math.floor(tt*vt),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,A,tt)},this.setEffects=function(A){if(v===nn){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let tt=0;tt<A.length;tt++)if(A[tt].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(dt)},this.getViewport=function(A){return A.copy(X)},this.setViewport=function(A,tt,vt,ut){A.isVector4?X.set(A.x,A.y,A.z,A.w):X.set(A,tt,vt,ut),Rt.viewport(dt.copy(X).multiplyScalar(yt()).round())},this.getScissor=function(A){return A.copy(J)},this.setScissor=function(A,tt,vt,ut){A.isVector4?J.set(A.x,A.y,A.z,A.w):J.set(A,tt,vt,ut),Rt.scissor(ft.copy(J).multiplyScalar(yt()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(A){Rt.setScissorTest(_t=A)},this.setOpaqueSort=function(A){Q=A},this.setTransparentSort=function(A){mt=A},this.getClearColor=function(A){return A.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(A=!0,tt=!0,vt=!0){let ut=0;if(A){let pt=!1;if(H!==null){const Ft=H.texture.format;pt=p.has(Ft)}if(pt){const Ft=H.texture.type,Wt=d.has(Ft),Ot=gt.getClearColor(),Gt=gt.getClearAlpha(),jt=Ot.r,te=Ot.g,ue=Ot.b;Wt?(x[0]=jt,x[1]=te,x[2]=ue,x[3]=Gt,B.clearBufferuiv(B.COLOR,0,x)):(y[0]=jt,y[1]=te,y[2]=ue,y[3]=Gt,B.clearBufferiv(B.COLOR,0,y))}else ut|=B.COLOR_BUFFER_BIT}tt&&(ut|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),vt&&(ut|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ut!==0&&B.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),U!==null&&U.dispose(),gt.dispose(),z.dispose(),Y.dispose(),Yt.dispose(),Vt.dispose(),N.dispose(),Pt.dispose(),rt.dispose(),Mt.dispose(),At.dispose(),Z.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",on),lt.removeEventListener("sessionend",fn),Ue.stop()};function Ht(A){A.preventDefault(),Wr("WebGLRenderer: Context Lost."),D=!0}function Nt(){Wr("WebGLRenderer: Context Restored."),D=!1;const A=Qt.autoReset,tt=ot.enabled,vt=ot.autoUpdate,ut=ot.needsUpdate,pt=ot.type;Ut(),Qt.autoReset=A,ot.enabled=tt,ot.autoUpdate=vt,ot.needsUpdate=ut,ot.type=pt}function It(A){de("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Zt(A){const tt=A.target;tt.removeEventListener("dispose",Zt),oe(tt)}function oe(A){ne(A),Vt.remove(A)}function ne(A){const tt=Vt.get(A).programs;tt!==void 0&&(tt.forEach(function(vt){Z.releaseProgram(vt)}),(A.isShaderMaterial||A.isNodeMaterial)&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,tt,vt,ut,pt,Ft){tt===null&&(tt=Ct);const Wt=pt.isMesh&&pt.matrixWorld.determinantAffine()<0,Ot=Ju(A,tt,vt,ut,pt);Rt.setMaterial(ut,Wt);let Gt=vt.index,jt=1;if(ut.wireframe===!0){if(Gt=rt.getWireframeAttribute(vt),Gt===void 0)return;jt=2}const te=vt.drawRange,ue=vt.attributes.position;let Kt=te.start*jt,ae=(te.start+te.count)*jt;Ft!==null&&(Kt=Math.max(Kt,Ft.start*jt),ae=Math.min(ae,(Ft.start+Ft.count)*jt)),Gt!==null?(Kt=Math.max(Kt,0),ae=Math.min(ae,Gt.count)):ue!=null&&(Kt=Math.max(Kt,0),ae=Math.min(ae,ue.count));const be=ae-Kt;if(be<0||be===1/0)return;Mt.setup(pt,ut,Ot,vt,Gt);let Me,ve=C;if(Gt!==null&&(Me=T.get(Gt),ve=q,ve.setIndex(Me)),pt.isMesh)ut.wireframe===!0?(Rt.setLineWidth(ut.wireframeLinewidth*yt()),ve.setMode(B.LINES)):ve.setMode(B.TRIANGLES);else if(pt.isLine){let ke=ut.linewidth;ke===void 0&&(ke=1),Rt.setLineWidth(ke*yt()),pt.isLineSegments?ve.setMode(B.LINES):pt.isLineLoop?ve.setMode(B.LINE_LOOP):ve.setMode(B.LINE_STRIP)}else pt.isPoints?ve.setMode(B.POINTS):pt.isSprite&&ve.setMode(B.TRIANGLES);if(pt.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))ve.renderMultiDraw(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount);else{const ke=pt._multiDrawStarts,Xt=pt._multiDrawCounts,Xe=pt._multiDrawCount,me=Gt?T.get(Gt).bytesPerElement:1,hi=Vt.get(ut).currentProgram.getUniforms();for(let Ge=0;Ge<Xe;Ge++)hi.setValue(B,"_gl_DrawID",Ge),ve.render(ke[Ge]/me,Xt[Ge])}else if(pt.isInstancedMesh)ve.renderInstances(Kt,be,pt.count);else if(vt.isInstancedBufferGeometry){const ke=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,Xt=Math.min(vt.instanceCount,ke);ve.renderInstances(Kt,be,Xt)}else ve.render(Kt,be)};function We(A,tt,vt,ut){I!==null&&A.isNodeMaterial&&I.setObject(ut,A),ct===!0&&W.setState(A,vt,!1),A.transparent===!0&&A.side===xn&&A.forceSinglePass===!1?(A.side=Ze,A.needsUpdate=!0,us(A,tt,ut),A.side=Si,A.needsUpdate=!0,us(A,tt,ut),A.side=xn):us(A,tt,ut)}this.compile=function(A,tt,vt=null){vt===null&&(vt=A),I!==null&&I.renderStart(A,tt,vt),S=Y.get(vt),S.init(tt),b.push(S),vt.traverseVisible(function(pt){pt.isLight&&pt.layers.test(tt.layers)&&(S.pushLight(pt),pt.castShadow&&S.pushShadow(pt))}),A!==vt&&A.traverseVisible(function(pt){pt.isLight&&pt.layers.test(tt.layers)&&(S.pushLight(pt),pt.castShadow&&S.pushShadow(pt))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),Dt=this.localClippingEnabled,ct=W.init(this.clippingPlanes,Dt),ct===!0&&W.setGlobalState(this.clippingPlanes,tt),I!==null&&ot.render(S.state.shadowsArray,vt,tt);const ut=new Set;return A.traverse(function(pt){if(!(pt.isMesh||pt.isPoints||pt.isLine||pt.isSprite))return;const Ft=pt.material;if(Ft)if(Array.isArray(Ft))for(let Wt=0;Wt<Ft.length;Wt++){const Ot=Ft[Wt];We(Ot,vt,tt,pt),ut.add(Ot)}else We(Ft,vt,tt,pt),ut.add(Ft)}),S=b.pop(),I!==null&&I.renderEnd(),ut},this.compileAsync=function(A,tt,vt=null){const ut=this.compile(A,tt,vt);return new Promise(pt=>{function Ft(){if(ut.forEach(function(Wt){const Gt=Vt.get(Wt).currentProgram;(Gt===void 0||Gt.isReady())&&ut.delete(Wt)}),ut.size===0){pt(A);return}setTimeout(Ft,10)}zt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let rn=null;function un(A){rn&&rn(A)}function on(){Ue.stop()}function fn(){Ue.start()}const Ue=new Cu;Ue.setAnimationLoop(un),typeof self<"u"&&Ue.setContext(self),this.setAnimationLoop=function(A){rn=A,lt.setAnimationLoop(A),A===null?Ue.stop():Ue.start()},lt.addEventListener("sessionstart",on),lt.addEventListener("sessionend",fn),this.render=function(A,tt){if(tt!==void 0&&tt.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;I!==null&&I.renderStart(A,tt);const vt=lt.enabled===!0&&lt.isPresenting===!0,ut=U!==null&&(H===null||vt)&&U.begin(w,H);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(tt),tt=lt.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,tt,H),S=Y.get(A,b.length),S.init(tt),S.state.textureUnits=Yt.getTextureUnits(),b.push(S),Et.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),tt.isArrayCamera?wt.setFromArrayCamera(tt):St.setFromProjectionMatrix(Et,vn,tt.reversedDepth),Dt=this.localClippingEnabled,ct=W.init(this.clippingPlanes,Dt),E=z.get(A,g.length),E.init(),g.push(E),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){const Wt=w.xr.getDepthSensingMesh();Wt!==null&&an(Wt,tt,-1/0,w.sortObjects)}an(A,tt,0,w.sortObjects),E.finish(),I!==null&&I.updateLights(S.state.lightsArray),w.sortObjects===!0&&E.sort(Q,mt),ht=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,ht&&gt.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),ct===!0&&W.beginShadows();const pt=S.state.shadowsArray;if(ot.render(pt,A,tt),ct===!0&&W.endShadows(),(ut&&U.hasRenderPass())===!1){const Wt=E.opaque,Ot=E.transmissive;if(S.setupLights(),tt.isArrayCamera){const Gt=tt.cameras;if(Ot.length>0)for(let jt=0,te=Gt.length;jt<te;jt++){const ue=Gt[jt];Ri(Wt,Ot,A,ue)}ht&&gt.render(A);for(let jt=0,te=Gt.length;jt<te;jt++){const ue=Gt[jt];fi(E,A,ue,ue.viewport)}}else Ot.length>0&&Ri(Wt,Ot,A,tt),ht&&gt.render(A),fi(E,A,tt)}H!==null&&F===0&&(Yt.updateMultisampleRenderTarget(H),Yt.updateRenderTargetMipmap(H)),ut&&U.end(w),A.isScene===!0&&A.onAfterRender(w,A,tt),Mt.resetDefaultState(),L=-1,$=null,b.pop(),b.length>0?(S=b[b.length-1],Yt.setTextureUnits(S.state.textureUnits),ct===!0&&W.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,I!==null&&I.renderEnd()};function an(A,tt,vt,ut){if(A.visible===!1)return;if(A.layers.test(tt.layers)){if(A.isGroup)vt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(tt);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){const Wt=tt.isArrayCamera?wt:St;if(!A.frustumCulled||A.intersectsFrustum(Wt)){ut&&st.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Et);const Ot=Pt.update(A),Gt=A.material;Gt.visible&&E.push(A,Ot,Gt,vt,st.z,null,tt)}}else if(A.isMesh||A.isLine||A.isPoints){const Wt=tt.isArrayCamera?wt:St;if(!A.frustumCulled||A.intersectsFrustum(Wt)){const Ot=Pt.update(A),Gt=A.material;if(ut&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),st.copy(A.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),st.copy(Ot.boundingSphere.center)),st.applyMatrix4(A.matrixWorld).applyMatrix4(Et)),Array.isArray(Gt)){const jt=Ot.groups;for(let te=0,ue=jt.length;te<ue;te++){const Kt=jt[te],ae=Gt[Kt.materialIndex];ae&&ae.visible&&E.push(A,Ot,ae,vt,st.z,Kt,tt)}}else Gt.visible&&E.push(A,Ot,Gt,vt,st.z,null,tt)}}}const Ft=A.children;for(let Wt=0,Ot=Ft.length;Wt<Ot;Wt++)an(Ft[Wt],tt,vt,ut)}function fi(A,tt,vt,ut){const{opaque:pt,transmissive:Ft,transparent:Wt}=A;S.setupLightsView(vt),ct===!0&&W.setGlobalState(w.clippingPlanes,vt),ut&&Rt.viewport(dt.copy(ut)),pt.length>0&&Ci(pt,tt,vt),Ft.length>0&&Ci(Ft,tt,vt),Wt.length>0&&Ci(Wt,tt,vt),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Ri(A,tt,vt,ut){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ut.id]===void 0){const Kt=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ut.id]=new bn(1,1,{generateMipmaps:!0,type:Kt?Fn:nn,minFilter:ts,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}const Ft=S.state.transmissionRenderTarget[ut.id],Wt=ut.viewport||dt;Ft.setSize(Wt.z*w.transmissionResolutionScale,Wt.w*w.transmissionResolutionScale);const Ot=w.getRenderTarget(),Gt=w.getActiveCubeFace(),jt=w.getActiveMipmapLevel();w.setRenderTarget(Ft),w.getClearColor(et),at=w.getClearAlpha(),at<1&&w.setClearColor(16777215,.5),w.clear(),ht&&gt.render(vt);const te=w.toneMapping;w.toneMapping=Yn;const ue=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),S.setupLightsView(ut),ct===!0&&W.setGlobalState(w.clippingPlanes,ut),Ci(A,vt,ut),Yt.updateMultisampleRenderTarget(Ft),Yt.updateRenderTargetMipmap(Ft),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ae=0,be=tt.length;ae<be;ae++){const Me=tt[ae],{object:ve,geometry:ke,material:Xt,group:Xe}=Me;if(Xt.side===xn&&ve.layers.test(ut.layers)){const me=Xt.side;Xt.side=Ze,Xt.needsUpdate=!0,vl(ve,vt,ut,ke,Xt,Xe),Xt.side=me,Xt.needsUpdate=!0,Kt=!0}}Kt===!0&&(Yt.updateMultisampleRenderTarget(Ft),Yt.updateRenderTargetMipmap(Ft))}w.setRenderTarget(Ot,Gt,jt),w.setClearColor(et,at),ue!==void 0&&(ut.viewport=ue),w.toneMapping=te}function Ci(A,tt,vt){const ut=tt.isScene===!0?tt.overrideMaterial:null;for(let pt=0,Ft=A.length;pt<Ft;pt++){const Wt=A[pt],{object:Ot,geometry:Gt,group:jt}=Wt;let te=Wt.material;te.allowOverride===!0&&ut!==null&&(te=ut),Ot.layers.test(vt.layers)&&vl(Ot,tt,vt,Gt,te,jt)}}function vl(A,tt,vt,ut,pt,Ft){I!==null&&pt.isNodeMaterial&&I.setObject(A,pt),A.onBeforeRender(w,tt,vt,ut,pt,Ft),A.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),pt.onBeforeRender(w,tt,vt,ut,A,Ft),pt.transparent===!0&&pt.side===xn&&pt.forceSinglePass===!1?(pt.side=Ze,pt.needsUpdate=!0,w.renderBufferDirect(vt,tt,ut,pt,A,Ft),pt.side=Si,pt.needsUpdate=!0,w.renderBufferDirect(vt,tt,ut,pt,A,Ft),pt.side=xn):w.renderBufferDirect(vt,tt,ut,pt,A,Ft),A.onAfterRender(w,tt,vt,ut,pt,Ft)}function Ml(A){let tt=0;for(const vt of A)vt.texture!==null&&tt++;return tt}function us(A,tt,vt){tt.isScene!==!0&&(tt=Ct);const ut=Vt.get(A),pt=S.state.lights,Ft=S.state.shadowsArray,Wt=pt.state.version,Ot=Z.getParameters(A,pt.state,Ft,tt,vt,S.state.lightProbeGridArray),Gt=Z.getProgramCacheKey(Ot);let jt=ut.programs;ut.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?tt.environment:null,ut.fog=tt.fog;const te=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ut.envMap=N.get(A.envMap||ut.environment,te),ut.envMapRotation=ut.environment!==null&&A.envMap===null?tt.environmentRotation:A.envMapRotation,jt===void 0&&(A.addEventListener("dispose",Zt),jt=new Map,ut.programs=jt,ut.programVariants=new Map);let ue=jt.get(Gt);if(ue!==void 0){if(ut.currentProgram===ue&&ut.lightsStateVersion===Wt)return yl(A,Ot),ue}else Ot.uniforms=Z.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,vt,Ot),A.onBeforeCompile(Ot,w),ue=Z.acquireProgram(Ot,Gt),jt.set(Gt,ue),ut.uniforms=Ot.uniforms;const Kt=ut.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Kt.clippingPlanes=W.uniform),yl(A,Ot),ut.needsLights=Qu(A),ut.lightsStateVersion=Wt,ut.needsLights&&(Kt.ambientLightColor.value=pt.state.ambient,Kt.sunLights.value=pt.state.sun,Kt.sunLightShadows.value=pt.state.sunShadow,Kt.directionalLights.value=pt.state.directional,Kt.directionalLightShadows.value=pt.state.directionalShadow,Kt.spotLights.value=pt.state.spot,Kt.spotLightShadows.value=pt.state.spotShadow,Kt.rectAreaLights.value=pt.state.rectArea,Kt.ltc_1.value=pt.state.rectAreaLTC1,Kt.ltc_2.value=pt.state.rectAreaLTC2,Kt.pointLights.value=pt.state.point,Kt.pointLightShadows.value=pt.state.pointShadow,Kt.hemisphereLights.value=pt.state.hemi,Kt.sunShadowMatrix.value=pt.state.sunShadowMatrix,Kt.sunShadowCascade.value=pt.state.sunShadowCascade,Kt.directionalShadowMatrix.value=pt.state.directionalShadowMatrix,Kt.spotLightMatrix.value=pt.state.spotLightMatrix,Kt.spotLightMap.value=pt.state.spotLightMap,Kt.pointShadowMatrix.value=pt.state.pointShadowMatrix),ut.numLightProbeGrids=Ml(S.state.lightProbeGridArray),ut.currentProgram=ue,ut.uniformsList=null,ue}function Zu(A,tt,vt,ut,pt){const Ft=Vt.get(A),Wt=Ft.currentProgram.id+","+ut+","+pt;let Ot=Ft.programVariants.get(Wt);return Ot===void 0?(Ot=us(A,tt,vt),Ft.programVariants.set(Wt,Ot)):(Ft.currentProgram=Ot,Ft.uniformsList=null,Ft.outputColorSpace=ut,Ft.toneMapping=pt),Ot}function Sl(A){if(A.uniformsList===null){const tt=A.currentProgram.getUniforms();A.uniformsList=Fr.seqWithValue(tt.seq,A.uniforms)}return A.uniformsList}function yl(A,tt){const vt=Vt.get(A);vt.outputColorSpace=tt.outputColorSpace,vt.batching=tt.batching,vt.batchingColor=tt.batchingColor,vt.instancing=tt.instancing,vt.instancingColor=tt.instancingColor,vt.instancingMorph=tt.instancingMorph,vt.skinning=tt.skinning,vt.morphTargets=tt.morphTargets,vt.morphNormals=tt.morphNormals,vt.morphColors=tt.morphColors,vt.morphTargetsCount=tt.morphTargetsCount,vt.numClippingPlanes=tt.numClippingPlanes,vt.numIntersection=tt.numClipIntersection,vt.vertexAlphas=tt.vertexAlphas,vt.vertexTangents=tt.vertexTangents,vt.toneMapping=tt.toneMapping}function Ju(A,tt,vt,ut,pt){tt.isScene!==!0&&(tt=Ct),Yt.resetTextureUnits();const Ft=tt.fog,Wt=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial?tt.environment:null,Ot=H===null?w.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:fe.workingColorSpace,Gt=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial&&!ut.envMap||ut.isMeshPhongMaterial&&!ut.envMap,jt=N.get(ut.envMap||Wt,Gt),te=ut.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,ue=!!vt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),Kt=!!vt.morphAttributes.position,ae=!!vt.morphAttributes.normal,be=!!vt.morphAttributes.color;let Me=Yn;ut.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Me=w.toneMapping);const ve=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,ke=ve!==void 0?ve.length:0,Xt=Vt.get(ut),Xe=S.state.lights;if(ct===!0&&(Dt===!0||A!==$)){const Se=A===$&&ut.id===L;W.setState(ut,A,Se)}let me=!1,hi=!1;ut.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==Xe.state.version||pt.isBatchedMesh&&Xt.batching===!1||!pt.isBatchedMesh&&Xt.batching===!0||pt.isBatchedMesh&&Xt.batchingColor===!0&&pt._colorsTexture===null||pt.isBatchedMesh&&Xt.batchingColor===!1&&pt._colorsTexture!==null||pt.isInstancedMesh&&Xt.instancing===!1||!pt.isInstancedMesh&&Xt.instancing===!0||pt.isSkinnedMesh&&Xt.skinning===!1||!pt.isSkinnedMesh&&Xt.skinning===!0||pt.isInstancedMesh&&Xt.instancingColor===!0&&pt.instanceColor===null||pt.isInstancedMesh&&Xt.instancingColor===!1&&pt.instanceColor!==null||pt.isInstancedMesh&&Xt.instancingMorph===!0&&pt.morphTexture===null||pt.isInstancedMesh&&Xt.instancingMorph===!1&&pt.morphTexture!==null||Xt.envMap!==jt||ut.fog===!0&&Xt.fog!==Ft||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==W.numPlanes||Xt.numIntersection!==W.numIntersection)||Xt.vertexAlphas!==te||Xt.vertexTangents!==ue||Xt.morphTargets!==Kt||Xt.morphNormals!==ae||Xt.morphColors!==be||Xt.morphTargetsCount!==ke||Xt.numLightProbeGrids!==Ml(S.state.lightProbeGridArray)?me=!0:(Xt.outputColorSpace!==Ot||Xt.toneMapping!==Me)&&(hi=!0):(me=!0,Xt.__version=ut.version);let Ge=Xt.currentProgram;(me===!0||hi===!0)&&(Ge=hi===!0?Zu(ut,tt,pt,Ot,Me):us(ut,tt,pt),I&&ut.isNodeMaterial&&I.onUpdateProgram(ut,Ge,Xt));let Ks=!1,jn=!1,di=!1;const he=Ge.getUniforms(),Fe=Xt.uniforms;if(Rt.useProgram(Ge.program)&&(Ks=!0,jn=!0,di=!0),ut.id!==L&&(L=ut.id,jn=!0),Ks||$!==A){Rt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),he.setValue(B,"projectionMatrix",A.projectionMatrix),he.setValue(B,"viewMatrix",A.matrixWorldInverse);const Le=he.map.cameraPosition;Le!==void 0&&Le.setValue(B,Lt.setFromMatrixPosition(A.matrixWorld)),qt.logarithmicDepthBuffer&&he.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&he.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,jn=!0,di=!0)}if(Xt.needsLights&&(Xe.state.sunShadowMap.length>0&&he.setValue(B,"sunShadowMap",Xe.state.sunShadowMap,Yt),Xe.state.directionalShadowMap.length>0&&he.setValue(B,"directionalShadowMap",Xe.state.directionalShadowMap,Yt),Xe.state.spotShadowMap.length>0&&he.setValue(B,"spotShadowMap",Xe.state.spotShadowMap,Yt),Xe.state.pointShadowMap.length>0&&he.setValue(B,"pointShadowMap",Xe.state.pointShadowMap,Yt)),pt.isSkinnedMesh){he.setOptional(B,pt,"bindMatrix"),he.setOptional(B,pt,"bindMatrixInverse");const Se=pt.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),he.setValue(B,"boneTexture",Se.boneTexture,Yt))}pt.isBatchedMesh&&(he.setOptional(B,pt,"batchingTexture"),he.setValue(B,"batchingTexture",pt._matricesTexture,Yt),he.setOptional(B,pt,"batchingIdTexture"),he.setValue(B,"batchingIdTexture",pt._indirectTexture,Yt),he.setOptional(B,pt,"batchingColorTexture"),pt._colorsTexture!==null&&he.setValue(B,"batchingColorTexture",pt._colorsTexture,Yt));const hn=vt.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&P.update(pt,vt,Ge),(jn||Xt.receiveShadow!==pt.receiveShadow)&&(Xt.receiveShadow=pt.receiveShadow,he.setValue(B,"receiveShadow",pt.receiveShadow)),(ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial)&&ut.envMap===null&&tt.environment!==null&&(Fe.envMapIntensity.value=tt.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=a_()),jn){if(he.setValue(B,"toneMappingExposure",w.toneMappingExposure),Xt.needsLights&&$u(Fe,di),Ft&&ut.fog===!0&&xt.refreshFogUniforms(Fe,Ft),xt.refreshMaterialUniforms(Fe,ut,nt,j,S.state.transmissionRenderTarget[A.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){const Se=M;let Le=0;for(const An of S.state.lightProbeGridArray)An.texture!==null&&(Se.textures[Le]=An.texture,Se.min[Le]=An.boundingBox.min,Se.max[Le]=An.boundingBox.max,Se.resolution[Le]=An.resolution,Se.intensity[Le]=An.intensity,Le++);for(const An in Se)Se[An].length=Le;Fe.probesSH.value=Se.textures,Fe.probesMin.value=Se.min,Fe.probesMax.value=Se.max,Fe.probesResolution.value=Se.resolution,Fe.probesIntensity.value=Se.intensity}Fr.upload(B,Sl(Xt),Fe,Yt)}if(ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(Fr.upload(B,Sl(Xt),Fe,Yt),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&he.setValue(B,"center",pt.center),he.setValue(B,"modelViewMatrix",pt.modelViewMatrix),he.setValue(B,"normalMatrix",pt.normalMatrix),he.setValue(B,"modelMatrix",pt.matrixWorld),ut.uniformsGroups!==void 0){const Se=ut.uniformsGroups;for(let Le=0,An=Se.length;Le<An;Le++){const El=Se[Le];At.update(El,Ge),At.bind(El,Ge)}}return Ge}function $u(A,tt){A.ambientLightColor.needsUpdate=tt,A.sunLights.needsUpdate=tt,A.sunLightShadows.needsUpdate=tt,A.directionalLights.needsUpdate=tt,A.directionalLightShadows.needsUpdate=tt,A.pointLights.needsUpdate=tt,A.pointLightShadows.needsUpdate=tt,A.spotLights.needsUpdate=tt,A.spotLightShadows.needsUpdate=tt,A.rectAreaLights.needsUpdate=tt,A.hemisphereLights.needsUpdate=tt}function Qu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,tt,vt){const ut=Vt.get(A);ut.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),Vt.get(A.texture).__webglTexture=tt,Vt.get(A.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:vt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,tt){const vt=Vt.get(A);vt.__webglFramebuffer=tt,vt.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(A,tt=0,vt=0){H=A,k=tt,F=vt;let ut=null,pt=!1,Ft=!1;if(A){const Ot=Vt.get(A);if(Ot.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(B.FRAMEBUFFER,Ot.__webglFramebuffer),dt.copy(A.viewport),ft.copy(A.scissor),bt=A.scissorTest,Rt.viewport(dt),Rt.scissor(ft),Rt.setScissorTest(bt),L=-1;return}else if(Ot.__webglFramebuffer===void 0)Yt.setupRenderTarget(A);else if(Ot.__hasExternalTextures)Yt.rebindTextures(A,Vt.get(A.texture).__webglTexture,Vt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const te=A.depthTexture;if(Ot.__boundDepthTexture!==te){if(te!==null&&Vt.has(te)&&(A.width!==te.image.width||A.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(A)}}const Gt=A.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Ft=!0);const jt=Vt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(jt[tt])?ut=jt[tt][vt]:ut=jt[tt],pt=!0):A.samples>0&&Yt.useMultisampledRTT(A)===!1?ut=Vt.get(A).__webglMultisampledFramebuffer:Array.isArray(jt)?ut=jt[vt]:ut=jt,dt.copy(A.viewport),ft.copy(A.scissor),bt=A.scissorTest}else dt.copy(X).multiplyScalar(nt).round(),ft.copy(J).multiplyScalar(nt).round(),bt=_t;if(vt!==0&&(ut=R),Rt.bindFramebuffer(B.FRAMEBUFFER,ut)&&Rt.drawBuffers(A,ut),Rt.viewport(dt),Rt.scissor(ft),Rt.setScissorTest(bt),pt){const Ot=Vt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ot.__webglTexture,vt)}else if(Ft){const Ot=tt;for(let Gt=0;Gt<A.textures.length;Gt++){const jt=Vt.get(A.textures[Gt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Gt,jt.__webglTexture,vt,Ot)}}else if(A!==null&&vt!==0){const Ot=Vt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ot.__webglTexture,vt)}L=-1};function bl(A){const tt=Vt.get(A);return(tt.__readFormat!==A.format||tt.__readType!==A.type)&&(tt.__readFormat=A.format,tt.__readType=A.type,tt.__formatReadable=qt.textureFormatReadable(A.format),tt.__typeReadable=qt.textureTypeReadable(A.type)),tt}this.readRenderTargetPixels=function(A,tt,vt,ut,pt,Ft,Wt,Ot=0){if(!(A&&A.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=Vt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Wt!==void 0&&(Gt=Gt[Wt]),Array.isArray(Gt)&&(Gt=Gt[0]),Gt){const jt=Rt.getBoundFramebuffer(B.READ_FRAMEBUFFER);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,Gt);try{const te=A.textures[Ot],ue=te.format,Kt=te.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ot);const ae=bl(te);if(ae.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=A.width-ut&&vt>=0&&vt<=A.height-pt&&B.readPixels(tt,vt,ut,pt,it.convert(ue),it.convert(Kt),Ft)}finally{Rt.bindFramebuffer(B.READ_FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(A,tt,vt,ut,pt,Ft,Wt,Ot=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=Vt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Wt!==void 0&&(Gt=Gt[Wt]),Array.isArray(Gt)&&(Gt=Gt[0]),Gt)if(tt>=0&&tt<=A.width-ut&&vt>=0&&vt<=A.height-pt){const jt=Rt.getBoundFramebuffer(B.READ_FRAMEBUFFER);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,Gt);const te=A.textures[Ot],ue=te.format,Kt=te.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ot);const ae=bl(te);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const be=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,be),B.bufferData(B.PIXEL_PACK_BUFFER,Ft.byteLength,B.STREAM_READ),B.readPixels(tt,vt,ut,pt,it.convert(ue),it.convert(Kt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Rt.bindFramebuffer(B.READ_FRAMEBUFFER,jt);const Me=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Xf(B,Me,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,be),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ft),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(be),B.deleteSync(Me),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,tt=null,vt=0){const ut=Math.pow(2,-vt),pt=Math.floor(A.image.width*ut),Ft=Math.floor(A.image.height*ut),Wt=tt!==null?tt.x:0,Ot=tt!==null?tt.y:0;Yt.setTexture2D(A,0),Rt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,vt,0,0,Wt,Ot,pt,Ft),Rt.unbindTexture()},this.copyTextureToTexture=function(A,tt,vt=null,ut=null,pt=0,Ft=0){let Wt,Ot,Gt,jt,te,ue,Kt,ae,be;const Me=A.isCompressedTexture?A.mipmaps[Ft]:A.image;if(vt!==null)Wt=vt.max.x-vt.min.x,Ot=vt.max.y-vt.min.y,Gt=vt.isBox3?vt.max.z-vt.min.z:1,jt=vt.min.x,te=vt.min.y,ue=vt.isBox3?vt.min.z:0;else{const he=Math.pow(2,-pt);Wt=Math.floor(A.width*he),Ot=Math.floor(A.height*he),A.isDataArrayTexture?Gt=Me.depth:A.isData3DTexture?Gt=Math.floor(Me.depth*he):Gt=1,jt=0,te=0,ue=0}ut!==null?(Kt=ut.x,ae=ut.y,be=ut.z):(Kt=0,ae=0,be=0);const ve=it.convert(tt.format),ke=it.convert(tt.type);let Xt;tt.isData3DTexture?(Yt.setTexture3D(tt,0),Xt=B.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(Yt.setTexture2DArray(tt,0),Xt=B.TEXTURE_2D_ARRAY):(Yt.setTexture2D(tt,0),Xt=B.TEXTURE_2D),Rt.activeTexture(B.TEXTURE0),Rt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,tt.flipY),Rt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),Rt.pixelStorei(B.UNPACK_ALIGNMENT,tt.unpackAlignment);const Xe=Rt.getParameter(B.UNPACK_ROW_LENGTH),me=Rt.getParameter(B.UNPACK_IMAGE_HEIGHT),hi=Rt.getParameter(B.UNPACK_SKIP_PIXELS),Ge=Rt.getParameter(B.UNPACK_SKIP_ROWS),Ks=Rt.getParameter(B.UNPACK_SKIP_IMAGES);Rt.pixelStorei(B.UNPACK_ROW_LENGTH,Me.width),Rt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Me.height),Rt.pixelStorei(B.UNPACK_SKIP_PIXELS,jt),Rt.pixelStorei(B.UNPACK_SKIP_ROWS,te),Rt.pixelStorei(B.UNPACK_SKIP_IMAGES,ue);const jn=A.isDataArrayTexture||A.isData3DTexture,di=tt.isDataArrayTexture||tt.isData3DTexture;if(A.isDepthTexture){const he=Vt.get(A),Fe=Vt.get(tt),hn=Vt.get(he.__renderTarget),Se=Vt.get(Fe.__renderTarget);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,hn.__webglFramebuffer),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Le=0;Le<Gt;Le++)jn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Vt.get(A).__webglTexture,pt,ue+Le),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Vt.get(tt).__webglTexture,Ft,be+Le)),B.blitFramebuffer(jt,te,jt+Wt,te+Ot,Kt,ae,Kt+Wt,ae+Ot,B.DEPTH_BUFFER_BIT,B.NEAREST);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(pt!==0||A.isRenderTargetTexture||Vt.has(A)){const he=Vt.get(A),Fe=Vt.get(tt);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,G),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let hn=0;hn<Gt;hn++)jn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,he.__webglTexture,pt,ue+hn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,he.__webglTexture,pt),di?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.__webglTexture,Ft,be+hn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Fe.__webglTexture,Ft),pt!==0?B.blitFramebuffer(jt,te,jt+Wt,te+Ot,Kt,ae,Kt+Wt,ae+Ot,B.COLOR_BUFFER_BIT,B.NEAREST):di?B.copyTexSubImage3D(Xt,Ft,Kt,ae,be+hn,jt,te,Wt,Ot):B.copyTexSubImage2D(Xt,Ft,Kt,ae,jt,te,Wt,Ot);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else di?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Xt,Ft,Kt,ae,be,Wt,Ot,Gt,ve,ke,Me.data):tt.isCompressedArrayTexture?B.compressedTexSubImage3D(Xt,Ft,Kt,ae,be,Me.width,Me.height,Gt,ve,Me.data):B.texSubImage3D(Xt,Ft,Kt,ae,be,Wt,Ot,Gt,ve,ke,Me):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ft,Kt,ae,Wt,Ot,ve,ke,Me.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ft,Kt,ae,Me.width,Me.height,ve,Me.data):B.texSubImage2D(B.TEXTURE_2D,Ft,Kt,ae,Wt,Ot,ve,ke,Me);Rt.pixelStorei(B.UNPACK_ROW_LENGTH,Xe),Rt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,me),Rt.pixelStorei(B.UNPACK_SKIP_PIXELS,hi),Rt.pixelStorei(B.UNPACK_SKIP_ROWS,Ge),Rt.pixelStorei(B.UNPACK_SKIP_IMAGES,Ks),Ft===0&&tt.generateMipmaps===!0&&tt.mipmapsAutoUpdate===!0&&B.generateMipmap(Xt),Rt.unbindTexture()},this.initRenderTarget=function(A){Vt.get(A).__webglFramebuffer===void 0&&Yt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Yt.setTextureCube(A,0):A.isData3DTexture?Yt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Yt.setTexture2DArray(A,0):Yt.setTexture2D(A,0),Rt.unbindTexture()},this.resetState=function(){k=0,F=0,H=null,Rt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const qn={fish:["银鳞鱼","Silverscale",4,2],ore:["星矿","Star ore",5,3],wood:["星木","Wood",4,2],dew:["月露","Dew",3,1],dust:["星砂","Dust",6,3],stew:["月露鱼汤","Moon soup",0,8],grill:["星火烤鱼","Star roast",0,12],tank:["星海鱼缸","Star aquarium",0,17],clock:["潮汐钟","Tide clock",0,21],spring:["樱花灯","Bloom lantern"],summer:["珊瑚灯","Coral lantern"],fall:["枫叶灯","Maple lantern"],winter:["冰晶灯","Frost lantern"],coin:["月币","Coins"]},Ia={stew:{fish:1,dew:1},grill:{fish:2,dust:1},tank:{fish:1,ore:2,wood:1},clock:{ore:3,wood:2,dust:1}},c_=[["winter","冰湖星祭","Frozen Lake Festival",{ore:3,stew:1}],["spring","花朝集会","Blossom Fair",{wood:2,fish:2}],["summer","潮汐夜市","Summer Tides",{fish:3,dew:1}],["fall","丰收晚宴","Harvest Feast",{grill:1,wood:2}]],cn=i=>V(...qn[i]),Ei=(i,t)=>{var n;const e=["wood","dew","dust"].indexOf(t);return e>=0?i.bag[e]:((n=i.life)==null?void 0:n.stock[t])||0},Na=(i,t)=>Object.entries(t).every(([e,n])=>Ei(i,e)>=n);function Sn(i,t,e){if(["tank","clock","spring","summer","fall","winter"].includes(t)&&(e>0||Ei(i,t)>0)){const s=i.keepsakes??(i.keepsakes=[]);s.includes(t)||s.push(t)}const n=["wood","dew","dust"].indexOf(t);n>=0?i.bag[n]+=e:i.life.stock[t]=Ei(i,t)+e}function wi(i){const t=new Date(i),e=t.getMonth(),n=t.getFullYear(),s=Math.floor(Date.UTC(n,e,t.getDate())/864e5),r=c_[Math.floor((e+1)%12/3)];return{serial:s,season:r,festival:r[0]+(n+(e===11?1:0)),tasks:["fish","ore",["cook","sell","craft"][s%3]]}}function oi(i,t){const e=i.life??(i.life={stock:{coin:10},jobs:{},festivals:[],thanks:{},boost:0}),{serial:n}=wi(t);return(!e.day||e.day.serial!==n)&&(e.day={serial:n,progress:{},claimed:[],wishes:[]}),e}function Gu(i){return Array.from(i).reduce((t,e)=>t+e.codePointAt(0),0)}const Hu=(i,t)=>["fish","ore","stew","grill"][(Gu(i)+t)%4],Is=(i,t)=>["fish","ore","wood"][(Gu(i)+t)%3];function u_(i,t,e){var r;const n=oi(i,e),s=[];for(const o of t){const a=(r=n.jobs)[o]??(r[o]={since:e}),l=Math.max(0,Math.floor((e-a.since)/9e4));if(!l)continue;const c=Is(o,wi(a.since).serial),u=Math.min(l,6)*(1+Math.min(2,Math.floor((n.thanks[o]||0)/3)));Sn(i,c,u),s.push({who:o,id:c,n:u}),a.since+=l*9e4}return s}function f_(i,t,e,n=[],s=Date.now()){var m,_;const r=oi(i,s),o=r.day,{festival:a,season:l,tasks:c}=wi(s);let u={},f={},h=t;if(t==="catch"&&["fish","ore"].includes(e)){i.gathers=Math.min(2,(i.gathers||0)+1);const v=n.some(p=>Is(p,o.serial)===e);f[e]=1+Number(v)+ +(r.boost>0),r.boost&&r.boost--,h=e}else if(t==="make"&&Object.hasOwn(Ia,e))u=Ia[e],f[e]=1,h=["stew","grill"].includes(e)?"cook":"craft";else if(t==="eat"&&["stew","grill"].includes(e)){if(r.boost||!Ei(i,e))return;u[e]=1,r.boost=e==="stew"?3:5}else if(t==="buy"&&((m=qn[e])!=null&&m[2]))u.coin=qn[e][2],f[e]=1;else if(t==="sell"&&((_=qn[e])!=null&&_[3]))u[e]=1,f.coin=qn[e][3];else if(t==="wish"&&n.includes(e)){if(o.wishes.includes(e))return;u[Hu(e,o.serial)]=1,f={coin:12,dust:1}}else if(t==="daily"&&c.includes(e)){if(o.claimed.includes(e)||!o.progress[e])return;f={coin:6,wood:1}}else if(t==="season"&&e===a){if(r.festivals.includes(a))return;u=l[3],f={[l[0]]:1,coin:15}}else return;if(Na(i,u)){t==="wish"&&(o.wishes.push(e),r.thanks[e]=(r.thanks[e]||0)+1),t==="daily"&&o.claimed.push(e),t==="season"&&r.festivals.push(a),o.progress[h]=(o.progress[h]||0)+1;for(const[v,p]of Object.entries(u))Sn(i,v,-p);for(const[v,p]of Object.entries(f))Sn(i,v,p);return f}}const pl=[["霜晶湾","Frost Bay","霜铃兔","Frost Hare","霜羽","Frost plume",10481663,4678030,"❄"],["樱雾岛","Bloom Isle","樱羽雀","Bloom Finch","花羽","Bloom plume",16755928,5600377,"✿"],["珊瑚礁","Coral Reef","潮汐鲸","Tide Whale","海羽","Tide plume",5832676,2124160,"≈"],["琥珀林","Amber Grove","枫灯狐","Maple Fox","枫羽","Maple plume",16759396,8409690,"❖"]];function Ua(i=Date.now()){const{serial:t}=wi(i),e=Math.floor((t+3)/7),n=e*7-3,s=Math.floor((new Date(n*864e5).getUTCMonth()+1)%12/3);let r=e;function o(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}function a(h){for(let m=h.length-1;m>0;m--){const _=Math.floor(o()*(m+1));[h[m],h[_]]=[h[_],h[m]]}return h}const l=a([0,1,2,3]),c=a([0,1,2,3]),u=a([0,1,2,3]).concat(e%4),f=new Date((n+7)*864e5);return{week:e,season:s,order:l,layout:c,echo:u,pattern:e%4,end:f.getUTCMonth()+1+"/"+f.getUTCDate(),angle:(o()-.5)*.55}}const Vu=(i,t)=>{var e;return((e=i.voyage)==null?void 0:e.week)===t?i.voyage:{week:t,lit:0,petals:[],chest:!1,echo:0}};function h_(i,t,e,n=Date.now()){var o,a;const s=Ua(n);if(t!==s.week||((o=i.voyage)==null?void 0:o.week)>t)return!1;const r=Vu(i,t);if(e==="chest"){if(r.chest||r.lit!==4)return!1;r.chest=!0;const l=i.beacons??(i.beacons=[]);l.includes(s.season)||l.push(s.season),oi(i,n),Sn(i,"beacon"+s.season,1),Sn(i,"coin",20)}else if(Number.isInteger(e)&&e>=4&&e<=6){if(r.petals.includes(e))return!1;if(r.petals.push(e),r.petals.length===3){const l=i.visitors??(i.visitors=[]),c=pl[s.season][2];l.includes(c)||l.push(c),oi(i,n),Sn(i,"dust",3)}}else if(Number.isInteger(e)&&e>=0&&e<4)if(r.chest){if(r.echo>=5)return!1;if(r.echo=s.echo[r.echo]===e?r.echo+1:0,r.echo===5){const l=(a=i.album??(i.album={})).plumes??(a.plumes=[]);l.includes(s.season)||l.push(s.season),oi(i,n),Sn(i,"coin",35)}}else{if(r.lit===4)return!1;r.lit=s.order[r.lit]===e?r.lit+1:0}else return!1;return i.voyage=r,!0}function Jr(i,t,e,n,s){let r=7;for(const x of i)r=r*31+x.charCodeAt(0)>>>0;const o=new Re;t.add(o);const a=new Jt().setHSL(r%360/360,.83,.73),l=s.form;l&&a.lerp(new Jt(l.color),.72);const c=s.skin;c&&a.setHex({plume0:10481663,plume1:16755928,plume2:5832676,plume3:16759396,rose:16749254,aqua:6220543,star:11901439}[c]);const u=new Qe({color:a,emissive:a,emissiveIntensity:.47,roughness:.18}),f=new Te({color:16770471}),h=new Te({color:1188675}),m=new Be(1,14,10);function _(x,y,M,E,S,g,b,U=m){const w=new le(U,x);return w.position.set(y,M,E),w.scale.set(S,g,b),o.add(w),w}_(u,0,0,0,.155,.142,.14);const v=[];for(const x of[-1,1])_(h,x*.054,0,.13,.013,.023,.012),v.push(_(f,x*.182,.035,-.022,.111,.035,.046)),/狐|猫|兔|狗|鹿/.test(i)&&(_(u,x*.095,.128,0,.062,/兔/.test(i)?.225:.124,.055,new wn(1,1,6)).rotation.z=-x*.24);_(f,0,.238,0,1,1,1,new Ce(.12,.009,6,26)).rotation.x=1.3;const p=new Re;if(o.add(p),l){const x=new ge(1);for(let y=0;y<6;y++){const M=y*Math.PI/3;if(l.id==="wind"){const E=y%2?1:-1,S=Math.floor(y/2);_(u,E*(.26-S*.025),.1-S*.06,-.04,.165-S*.02,.028,.03,x).rotation.z=E*(.65-S*.32)}else{const E=l.id==="bloom",S=_(y%2?f:u,Math.cos(M)*.19,E?.22:Math.sin(M)*.24,E?Math.sin(M)*.19:-.08,.04,E?.074:.038,.035,x);p.add(S)}}l.id==="moon"&&p.add(_(f,0,0,-.08,1,1,1,new Ce(.24,.007,5,32))),s.master&&_(f,0,.36,0,.05,.085,.05,x)}if(c!=null&&c.startsWith("plume")||/霜铃兔|樱羽雀|潮汐鲸|枫灯狐/.test(i))for(const x of[-1,1])for(let y=0;y<4;y++){const M=_(y===3?f:u,x*(.16+y*.034),.13-y*.042,-.09,.034,.15-y*.014,.035,new ge(1));M.rotation.z=-x*(.55+y*.24)}if(c==="aqua")for(const x of[-1,1])for(let y=0;y<3;y++){const M=_(u,x*(.21+y*.017),.105-y*.065,-.06,.165,.036,.02);M.rotation.z=x*(.6-y*.33)}if(c==="rose")for(let x=0;x<8;x++){const y=x*Math.PI/4;_(x%2?f:u,Math.cos(y)*.15,.155,Math.sin(y)*.15,.048,.06,.038,new ge(1))}if(c==="star"){const x=_(u,0,-.09,0,1,1,1,new Ce(.235,.012,6,32));x.rotation.x=1.2;for(let y=-2;y<=2;y++)_(f,.075*y,-.18-.03*(2-Math.abs(y)),-.07,.025,.06,.025,new ge(1))}if(n(o,a,1.24,0,.67),!e)return o;const d=e.register(o,i);return d.spirit=!0,(x,y,M,E,S,g=1)=>{const b=g*(innerWidth<620?.48:1.28);o.position.set(x.x+b*Math.cos(y)-2.15*Math.sin(y),x.y+.36+.09*Math.sin(M*2),x.z-b*Math.sin(y)-2.15*Math.cos(y)),E&&o.position.lerp(S,.22),u.emissiveIntensity=E?1.2+.4*Math.sin(M*7):.47,p.rotation[(l==null?void 0:l.id)==="moon"?"z":"y"]=M*.7,o.rotation.y=y-g*.22,v.forEach((U,w)=>U.rotation.z=(w?1:-1)*(.45+.53*Math.sin(M*6)))}}function d_({room:i,renderer:t,glow:e,sparks:n,keys:s,exit:r,still:o,ping:a}){const l=Ua(),c=pl[l.season],u=c[6],f=["☾","✦","◇","☀"];let h=Vu(Nn(),l.week);const m=Us(),_=jr(m)[0]||Object.keys(m.friends).find(st=>yn(st,m).unlocked),v=_?xe(_):V("引路萤火","Firefly"),p=new eo,d=new ul(-7,7,7,-7,.1,80);d.position.set(0,15,13),d.lookAt(0,0,0);const x=new Re;p.add(x,new no(16772863,5461126,2.1));const y=new Xs(16772305,2.2);y.position.set(-6,10,4),p.add(y);const M=n(p,360,10,6,u,.18),E=[V("从左往右 ","Left to right "),V("从右往左 ","Right to left "),V("先两端后中间 ","Outer pair first "),V("先中间后两端 ","Inner pair first ")],S=[[0,1,2,3],[3,2,1,0],[0,3,1,2],[1,2,0,3]][l.pattern],g=[];S.forEach((st,Ct)=>g[st]=l.order[Ct]);function b(st,Ct,ht,yt,B,$t=!1){const zt=new le(st,$t?new Te({color:Ct}):new Qe({color:Ct,flatShading:!0}));return x.add(zt),zt.position.set(ht,yt,B),zt}const U=(st,Ct,ht,yt,B,$t)=>b(new De(st,st*.91,Ct,12),$t,ht,yt,B);U(5.35,1.4,0,-.96,0,3421273);const w=U(5.2,.36,0,-.33,0,c[7]);U(5.12,.04,0,-.54,0,u);for(let st=0;st<3;st++){const Ct=b(new Ce(5.6+st*.55,.016,4,72),st===0?u:5462158,0,-1.15,0,!0);Ct.rotation.x=Math.PI/2}for(let st=0;st<26;st++){const Ct=st*2.4+l.angle,ht=4.7+st%4*.12,yt=ht*Math.sin(Ct),B=ht*Math.cos(Ct);st%4===0?(U(.08,.7,yt,.18,B,5519705),b(l.season===0?new wn(.5,1.35,6):new as(.49,0),u,yt,.83,B)):b(new ge(.16+st%3*.06),st%3?c[7]:u,yt,.04,B).scale.y=1+st%4*.5}const D=_?Jr(_,p,null,e,yn(_,m)):new Re;_||(p.add(D),e(D,16768902,1,0,1)),D.scale.setScalar(2.3),D.position.set(0,.8,1.35);const I=new Re;p.add(I);const R=new le(new Be(.19,14,10),new Te({color:16772546}));I.add(R),e(I,16760156,1.4,0,.94),I.position.set(0,.34,1.5);const G=document.createElement("div");G.id="voyage",i.append(G);const O=(st,Ct,ht,yt)=>{const B=document.createElement(Ct);return B.textContent=ht,yt&&(B.onclick=yt),st.append(B),B},k=O(G,"div","");k.className="vTop",O(k,"strong",V(c[0],c[1])+" · "+V("至 ","Until ")+l.end),O(k,"button",V("回馆","Exit"),r);const F=O(G,"div","");F.className="vInfo";const H=O(F,"strong",""),L=O(F,"div","");L.setAttribute("aria-live","polite");const $=O(F,"div",""),dt=O($,"button",v+" · "+V("引路","Guide"),St),ft=O($,"button","",()=>{const st=[4,5,6].find(Ct=>!h.petals.includes(Ct));st&&_t(st)}),bt=new Map;b(new Ke(1.25,.67,.85),12086321,0,.2,0);const et=b(new Ke(1.32,.18,.93),16767618,0,.61,0,!0);for(const st of[-.46,.46])b(new Ke(.11,.86,.98),16761187,st,.28,0);b(new Ke(.28,.31,.15),16765569,0,.35,.44,!0),b(new ge(.113),u,0,.35,.55,!0);for(let st=0;st<2;st++){const Ct=b(new Ce(1.16+st*.22,.022,4,48),u,0,-.11,0,!0);Ct.rotation.x=Math.PI/2}const at=[];let Tt=null,j=null,nt=0,Q=performance.now(),mt=0,X=!1;function J(st,Ct,ht,yt){const B=new K(Ct,.34,ht),$t=O(G,"button",yt,()=>_t(st));$t.className="vMark",$t.dataset.rune=st;const zt=b(new ge(st<4?.43:.24),st<4?16768420:u,Ct,.52,ht,!0);e(zt,u,1.5,0,.65),bt.set(st,{pos:B,b:$t,stone:zt})}for(let st=0;st<4;st++){const Ct=st*Math.PI/2+l.angle,ht=3.4*Math.cos(Ct),yt=3.4*Math.sin(Ct);U(.76,.4,ht,.02,yt,4340325),U(.64,.07,ht,.25,yt,u),J(l.layout[st],ht,yt,f[l.layout[st]]);const B=b(new Ke(1.65,.04,.085),u,ht*.58,-.085,yt*.58,!0);B.rotation.y=-Ct,at[l.layout[st]]=B;for(const $t of[-.32,.32]){const zt=b(new Ke(.32,.055,.28),9999799,ht*.58+$t*Math.cos(Ct),-.09,yt*.58+$t*Math.sin(Ct));zt.rotation.y=-Ct}}for(let st=0;st<3;st++){const Ct=(st+l.week%4+.5)*Math.PI/2+l.angle;J(st+4,3.35*Math.cos(Ct),3.35*Math.sin(Ct),c[8])}J("chest",0,0,"✧");function _t(st){X||(h.chest&&st<4&&nt&&(nt=0,wt()),j=st,Tt=bt.get(st).pos.clone())}function St(){if(!X){if(h.chest&&h.echo<5){nt=performance.now()+4e3,wt();return}h.chest||_t(h.lit===4?"chest":l.order[h.lit])}}function wt(st=""){const Ct=h.chest&&h.echo<5;w.material.color.setHex(Ct?5320819:c[7]),M.material.color.setHex(Ct?16761087:u),p.background=new Jt(Ct?2298946:664647);for(const[yt,{b:B,stone:$t}]of bt){B.hidden=yt==="chest"?h.lit!==4||h.chest:yt>=4?h.petals.includes(yt):h.echo===5,$t.visible=!B.hidden&&yt!=="chest";const zt=typeof yt=="number"&&yt<4&&!h.chest&&l.order.slice(0,h.lit).includes(yt);yt<4&&at[yt].material.color.setHex((Ct?l.echo.slice(0,h.echo).includes(yt):zt||h.chest)?16771729:3222614),B.classList.toggle("lit",zt),B.disabled=zt||X}et.rotation.x=h.chest?-1:0,et.position.y=h.chest?.93:.61,dt.hidden=h.echo===5,dt.textContent=Ct?V("重看星序","Reveal code"):v+" · "+V("引路","Guide"),ft.textContent=c[8]+" "+h.petals.length+"/3 · "+xe(c[2]),ft.disabled=h.petals.length===3;const ht=Ct?l.echo:g;H.textContent=h.echo===5?V("秘境通过 · ","Vault cleared · ")+V(c[4],c[5]):Ct?V("回声秘境 ","Echo vault ")+h.echo+"/5　"+ht.map((yt,B)=>nt>performance.now()||B<h.echo?f[yt]:"·").join(" "):h.lit===4?V("✧ 打开中央宝箱","✧ Open the chest"):E[l.pattern]+ht.map(yt=>f[yt]).join(" "),L.textContent=st||(Ct?V("记住星序后依次点亮，解锁限定外观。","Repeat the code to unlock a look."):h.echo===5?V("在伙伴收藏册换装。","Equip in Collections → Friends."):V("按线索点石碑，收集三枚季节印记。","Tap runes in order. Gather 3 seasonal seals."))}function ct(st){const Ct=Zn(yt=>h_(yt,l.week,st));if(!Ct){wt(V("进度已变化，请返回重进或检查存储。","Reopen the island or check storage."));return}h=Ct.voyage;let ht="";st==="chest"?(nt=performance.now()+4800,ht="✦ "+V(...ri["beacon"+l.season])+V(" +20 月币 · 记住星序！"," +20 coins · Memorize!")):st>=4?ht=h.petals.length===3?xe(c[2])+V(" 已入住！ +3 星砂"," joined! +3 dust"):V("季节印记 +1","Seasonal seal +1"):h.echo===5?ht=V("外观已解锁 · 35 月币","Look unlocked · 35 coins"):(h.chest?h.echo:h.lit)===0&&(ht=V("顺序不对，重新开始。","Wrong rune. Start again.")),a(ht?520:760),wt(ht)}function Dt(){const st=innerWidth>innerHeight*1.4,Ct=Math.min(innerWidth*(st?.6:.96),innerHeight-(st?40:212)),ht=Math.max(7,Ct/10.7),yt=st?innerWidth*.32:innerWidth*.5,B=st?innerHeight*.52:(innerHeight-60)*.5;d.left=-yt/ht,d.right=(innerWidth-yt)/ht,d.top=B/ht,d.bottom=-(innerHeight-B)/ht,d.updateProjectionMatrix(),d.updateMatrixWorld();for(const{pos:$t,b:zt}of bt.values()){const qt=$t.clone().project(d);zt.style.left=(qt.x+1)*50+"%",zt.style.top=(1-qt.y)*50+"%"}}Dt(),h.chest&&h.echo<5&&(nt=performance.now()+4e3),wt(),window.addEventListener("resize",Dt);const Et=new hl,Lt=new _n(new K(0,1,0),-.34);return{start(){},move(){},finish(){},tap(st){Et.setFromCamera(new Bt(st.clientX/innerWidth*2-1,1-st.clientY/innerHeight*2),d);const Ct=Et.ray.intersectPlane(Lt,new K);Ct&&Math.hypot(Ct.x,Ct.z)<5&&(j=null,Tt=Ct)},frame(st){const Ct=Math.max(0,Math.min(.08,(st-Q)/1e3));Q=st,st>mt&&(mt=st+1500,!X&&Ua().week!==l.week&&(X=!0,nt=0,Tt=null,wt(V("新岛已开放，请回馆重新出发。","A new island awaits. Exit and re-enter.")),dt.disabled=ft.disabled=!0)),nt&&st>=nt&&(nt=0,h.echo<5&&wt());const ht=Number(s.has("KeyD"))-Number(s.has("KeyA")),yt=Number(s.has("KeyS"))-Number(s.has("KeyW"));if((ht||yt)&&(Tt=null,I.position.x+=ht*Ct*4,I.position.z+=yt*Ct*4,I.position.clampLength(0,5),I.position.y=.34),Tt){const B=I.position.distanceTo(Tt);I.position.lerp(Tt,o||B<.04?1:Math.min(1,Ct*7/B)),I.position.distanceTo(Tt)<.04&&(Tt=null,j!==null&&ct(j),j=null)}if(D.position.lerp(I.position.clone().add(new K(.58,.53+Math.sin(o?0:st*.003)*.11,.3)),o?1:.13),!o){M.rotation.y+=Ct*.03;for(const{stone:B}of bt.values())B.rotation.y+=Ct}t.render(p,d)},dispose(){window.removeEventListener("resize",Dt),G.remove(),p.traverse(st=>{var Ct,ht;(Ct=st.geometry)==null||Ct.dispose(),(ht=st.material)==null||ht.dispose()})}}}const Wu=[["#48dbff","潮汐来信","海浪","Waves"],["#63f6bc","林间秘语","森林","Forest"],["#c4a1ff","失重漫游","飞翔","Flight"],["#909cff","午夜迷宫","迷路","Getting lost"],["#ff9dbb","旧日放映厅","家人","Family"],["#ffcc72","奇遇手记","沙漠","Desert"],["#ffa7d0","樱雨回廊","樱花","Cherry blossoms"],["#a3eaff","雪灯夜话","雪村","Snow village"],["#64dcff","守灯人的海","灯塔","Lighthouse"],["#ff995f","风的信笺","风车","Windmill"]],$r=["tank","clock","spring","summer","fall","winter"],Ss={plume0:["霜羽","Frost plume"],plume1:["花羽","Bloom plume"],plume2:["海羽","Tide plume"],plume3:["枫羽","Maple plume"],aqua:["潮光羽","Tide wings"],rose:["绯樱冠","Petal crown"],star:["星环斗篷","Orbit mantle"]};function p_(i){!i.id||i.id==="SKY"||Zn(t=>{const e=t.album??(t.album={}),n=e.seen??(e.seen=[]);return n.includes(i.id)?!1:(n.push(i.id),!0)})}function Fa(i,t,e){var m,_;const n=i.album||{},s=Object.keys(e.friends).map(v=>yn(v,e)),r=new Set([...n.seen||[],...Object.keys(i.claims||{}).map(v=>v.split(".")[0]),...s.flatMap(v=>v.memories.map(p=>p.id)),...t.filter(v=>v.adventure).map(v=>v.id)]),o=i.plots[0].flatMap(v=>(v==null?void 0:v.room)||[]).filter(Boolean),a=$r.filter(v=>{var p,d,x,y,M;return((p=i.life)==null?void 0:p.stock[v])>0||o.some(E=>E.id===v)||((d=i.keepsakes)==null?void 0:d.includes(v))||((y=(x=i.life)==null?void 0:x.festivals)==null?void 0:y.some(E=>E.startsWith(v)))||v==="clock"&&((M=i.week)==null?void 0:M.paid.includes(6))}),l=t.filter(v=>r.has(v.id)),c=new Set(l.map(v=>v.hue)),u=Wu.filter(([v])=>c.has(v)).length,f=s.reduce((v,p)=>v+p.score,0),h=[["first","点灯人","Lamplighter","探索梦境","Explore dreams",l.length,1],["sea","逐浪者","Wave rider","探索不同主题","Explore themes",u,3,"aqua"],["week","月湾居民","Bay resident","领取七日成长奖励","Claim journey rewards",((m=i.week)==null?void 0:m.paid.length)||0,7,"orrery"],["friends","知心旅伴","Kindred soul","累计伙伴好感","Earn hearts",f,15,"rose"],["tales","藏星人","Star keeper","解锁小岛奇遇","Discover island tales",i.events.length,3,"tree"],["rare","寻宝家","Treasure hunter","集齐不同珍藏","Collect rare items",a.length,3,"star"],["worlds","梦境绘图师","Dream cartographer","探索不同主题","Explore themes",u,10],["evolve","星契导师","Spirit mentor","进化伙伴","Evolve spirits",s.filter(v=>v.form).length,3],["library","百梦馆长","Grand archivist","探索不同梦瓶","Explore bottles",l.length,100],["master","星灵守护者","Spirit guardian","培养大师伙伴","Master spirits",s.filter(v=>v.master).length,3],["seasons","四季拾光者","Season collector","集齐四季灯","Collect seasonal lamps",a.filter(v=>$r.indexOf(v)>1).length,4],["month","守夜人","Night watch","累计签到","Check in",((_=i.week)==null?void 0:_.count)||0,30]];return{a:n,friends:s,visited:r,found:a,tasks:h,n:u}}function m_(i,t,e,n){const s=Fa(i,t,e).tasks.find(a=>a[0]===n);if(!s||s[5]<s[6])return!1;const r=i.album??(i.album={}),o=r.paid??(r.paid=[]);return o.includes(n)?!1:(o.push(n),r.title=n,ri[s[7]]&&(oi(i,Date.now()),Sn(i,s[7],1)),!0)}function g_(i,t,e){const n=(a,l,c,u)=>{const f=document.createElement(l);return f.textContent=c,u&&(f.onclick=u),a.append(f),f},s=n(i,"button","",o);s.id="albumOpen";function r(){try{const{a,tasks:l}=Fa(Nn(),t,Us()),c=l.find(f=>f[0]===a.title),u=l.filter(f=>{var h;return f[5]>=f[6]&&!((h=a.paid)!=null&&h.includes(f[0]))}).length;s.textContent=(c?"✧ "+V(c[1],c[2])+" · ":"")+V("成就与图鉴","Collections")+(u?"  ✦ "+u:"")}catch{s.hidden=!0}}r();function o(){const a=n(document.body,"dialog","");a.id="album",a.ariaLabel=V("成就与图鉴","Collections");const l=n(a,"div","");l.className="albumTop";const c=n(l,"strong","");n(l,"button","×",()=>a.close()).ariaLabel=V("关闭","Close");const u=n(a,"div","");u.className="albumTabs";const f=n(a,"small","");f.setAttribute("role","status");const h=n(a,"div","");h.className="albumGrid";let m=0;const _=[V("成就","Awards"),V("梦境","Dreams"),V("伙伴","Friends"),V("珍藏","Rare")].map((p,d)=>n(u,"button",p,()=>{m=d,v(),h.scrollTop=0}));function v(p=""){var R,G,O,k;const d=h.scrollTop,x=Us(),y=Nn(),{tasks:M,visited:E,found:S,friends:g,a:b,n:U}=Fa(y,t,x),w=b.paid||[],D=(F,H)=>{const L=n(h,"div","");return n(L,"strong",F),n(L,"small",H),L};function I(F,H){const L=Zn(F);r(),v(L?H:V("未保存，请重试","Could not save. Try again."))}if(_.forEach((F,H)=>F.setAttribute("aria-pressed",String(m===H))),h.replaceChildren(),c.textContent=[V("终身成就","Lifetime awards")+" · "+w.length+"/"+M.length,V("梦境图鉴","Dream atlas")+" · "+U+"/10",V("伙伴收藏册","Companions")+" · "+g.length,V("珍藏","Rare finds")+" · "+(S.length+(((R=y.beacons)==null?void 0:R.length)||0)+(((G=b.plumes)==null?void 0:G.length)||0)+(((O=y.visitors)==null?void 0:O.length)||0))+"/18"][m],f.textContent=p||[V("领奖后自动佩戴称号，可随时更换。","Claim a title to wear it. Switch anytime."),V("进入梦瓶点亮主题，试飞不计入。","Visit a personal dream to light its theme."),V("在梦里交谈结识伙伴。外观会随伙伴登岛、入梦。","Meet friends in dreams. Looks travel with them."),V("已获得的物品放置或出售后仍会留在图鉴。","Placed or sold items stay in your collection.")][m],m===0){const F=H=>w.includes(H[0])?2:H[5]>=H[6]?0:1;for(const[H,L,$,dt,ft,bt,et,at]of M.sort((Tt,j)=>F(Tt)-F(j))){const Tt=Ss[at]?V("外观 · ","Look · ")+V(...Ss[at]):at?V("家具 · ","Decor · ")+V(...ri[at]):"",j=D("✧ "+V(L,$),V(dt,ft)+"  "+Math.min(bt,et)+"/"+et),nt=n(j,"progress","");nt.max=et,nt.value=bt,Tt&&n(j,"small",Tt);const Q=w.includes(H);if(Q||bt>=et){const mt=n(j,"button",b.title===H?V("佩戴中","Wearing"):Q?V("佩戴","Wear"):V("领取","Claim"),()=>I(X=>{var J;return Q?(J=X.album)!=null&&J.paid.includes(H)?(X.album.title=H,!0):!1:m_(X,t,x,H)},V("已佩戴 · ","Wearing · ")+V(L,$)+(at&&!Q?Ss[at]?V(" · 在伙伴页换装"," · Dress up in Friends"):V(" · 进屋摆放家具"," · Place inside a house"):"")));mt.disabled=b.title===H,mt.dataset.award=H}}}else if(m===1){const F=new Map;t.forEach((H,L)=>{F.has(H.hue)||F.set(H.hue,[]),F.get(H.hue).push(L)});for(const[H,L,$,dt]of Wu){const ft=F.get(H)||[],bt=ft.filter(at=>E.has(t[at].id)).length,et=D((bt?"✦ ":"◇ ")+xe(L),ft.length?V("已探索 ","Visited ")+bt+"/"+ft.length:V("线索 · ","Hint · ")+V($,dt));if(et.style.borderLeftColor=H,ft.length){let at=ft.find(nt=>!E.has(t[nt].id))??ft[0];const Tt=()=>E.has(t[at].id)?V("重温","Replay"):V("探索","Explore");if(ft.length>1){const nt=n(et,"select","");nt.ariaLabel=xe(L);for(const Q of ft){const mt=t[Q];n(nt,"option",(E.has(mt.id)?"✦ ":"◇ ")+mt.date+" · "+mt.symbols).value=Q}nt.value=at,nt.onchange=()=>{at=Number(nt.value),j.textContent=Tt()}}else n(et,"small",t[at].date+" · "+t[at].symbols);const j=n(et,"button",Tt(),()=>{a.close(),e(at)})}}}else if(m===2){const F=M.filter(H=>w.includes(H[0])&&Ss[H[7]]).map(H=>H[7]);F.push(...(b.plumes||[]).map(H=>"plume"+H));for(const H of g){const L=D(xe(H.id)+(jr(x).includes(H.id)?V(" · 在队"," · Team"):""),"♥ "+H.score+" · "+H.memories.length+V(" 场梦"," dreams")+" · "+xe(H.nature));if(n(L,"small",H.form?xe(H.form.name):H.unlocked?V("已结契","Bonded"):V("2 场梦和 5 ♥ 后可组队","Team up at 2 dreams and 5 ♥")),F.length)for(const $ of["",...F]){const dt=n(L,"button",$?V(...Ss[$]):V("原貌","Original"),()=>I(ft=>{var et;const bt=(et=ft.album).skins??(et.skins={});return bt[H.id]=$,!0},V("换装成功，下次见面生效","Equipped for your next meeting")));dt.disabled=(((k=b.skins)==null?void 0:k[H.id])||"")===$,dt.dataset.skin=$}}for(const H of["白狐狸","白鹿","猫头鹰","鲸鱼","兔子"])x.friends[H]||D("◇ "+xe(H),V("试着梦见它，再和它说说话。","Dream of this friend and say hello."))}else{pl.forEach((F,H)=>{var ft,bt,et;const L=[(ft=y.visitors)==null?void 0:ft.includes(F[2]),(bt=y.beacons)==null?void 0:bt.includes(H),(et=b.plumes)==null?void 0:et.includes(H)],$=[xe(F[2]),V(...ri["beacon"+H]),V(F[4],F[5])],dt=D(F[8]+" "+V(F[0],F[1])+" · "+L.filter(Boolean).length+"/3",V("每周探险 · 印记 / 宝箱 / 秘境","Weekly · Seals / Chest / Vault"));$.forEach((at,Tt)=>n(dt,"small",(L[Tt]?"✦ ":"◇ ")+at))});for(const F of $r)D((S.includes(F)?"✦ ":"◇ ")+cn(F),S.includes(F)?V("已收藏","Collected"):$r.indexOf(F)<2?V("在小岛「生活」制作","Craft in Island Life"):V("在对应季节的活动中兑换","Redeem at the seasonal festival"))}h.scrollTop=d}v(),a.onclose=()=>a.remove(),a.showModal()}return r}const Oa=[{wood:2},{dew:2},{dust:2},{wood:3,dew:2},{fish:2},{ore:3},{coin:30}],Xu=[{coin:8},{wood:3},{dust:3},{dew:4},{coin:15},{wood:4,dust:2},{clock:1,coin:50}],Ln=[["窗边的信","Window Letter","用建房礼包建一间小屋，再邀我入住吧。","Build a lodge with your kit and invite me in.","home"],["瓶中寻星","Starlight","点梦瓶进入自己的梦，跟着光收集一枚碎片。没有梦瓶就先记梦吧。","Enter your own bottle and follow the light to a fragment. Write a dream first if needed.","dream"],["月湾采集","Gather","在「生活」钓鱼或采矿，成功两次就好。","Catch fish or mine twice in Life.","gather"],["新岸线","New shores","攒齐 4 星木、2 月露、2 星砂，和我扩建小岛。","Gather 4 wood, 2 dew and 2 dust to grow our island.","expand"],["花间访客","Garden Visitor","种花浇水，花开后别急着收，留在岛上等我带来萤火虫。","Water a flower. Leave it in bloom and stay on the island until I visit.","plant"],["小小心愿","Make a wish","去「生活」看看伙伴的心愿，送出一份礼物。","Visit Wishes in Life and give a friend a gift.","wish"],["月湾合奏","Moon Bay Duet","在两场梦中与另一位伙伴攒够 5 ♥。放一件装饰，留在岛上等两位居民相聚。","Earn 5 ♥ with another friend across two dreams. Place decor and stay for two residents to meet.","decor"]];function Ns(i,t=Date.now()){var l;const e=i.week||{count:0,paid:[]},n=[0,1,2].map(c=>i.events.some(u=>u.which===c)),s=i.gathers||0,r=[n[0],Object.keys(i.claims||{}).some(c=>c.includes(".piece")),s>=2,!!i.level,n[1],Object.values(((l=i.life)==null?void 0:l.thanks)||{}).some(Boolean),n[2]],o=r.map((c,u)=>u<e.count&&c&&!e.paid.includes(u)),a=wi(t).serial;return{w:e,today:a,can:e.last==null||a>e.last,done:r,ready:o,n:s}}function __(i,t,e=Date.now()){const{w:n,today:s,can:r,ready:o}=Ns(i,e);let a;if(t===-1){if(!r)return;a=Oa[n.count%7],n.count++,n.last=s}else{if(!Number.isInteger(t)||!o[t])return;n.paid.push(t),a=Xu[t]}i.week=n,oi(i,e);for(const[l,c]of Object.entries(a))Sn(i,l,c);return a}const Tr=i=>Object.entries(i).map(([t,e])=>cn(t)+" ×"+e).join(" · ");function qu(i,t){return!i.starter&&[0,4,5,6].includes(t)?V("先领一位伙伴，带它登岛吧。","Adopt a companion and visit the island together."):V(Ln[t][2],Ln[t][3])}function x_(i){var a;if(!((a=i.starter)!=null&&a.paid))return"";const{w:t,ready:e,can:n,done:s}=Ns(i),r=Ln.findIndex((l,c)=>c<t.count&&!s[c]),o=e.some(Boolean)?V("礼物准备好啦，点领奖吧！","Your gift is ready. Tap Claim!"):r>=0?qu(i,r):n?V("今天的签到礼物还在等你！","Your check-in gift is waiting!"):"";return o?xe(i.starter.name)+" · "+o:""}function Yu(i,t,e=()=>{}){const n=document.createElement("button");n.className="weekBtn",i.prepend(n);function s(r){var a;const o=Ns(r);if(n.textContent=o.can?V("✦ 签到","✦ Check in"):o.ready.some(Boolean)?V("✦ 领奖","✦ Claim"):V("七日成长","Journey"),i.tagName==="SECTION"&&((a=r.starter)!=null&&a.name)){const l=Ln.findIndex((c,u)=>u<o.w.count&&!o.done[u]);n.textContent=xe(r.starter.name)+" · "+(!o.can&&!o.ready.some(Boolean)&&l>=0?V(Ln[l][0],Ln[l][1])+" ›":n.textContent)}}try{s(Nn())}catch{n.hidden=!0}return n.onclick=()=>{const r=document.createElement("dialog");r.id="weekBook",r.setAttribute("aria-label",V("七日成长","Seven-day journey")),document.body.append(r);const o=setInterval(()=>{var c;r.open&&Ns(Nn()).can&&((c=r.querySelector("#dailyCheck"))!=null&&c.disabled)&&l()},3e4);r.onclose=()=>{clearInterval(o),r.remove()};const a=(c,u,f,h)=>{const m=document.createElement(u);return m.textContent=f,c.append(m),h&&(m.onclick=h),m};function l(c=""){var g,b;const u=Nn(),{w:f,can:h,done:m,ready:_,n:v}=Ns(u);s(u),r.replaceChildren(),r.scrollTop=0;const p=a(r,"header","");a(p,"strong",V("七日成长","Seven-day journey")+" · "+Math.min(7,f.count)+"/7"),a(p,"button","×",()=>r.close()).ariaLabel=V("关闭","Close"),a(r,"small",c||V("每天签到解锁一项，漏签不重置。每签到七次循环发奖。","Check in to unlock a step. Missed days won’t reset progress. Gifts repeat every 7 visits.")).setAttribute("role","status");function x(U){let w;const D=Zn(I=>!!(w=__(I,U)));D&&e(D),l(D?"✦ +"+Tr(w):D===!1?V("存储空间不足","Check storage"):V("进度已更新","Progress updated"))}const y=a(r,"button",h?V("今日签到 · ","Check in · ")+Tr(Oa[f.count%7]):V("✓ 已签到 · 明日 ","✓ Checked in · Next ")+Tr(Oa[f.count%7]),()=>x(-1));y.disabled=!h,y.id="dailyCheck";const M=_.indexOf(!0)>=0?_.indexOf(!0):Ln.findIndex((U,w)=>!f.paid.includes(w)&&!m[w]&&w<f.count),E=((g=u.starter)==null?void 0:g.name)||Object.keys(((b=u.life)==null?void 0:b.jobs)||{})[0],S=a(r,"p",(E?xe(E):V("守梦人","Dream keeper"))+" · "+(M<0?f.paid.length===7?V("七段旅程都完成了！明天再一起看海吧。","All seven complete! Meet me by the sea tomorrow."):V("明天再来找我吧。","See you tomorrow."):_[M]?V("做到了！快收下礼物吧。","You did it! Claim your gift."):qu(u,M)));h&&M<0&&f.count<7&&(S.textContent=(E?xe(E):V("守梦人","Dream keeper"))+" · "+V("签到后和我一起出发吧！","Check in and join me!")),Ln.forEach(([U,w,,,D],I)=>{const R=a(r,"div",""),G=a(R,"div",I+1+" · "+V(U,w)+(I===2?" "+Math.min(v,2)+"/2":""));a(G,"small",Tr(Xu[I]));const O=f.paid.includes(I),k=I>=f.count,F=a(R,"button",O?"✓":k?V("未解锁","Locked"):_[I]?V("领取","Claim"):V("前往","Go"),()=>{if(_[I])return x(I);r.close(),t(D,V(Ln[I][2],Ln[I][3]))});F.disabled=O||k,F.dataset.day=I+1,I===M&&(R.className="current")})}l(),r.showModal()},s}const Ku=["白狐狸","白鹿","猫头鹰"];function Bc(){var i;try{return(i=Nn().starter)==null?void 0:i.name}catch{return null}}function v_(i,t){return i.starter||!Ku.includes(t)?!1:(i.starter={name:t},i.bag[1]+=2,!0)}function Or(i){return!i.starter||i.starter.paid?-1:i.events.some(t=>t.which===0)?2:i.plots[0].some(Boolean)?1:0}function M_(i,t){return Or(i)!==t?!1:t===0?(i.starter.kitUsed||(bs.cottage[3].forEach((e,n)=>i.bag[n]+=e),i.starter.kitUsed=!0),Ho(i,0,0,"cottage")):t===1?Wc(i,0,[i.starter.name]):t!==2?!1:(i.starter.paid=!0,oi(i,Date.now()).stock.coin+=20,i.bag[2]+=3,!0)}function S_(i,t){var e;return[(e=t.starter)!=null&&e.kitUsed?V("重新放置松果屋","Restore lodge"):V("✦ 1/3  用礼包建松果屋","✦ 1/3  Build free lodge"),V("✦ 2/3  邀伙伴入住，找彩蛋","✦ 2/3  Welcome your friend"),V("✦ 3/3  拆信领 20 月币和 3 星砂","✦ 3/3  Read letter · +20 coins +3 dust")][i]}const zc="bublaxy:museum-tour:v1";function y_(i,t,e){const n=document.createElement("div");n.id="tourBar";const s=document.createElement("button");s.id="tourOpen",s.textContent=V("✧ 导览","✧ Guide");const r=document.createElement("div");r.id="tourCard",r.hidden=!0,r.innerHTML='<strong></strong><p aria-live="polite"></p><div><button id="tourSkip"></button><button id="tourGo"></button><button id="tourNext"></button></div>',n.append(t,s,r),i.append(n);const o=[[V("瓶中的梦","Dreams in bottles"),e?V("拖动环顾，轻点发光的梦瓶走近它，再点一次重温梦境。","Drag to look around. Tap a glowing bottle to approach, then tap again to enter."):V("记下一场梦，它就会变成发光的梦瓶。点梦瓶可以回到梦里。","Write a dream to light your first bottle. Tap it to return to that world."),e?V("找梦瓶","Find bottle"):V("记梦","Write"),()=>i.querySelector("#focusDream").click()],[V("伙伴家园 · 梦境小岛","Companion island"),V("从「伙伴家园」登岛，在「生活」里钓鱼、做饭。在两场梦里结识同一位伙伴，攒够 5 ♥ 就能邀它入住。","Open Spirit haven to visit your island. Tap Life to fish or cook. Meet a friend in two dreams and earn 5 ♥ to have them move in."),V("去小岛","Visit"),()=>t.click()],[V("隐藏彩蛋 · 窗边的信","Secret · Window Letter"),V("在岛上建一间小屋，等伙伴回来休息。打开「奇遇」还能找到另外两条线索。","Build a cottage and wait for a resident to rest. Open Tales for two more clues."),V("看奇遇","Tales"),()=>{var M;t.click(),(M=i.querySelector('[data-action="tab3"]'))==null||M.click()}]],a=Us(),l=Ku.filter(M=>!yn(M,a).unlocked),c=document.createElement("div");c.id="starterChoices",r.querySelector("p").after(c);let u=l[0];function f(M){u=M,Array.from(c.children).forEach((E,S)=>E.setAttribute("aria-pressed",String(l[S]===M)))}for(const M of l){const E=document.createElement("button");E.textContent=xe(M),E.onclick=()=>f(M),c.append(E)}f(u);const h=()=>u&&!Bc();function m(){s.textContent=h()&&r.hidden?V("✦ 领伙伴","✦ Adopt"):V("✧ 导览","✧ Guide")}m();let _=0;const v=r.querySelector("#tourSkip"),p=r.querySelector("#tourNext"),d=r.querySelector("#tourGo");function x(){if(!r.hidden){r.hidden=!0,m(),s.setAttribute("aria-expanded","false");try{localStorage.setItem(zc,"1")}catch{}}}function y(M){_=M;const[E,S,g]=o[M];r.hidden=!1,m(),s.setAttribute("aria-expanded","true"),r.querySelector("strong").textContent="✦ "+(M+1)+" / 3　"+E,r.querySelector("p").textContent=S,v.textContent=M?V("上一步","Back"):V("跳过","Skip"),d.textContent=g,p.textContent=M===2?V("完成","Done"):V("下一步","Next"),c.hidden=!!M||!h(),c.hidden||(r.querySelector("strong").textContent=V("✦ 选择你的第一位伙伴","✦ Choose a companion"),r.querySelector("p").textContent=V("限选一只，陪你登岛。赠松果屋礼包和 2 月露。","Pick one for your island. Includes a free lodge kit and 2 dew."),d.textContent=V("领取并登岛","Adopt & visit")),r.scrollTop=0}return s.onclick=()=>r.hidden?y(0):x(),v.onclick=()=>_?y(_-1):x(),p.onclick=()=>_===2?x():y(_+1),d.onclick=()=>{if(!c.hidden){if(!Zn(S=>v_(S,u))&&!Bc()){r.querySelector("p").textContent=V("无法保存，请检查浏览器存储空间。","Check storage and try again.");return}x(),t.click();return}const M=o[_][3];x(),M()},{close:x,invite(){return h()?(y(0),!0):!1},start(){try{if(localStorage.getItem(zc))return}catch{}y(0)}}}const Ar=i=>Object.entries(i).map(([t,e])=>cn(t)+" ×"+e).join(" · "),kc=i=>i==="fish"?V("渔夫","Fisher"):i==="ore"?V("矿工","Miner"):V("伐木工","Woodcutter"),b_=[["采集","Gather"],["厨房","Cook"],["制作","Craft"],["商店","Shop"],["心愿","Wishes"],["日历","Events"]],E_={fish:["钓到鱼","Catch a fish"],ore:["开采星矿","Mine ore"],cook:["烹饪一次","Cook a meal"],craft:["制作家具","Craft furniture"],sell:["卖出物品","Sell an item"]};function w_({ui:i,garden:t,world:e,names:n,ping:s,reset:r,still:o,note:a}){const l=document.createElement("dialog");l.id="islandLife",document.body.append(l);function c(j,nt,Q,mt){const X=document.createElement(nt);return mt&&(X.className=mt),X.textContent=Q,j.append(X),X}function u(j,nt,Q,mt,X=!1){const J=c(j,"button",Q);return J.dataset.life=nt,J.disabled=X,J.onclick=mt,J}const f=u(i.querySelector("#islandTools"),"open",V("生活","Life"),()=>G(0)),h=c(l,"div","","lifeHead");c(h,"strong",V("月湾 · 岛上生活","Moon Bay · Island Life")),u(h,"close","×",()=>l.close()).ariaLabel=V("关闭","Close");const m=c(l,"div","","wallet"),_=c(l,"nav",""),v=b_.map((j,nt)=>u(_,"tab"+nt,V(...j),()=>G(nt))),p=c(l,"div","","lifeContent"),d=c(l,"div","","lifeStatus");d.setAttribute("role","status");let x,y=0,M,E,S="",g=0,b,U=0;const w=performance.now(),D=V("保存失败，请检查浏览器存储空间","Check browser storage to save"),I=j=>Ei(x,j);function R(j){let nt=[];const Q=Zn(mt=>(nt=u_(mt,n,j),!0));if(!Q){f.disabled=!0,a.textContent=D;return}x=Q,b=x.life.day,E=b.serial,g=Math.min(...n.map(mt=>x.life.jobs[mt].since+9e4)),nt.length&&(S=nt.map(mt=>xe(mt.who)+" +"+Ar({[mt.id]:mt.n})).join(" · "),l.open||(a.textContent=S))}R(Date.now());function G(j){x&&(r(),clearTimeout(M),y=j,l.open||(R(Date.now()),l.showModal()),$(),d.textContent=S||V("所有物品自动保存在此浏览器","Items are saved in this browser."),S="",p.scrollTop=0)}l.onclose=()=>{var j;clearTimeout(M),x&&((j=t.refresh)==null||j.call(t,Nn())),r()};function O(j,nt){clearTimeout(M);let Q;const mt=Zn(J=>(Q=f_(J,j,nt,n),!!Q));if(!mt){d.textContent=mt===!1?D:V("材料不足或奖励已领取","Missing supplies or already claimed");return}x=mt,b=x.life.day,E=b.serial,s(830);const X=p.scrollTop;$(),p.scrollTop=X,d.textContent=j==="eat"?V("下一轮采集加成 ×","Extra yield for ")+x.life.boost+V(" 次"," gathers"):(j==="wish"?xe(nt)+V("很开心！ "," is delighted! "):"")+"✦ +"+Ar(Q)}const k=j=>c(p,"p",j);function F(j,nt){const Q=c(p,"div","","lifeRow"),mt=c(Q,"div","");return c(mt,"strong",j),c(mt,"small",nt),Q}function H(){const j=c(p,"div","","activityScene");j.innerHTML='<svg viewBox="0 0 340 124" aria-hidden="true"><circle cx="84" cy="38" r="21" fill="#ffe6b5"/><path d="M0 75L54 42L104 72L193 19L248 59L309 25L340 57V124H0Z" fill="#475982"/><path d="M0 71Q93 59 195 71T340 74V124H0Z" fill="#206888"/><path d="M0 101L39 68L71 65L130 87L76 89L66 124H0Z" fill="#3e928e"/><path d="M204 124L260 46L280 72L310 48L340 91V124Z" fill="#332d5a"/><path d="M258 95L247 67L254 56L269 83L281 61L287 81L273 98Z" fill="#8fe7fa"/><path d="M88 83H159M114 84V100M146 84V98" stroke="#e5a76d" stroke-width="6"/><path d="M35 110H55M126 117H185M175 90H213M66 78H98" stroke="#9ee9eb" stroke-width="2"/><g class="bobber"><path d="M128 78L171 44L189 96" fill="none" stroke="#ffdaa1" stroke-width="2"/><circle cx="189" cy="96" r="5" fill="#ff9868"/></g></svg>';const nt=c(p,"div","","lifeActions"),Q=u(nt,"fish",V("抛竿","Cast line"),()=>{mt.disabled=!0,Q.disabled=!0,j.classList.add("cast"),d.textContent=V("等待浮漂下沉…","Wait for the float to dip…"),M=setTimeout(()=>{s(670),Q.disabled=!1,j.classList.add("bite"),Q.textContent=V("收竿！","Reel in!"),d.textContent=V("上钩了，快收竿！","A bite! Reel it in."),Q.onclick=()=>O("catch","fish"),M=setTimeout(()=>{$(),d.textContent=V("鱼游走了，再试一次吧","It got away. Try again.")},o?12e3:4600)},900+Math.random()*1500)}),mt=u(nt,"mine",V("采矿","Mine"),()=>{nt.replaceChildren(),j.remove();const X=c(p,"div","","oreGrid");p.prepend(X);let J=0,_t=-1;function St(){let wt=(_t+1+Math.floor(Math.random()*8))%9;_t<0&&(wt=Math.floor(Math.random()*9)),_t=wt,X.replaceChildren(),d.textContent=V("点击发光的晶簇","Tap the glowing crystal")+" · "+J+"/3";for(let ct=0;ct<9;ct++){const Dt=u(X,ct===wt?"vein":"rock",ct===wt?"✦":"◆",()=>{if(ct!==wt){d.textContent=V("这是岩石，找亮起的星星","Look for the bright star.");return}s(430+J*118),++J===3?O("catch","ore"):St()});Dt.ariaLabel=ct===wt?V("晶簇","Crystal"):V("岩石","Rock")}}St()});k(V("钓鱼等浮漂下沉再收竿。采矿连续点亮三颗星。","Reel in when the float dips. Strike three glowing crystals to mine.")),n.length&&k(n.map(X=>xe(X)+" · "+kc(Is(X,E))).join(" / ")),x.life.boost&&k(V("料理加成剩余 ","Meal bonus left: ")+x.life.boost)}function L(){m.replaceChildren();for(const j of["coin","fish","ore","wood","dew","dust"])c(m,"span",cn(j)+" "+I(j))}function $(){if(clearTimeout(M),p.replaceChildren(),L(),v.forEach((j,nt)=>j.setAttribute("aria-pressed",String(nt===y))),y===0)return H();if(y===1||y===2){k(y===1?V("吃下料理可让每次采集多得一份，效果不能叠加。","Eat for +1 per gather. Finish one meal bonus before the next."):V("进屋选择空位摆放。收起时家具会退回背包。","Choose an empty spot inside a home. Removed pieces return to your bag."));for(const[j,nt]of Object.entries(Ia)){if(y===1!==["stew","grill"].includes(j))continue;const Q=F(cn(j)+" ×"+I(j),Ar(nt));u(Q,j,V("制作","Make"),()=>O("make",j),!Na(x,nt)),y===1&&u(Q,"eat"+j,V("吃","Eat")+" ×"+(j==="stew"?3:5),()=>O("eat",j),!I(j)||!!x.life.boost)}if(y===1&&x.life.boost&&k(V("加成剩余 ","Boost left: ")+x.life.boost),y===2)for(const[j]of Object.entries(qn))!qn[j][2]&&!qn[j][3]&&j!=="coin"&&I(j)&&k(cn(j)+" ×"+I(j))}else if(y===3){k(V("价格单位为月币，每次交易一件。","Prices in coins. Trade one item at a time."));for(const[j,[,,nt,Q]]of Object.entries(qn)){if(!Q)continue;const mt=F(cn(j)+" ×"+I(j),"");nt&&u(mt,"buy"+j,V("买 ","Buy ")+nt,()=>O("buy",j),I("coin")<nt),u(mt,"sell"+j,V("卖 ","Sell ")+Q,()=>O("sell",j),!I(j))}}else if(y===4){n.length?k(V("每 90 秒工作一次，离线最多积累 6 轮。渔夫和矿工帮你额外采集一份。每实现 3 个心愿，产量 +1，最高 3。","Residents work every 90 s, up to 6 rounds away. Fishers and miners add one to matching gathers. Each 3 wishes raise work yield by one, up to 3.")):k(V("与同一伙伴相遇两场梦并达到 5 ♥，即可入住。","Reach 5 ♥ with a friend in two dreams to welcome them home."));for(const j of n){const nt=Hu(j,E),Q=b.wishes.includes(j),mt=F(xe(j)+" · "+kc(Is(j,E))+"　♡ "+(x.life.thanks[j]||0),Q?V("谢谢你的礼物！","Thanks for the gift!"):V("今天我想要","Today I’d love ")+cn(nt)+" ×1");u(mt,"wish-"+j,Q?"✓":V("赠送","Give"),()=>O("wish",j),Q||!I(nt))}}else{const{tasks:j,season:nt,festival:Q}=wi(Date.now()),[mt,X,J,_t]=nt,St=x.life.festivals.includes(Q),wt=F("✧ "+V(X,J),Ar(_t)+" → "+cn(mt)+" +15 "+cn("coin"));u(wt,"festival",St?"✓":V("兑换","Redeem"),()=>O("season",Q),St||!Na(x,_t)),k(V("每年 3、6、9、12 月换季，限定灯可在室内摆放。每日任务于本地午夜刷新。","Seasons change in March, June, September and December. Place the special lamp indoors. Daily tasks reset at local midnight."));for(const ct of j){const Dt=b.claimed.includes(ct),Et=F(V(...E_[ct]),"+6 "+cn("coin")+" · +1 "+cn("wood"));u(Et,"claim"+ct,Dt?"✓":V("领取","Claim"),()=>O("daily",ct),Dt||!b.progress[ct])}}}const dt=new Re;e.add(dt);const ft=new Re,bt=new Re;dt.add(ft,bt);function et(j,nt,Q,mt,X,J,_t=!1){const St=new le(nt,_t?new Te({color:Q}):new Qe({color:Q}));return St.position.set(mt,X,J),j.add(St),St}for(let j=0;j<6;j++)et(ft,new Ke(1,.12,.3),j%2?12028526:8477012,0,.04,j*.32-.4);for(const j of[-.41,.41])et(ft,new De(.06,.07,1.4,8),8409159,j,.06,.92),et(ft,new Be(.105,9,7),16768904,j,.78,.92,!0);for(let j=0;j<7;j++){const nt=j*2.39,Q=et(bt,new ge(.22+j*.024),j%2?7859967:6576263,.41*Math.cos(nt),.31,.4*Math.sin(nt),j%2);Q.scale.y=1.7,Q.rotation.z=Math.cos(nt)*.34}function at(){var Q,mt;const j=Date.now();if(x&&!f.disabled&&j>=U&&(U=j+1e3,j>=g||wi(j).serial!==E)&&!((Q=t.drag)!=null&&Q.active)){const X=E;R(j),l.open&&X!==E?G(y):l.open?(L(),y!==0&&$(),d.textContent=S):x&&((mt=t.refresh)==null||mt.call(t,x))}dt.visible=t.inside<0;const nt=t.radius;ft.position.set(-nt*.69,0,nt*.67),ft.rotation.y=-.78,bt.position.set(nt*.78,0,nt*.56)}function Tt(j,nt){if(!x||t.inside>=0||Math.floor((nt-w)/1e3)%18<13)return;const Q=Is(j,E),mt=Q==="fish"?ft.position:bt.position;return Q==="wood"?[0,1,-t.radius*.84]:[mt.x*.9,1.18,mt.z*.9]}return{tap(j){if(!dt.visible||f.disabled)return!1;const nt=j.intersectObjects(dt.children,!0)[0];return nt?(G(0),l.querySelector(nt.object.parent===ft?"[data-life=fish]":"[data-life=mine]").click(),!0):!1},get active(){return l.open},show:G,update:at,target:Tt,dispose(){clearTimeout(M),l.onclose=null,l.remove()}}}function T_({world:i,cam:t,ui:e,room:n,keys:s,joy:r,reset:o,garden:a,sun:l,stars:c,still:u,terrain:f,rim:h,woods:m,moon:_,make:v,note:p}){const d=document.createElement("div");d.id="islandTools",e.querySelector("output").after(d);const x=["walk","sky","weather"].map(J=>{const _t=document.createElement("button");return _t.dataset.action=J,d.append(_t),_t}),[y,M,E]=x;M.title=V("切换时段，↻ 表示自动","Change time · ↻ means automatic"),E.title=V("切换天气，↻ 表示自动","Change weather · ↻ means automatic"),y.disabled=!a.walk;const S=new K(0,1.37,3.55),g=new K,b=new K(0,1,0);let U=0,w=-.15,D=performance.now(),I=-1,R=-1,G="",O=0,k=0;const F=()=>Math.floor(Date.now()/6e4)%4,H=[V("晨曦","Dawn"),V("白昼","Day"),V("黄昏","Dusk"),V("夜晚","Night")],L=[15645074,8441582,10971810,1381440].map(J=>new Jt(J)),$=[V("晴","Clear"),V("雨","Rain"),V("雪","Snow")],dt=v(new is(36,64),2251143,0,-.56,0);dt.rotation.x=-Math.PI/2;const ft=[];for(let J=0;J<4;J++){const _t=v(new ol(1,1.008,96),8781814,0,-.535,0,!0);_t.rotation.x=-Math.PI/2,_t.material.transparent=!0,ft.push(_t)}const bt=new Float32Array(540);for(let J=0;J<bt.length;J++)bt[J]=Math.random()*18-9;const et=new Ae;et.setAttribute("position",new En(bt,3));const at=new vu(et,new el({color:15137279,size:.056,transparent:!0,opacity:.78}));i.add(at);const Tt=new Yr(new Be(1,10,7),new Te({color:16772572,transparent:!0,opacity:.52,depthWrite:!1}),48),j=new pe;for(let J=0;J<48;J++){const _t=Math.floor(J/4),St=_t*2.4,wt=15+_t%3*2,ct=J%4;Tt.setMatrixAt(J,j.makeScale(1.9,.36+ct%3*.32,1.1).setPosition(Math.sin(St)*wt+ct*.97,2+_t%5*.82,Math.cos(St)*wt))}const nt=new Yr(new li(1,1),new Te({color:11335167,transparent:!0,opacity:.49}),380);for(let J=0;J<380;J++){const _t=4.55+J*17%83/5;nt.setMatrixAt(J,j.makeRotationX(-Math.PI/2).scale(new K(.08+J%8*.08,.028,1)).setPosition(Math.sin(J*2.4)*_t,-.51,Math.cos(J*2.4)*_t))}i.add(Tt,nt);const Q=[dt,...ft,at,Tt,nt],mt=i.children.find(J=>J.isHemisphereLight);y.onclick=()=>{o(),a.walk(),a.walking&&(U=0,w=-.12,S.set(0,1.35,a.radius-.41),a.blocked(S.x,S.z)&&S.set(0,1.35,0)),p.textContent=a.walking?V("摇杆或 WASD 移动 · 拖动环顾 · 点房屋进入","Stick or WASD to move · Drag to look · Tap a home"):V("直接拖动物件 · 点选旋转","Drag items to move · Tap to rotate")},M.onclick=()=>{I=I===-1?(O+1)%4:I===F()?-1:(I+1)%4},E.onclick=()=>{R=R===-1?(k+1)%3:R===Math.floor(Date.now()/9e4)%3?-1:(R+1)%3};function X(J){const _t=Math.min(.08,(J-D)/1e3);D=J;const St=a.inside>=0,wt=a.walking;O=I<0?F():I,k=R<0?Math.floor(Date.now()/9e4)%3:R;const ct=[St,wt,O,k,I,R,a.radius].join("/");if(ct!==G){G=ct,n.classList.toggle("islandWalk",wt),e.classList.toggle("roaming",wt),y.textContent=wt?V("俯视","Overview"):V("漫游","Walk"),M.textContent=(I<0?"↻ ":"")+H[O],E.textContent=(R<0?"↻ ":"")+$[k],d.hidden=St,e.querySelector("h2").textContent="✧ "+(St?a.cabin.id==="cottage"?V("松果屋","Pine Lodge"):V("观星塔","Star Tower"):V("月湾小岛","Moon Bay Island"))+" ✧",dt.material.color.set([5020602,3515050,5925023,1520745][O]),Tt.material.color.set([16769206,16775152,16162230,5722765][O]);for(const Lt of[...f,...Q])Lt.visible=!St;at.visible=!St&&k>0,at.material.size=k===1?.042:.091,c.visible=!St&&O!==1;const Et=a.radius/4.3;h.forEach(Lt=>Lt.scale.set(Et,Lt.geometry.type==="TorusGeometry"?Et:1,Et)),m.forEach(Lt=>{var st;(st=Lt.userData).original??(st.original=Lt.position.clone()),Lt.position.x=Lt.userData.original.x*Et*1.09,Lt.position.z=Lt.userData.original.z*Et*1.09}),l.intensity=St?2.6:[1.9,2.45,1.7,1.32][O],l.color.set(St?16770748:[16766362,16775135,16755846,10466815][O]),mt.intensity=St?2:k?1.48:1.9,_.material.color.set(O===1?16772511:16770762),i.fog.density=St?.007:(k===1?.033:.016)*(wt?1:1/Et);for(const Lt of f)(Lt===_||Lt.userData.celestial)&&(Lt.position.z=-a.radius-2.2)}i.background.lerp(St?L[3]:L[O],u?1:1-Math.exp(-_t*2.5)),i.fog.color.copy(i.background);const Dt=u?0:J/1e3;if(!wt&&!St&&!a.editing){const Et=u?0:Math.sin(J/9500)*.085;_.rotation.y=Et}if(Tt.rotation.y=Dt*.009,nt.rotation.y=Dt*.012,nt.material.opacity=.33+.15*Math.sin(Dt*1.93),ft.forEach((Et,Lt)=>{const st=(Dt*.17+Lt*.25)%1;Et.scale.setScalar(a.radius+.2+st*3),Et.material.opacity=.5*(1-st)}),at.visible&&!u){for(let Et=1;Et<bt.length;Et+=3)bt[Et]-=_t*(k===1?7:1.2),bt[Et]<-.5&&(bt[Et]+=9);et.attributes.position.needsUpdate=!0,at.rotation.y=Dt*(k===1?.04:.12)}if(t.aspect=innerWidth/innerHeight,t.clearViewOffset(),t.fov=wt?71:42,wt){const Et=Lt=>Number(s.has(Lt));U+=_t*1.85*(Et("ArrowLeft")-Et("ArrowRight")),g.set(r.x+Et("KeyD")-Et("KeyA"),0,r.y+Et("KeyS")-Et("KeyW")+Et("ArrowDown")-Et("ArrowUp")).clampLength(0,1).applyAxisAngle(b,U).multiplyScalar(_t*2.7);for(const Lt of["x","z"])S[Lt]+=g[Lt],(Math.hypot(S.x,S.z)>a.radius-.16||a.blocked(S.x,S.z))&&(S[Lt]-=g[Lt]);t.position.copy(S),t.rotation.set(w,U,0,"YXZ")}else{const Et=St||a.editing,Lt=St?3.6:a.radius+.23,st=Et?Math.max(2*Lt/(.66*t.aspect),Lt*5.5):Math.max(10,8.65/t.aspect)*a.radius/4.3,Ct=Et?1.045:.39;t.position.set(0,(Et?.55:1)+st*Math.sin(Ct),st*Math.cos(Ct)),t.lookAt(0,Et?.55:1,0),innerHeight<=550&&t.aspect>1?t.setViewOffset(innerWidth,innerHeight,innerWidth*.21,0,innerWidth,innerHeight):Et&&t.setViewOffset(innerWidth,innerHeight,0,innerHeight*.055,innerWidth,innerHeight)}t.updateProjectionMatrix(),t.updateMatrixWorld()}return{frame:X,look(J,_t){U-=J*.005,w=Hs.clamp(w-_t*.005,-1.1,1.15)},activity(J,_t){var St;return a.inside>=0?((St=a.cabin.room)==null?void 0:St.find(ct=>(ct==null?void 0:ct.id)===(O===3?"bed":O===1?"desk":"seat")))?O===3?V("在云朵床上打盹","is napping on the cloud bed"):O===1?V("正在绘制星图","is charting the stars"):V("在贝壳椅上休息","is resting in the shell chair"):V("正在房间里探险","is exploring the room"):k===1?V("在听雨声","is listening to the rain"):k===2?V("在追逐小雪花","is chasing snowflakes"):O===3?V("在数星星","is counting stars"):J%2?V("正在海边散步","is strolling by the sea"):V("在寻找今天的第一束花","is looking for flowers")},routine(J,_t){var St;if(a.inside>=0){const wt=((St=a.cabin.room)==null?void 0:St.filter(Boolean))||[],ct=wt.find(Dt=>Dt.id===(O===3?"bed":O===1?"desk":"seat"))||wt[J%wt.length];return ct?[ct.pos[0]+(J%2?.34:-.34)+Math.sin((ct.angle||0)*Math.PI/4)*.43,O===3?.82:1.14,ct.pos[1]+Math.cos((ct.angle||0)*Math.PI/4)*.43+J%3*.39]:[Math.sin(J*2.4)*1.67,.92,Math.cos(J*2.4)*1.5]}if(k===2&&Math.floor(_t/6e3)%4===3){const wt=J*2.4+(u?0:_t/1800);return[Math.sin(wt)*a.radius*.65,1.3+.24*Math.sin(wt*3),Math.cos(wt)*a.radius*.65]}if(a.plots&&(O===3||k===1)&&Math.floor((_t+J*750)/6e3)%4!==1){const wt=a.plots[0].flatMap((ct,Dt)=>ct?[Dt]:[]);if(wt.length){const[ct,Dt]=Rr({plots:a.plots},0,wt[J%wt.length]),Lt=(a.plots[0][wt[J%wt.length]].angle||0)*Math.PI/4;return[ct+Math.sin(Lt)*.96+(J%2?.42:-.42),.54,Dt+Math.cos(Lt)*.96]}}},dispose(){n.classList.remove("islandWalk"),o()}}}function Gc(i,t){const e=(o,a,l,c,u,f,h,m=!1)=>{const _=new le(new Ke(c,u,f),m?new Te({color:h}):new Qe({color:h,roughness:.6}));return i.add(_),_.position.set(o,a,l),_};if(t==="room"||t==="tower"){for(let a=0;a<12;a++)e(0,-.09,a*.5-2.75,6,.18,.49,a%2?9791323:8937812);const o=t==="tower"?3557748:7030879;for(const a of[-2,2])e(a,1.42,-3,2,2.84,.12,o);for(const a of[.4,2.62])e(0,a,-3,2,a<1?.8:.42,.1,o);e(0,1.6,-3.08,2,1.64,.05,t==="tower"?7912959:16760455,!0);for(const a of[-1,1]){const l=t==="tower"?4343428:12341871;for(let c=0;c<3;c++)e(a*(1.01+c*.112),1.54,-2.85,.145,1.95-c*.08,.11,l).rotation.z=a*.065;e(a*1.13,1.22,-2.75,.41,.08,.09,16435324),e(a*2,1.72,-2.85,.24,.47,.19,16766064,!0);for(const c of[1.47,1.98])e(a*2,c,-2.85,.33,.08,.28,16435324);e(a*2,2.36,-2.84,.032,.72,.035,16435324);for(let c=0;c<5;c++)e(1.4*a,.038,-.45+c*.43,.18,.03,.055,15052704)}e(0,.81,-2.87,2.65,.11,.35,8867659);for(const a of[-1,0,1])e(a,1.62,-2.99,.07,1.7,.12,16435324);e(0,1.6,-3,2,.06,.13,16435324);for(const a of[-3,3])e(a,.32,0,.1,.64,6,o),e(a,.68,0,.16,.07,6,16435324),e(a,1.42,-3,.17,2.86,.19,8867659);e(0,2.87,-3,6.2,.13,.2,16435324),e(0,.012,.4,2.75,.022,2.3,4279684);for(const a of[-1,1])e(a*1.28,.03,.4,.035,.01,2.2,16435324)}else if(t==="orrery"||t==="tree"){e(0,.08,0,.55,.16,.55,4337745),e(0,.19,0,.45,.08,.45,16435324),e(0,.57,0,.09,.76,.09,16435324);const o=(a,l,c,u,f)=>{const h=new le(a,new Te({color:l}));return h.position.set(c,u,f),i.add(h),h};if(t==="orrery"){o(new Be(.15,16,10),16771764,0,.95,0);for(let a=0;a<3;a++){const l=.26+a*.09,c=o(new Ce(l,.014,6,36),16435324,0,.95,0);c.rotation.set(.45+a*.52,a*.84,a*.3);const u=o(new Be(.052,10,8),[16751055,8253183,10983935][a],0,0,0);c.add(u),u.position.set(l*Math.cos(a*2),l*Math.sin(a*2),0)}}else for(let a=0;a<14;a++){const l=a*2.4,c=.4-a*.023,u=.68+a*.061,f=e(0,u-.1,0,.034,.034,.034,16435324),h=new K(Math.cos(l)*c,u-.65,Math.sin(l)*c);f.position.copy(h).multiplyScalar(.5),f.position.y+=.65,f.scale.y=h.length()/.034,f.quaternion.setFromUnitVectors(new K(0,1,0),h.clone().normalize()),o(new ge(.12),[8388590,13020415,16763114][a%3],h.x,u,h.z).scale.y=1.65}}else if(t.startsWith("beacon")){const o=[10481663,16755928,5832676,16759396][Number(t.slice(-1))];for(let l=0;l<5;l++){const c=.66-l*.07;e(0,.13+.23*l,0,c,.23,c,l%2?4337745:15325103)}e(0,1.17,0,.68,.1,.68,16435324),e(0,1.42,0,.38,.4,.38,o,!0);for(const l of[-.23,.23])for(const c of[-.23,.23])e(l,1.42,c,.055,.4,.055,16435324);const a=new le(new wn(.49,.42,6),new Qe({color:4337745}));a.position.y=1.82,i.add(a),e(0,2.08,0,.1,.15,.1,o,!0)}else if(t==="tank"){e(0,.27,0,1.12,.54,.59,4337745),e(0,.84,0,1.08,.61,.52,1674665,!0);for(const o of[.54,1.16])e(0,o,0,1.14,.06,.61,16435324);for(const o of[-.52,.52])e(o,.84,.27,.045,.61,.045,16435324);for(let o=0;o<3;o++){const a=o*.29-.26,l=.78+.13*Math.sin(o*3.8);e(a,l,.278,.18,.09,.025,16767879,!0),e(a-.11,l,.28,.062,.062,.026,16748169,!0).rotation.z=.78}}else if(t==="clock"){e(0,.7,0,.61,1.4,.47,8867659),e(0,.4,.24,.26,.52,.04,4337745),e(0,.46,.28,.022,.43,.02,16435324),e(0,.29,.28,.13,.13,.03,16435324).rotation.z=.78,e(0,1.43,0,.71,.11,.52,16435324);const o=new le(new is(.246,24),new Te({color:16770493}));o.position.set(0,1.04,.25),i.add(o),e(0,1.11,.27,.033,.16,.02,4337745),e(.06,1.04,.27,.145,.033,.02,4337745)}else if(t==="bed")e(0,.22,0,1.04,.4,1.35,8867659),e(0,.49,0,1.08,.2,1.36,16773338),e(0,.64,.19,1.1,.15,.9,8094669),e(0,.65,-.46,.77,.18,.32,16767715),e(0,.52,-.68,1.12,.92,.09,16435324);else if(t==="desk"){e(0,.69,0,1.09,.12,.77,8867659);for(const o of[-.44,.44])for(const a of[-.3,.3])e(o,.35,a,.09,.7,.09,16435324);e(0,.76,0,.73,.025,.45,16768409),e(.17,.78,0,.27,.018,.28,5204372).rotation.y=.55}else if(t==="shelf"){e(0,.88,-.17,1.19,1.76,.13,4337745);for(const o of[-.61,.61])e(o,.88,0,.08,1.76,.41,8867659);for(let o=0;o<4;o++)if(e(0,.1+o*.53,0,1.32,.09,.42,16435324),o<3)for(let a=0;a<6;a++)e(-.47+.18*a,.34+o*.53,.05,.157,.33+a%3*.05,.28,[10016712,13260656,4351896][(o+a)%3])}else if(t==="seat"){e(0,.24,0,.69,.46,.62,4337745),e(0,.51,0,.7,.14,.62,16030632);for(let o=-2;o<=2;o++)e(.14*o,.77,-.29,.145,.66-.06*Math.abs(o),.16,16760753).rotation.z=-o*.095}else{e(0,.07,0,.42,.14,.42,8867659),e(0,.59,0,.08,1.16,.08,16435324);const o=new le(new Be(.29,18,12),new Te({color:16770469}));if(t!=="light"){const l={winter:10678271,spring:16752076,summer:4386748,fall:16745545}[t];o.material.color.setHex(l);for(let c=0;c<6;c++)e(.27*Math.cos(c*1.047),1.22+.27*Math.sin(c*1.047),0,.124,.124,.11,l,!0).rotation.z=.78}o.position.y=1.22,i.add(o);const a=new le(new Ce(.36,.025,6,24),new Te({color:16435324}));a.position.y=1.22,a.rotation.x=1.1,i.add(a)}}function A_(i,t,e,n){let s;function r(l,c){const u=l.intersectObjects(i.children,!0).find(_=>{var v;return(v=_.object.parent)==null?void 0:v.userData.handle});if(!u)return;const f=u.object.parent,[h,m]=f.userData.handle;s={group:f,row:h,i:m,inside:c,plane:new _n(new K(0,1,0),-u.point.y),offset:f.position.clone().sub(u.point),origin:f.position.clone()}}function o(l,c){if(!s)return;const u=l.ray.intersectPlane(s.plane,new K);if(!u)return;u.add(s.offset);const f=[u.x,u.z].map(h=>Math.round(h*100)/100);s.valid=Br(c,s.row,s.i,f,s.inside),s.group.position.set(f[0],s.valid?0:.24,f[1]),s.to=f,t(s.valid?V("松开放置","Release to place"):V("此处放不下，松开撤回","No space here. Release to undo."))}function a(l){if(!s)return!1;const{row:c,i:u,group:f,inside:h,to:m,origin:_,valid:v}=s;return f.position.copy(_),s=null,!l&&v?(n(c,u),e(p=>{if(!Br(p,c,u,m,h))return!1;const d=h<0?p.plots[c][u]:p.plots[0][h].room[u];return d?(d.pos=m,!0):!1},V("已移动","Moved"))):l||t(V("已放回原位","Returned to the original spot")),!0}return{start:r,move:o,finish:a,get active(){return!!s}}}function R_({ui:i,note:t,world:e,make:n,orb:s,glow:r,dispose:o,ping:a,pets:l,routeWeek:c}){const u=i.querySelector("section"),f=document.createElement("output");f.id="supplies",i.querySelector("div").after(f);const h=document.createElement("div"),m=document.createElement("div");h.id="projects",m.id="workbench",u.prepend(h,m);const _=[V("建屋","Build"),V("花圃","Plant"),V("装饰","Decor"),V("奇遇","Tales")];let v=-1,p=0,d,x=!1,y=-1,M=-1,E=-1,S=!1;const g=()=>v>=0&&v<3||E>=0,b=new Re;e.add(b);const U=V("收集梦境碎片、穿越星门或完成剧情，带回更多材料。","Collect fragments, cross gates or finish a dream for supplies."),w=V("无法保存，请检查浏览器存储空间。","Check your browser storage to save."),D=X=>t.textContent=X;try{d=Nn()}catch{x=!0,D(w)}const I=(X,J,_t,St)=>{const wt=document.createElement("button");return wt.textContent=J,wt.onclick=_t,St&&(wt.dataset.action=St),X.append(wt),wt},R=_.map((X,J)=>I(h,X,()=>{v=v===J?-1:J,p=0,v>=0&&v<3&&(p=Math.max(0,d.plots[v].findIndex(_t=>!_t))),et(),at()},"tab"+J));if(x)return h.hidden=!0,d={level:0},{update(){},target(){},tap(){},feast(){},inside:-1,radius:4.3};const G=document.createElement("button");G.id="starterTask",u.prepend(G);const O=Yu(u,c,X=>{d=X,et()}),k=u.querySelector(".weekBtn"),F=x_(d);F&&D(F),G.onclick=()=>{const X=Or(d);X<0||(X===2&&(v=3,p=0),bt(J=>M_(J,X),[V("松果屋建好了！","Your lodge is ready!"),V("窗台上多了一封信。","A letter appeared on the sill."),V("已领取 20 月币和 3 星砂！","Received 20 coins and 3 dust!")][X]))};const H=A_(b,D,bt,(X,J)=>{v=X,p=J}),L=I(h,"",()=>{v=v===4?-1:4,et(),at()},"expand"),$=X=>{E=X,v=0,p=0,S=!1,et(),at(),D(V("拖动家具摆放，点击选中","Drag furniture to place it. Tap to select."))};function dt(){E=-1,v=-1,S=!1,et(),at(),D(V("返回小岛","Back on the island"))}const ft=X=>V(bs[X][1],bs[X][2]);function bt(X,J){const _t=Zn(X);if(!_t){D(_t===!1?w:U);return}d=_t,a(784),D(J),et(),at()}function et(){var st,Ct;H.finish(!0);const X=Or(d);if(k.hidden=X>=0||E>=0||v>=0,k.hidden||O(d),G.hidden=E>=0||v>=0||X<0,X>=0&&(G.textContent=S_(X,d)),h.hidden=E>=0,i.classList.toggle("interior",E>=0),L.textContent=V("扩建","Grow"),f.textContent=ju.map((ht,yt)=>["♧","◊","✧"][yt]+" "+V(...ht)+" "+d.bag[yt]).join("　"),R.forEach((ht,yt)=>ht.setAttribute("aria-pressed",String(yt===v))),R[3].textContent=_[3]+" "+d.events.length+"/3",m.replaceChildren(),m.hidden=v<0,u.classList.toggle("working",v>=0),v<0)return;const J=document.createElement("div");m.append(J);function _t(ht){p=(p+ht+St)%St,et(),at()}const St=E>=0?wl.length:v===4?1:v===3?ro.length:d.plots[v].length;I(J,"‹",()=>_t(-1),"prev").ariaLabel=V("上一个","Previous");const wt=document.createElement("strong");J.append(wt),wt.textContent=v===4?V("岛屿","Island")+" Lv."+(1+(d.level||0)):(E>=0?V("家具","Furniture"):_[v])+"　"+(p+1)+" / "+St,I(J,"›",()=>_t(1),"next").ariaLabel=V("下一个","Next"),I(J,"×",()=>{if(E>=0)return dt();v=-1,et(),at()},"close").ariaLabel=V("关闭","Close");const ct=document.createElement("small");if(m.append(ct),v===4){J.querySelectorAll("button").forEach((yt,B)=>yt.hidden=B<2);const ht=tf[d.level||0];ct.textContent=ht?V("增加一栋房屋、一块花圃和一件装饰的空间","Adds space for a home, a garden bed and a decoration."):V("已扩建到最大面积","Your island is fully expanded."),ht&&(I(m,V("扩建 · ","Expand · ")+Pi(ht),()=>bt(nf,V("新岸线升起了！","A new shoreline rises!")),"grow").disabled=ht.some((yt,B)=>yt>d.bag[B]));return}const Dt=()=>I(m,V("↻ 旋转","↻ Rotate"),()=>bt(ht=>{const yt=E>=0?ht.plots[0][E].room[p]:ht.plots[v][p];return yt?(yt.angle=((yt.angle||0)+1)%8,!0):!1},V("已旋转 45°","Rotated 45°")),"rotate");if(E>=0){const ht=d.plots[0][E],yt=(st=ht.room)==null?void 0:st[p];if(ct.textContent=ft(ht.id)+" · "+(yt?V(...ri[yt.id]):V("选择家具后拖动摆放","Choose a piece, then drag to place.")),yt)Dt(),I(m,V("收起","Remove"),()=>bt(B=>{const $t=B.plots[0][E].room[p];return $t?(ri[$t.id][3]&&Sn(B,$t.id,1),B.plots[0][E].room[p]=null,!0):!1},V("已收起","Removed")),"remove");else for(const[B,$t]of Object.entries(ri))$t[3]&&!Ei(d,B)||I(m,V(...$t),()=>bt(zt=>{var Qt;const qt=(Qt=zt.plots[0][E]).room??(Qt.room=Array(wl.length).fill(null)),Rt=sf(zt,0,p,E,B);if(qt[p]||!Rt)return!1;if($t[3]){if(!Ei(zt,B))return!1;Sn(zt,B,-1)}return qt[p]={id:B,pos:Rt},!0},V("已摆放","Placed")),B);I(m,V("出门","Outside"),dt,"outside");return}if(v===3){const ht=d.events.find($t=>$t.which===p),yt=ro[p],B=[V("建好房屋，等伙伴回家休息。","Build a home and wait for a resident to rest."),V("留一朵盛开的花，等伙伴来访。","Leave a flower in bloom for a visitor."),V("摆放装饰，等两位伙伴相聚。","Place a decoration and let two friends meet.")];ct.textContent=ht?ht.actors.map(xe).join(" × ")+" · "+V(yt[0],yt[1])+" — "+V(yt[2],yt[3])+" +"+Pi(yt[4]):"◇ "+B[p];return}const Et=d.plots[v][p];function Lt(ht,yt,B){return I(m,yt,()=>bt($t=>Ho($t,v,p,ht),B),ht)}if(Et)if(v===1){ct.id="growing";const ht=pi(Et);ct.textContent=ft(Et.id)+" · "+(ht?V("盛开","In bloom"):Math.ceil((Et.due-Date.now())/1e3)+" s")+(Et.tended?V(" · 伙伴照料 −15 秒"," · Tended −15 s"):"");const yt="+"+Pi(Et.id==="lily"?[0,3,1]:[2,1,1]);ht?Lt("harvest",V("收获 ","Harvest ")+yt,yt):Lt("water",Et.water?V("已浇水","Watered"):V("浇水 −30 秒","Water −30 s"),V("嫩芽舒展开了。","The leaves unfurl.")).disabled=!!Et.water}else{const ht=Pi(bs[Et.id][3]);if(ct.textContent=ft(Et.id)+" · "+V("拖动或点空地移动","Drag or tap empty ground"),Dt(),v===0&&I(m,V("进屋","Enter"),()=>$(p),"enter"),(Ct=Et.room)!=null&&Ct.some(Boolean)){ct.textContent+=V(" · 拆除前请收起家具"," · Remove furniture before reclaiming");return}Lt("store",V("拆回材料 ","Reclaim ")+ht,"+"+ht)}else{ct.textContent=U;for(const[ht,[yt,,,B]]of Object.entries(bs)){if(yt!==v)continue;const $t=Lt(ht,ft(ht)+" · "+Pi(B),ft(ht)+" ✧ "+V("已放置","Placed"));$t.disabled=B.some((zt,qt)=>d.bag[qt]<zt)}}}function at(){var Dt;if(o(b),b.clear(),E>=0){const Et=d.plots[0][E],Lt=new Re;b.add(Lt),Gc(Lt,Et.id==="cottage"?"room":"tower");for(const st of[-2,2])r(Lt,16758384,1.7,1.68,.74).position.set(st,1.68,-2.72);(Dt=Et.room)==null||Dt.forEach((st,Ct)=>{if(!st)return;const ht=new Re;if(b.add(ht),ht.position.set(st.pos[0],0,st.pos[1]),ht.rotation.y=(st.angle||0)*Math.PI/4,ht.userData.handle=[0,Ct],Gc(ht,st.id),st.id==="light"&&r(ht,16764800,1.6,1.2,.76),Ct===p){const yt=new le(new Ce(ri[st.id][2],.025,6,32),new Te({color:7929855}));yt.rotation.x=Math.PI/2,yt.position.y=.065,ht.add(yt)}});return}let X,J=null;const _t=Et=>(Et.userData.plot=J,X?(Et.position.sub(X.position),X.add(Et)):b.add(Et),Et),St=(...Et)=>_t(s(...Et)),wt=(Et,Lt,st,Ct,ht,yt)=>_t(n(new De(Ct,Ct*1.15,ht,10),yt,Et,Lt,st)),ct=16763765;d.plots.forEach((Et,Lt)=>Et.forEach((st,Ct)=>{const[ht,yt]=Rr(d,Lt,Ct);X=new Re,b.add(X),X.position.set(ht,0,yt),X.rotation.y=((st==null?void 0:st.angle)||0)*Math.PI/4,st&&(X.userData.handle=[Lt,Ct]),J=[Lt,Ct];const B=d.plots[Lt][Ct],$t=Lt===v&&Ct===p;if(($t||!B&&v===Lt)&&(_t(n(new Ce([.87,.53,.52][Lt],$t?.045:.015,5,32),$t?8454143:ct,ht,.09,yt,!0)).rotation.x=Math.PI/2),!!B)if(Lt===0){const zt=B.id==="observatory",qt=zt?1.82:1.16;wt(ht,qt/2,yt,.64,qt,zt?5334686:11693157);for(const Qt of[.1,qt])wt(ht,Qt,yt,.71,.085,ct);if(zt)St(.71,3575219,ht,qt,yt).scale.y=1.03,_t(n(new Ce(.53,.035,6,28),ct,ht,qt+.69,yt,!0)).rotation.z=.5;else for(let Qt=0;Qt<3;Qt++)_t(n(new wn(1-.2*Qt,.86,10),[4732788,8474777,13137308][Qt],ht,qt+.39+Qt*.33,yt));St(.095,ct,ht,qt+1.51,yt,!0);const Rt=St(.3,ct,ht,.38,yt+.62,!0);Rt.scale.set(.8,1.55,.4),r(Rt,ct,1.9,0,.8);for(const Qt of[-.46,.46])St(.11,ct,ht+Qt,qt-.29,yt+.46,!0)}else if(Lt===1){wt(ht,.08,yt,.44,.17,9918068);const zt=pi(B),qt=B.id==="lily",Rt=zt?.77:B.water?.52:.33;wt(ht,Rt/2,yt,.04,Rt,6344864);for(const Yt of[-1,1])St(.19,5952660,ht+Yt*.15,.28,yt).scale.set(1,.4,.52);const Qt=qt?16756191:8584683;if(zt)for(let Yt=0;Yt<6;Yt++){const N=Yt*Math.PI/3,T=St(.138,Qt,ht+Math.cos(N)*.21,Rt+Math.sin(N)*.19,yt,!0);T.scale.set(qt?1.45:1,qt?.72:1.55,.8),T.rotation.z=N}const Vt=St(.14,zt?ct:Qt,ht,Rt,yt+.06,!0);zt&&r(Vt,Qt,1.7,0,.8)}else{const zt=B.id==="crystal";if(wt(ht,.54,yt,.045,1.08,ct),St(.08,16764531,ht,.64,yt+.16,!0).scale.set(.6,1.25,1.65),B.id==="chime"){wt(ht,1.16,yt,.39,.09,ct);for(let Rt=-1;Rt<=1;Rt++)wt(ht+Rt*.23,.85,yt,.034,.65-.17*Math.abs(Rt),8519679)}else{const Rt=zt?7728895:ct,Qt=_t(n(zt?new ge(.37):new Be(.253,12,8),Rt,ht,1.13,yt,!0));Qt.scale.y=1.37,r(Qt,Rt,2.25,0,.94)}}})),X=null,J=null;for(const Et of d.events)if(Et.which===2&&(_t(n(new Ce(.72,.032,6,40),ct,0,1.19,0,!0)).rotation.x=1.2),Et.which===1)for(let Lt=0;Lt<9;Lt++)St(.044,16449400,Math.sin(Lt*2.4)*1.94,.6+.54*Math.sin(Lt),1.6+.5*Math.cos(Lt),!0);M=d.plots[1].map(Et=>+pi(Et)).join("")}et(),at();const Tt=performance.now();function j(X){var wt;const J=X.intersectObjects(b.children,!0).find(ct=>{var Dt;return((Dt=ct.object.parent)==null?void 0:Dt.userData.handle)||ct.object.userData.plot});if(!J){if(!g()||!(E>=0?(wt=d.plots[0][E].room)==null?void 0:wt[p]:d.plots[v][p]))return;const Dt=X.ray.intersectPlane(new _n(new K(0,1,0),0),new K);if(!Dt)return;const Et=[Dt.x,Dt.z];if(!Br(d,v,p,Et,E)){D(V("这里没有足够的空间","Not enough space here"));return}bt(Lt=>{var Ct;const st=E>=0?(Ct=Lt.plots[0][E].room)==null?void 0:Ct[p]:Lt.plots[v][p];return!st||!Br(Lt,v,p,Et,E)?!1:(st.pos=Et,!0)},V("已移动","Moved"));return}const[_t,St]=J.object.parent.userData.handle||J.object.userData.plot;if(S&&_t===0)return $(St);S=!1,v=_t,p=St,et(),at()}function nt(){const X=new Date().toDateString();if(!d.plots[0].some(Boolean)||d.daily===X||!l().length)return;const J=l()[0].name,_t=Zn(St=>St.daily===X||!St.plots[0].some(Boolean)?!1:(St.daily=X,St.bag[1]++,St.bag[2]++,!0));_t?(d=_t,et(),D(xe(J)+V("分享星果，送来今日礼物 · 月露 +1 · 星砂 +1"," shared star fruit. Daily gift · Dew +1 · Dust +1"))):_t===!1&&D(w)}function Q(X,J){const _t=Math.floor(Math.max(0,X-Tt)/6e3)%4;if(_t===3)return;const St=d.plots[_t],wt=St.flatMap((st,Ct)=>st?[Ct]:[]);if(!wt.length)return;const ct=wt[(_t===2?Math.floor(J/2):J)%wt.length],[Dt,Et]=Rr(d,_t,ct),Lt=(St[ct].angle||0)*Math.PI/4;return _t===0?[Dt+Math.sin(Lt)*1.1+(J%2?1:-1)*.42,.6,Et+Math.cos(Lt)*1.1]:[Dt+(J%2?1:-1)*(.47+.2*Math.floor(J/2)),_t===0?.62:1.3,Et+(_t===0?1.03:.35)]}function mt(X,J){if(H.active||E>=0)return;const _t=Math.floor(X/1e3);if(_t===y)return;y=_t;const St=Math.max(0,X-Tt),wt=l().map(Lt=>Lt.name),ct=Math.floor(St/6e3)%4;if(!J&&wt.length&&St%6e3>1900&&ct<3){const Lt=d.plots[1].findIndex(st=>st&&!st.tended&&!pi(st));if(ct===1&&Lt>=0&&bt(st=>Ho(st,1,Lt,"tend"),xe(wt[0])+V("帮花圃浇了水。"," watered the garden.")),!(ct===0&&St<24e3&&Or(d)===1)&&!d.events.some(st=>st.which===ct)&&d.plots[ct].some(st=>st&&(ct!==1||pi(st)))&&(ct!==2||wt.length>=2)){const st=ro[ct];bt(Ct=>Wc(Ct,ct,wt),"✧ "+V(st[0],st[1])+" · "+V(st[2],st[3])+" +"+Pi(st[4]))}}M!==d.plots[1].map(Lt=>+pi(Lt)).join("")&&(at(),et());const Dt=m.querySelector("#growing"),Et=d.plots[1][p];Dt&&Et&&!pi(Et)&&(Dt.textContent=Dt.textContent.replace(/\d+ s/,Math.ceil((Et.due-Date.now())/1e3)+" s"))}return{target:Q,update:mt,tap:j,feast:nt,drag:H,move(X){H.move(X,d)},refresh(X){d=X,et()},get editing(){return g()},get inside(){return E},get walking(){return S},get radius(){return ef(d)},get plots(){return d.plots},get cabin(){return d.plots[0][E]},walk(){S=!S,v=-1,et(),at()},blocked(X,J){return d.plots[0].some((_t,St)=>{if(!_t)return!1;const[wt,ct]=Rr(d,0,St);return Math.hypot(X-wt,J-ct)<.88})}}}function C_(i,t,e,n,s,r,o,a,l,c,u){const f=new eo,h=new Je(42,1,.1,80);f.background=new Jt(1381440),f.fog=new qs(3154003,.036),f.add(new no(16772863,8939770,2));const m=new Xs(16772016,2.3);m.position.set(-4,7,4),f.add(m);const _=(Q,mt,X,J,_t,St=!1)=>{const wt=new le(Q,St?new Te({color:mt}):new Qe({color:mt}));return wt.position.set(X,J,_t),f.add(wt),wt},v=(Q,mt,X)=>_(new De(Q,Q*.92,.22,64),X,0,mt,0),p=(Q,mt,X,J,_t,St)=>_(new Be(Q,20,12),mt,X,J,_t,St),d=16766615;v(4.4,-.32,5720451),v(4.3,-.15,3372407);for(const Q of[1.05,4.29])_(new Ce(Q,.035,6,80),d,0,.01,0,!0).rotation.x=Math.PI/2;const x=[f.children[2],f.children[3],f.children[5]];v(1,.01,3775424);const y=p(1.12,16770748,0,3,-5,!0);e(y,d,7,0,.88);for(const Q of[1.45,1.58])_(new Ce(Q,.014,6,80),d,0,3,-5,!0);for(const Q of f.children.slice(f.children.indexOf(y)))Q.userData.celestial=!0;const M=n(f,950,9,8,16769195,.08);for(let Q=0;Q<13;Q++){const mt=Q*.31-.3,X=Math.cos(mt)*3.82,J=-Math.sin(mt)*3.82,_t=.6+Q*7%5*.19;_(new De(.045,.11,_t),7753847,X,_t/2,J),p(.55,Q%2?9788065:3438978,X,_t,J).scale.y=1.3,p(.34,14323112,X-.28,_t+.32,J+.15)}const E=f.children.slice(f.children.indexOf(M)+1),S=p(.15,16756067,0,.65,0,!0);e(S,d,1.7,0,.95);for(let Q=0;Q<8;Q++){const mt=Q*Math.PI/4,X=p(.15,16754887,.38*Math.sin(mt),.29,.38*Math.cos(mt));X.scale.set(.85,.45,1.85),X.rotation.order="YXZ",X.rotation.y=mt,X.rotation.x=-.28}const g=new Yr(new ge(.065),new Te,160);f.add(g);for(let Q=0;Q<g.count;Q++){const mt=3.15+.88*Math.abs(Math.sin(Q*7));g.setMatrixAt(Q,new pe().makeTranslation(mt*Math.cos(Q*2.4),.1+.09*Math.sin(Q),mt*Math.sin(Q*2.4))),g.setColorAt(Q,new Jt([16756703,16769689,9108462][Q%3]))}const b=f.children.slice(2);x.push(g);const U=document.createElement("div");U.id="haven",U.innerHTML='<h2>✧　月湾家园　✧</h2><div></div><section style="position:static;transform:none"><p aria-live="polite"></p><button>召集</button><button>星契组队</button><button>下一组</button><button>回馆</button></section>',i.append(U);const[w,D,I,R]=U.querySelectorAll("button"),G=U.querySelector("p"),O=Us(),k=jr(O),F=[...new Set([...k,...Object.keys(O.friends).filter(Q=>yn(Q,O).unlocked)])];let H=0,L=[],$=0;const dt=Q=>Q.traverse(mt=>{var X,J;mt.isInstancedMesh&&mt.dispose(),(X=mt.geometry)==null||X.dispose(),(J=mt.material)==null||J.dispose()});function ft(){for(const mt of L)f.remove(mt),dt(mt);L=F.slice(H,H+6).map(mt=>{const X=Jr(mt,f,null,e,yn(mt,O));return X.name=mt,X.scale.setScalar(2.3),X});const Q=Vo(k,O);U.querySelector("div").textContent=F.length+" 位居民　"+(Q?k.join(" × ")+" · "+Q.rank:"轻触星灵，听听它的心事"),G.textContent=L.length?L.map(mt=>mt.name).join("　"):"在两场梦里结识同一位伙伴，积累 5 ♥ 后入住",I.hidden=F.length<=6,w.hidden=!L.length,Cr(U)}ft();const bt=R_({ui:U,note:G,world:f,make:_,orb:p,glow:e,dispose:dt,ping:r,pets:()=>L,routeWeek:u}),et=T_({world:f,cam:h,ui:U,room:i,keys:a,joy:l,reset:c,garden:bt,sun:m,stars:M,still:s,terrain:b,rim:x,woods:E,moon:y,make:_,note:G}),at=w_({ui:U,garden:bt,world:f,names:F,ping:r,reset:c,still:s,note:G});I.onclick=()=>{H=H+6>=F.length?0:H+6,ft()},w.onclick=()=>{$=performance.now()+6500,r(784),G.textContent=L.map(Q=>Q.name).join("、")+"围在月泉边分享星果。",Cr(G),bt.feast()},D.onclick=()=>{o(),rf()},R.onclick=o;const Tt=new hl,j=new K;function nt(Q){return Tt.setFromCamera(new Bt(Q.clientX/innerWidth*2-1,1-Q.clientY/innerHeight*2),h),Tt}return{start(Q){var mt;bt.walking||(mt=bt.drag)==null||mt.start(nt(Q),bt.inside)},move(Q,mt,X,J){var _t;bt.walking?et.look(mt,X):J>=6&&((_t=bt.move)==null||_t.call(bt,nt(Q)))},finish(Q){var mt;(mt=bt.drag)==null||mt.finish(Q)},tap(Q){if(Tt.setFromCamera(new Bt(Q.clientX/innerWidth*2-1,1-Q.clientY/innerHeight*2),h),bt.editing&&bt.inside<0)return bt.tap(Tt);const mt=Tt.intersectObjects(L,!0)[0];if(!mt)return at.tap(Tt)||bt.tap(Tt);let X=mt.object;for(;X.parent!==f;)X=X.parent;X.userData.happy=performance.now()+2e3,r(660);const J=L.find(St=>St!==X),_t=J&&Vo([X.name,J.name],O);G.textContent=_t!=null&&_t.count?X.name+"「和"+J.name+"一起走过 "+_t.count+" 场梦了。下次去"+_t.site+"吧！」":X.name+"「"+yn(X.name,O).voice+"」",Cr(G),(bt.inside>=0||bt.walking)&&(G.textContent=xe(X.name)+" · "+et.activity(L.indexOf(X),performance.now())),J&&(J.userData.happy=performance.now()+1500)},frame(Q){at.update(),at.active||bt.update(Q,Q<$),et.frame(Q);const mt=s?0:Q*.001;S.position.y=.64+.08*Math.sin(mt*2),S.scale.setScalar(Q<$?1.8:1),M.rotation.y=mt*.035,L.forEach((X,J)=>{const _t=Q<$&&bt.inside<0,St=Q<X.userData.happy,wt=J*6.283/L.length+1.57+mt*.36,ct=(mt+J*.28)%24,Dt=ct>18&&!_t,Et=ct>11&&!Dt&&!_t,Lt=Dt?(J%2?2:-2)+(Math.floor(J/2)-1)*.55:Et?J%2?.57:-.57:Math.sin(wt)*(_t?1.28:2.32),st=Dt?-.72+Math.floor(J/2)*.44:Et?1.7-Math.floor(J/2)*1.48:Math.cos(wt)*(_t?1.28:2),Ct=(Dt?.42:1.02)+(St?.65:0)+Math.sin(mt*(Et?6:2)+J)*.12,ht=!_t&&(at.target(X.name,Q)||et.routine(J,Q)||bt.target(Q,J));X.scale.setScalar(bt.inside>=0?1.57:2.3),ht&&bt.inside>=0&&(ht[0]=Hs.clamp(ht[0],-2.6,2.6),ht[2]=Hs.clamp(ht[2],-2.6,2.6)),X.position.lerp(ht?j.set(ht[0],ht[1]+(St?.65:0)+Math.sin(mt*2)*.08,ht[2]):j.set(Lt,Ct,st),s||!X.userData.ready?1:.055),X.userData.ready=!0,X.rotation.y=Et||_t?-Math.sign(Lt)*1.12:Math.sin(wt)*.36,ht&&(X.rotation.y=J%2?-1:1),X.rotation.z=(ht?ht[1]<1:Dt)?1.02:Math.sin(mt*3+J)*.13}),t.render(f,h)},dispose(){at.dispose(),et.dispose(),dt(f),U.remove()}}}function P_(i,t,e,n){const s=document.createElement("div");s.id="quest",s.innerHTML='<div class="chapter"></div><button id="journey"></button><div id="choice" hidden><button>Keep</button><button>Release</button></div><div id="reply" role="status"></div>',i.append(s);const[r,o,a,l]=s.children,c=document.createElement("div");c.id="seal";const u=document.createElement("div");c.append(u);for(const p of t.symbols){const d=document.createElement("button");d.textContent=p,d.onclick=()=>{t.rune(p,e),v()},c.append(d)}const f=document.createElement("button");f.id="cast",f.onclick=()=>{n(),t.cast(e),v()},l.before(c,f);const h=(p,d)=>{d=xe(d),p.textContent!==d&&(p.textContent=d)},m=document.createElement("div");m.id="conversation",m.setAttribute("role","dialog"),i.append(m),m.hidden=!0;let _=null;const v=()=>{var y,M,E;const p=t.talk.current;if(p!==_&&(_=p,m.hidden=!p,i.classList.toggle("talking",!!p),m.replaceChildren(),p)){n(),t.stop();const S=document.createElement("strong"),g=document.createElement("p");S.textContent="✧　"+p.name+(p.rank?"　"+p.rank:""),g.textContent=p.line,m.append(S,g),p.options.forEach(([b],U)=>{const w=document.createElement("button");w.textContent=b,w.onclick=()=>{t.talk.current===p&&(e(620+U*100),t.talk.choose(U),v())},m.append(w)}),Cr(m),m.scrollTop=0,m.querySelector("button").focus({preventScroll:!0})}if(p)return;const d=t.step;h(r,"✧ "+t.title+"　"+Math.min(t.index+1,t.steps.length)+" / "+t.steps.length);const x=t.talk.partner;if(f.hidden=!x||!d||t.nearby&&!t.locked||!t.locked&&t.guide,f.hidden||h(f,t.talk.pair?"♢ "+t.talk.pair.names.join(" × ")+" · "+(t.talk.pair.count>=3?"三术合一":t.talk.pair.name):"✧ "+t.talk.visitor+" · "+(t.locked?((y=x.form)==null?void 0:y.id)==="moon"?"月读解印":"点亮一纹":((M=x.form)==null?void 0:M.id)==="wind"?"乘风追踪":((E=x.form)==null?void 0:E.id)==="bloom"?"花域寻踪":"星术引路")),c.hidden=!t.locked,t.locked&&h(u,"Tap in order　"+t.code.map((S,g)=>g<t.progress?"✓":S).join("  ")),o.hidden=!d||t.locked,a.hidden=!!d||!!t.answer,d){const S=d.prompt;h(o,t.nearby?"✦ "+S+" · Act":t.guide?"Stop · "+S:"Go to "+d.label+"　"+t.distance),o.classList.toggle("ready",t.nearby)}h(l,t.message||(!d&&!t.answer?"Where should the starlight go?":"")),s.hidden=!!t.answer&&!t.message};return o.onclick=()=>{n(),t.act(e),v()},a.children[0].onclick=()=>{t.finish("keep",e),v()},a.children[1].onclick=()=>{t.finish("release",e),v()},{update:v,activate:()=>{o.hidden||o.click()}}}const L_=/小魔女|魔法师|巫师|女巫|星术师|王子|公主|女王|国王|小精灵|精灵|旅人|探险家|水手|妈妈|爸爸|奶奶|爷爷|朋友|同学|姐姐|妹妹|哥哥|弟弟|陌生人|小女孩|小男孩|老师|外婆|外公|伙伴|小孩|孩子/g,D_=/[黑白橙橘金灰]?(?:色的?|小)?(?:狐狸|猫咪|猫(?!头鹰)|狗狗|狗|兔子|兔)/g,I_=/猫头鹰|夜枭|白鹿|小鹿|梅花鹿|鹿|鲸鱼|鲸|海豚/g,N_=/跳舞|起舞|旋转|挥手|招手|奔跑|跑步|追赶|追逐|逃跑|跳跃|蹦跳|跳起来|鞠躬|低头|哭泣|哭了|睡着|睡觉|打盹|躲藏|带路|跟随|点头|唱歌|飞翔|飞舞|飞行|飞起来/g,U_=/(?:没有|并没有|并未|并不|不会|没|别|不再|从未|不是|不想|不敢|无法|不能|不)(?:一只|一个|在|再|任何|看到|看见|正在|了|地)*$/,Ba=i=>{var t;return((t=i.match(/猫头鹰|狐狸|猫|狗|兔|鹿|鲸|海豚/))==null?void 0:t[0])||i};function F_(i){var v,p;const t=i.replace(/(?:没有|没|并无|不存在|未曾)(?:看见|看到|遇到|遇见|出现)?(?:一只|一个|任何|了)?(?:猫头鹰|白鹿|小鹿|鹿|白狐狸|狐狸|小猫|猫|狗|兔子|鲸鱼|灯塔|城堡|木屋|神社|下雨|下雪|妈妈|爸爸|妹妹|哥哥)/g,""),e=[...new Set(t.match(L_)||[])].slice(0,4),n=[...new Set(t.match(D_)||[])].slice(0,3),s=[...e,...n,...t.match(I_)||[]].sort((d,x)=>x.length-d.length),r=new RegExp([...s,"我们","我","她","他","它"].join("|"),"g"),o=new Map;let a=[],l,c;for(const d of t.split(/[，。！？、；,!?\n]|然后|接着|后来|最后|随后/)){const x=[...d.matchAll(r),...d.matchAll(N_)].sort((M,E)=>M.index-E.index);let y=-1;for(const M of x){const E=M[0],S=d.slice(0,M.index);if(!U_.test(S))if(s.includes(E)||/^(我|我们|他|她|它)$/.test(E)){let g=E;if(E==="它"&&(g=c),(E==="他"||E==="她")&&(g=l),e.includes(g)?l=g:s.includes(g)&&(c=g),E==="我们"){a=e;continue}if(!g)continue;a=y>=0&&/^(和|与|跟|还有)$/.test(d.slice(y,M.index))?[...a,g]:[g],y=M.index+E.length}else for(const g of a){if(g==="我")continue;const b=Ba(g);o.has(b)||o.set(b,[]),o.get(b).push(E)}}}const u=/丢失|遗失|弄丢|丢了|找不到|寻找|找回|搜寻|藏着|藏起/.test(t),f=/迷路|受伤|走散|被困|害怕|哭泣|救出|救了|救下/.test(t),h=(v=t.match(/钥匙|项链|花束|戒指|贝壳|羽毛|信封|[一封]信(?!号)|宝石|星星|月亮|灯笼|提灯|愿灯|水晶|铃铛|蝴蝶|花瓣/))==null?void 0:v[0],m=h!=null&&h.endsWith("信")?"信笺":h||(f?"暖光":"星砂"),_=(p=t.match(/(?:交给|还给|送给|递给|送到|给了)(?:了)?([^，。！？]{1,12})/))==null?void 0:p[1];return{text:t,people:e,animals:n,actions:o,action:d=>{var x;return((x=o.get(Ba(d)))==null?void 0:x.join(" "))||""},lost:u,rescue:f,item:m,gift:h,recipient:_}}const ko={星角鹿:/白鹿|小鹿|鹿/,月光猫头鹰:/猫头鹰|夜枭/,星鲸:/鲸鱼|鲸|海豚|鱼/,朱砂鸟居:/神社|鸟居|古寺|寺庙|樱花/,引航灯塔:/灯塔|海岸|海边|海岛|航海/,松林小屋:/木屋|雪夜|雪村|小屋|山村|风车/,星塔:/城堡|宫殿|塔楼|城市|小镇/,愿灯:/提灯|灯笼|愿灯|一盏/,星瓶:/星瓶|花瓶|魔法瓶/};function O_(i,t,e){var v,p;const{text:n,item:s,lost:r,rescue:o,recipient:a}=i,l=[],c=[],u=new Set;for(const d of t){const{name:x}=d;if(u.has(x))continue;u.add(x);const y=n.search(ko[x]||x);if(y<0)continue;const M=/鸟居|灯塔|小屋|星塔|愿灯|星瓶/.test(x),E=x==="松林小屋"?((v=n.match(/小屋|木屋|风车/))==null?void 0:v[0])||"木屋":x==="引航灯塔"?"灯塔":x==="朱砂鸟居"?n.includes("神社")?"神社":"鸟居":ko[x]?n.match(ko[x])[0]:x,S=i.action(x),g=M?/灯|塔/.test(x)?"点亮":E==="风车"?"转动":/小屋/.test(x)?"敲门":"唤醒":o?"安抚":/睡/.test(S)?"轻唤":/跳舞|起舞/.test(S)?"共舞":/挥手|招手/.test(S)?"挥手":"结伴",b={at:y,target:d,label:E,verb:g,kind:M?"place":"meet"};(M?c:l).push(b)}l.sort((d,x)=>d.at-x.at),c.sort((d,x)=>d.at-x.at);const f=a&&l.find(d=>a.includes(d.label)||a.includes(Ba(d.label))),h=l.filter(d=>d!==f).slice(0,2),m={kind:"collect",label:s,verb:r?"找回":"拾取",at:i.gift?n.indexOf(i.gift):1/0};if(h.push(m),c.length&&h.push(...c.slice(0,2)),h.sort((d,x)=>d.at-x.at),o&&c.length&&l.length&&!f){const d=c[c.length-1],x=h.indexOf(d);x>=0&&h.splice(x,1),h.push({...d,verb:"护送至"})}f?h.push({...f,kind:"give",verb:"交给"}):r&&l.length&&!o&&h.push({...l[0],kind:"give",verb:"归还"}),(h.length===1||s==="钥匙"||e||/穿过|追逐|带路|跟着|逃离/.test(n))&&h.splice(h.at(-1).kind==="give"?h.length-1:h.length,0,{kind:"cross",label:e?"云上星环":"回声之门",verb:s==="钥匙"?"解锁":"穿过"});const _=f?s+"的归途":o?"迷途相遇":r?"失落的"+s:e?"逐风之旅":c.length?c[0].label+"之约":l.length?l[0].label+"的邀请":"拾光之旅";for(const d of h){const{verb:x,label:y}=d;d.prompt={归还:"把"+s+"还给"+y,共舞:"与"+y+"共舞",结伴:"邀请"+y+"同行",挥手:"向"+y+"挥手",敲门:"敲响"+y+"的门",护送至:"护送"+((p=l[0])==null?void 0:p.label)+"到"+y}[x]||x+y}return{title:_,steps:h}}function B_(i,t,e){var F,H;const{text:n,item:s}=t,o=((F=e.find(L=>L.kind==="place"))==null?void 0:F.label)||(/海|鲸/.test(n)?"潮汐深处":/森林|树/.test(n)?"林间":"夜空"),[a,l,c]=/雪|冬/.test(n)?["雪中火种","积雪下面，有一团火一直没有熄灭。","❄"]:/海|船|鲸/.test(n)?["潮汐贝壳","退潮的时候，有只贝壳叫了你的名字。","≈"]:/花|神社|鹿/.test(n)?["月下花种","有一颗种子只在月光下发芽。","❀"]:["迷途星核","有颗星星一直找不到回家的路。","✦"],u=((H=e.find(L=>L.kind==="meet"||L.kind==="give"))==null?void 0:H.label)||"守梦人";function f(L){return/狐/.test(L)?"嘘，听听我尾巴上的铃声。":/鹿/.test(L)?"我角上的光，能照见藏起来的路。":/猫头鹰/.test(L)?"咕，我在树梢看见了另一条路。":/猫/.test(L)?"喵，月亮把秘密藏在了爪印里。":/狗/.test(L)?"汪！我闻到一条熟悉的小路。":/兔/.test(L)?"我的耳朵听见了地下的回声。":/鲸/.test(L)?"跟着我的歌声，别怕深水。":/奶奶|外婆|妈妈/.test(L)?"慢些走，我还记得你小时候的愿望。":/妹妹|弟弟/.test(L)?"你终于来了！我想给你看个秘密。":"我在"+o+"等你很久了。"}const h=t.rescue?"我一路走到这里，却找不到回去的路。":t.lost?"我知道"+s+"掉在哪里了。":/伤心|难过|孤独|哭/.test(n)?"你不用一个人走完这段路。":"你也听见那阵回声了吗？",m=e.find(L=>["meet","give"].includes(L.kind))||e[0],_=[],v=new Set,p=of(i),d=p?Vo(jr()):null,x=e.filter(L=>L.kind==="meet"||L.kind==="give").map(L=>L.label).find(L=>{var $;return($=oo(i,L))==null?void 0:$.memories.some(dt=>dt.id!==i.id)}),y=p||x,M=y&&oo(i,y),E=M==null?void 0:M.memories.find(L=>L.id!==i.id),S=p?M??yn(p):null,g=S==null?void 0:S.form,b=p&&E;function U(L,$){const dt=oo(i,L);return dt?dt.line+" "+$:$}let w="direct",D=null;function I(L,$,dt){const ft=yn(L);D={name:L,line:$,options:dt,rank:i.id==="SKY"||L==="守梦人"?"":ft.rank+" ♥ "+ft.score}}function R(L,$){const dt=L.label;if(L===m)I(u,U(u,f(u)+h),[["一起继续走",$],["问起另一条路",()=>{I(u,l+" 如果绕道去找它，你愿意吗？",[["去找"+a,()=>{w="detour",e.splice(e.indexOf(L)+1,0,{kind:"secret",label:a,verb:"探查",prompt:"探查"+a}),$()}],["先完成约定",$]])}]]),E&&D.options.push([b?"✦ 与"+y+"缔结星契":"✧ 追寻"+y+"的旧梦",()=>{I(y,M.line+" 那场梦留下了一盏灯。我们把它带来吧。",[["接起两场梦",()=>{w=b?"pact":"memory",e.splice(e.indexOf(L)+1,0,{kind:"beacon",label:"旧梦之灯",prompt:"唤回《"+E.title+"》",memory:!0}),$()}],["留在此刻",$]])}]),g&&D.options.push(["✦ "+y+" · "+g.site,()=>{e.splice(e.indexOf(L)+1,0,{kind:"beacon",trial:!0,label:g.site,prompt:"与"+y+"探查"+g.site}),$()}]),d!=null&&d.count&&D.options.push(["♢ 双人秘境 · "+d.site,()=>{e.splice(e.indexOf(L)+1,0,{kind:"beacon",duo:!0,label:d.site,prompt:d.action}),$()}]);else if(L.duo)I(p,d.line,[["听听"+d.names[1]+"的想法",()=>I(d.names[1],d.reply,[[d.action,()=>{w="duet",$()}],["留待下次",$]])]]);else if(L.trial){const ft=()=>I(y,S.voice+" 《"+E.title+"》的光落在这里。"+g.story,[[g.answers[0],()=>{w="trial",$()}],[g.answers[1],()=>I(y,"光慢慢暗了下去。要不要再试一次？",[["再试一次",ft],["让它安睡",$]])]]);ft()}else if(L.memory)I(y,(E.gift?"你送的"+E.gift:"那束星光")+"还在。要把它带到下一场梦吗？",[["一起守护它",$],["把光送回过去",()=>{w=b?"homecoming":"echo",$()}]]);else if(L.kind==="secret")I(u,"它在你手心里发亮。你想把这点光留给谁？",[["送给"+u,()=>{w="bond",Ts(i,u,"gift",a),$()}],["让它照亮"+o,()=>{w="beacon",e.splice(e.indexOf(L)+1,0,{kind:"beacon",label:"许愿台",prompt:"在许愿台点灯"}),$()}]]);else if(L.kind==="meet"||L.kind==="give"){const ft=L.kind==="give";I(dt,ft?"这是给我的"+s+"吗？我还以为再也见不到它了。":f(dt)+"要我陪你走一段吗？",[[ft?"把它交给你":"请跟我来",$],["说起"+u,()=>I(dt,(w==="bond"?"我认得那束光。":"原来你们遇见了。")+"我会在这里留一盏灯。",[["点亮约定之灯",()=>{e.splice(e.indexOf(L)+1,0,{kind:"beacon",label:"约定之灯",prompt:"点亮约定之灯"}),$()}]])]])}else $()}function G(L,$){D||I(L,U(L,f(L)),[["下一步去哪儿？",()=>I(L,$?"去找"+$.label+"吧。青色星芒会指路。":"你的故事已经走到尽头，下次也许会不同。",[["谢谢你",()=>{}]])],["晚点见",()=>{}]])}function O(L){const $=D==null?void 0:D.options[L];if(!$)return;const dt=lf(D.name);Ts(i,dt,"choice",$[0]),D.main&&v.add(dt),D.main&&_.push(D.name+" · "+$[0]),D=null,$[1]()}function k(L){if(w==="duet")return{named:d.ends[L?0:1],ending:d.names.join("和")+"在"+d.site+"一同"+d.action+"。"+(L?"你把这段回忆带回了伙伴家园。":"它化作星光，为后来的人指路。"),choices:_.slice()};if(w==="trial")return{named:(S.master?"星耀 · ":"")+g.ending[L?0:1],ending:y+"与你唤醒了"+g.site+"。"+g.result[L?0:1]+(S.master?" 从此，两场梦之间多了一扇只有你们能打开的星门。":""),choices:_.slice()};if(E&&["memory","pact","homecoming","echo"].includes(w))return{named:{memory:["昨日来信","隔梦相望"],echo:["回声邮局","逆流的星"],pact:["双梦守望者","并翼星河"],homecoming:["归途灯塔","穿梦信使"]}[w][L?0:1],ending:y+(["homecoming","echo"].includes(w)?"把灯送回了《"+E.title+"》。":"把《"+E.title+"》的灯带到了这里。")+(L?"两场梦在瓶中相连。":"天上多了一道星桥。"),choices:_.slice(),source:E.id};const $=w==="bond"?L?"掌心的约定":"两颗同行星":w==="beacon"?L?"不灭的灯":"星河归途":L?"瓶底留光":"夜空来信",dt=w==="bond"?u+"收下了"+a+"，"+(L?"把一半光藏进了你的口袋。":"你们的影子化作并肩的双星。"):w==="beacon"?o+(L?"从此有了一盏永不熄灭的灯。":"亮起了一条通向银河的小路。"):u+(L?"在瓶底留下一枚印记。":"抬头看着光点飞回星空。");return{named:$,ending:dt,choices:_.slice()}}return{visitor:p,pair:d,partner:S,complete(L){var dt;const $=[];if(p&&v.add(p),d){v.add(d.names[1]);const ft=af(d,i);$.push(ft?"双人同行 "+ft+" 场 · "+d.site:"小队羁绊未保存")}for(const ft of v){if(ft==="守梦人"||i.id==="SKY")continue;if(!Ts(i,ft,"finish",L.named)){$.push("羁绊未保存");continue}const bt=yn(ft);$.push(ft+" ♥ "+bt.score+(bt.unlocked?ft===p||ft===(d==null?void 0:d.names[1])?" · "+bt.stage+(((dt=bt.form)==null?void 0:dt.name)||""):" · 可邀请同行":""))}return $.join("　")},get current(){return D},get branch(){return w},sign:c,begin(L,$){R(L,$),D&&L!==m&&["give","meet"].includes(L.kind)&&(D.line=U(D.name,D.line)),D&&(D.main=!0)},chat:G,choose(L){const $=D==null?void 0:D.main;O(L),$&&D&&(D.main=!0)},ending:k}}const ys=Math.PI*2;function z_({d:i,story:t,art:e,scene:n,group:s,put:r,shape:o,glow:a,sparks:l,heights:c,flying:u,gold:f,white:h,burst:m}){const{title:_,steps:v}=O_(t,e.targets,u),p=B_(i,t,v),d=p.visitor?Jr(p.visitor,n,e,a,p.partner):null,x=p.pair,y=x==null?void 0:x.names[1],M=y&&yn(y),E=y&&Jr(y,n,e,a,M),S=(Z,xt)=>{var z,Y,W;return((Y=(z=p.partner)==null?void 0:z.form)==null?void 0:Y.id)===Z||((W=M==null?void 0:M.form)==null?void 0:W.id)===Z||(x==null?void 0:x.index)===xt||(x==null?void 0:x.count)>=3},g=S("wind",0),b=S("moon",1),U=S("bloom",2);let w=null;function D(Z){if(!(!d||!B()||p.current)){if(w=B(),Ts(i,p.visitor,"skill",!0),y&&Ts(i,y,"skill",!0),Z(880),Rt){const xt=b?zt.length:1;for(let z=0;z<xt&&Rt;z++)Vt(zt[qt],Z);return}Ct=!wt,Dt=x?x.names.join(" × ")+" · "+x.name+" · "+(x.count>=3?"三术合一":x.power):p.visitor+"「"+p.partner.voice+"」",Et=Lt+2300}}const I=new Te({color:8911615}),R=s(n),G=s(n),O=s(n),k=(Z,xt,z,Y)=>r(Z,new le(new Ce(xt,z,6,40),Y)),F=new ge(1),H=new Ke,{item:L}=t;if(L==="钥匙"){k(R,.16,.037,f).position.y=.2,o(R,H,f,0,-.16,0,.052,.46,.052);for(const Z of[-.34,-.21])o(R,H,f,.078,Z,0,.15,.044,.052);R.rotation.z=-.54}else if(/信/.test(L)){o(R,H,h,0,0,0,.65,.4,.06);for(const Z of[-1,1])o(R,H,f,Z*.152,.082,.04,.364,.019,.014).rotation.z=Z*.58;o(R,F,I,0,0,.06,.091)}else if(/星|光|砂/.test(L))for(let Z=0;Z<5;Z++){const xt=ys*Z/5;o(R,F,f,.149*Math.sin(xt),.149*Math.cos(xt),0,.14,.24,.116).rotation.z=-xt}else if(/花|蝶|贝壳|羽毛/.test(L)){const Z=new Te({color:16759271});for(let xt=0;xt<7;xt++){const z=ys*xt/7;o(R,F,Z,.15*Math.sin(z),.15*Math.cos(z),0,.109,.192,.074).rotation.z=-z}o(R,F,f,0,0,.07,.133)}else k(R,.31,.019,f),o(R,F,I,0,0,0,.18,.28,.18);a(R,5372666,1.83,0,.94),k(G,1.46,.037,I),k(G,1.56,.018,f);for(let Z=0;Z<10;Z++){const xt=ys*Z/10;o(G,F,h,Math.sin(xt)*1.51,Math.cos(xt)*1.51,0,.064,.143,.064).rotation.z=-xt}const $=o(O,F,I,0,.35,0,.12,.24,.12);a(O,6160375,1.4,.35,.91),k(O,.42,.017,I).rotation.x=Math.PI/2;let dt=123;for(const Z of i.id+i.text)dt=Math.imul(dt,31)+Z.codePointAt(0)>>>0;const ft=()=>(dt=Math.imul(dt,1664525)+1013904223>>>0)/4294967296,bt=l(n,165,2.25,4.5,10027007,.14,ft);bt.visible=!1;const et=ft()>.5?1:-1;R.position.set(et*(1.1+ft()*1.45),0,-3-ft()*5),G.position.set(-et*(1.3+ft()*1.3),0,-8-ft()*4),G.rotation.y=et*.22;const at=(Z,xt)=>u?xt:c(Z.x,Z.z)+1.42,Tt=at(R.position,6+ft()*3);G.position.y=at(G.position,8+ft()*4);const j=s(n),nt=s(j),Q=new Te({color:16750543});for(let Z=0;Z<8;Z++){const xt=Z*ys/8;o(nt,F,Z%2?Q:f,.27*Math.sin(xt),.27*Math.cos(xt),0,.125,.29,.093).rotation.z=-xt}a(nt,16751324,2.5,0,.89);const mt=s(j);k(mt,.39,.024,f),o(mt,F,h,0,0,0,.22,.46,.22),a(mt,16764528,3,0,.93);const X=new K,J=new K,_t=new K;let St=0,wt=!1,ct="",Dt="",Et=0,Lt=0,st,Ct=!1,ht=0;const yt=new K,B=()=>v[St],$t=["☾","✦","❀"],zt=Array.from({length:3},()=>$t[Math.floor(ft()*3)]);let qt=0,Rt=!1;const Qt=s(G);k(Qt,.62,.043,f),o(Qt,new Be(.174,20,12),f,0,.12,0,1),o(Qt,H,f,0,-.11,0,.16,.41,.13),Qt.visible=L==="钥匙";function Vt(Z,xt){if(!(!Rt||!wt)){if(Z!==zt[qt]){if(U&&w===B()){Dt="花冠护住了已点亮的星纹",Et=Lt+1800,xt(440);return}qt=0,Dt="星纹熄灭了，按顺序再试一次",Et=Lt+1600,xt(262);return}qt++,xt(540+qt*112),Dt="",Et=0,qt===zt.length&&(Rt=!1,Qt.visible=!1,Yt(xt))}}function Yt(Z){const xt=B();if(!(!xt||p.current)){if(!wt){Ct=!Ct;return}if(Ct=!1,xt.kind==="cross"&&L==="钥匙"&&qt<zt.length){Rt=!0,Dt="",Et=0;return}p.begin(xt,()=>N(xt,Z))}}function N(Z,xt){const z=Z.target;z&&(z.reaction=Lt+2250),Z.kind==="meet"?(st&&st!==z&&(st.arrived=yt.clone()),st=z,yt.copy(z.p.position),Dt=Z.verb==="安抚"?Z.label+"放松下来，跟上了你":Z.label+"回应了你，与你同行"):Z.kind==="secret"?(Dt=p.branch==="bond"?"伙伴接住了光，身边亮起一圈星尘。":"远处浮现了一座许愿台。",st&&p.branch==="bond"&&a(st.p,16751057,2.8,1,.85)):Z.kind==="beacon"?(Dt="暖光穿过了整片夜空。",a(n,16758872,8,0,.9).position.copy(X)):Z.kind==="give"?(Dt=Z.label+"接过了"+L+"，向你点头",st===z&&(st=null)):Z.kind==="collect"?Dt="你拾起了"+L:Z.kind==="cross"?Dt="门后传来你自己的回声":(Dt=Z.verb==="护送至"?"暖光照亮了归途，伙伴平安到家了":Z.label+"亮起了引路的光",Z.verb==="护送至"&&st&&(st.arrived=X.clone(),st.arrived.z+=1.45,st=null)),m(X,Lt),xt(550+St*82),Et=Lt+2100,wt=!1,St++,j.visible=O.visible=R.visible=G.visible=!1}function T(Z,xt){if(ct||B())return;ct=Z==="keep"?"收藏":"放飞";const z={title:_,answer:ct,...p.ending(Z==="keep"),route:v.map(gt=>gt.prompt)},{ending:Y}=z;function W(gt){const P=gt.endings||[gt.adventure].filter(Boolean);gt.endings=[z,...P.filter(C=>(C.named||C.answer)!==z.named)],gt.adventure=z}W(i);let ot=!1;try{const gt="dream.v1."+i.id,P=localStorage.getItem(gt);if(P){const C=JSON.parse(P);C.text===i.text&&(W(C),i.endings=C.endings,localStorage.setItem(gt,JSON.stringify(C)),ot=!0)}}catch{}Dt=[Wo(i,"end"),Y+(ot?" 已写入档案 ":"")+p.complete(z)].filter(Boolean).join("　"),Et=Lt+6500,ht=Lt,xt(1174),bt.position.copy(J),bt.position.y-=1.3,bt.visible=!0}function rt(Z,xt,z,Y){Lt=z,E==null||E(xt,Y,Z,!!B()&&w===B(),X,-1),d==null||d(xt,Y,Z,!!B()&&w===B(),X),J.copy(xt);const W=B();for(const it of e.targets)if(it.arrived){const{x:Mt,z:At}=it.arrived;it.p.position.set(Mt,c(Mt,At),At),it.p.rotation.y=.12*Math.sin(Z)}if(st&&(W==null?void 0:W.kind)==="give"&&W.target===st&&(st.arrived=yt.clone(),st=null),st){const it=innerWidth<600,Mt=it?.75:1.1,At=it?3.6:2.4,Ut=_t.set(xt.x-Mt*Math.cos(Y)-At*Math.sin(Y),0,xt.z+Mt*Math.sin(Y)-At*Math.cos(Y)),lt=Z>0,Ht=lt?Math.min(1,(z-(st.last||z))*.004):1;st.last=z,yt.lerp(Ut,Ht);const Nt=st.p,It=/鲸|猫头鹰/.test(st.name);Nt.position.set(yt.x,(u?xt.y-(It?-.32:1.08):c(yt.x,yt.z)+(It?2.24:0))+(lt?.08*Math.abs(Math.sin(Z*6)):0),yt.z),Nt.rotation.y=Y+.34*Math.sin(Z*2),It&&/鲸/.test(st.name)&&Nt.scale.setScalar(.37)}if(bt.visible){const it=(z-ht)/4400;bt.rotation.y=Z*.85,bt.material.opacity=Math.max(0,1-it),ct==="放飞"&&Z?bt.position.y=J.y-1.3+5*it:bt.scale.setScalar(1-.68*Math.min(it,1)),it>=1&&(bt.visible=!1)}if(O.visible=!!W,R.visible=(W==null?void 0:W.kind)==="collect",G.visible=(W==null?void 0:W.kind)==="cross",j.visible=(W==null?void 0:W.kind)==="secret"||(W==null?void 0:W.kind)==="beacon",!W)return;if(j.visible){const it=W.kind==="secret";nt.visible=it,mt.visible=!it,j.position.set(it?-et*4:et*5,0,it?6:-5),j.position.y=at(j.position,it?7:5)+.13*Math.sin(Z*2),j.rotation.y=Math.atan2(xt.x-j.position.x,xt.z-j.position.z),nt.rotation.z=Z*.55,X.copy(j.position)}else if(R.visible)R.position.y=Tt+.15*Math.sin(Z*1.8),R.rotation.y=.76*Math.sin(Z),X.copy(R.position);else if(G.visible)X.copy(G.position);else{const it=W.target;X.copy(it.p.position),W.kind==="place"?(X.y=at(X,4.8),/星塔|灯塔|小屋/.test(it.name)&&(X.z+=2.3)):/鲸|猫头鹰/.test(it.name)||(X.y+=1.25)}O.position.copy(X),O.position.y+=W.kind==="cross"?1.86:R.visible?.66:.95,$.position.y=.35+.11*Math.sin(Z*3),O.rotation.y=Z;const ot=X.x-xt.x,gt=X.z-xt.z,P=Math.hypot(ot,gt,u?X.y-xt.y:0);wt=P<Pt.stopDistance+.46,G.visible&&L==="钥匙"&&(G.rotation.y=Math.atan2(-ot,-gt)),wt?Ct=!1:Rt=!1;const C=Math.atan2(ot,-gt)+Y,q="↑↗→↘↓↙←↖"[(Math.round(C*8/ys)%8+8)%8];Pt.distance=q+" "+Math.ceil(P)+" m"}const Pt={talk:p,frameSpeaker(Z){var gt,P;O.visible=!1;const xt=(gt=p.current)==null?void 0:gt.name,z=e.targets.find(C=>C.name===xt)||((P=v.find(C=>C.label===xt))==null?void 0:P.target);if(!z)return;const Y=z.p.position.clone();Y.y+=z.spirit||/猫头鹰|鲸/.test(z.name)?0:/鹿/.test(z.name)?1.35:/猫|狗|兔|狐/.test(z.name)?1.05:1.35;const W=z.spirit?1.15:/鲸/.test(z.name)?6:Z.aspect<.7?2.9:2.45,ot=/鲸/.test(z.name)?new K().subVectors(Z.position,Y):new K(0,0,1).applyQuaternion(z.p.quaternion);ot.y=0,ot.lengthSq()<.001&&(ot.z=1),ot.setLength(W),Z.position.copy(Y).add(ot),Z.position.y+=.24,Y.y-=W*.13,Z.lookAt(Y)},cast:D,get boost(){return Ct&&w===B()?g?(x==null?void 0:x.index)===0||(x==null?void 0:x.count)>=3?3:2:1.35:1},get stopDistance(){var Z,xt;return U&&w===B()&&((Z=B())==null?void 0:Z.kind)!=="cross"?4:((xt=B())==null?void 0:xt.kind)==="cross"?L==="钥匙"?3.65:.65:2},title:_,steps:v,code:zt,symbols:$t,rune:Vt,get locked(){return Rt},get progress(){return qt},update:rt,act:Yt,finish:T,get destination(){return Ct?X:null},get guide(){return Ct},stop(){Ct=!1},get nearby(){return wt},get step(){return B()},get index(){return St},get answer(){return ct},get message(){return Lt<Et?Dt:""}};return Pt}const Go=Math.PI*2;function k_({scene:i,group:t,shape:e,ball:n,box:s,cone:r,ink:o,gold:a,white:l,heights:c,material:u,lit:f,glow:h,moving:m,rng:_,text:v,art:p,compact:d,batch:x,flying:y}){const M=R=>R.test(v),E=u(8009282),S=u(12987942),g=u(16772561),b=u(2184310),U=(R,G)=>t(i,R,c(R,G),G),w=(R,G,O,k,F,H,L,$)=>e(R,s,G,O,k,F,H,L,$),D=(R,G,O,k,F)=>{const H=new K(...O),L=new K(...k),$=L.clone().sub(H),dt=H.lerp(L,.5);e(R,new De(.64,1,1,7),G,dt.x,dt.y,dt.z,F,$.length(),F).quaternion.setFromUnitVectors(new K(0,1,0),$.normalize())},I=M(/狐狸|猫咪|小狗|兔子/)?1.65:0;if(M(/鹿/)){const R=U(I,-1.45),G=p.register(R,"星角鹿"),O=u(M(/白鹿|雪鹿/)?16773858:13138759);e(R,n,O,0,.88,0,.34,.38,.61),e(R,n,O,0,1.19,.33,.235,.47,.233).rotation.x=.27;const k=t(R,0,1.57,.46);e(k,n,O,0,0,0,.33,.32,.34),e(k,n,g,0,-.108,.235,.207,.154,.183),e(k,n,o,0,-.066,.402,.076,.048,.04);for(const F of[-1,1]){e(k,n,O,F*.353,.154,0,.091,.205,.081).rotation.z=-F*.86,e(k,n,o,F*.168,.024,.282,.047,.067,.035),e(k,n,l,F*.16,.045,.31,.014);for(const $ of[-.33,.31])D(R,O,[.16*F,.07,$],[.196*F,.88,$],.069),e(R,n,o,F*.16,.066,$,.075,.071,.09);for(let $=0;$<5;$++)e(R,n,l,F*(.25+.056*Math.sin($*.79)),1+$%2*.081,$*.122-.26,.03);const H=[[F*.13,.2,0],[F*.23,.51,-.06],[F*.45,.68,-.1],[F*.52,.88,-.08]];for(let $=1;$<H.length;$++)D(k,a,H[$-1],H[$],.046-$*.006);D(k,a,H[1],[F*.17,.76,-.1],.023),D(k,a,H[2],[F*.36,.93,-.08],.021);const L=e(k,new ge(.048),a,...H[3],1,1.53,1);h(L,16761975,.61,0,.83)}m.push(F=>{R.rotation.y=-.42+.18*Math.sin(F),k.rotation.x=Math.sin(F*.82)*.11+G.energy*.48,k.rotation.z=.09*Math.sin(F*1.44),y&&(R.position.y=4+.2*Math.sin(F))})}if(M(/猫头鹰|夜枭/)){const R=t(i),G=p.register(R,"月光猫头鹰");e(R,n,E,0,0,0,.34,.435,.28),e(R,n,g,0,-.12,.1,.26,.29,.22);for(const O of[-1,1]){e(R,r,E,O*.205,.374,0,.139,.228,.13).rotation.z=-O*.33;for(const[F,H,L]of[[g,.194,.184],[a,.312,.109],[o,.365,.084],[l,.44,.019]])e(R,n,F,O*.14,.119,H,L);const k=t(R,O*.263,.022,0);for(let F=0;F<4;F++)e(k,n,F%2?b:E,O*(.21+F*.037),.04-F*.064,0,.288,.076,.08);m.push(F=>k.rotation.z=O*Math.sin(F*5)*.54)}e(R,r,a,0,.005,.366,.057,.152,.058).rotation.x=-2.93,m.push(O=>R.position.set(1+.58*Math.sin(O*.73),(y?5.6:2.14)+.21*Math.cos(O*1.5)+G.energy,-1.36))}if(M(/神社|鸟居|古寺|寺庙|樱花/)){const R=U(0,-6.8),G=p.register(R,"朱砂鸟居");for(const k of[-1,1]){w(R,S,2*k,2,0,.34,4.9,.35),w(R,o,2*k,.3,0,.44,1,.46),w(R,a,2*k,.82,0,.45,.075,.47),w(R,o,2*k,4.06,0,.69,.18,.6);for(let F=0;F<3;F++){const H=k*(1.34-F*.388);w(R,E,H,3.23,0,.023,.55,.023);const L=e(R,n,S,H,2.92,0,.165,.203,.165);e(R,n,a,H,2.731,0,.096,.041,.096),h(L,16750135,5,0,.89)}}w(R,S,0,3.55,0,5.64,.24,.22),w(R,S,0,4.33,0,6.16,.27,.48),w(R,o,0,4.53,0,6.7,.22,.71),w(R,E,0,3.97,.16,.58,.84,.13),e(R,new ge(.16),a,0,3.96,.26,1,1.55,.5);for(const k of[-1,1])w(R,o,k*3.39,4.62,0,.86,.21,.71).rotation.z=k*.24;const O=h(R,16756313,4,3.25,.25);m.push(k=>O.material.opacity=.19+.07*Math.sin(k)+G.energy*.62)}if(M(/灯塔|海岸|海边|海岛|航海/)){const R=U(4,-9),G=p.register(R,"引航灯塔");e(R,new Ws(1),o,0,-.25,0,3,1.12,2.7);for(let H=0;H<6;H++)e(R,new De(1-(H+1)*.065,1-H*.065,1,16),H%2?g:S,0,H+1,0,1);e(R,new De(1,1,.2,16),b,0,6.55,0,1),e(R,new De(.58,.58,1,12),a,0,7.1,0,1),e(R,r,S,0,8,0,1,.95,1);for(let H=0;H<6;H++)w(R,o,.58*Math.sin(H*Go/6),7.1,.58*Math.cos(H*Go/6),.08,1.16,.08);const O=h(R,16767626,6,7,.9),k=t(R,0,7,0),F=e(k,r,new Te({color:16772513,transparent:!0,opacity:.09,depthWrite:!1,blending:Fs}),0,0,6,1.5,12,1.5);F.rotation.x=-Math.PI/2,m.push(H=>{k.rotation.y=H*.59,O.material.opacity=.59+.32*Math.cos(H*.59)+G.energy})}if(M(/木屋|雪夜|雪村|小屋|山村|风车/)){const R=U(2.5,-6),G=p.register(R,"松林小屋");w(R,E,0,1,0,3.6,2.55,3);for(const k of[-1,1])w(R,M(/雪/)?g:b,k,2.75,0,2.7,.25,3.65).rotation.z=-k*.62,w(R,a,k*1.08,1.3,1.51,.72,.83,.06),w(R,E,k*1.08,1.3,1.56,.07,.85,.056),w(R,E,k*1.08,1.3,1.56,.74,.07,.056);e(R,new wn(2.53,1.39,4),E,0,2.78,0,1,1,.83).rotation.y=Math.PI/4,w(R,o,0,.74,1.536,.83,1.73,.09),w(R,E,1,3.31,0,.52,1.7,.62);const O=h(R,16758097,3,1.27,.62);if(O.position.z=1.64,m.push(k=>O.material.opacity=.46+.06*Math.sin(k*3)+G.energy),M(/风车/)){const k=t(R,0,3.03,1.96);for(let F=0;F<4;F++){const H=t(k);H.rotation.z=F*Go/4,w(H,E,0,1.31,0,.105,2.62,.1),w(H,g,.25,1.71,0,.44,1.65,.07)}e(k,n,a,0,0,.1,.23),m.push(F=>k.rotation.z=F*.48)}}if(M(/樱花|桃花|枫叶|秋天|落叶/)){const R=M(/枫叶|秋天|落叶/),G=f(R?16750139:16759519),O=Array.from({length:d?120:260},()=>[_()*22-11,_()*9,_()*22-11]),k=x(new as(.052),G,O.length,(H,L)=>{H.position.set(...O[L]),H.scale.set(.82,1.44,.32),H.rotation.set(0,L*.23,L)}),F=new ze;m.push(H=>{for(let L=0;L<k.count;L++){const[$,dt,ft]=O[L];F.position.set($+.58*Math.sin(H+L),(dt+9-H*.57%9)%9,ft+.39*Math.cos(L+H)),F.rotation.set(H+L,L,H*.83+L),F.scale.set(.82,1.44,.32),F.updateMatrix(),k.setMatrixAt(L,F.matrix)}k.instanceMatrix.needsUpdate=!0})}}const G_=[{kind:"人物",name:"紫色星月礼裙，宽裙摆收腰",radii:[9,7,5,3,5,4],color:"紫",detail:"星月",finish:"绒毛"},{kind:"人物",name:"青色羽翼斗篷",radii:[8,1,3,6,4,2],color:"青",detail:"羽翼",finish:"金属"},{kind:"人物",name:"粉色荷花裙",radii:[9,7,5,3,5,4],color:"粉",detail:"花瓣",finish:"水晶"},{kind:"人物",name:"银色收腰长袍",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"},{kind:"动物",name:"橙色狐狸，圆肚细颈",radii:[9,7,5,3,5,4],color:"橙",detail:"花瓣",finish:"金属"},{kind:"动物",name:"白色猫咪",radii:[9,7,5,3,5,4],color:"白",detail:"花瓣",finish:"金属"},{kind:"动物",name:"金色小狗",radii:[9,7,5,3,5,4],color:"金",detail:"花瓣",finish:"金属"},{kind:"动物",name:"银灰兔子",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"绒毛"},{kind:"建筑",name:"蓝色流线尖塔",radii:[9,6,4,3,2,1],color:"蓝",detail:"流苏",finish:"金属"},{kind:"建筑",name:"紫色洋葱圆顶",radii:[9,6,4,3,2,1],color:"紫",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"青色宝塔飞檐",radii:[9,6,4,3,2,1],color:"青",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"红色锥形钟楼",radii:[9,6,4,3,2,1],color:"红",detail:"花瓣",finish:"金属"},{kind:"物件",name:"金色流苏提灯",radii:[9,6,4,3,2,1],color:"金",detail:"流苏",finish:"金属"},{kind:"物件",name:"蓝水晶花瓶",radii:[9,7,5,3,5,4],color:"蓝",detail:"花瓣",finish:"水晶"},{kind:"物件",name:"粉色莲花灯",radii:[4,7,8,7,5,3],color:"粉",detail:"花瓣",finish:"金属"},{kind:"物件",name:"银色魔法瓶",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"}];function H_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ae;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){const f=i[u];let h=0,m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in f.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(f.attributes[_]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in f.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;o[_]===void 0&&(o[_]=[]),o[_].push(f.morphAttributes[_]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=f.index.count;else if(f.attributes.position!==void 0)_=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,u),c+=_}}if(e){let u=0;const f=[];for(let h=0;h<i.length;++h){const m=i[h].index;for(let _=0;_<m.count;++_)f.push(m.getX(_)+u);u+=i[h].attributes.position.count}l.setIndex(f)}for(const u in r){const f=Hc(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){const m=[];for(let v=0;v<o[u].length;++v)m.push(o[u][v][h]);const _=Hc(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}}return l}function Hc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const f=u.isInterleavedBufferAttribute?sn:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new En(o,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const f=l/e;for(let h=0,m=u.count;h<m;h++)for(let _=0;_<e;_++){const v=u.getComponent(h,_);a.setComponent(h+f,_,v)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const V_=new Float64Array(1);new Int32Array(V_.buffer);const $i=Math.PI*2,W_={金:16759368,银:11782911,白:16774370,蓝:3565252,青:1617071,绿:5815156,紫:10247900,粉:15892648,红:12598352,橙:15429937,黑:2498617,棕:8737331};function Zi(i,t,e,n,s,r=0,o=!1){const a=new sl(i.map((m,_)=>new Bt(m,t*_/(i.length-1)))),l=[],c=[],u=o?32:64,f=o?14:32;a.getPoints(f).forEach(({x:m,y:_},v)=>{for(let p=0;p<u;p++){const d=$i*p/u,x=e*m*(1+s*Math.cos(n*d+r*v/f));l.push(Math.cos(d)*x,_,Math.sin(d)*x);const y=v*u+p,M=v*u+(p+1)%u;v&&c.push(y-u,y,M,M,M-u,y-u)}});const h=new Ae;return h.setAttribute("position",new ce(l,3)),h.setIndex(c),h.computeVertexNormals(),h}function X_({scene:i,group:t,shape:e,put:n,ball:s,ink:r,white:o,gold:a,glow:l,moving:c,rng:u,text:f,heights:h,flying:m,compact:_}){const v=[],p=new Qe({color:16762999,metalness:.52,roughness:.23,emissive:5580808}),d=(w,D=.44)=>new Qe({color:w,roughness:D,side:xn});function x(w,D=null){const I=G_.filter(O=>O.kind===w),R=I[D??Math.floor(u()*I.length)],G=new Jt(W_[R.color]).offsetHSL((u()-.5)*.045,0,0);return{...R,color:G,fold:6+Math.floor(u()*8),curve:R.radii.map(O=>O/9*(.91+u()*.18))}}const y=(w,D,I,R=p,G=.012)=>{const O=n(w,new le(new Ce(D,G,8,44),R),0,I);return O.rotation.x=Math.PI/2,O};function M(w,D,I,R){const G=new Eu(D.map(O=>new K(...O)));return n(w,new le(new al(G,18,I,7),R))}function E(w,D){const I={p:w,name:D,energy:0};return v.push(I),I}function S(w,D){const I=/紫色|紫裙/.test(f)?0:/粉色/.test(f)?2:null,R=x("人物",I),{color:G,curve:O,fold:k}=R,F=/魔女|魔法师|巫师|女巫|星术师/.test(D),H=/公主|王子|国王|女王/.test(D),L=/探险家|旅人|水手/.test(D),$=/精灵/.test(D);F&&G.set(5719725),H&&G.set(12337516),L&&G.set(3437690),$&&G.set(4832412);const dt=d(G,R.finish==="金属"?.3:.56),ft=d(/奶奶|爷爷|老人/.test(D)?13222869:3482423),bt=d(16762777),et=d(16157831),at=t(w,0,1.5,0),Tt=E(w,D);if(F){e(at,s,dt,0,.263,-.04,.52,.052,.46),n(at,new le(Zi([1,.85,.57,.43,.2,.012],.67,.316,8,.04),dt),0,.245,-.04).rotation.z=.19,y(at,.29,.348,p,.027),e(at,new ge(.071),a,-.13,.916,-.04,1,1.62,1);const X=t(w,.58,.15,.18);e(X,new De(.025,.034,1.59,7),p,0,.72,0,1);const J=e(X,new ge(.13),a,0,1.64,0,1,1.55,1);l(J,9559807,1.13,0,.82),c.push(_t=>{J.rotation.y=_t,X.position.y=.19+.06*Math.sin(_t*2)})}else if(H){y(at,.235,.286,p,.039);for(let X=0;X<9;X++){const J=X*$i/9;e(at,new wn(.076,.202,5),p,Math.sin(J)*.23,.38,Math.cos(J)*.23,1,X%3?1:1.47,1)}e(at,new ge(.063),a,0,.352,.281,1,1.44,1)}else if(L)e(at,s,dt,0,.222,0,.42,.044,.39),e(at,s,dt,0,.281,0,.291,.164,.284),y(at,.288,.301,p,.021),e(w,s,ft,0,.881,-.235,.308,.331,.183);else if($){for(const X of[-1,1])e(at,s,bt,.294*X,.01,0,.064,.174,.064).rotation.z=-X*.95,e(at,s,p,.357*X,.1,0,.022);y(at,.24,.433,a,.012)}const j=[.44,.37,.275,.172,.196,.15].map((X,J)=>X*(.75+.32*O[J])),nt=.34+u()*.13;n(w,new le(Zi(j,1.22-nt,1,k,.076,1.8),dt),0,nt),y(w,j[0],nt+.01,p,.019),y(w,j[3]+.012,nt+(1.22-nt)*.6,p,.029),e(w,s,bt,0,1.236,0,.093,.13,.092),e(at,s,bt,0,0,0,.26,.274,.246),e(at,s,ft,0,.066,-.068,.302,.285,.265);for(let X=-4;X<=4;X++){const J=X*.285;e(at,s,ft,.232*Math.sin(J),.184+.027*Math.sin(X),.218*Math.cos(J),.077,.108+.03*Math.cos(X),.06).rotation.z=.39}const Q=[],mt=[];for(const X of[-1,1]){const J=X;e(at,s,ft,J*.245,.01,.04,.062,.193,.11),e(at,s,ft,J*.237,.221,-.086,.118,.118,.118),e(at,s,p,J*.25,-.14,.106,.025,.047,.025),mt.push(e(at,s,r,J*.103,.001,.226,.035,.05,.023)),e(at,s,o,J*.095,.019,.246,.011),e(at,s,et,J*.147,-.062,.196,.042,.019,.013),M(at,[[.065*J,.079,.233],[.108*J,.091,.218],[.144*J,.078,.199]],.009,ft);const _t=t(w,J*.173,1.158,0);e(_t,s,dt,0,-.061,0,.107,.125,.107),e(_t,s,bt,0,-.279,0,.055,.185,.056),y(_t,.058,-.39,p,.011),e(_t,s,bt,0,-.47,0,.06,.083,.053),e(_t,s,bt,.044,-.455,.029,.03,.048,.026);const St=t(w,J*.102,.57,0);e(St,s,o,0,-.26,0,.075,.275,.077),e(St,s,dt,0,-.504,.034,.094,.072,.139),e(St,s,p,0,-.48,.144,.043,.027,.025),Q.push({arm:_t,leg:St,sign:X});for(let wt=0;wt<5;wt++){const ct=wt*$i/5;e(at,s,wt%2?a:dt,J*.217+Math.cos(ct)*.042,.178+.043*Math.sin(ct),.186,.034,.032,.027)}}M(at,[[-.039,-.084,.231],[0,-.097,.232],[.039,-.084,.231]],.007,d(11289675)),y(w,.171,1.202),e(w,new ge(.054),a,0,1.12,.202,1,1.4,1);for(let X=0;X<k;X++){const J=$i*X/k;e(w,new ge(.028),a,Math.sin(J)*j[0],nt-.024,Math.cos(J)*j[0],1,1.55,1)}if($||m||R.detail==="羽翼")for(const X of[-1,1])for(let J=0;J<6;J++){const _t=e(w,s,d(J%2?16768957:16774655),X*(.38+J*.029),.83+J*.07,-.21,.085,.34+J*.036,.046);_t.rotation.z=X*(-1.99+J*.23)}return c.push(X=>{at.rotation.z=.05*Math.sin(X*1.5)+Tt.energy*.26,at.rotation.y=.12*Math.sin(X*.9),mt.forEach(J=>J.scale.y=.05*(Math.cos(X*2+1.3)>.996?.14:1))}),{limbs:Q,state:Tt}}function g(w,D,I){const R=/狐/.test(w),G=/兔/.test(w),O=/狗|犬/.test(w),k=x("动物",R?0:O?2:G?3:1),F=d(/白/.test(w)?16774107:/黑/.test(w)?3156288:/橘|橙/.test(w)?14846526:k.color,.86),H=d(16773849),L=d(16160662),$=[0,1.62,-.75][D],dt=[-1,-2.35,-3.76][D],ft=/睡|打盹/.test(I),bt=/跳|蹦/.test(I),et=/跑|追/.test(I),at=t(i,$,0,dt),Tt=t(at,0,1.07,.05),j=E(at,w);n(at,new le(Zi(k.curve.map((Q,mt)=>[.24,.35,.37,.315,.24,.175][mt]*(.74+.42*Q)),.87,1,k.fold,.018),F),0,.06),e(at,s,H,0,.49,.256,.196,.314,.117),e(Tt,s,F,0,0,0,.468,.389,.394);for(const Q of[-1,1]){const mt=t(Tt,.305*Q,.235,0);mt.rotation.z=Q*(O?-2.78:-.26);const X=G?.75:O?.43:R?.405:.295;for(const J of[!1,!0]){const _t=Zi(O?[.65,1,.89,.03]:G?[.55,1,.79,.01]:[1,.81,.48,.01],X*(J?.7:1),J?.091:.15,6,.016),St=n(mt,new le(_t,J?L:F),0,.012,J?.082:0);St.scale.z=.63}if(e(Tt,s,H,Q*.092,-.092,.344,.147,.104,.091),e(Tt,s,r,Q*.17,.019,.366,.068,.089,.04),e(Tt,s,o,Q*.154,.05,.402,.019),e(Tt,s,L,Q*.277,-.075,.313,.058,.026,.022),e(at,s,H,Q*.19,.12,.29,.145,.105,.164),!O&&!G)for(let J=0;J<3;J++)M(Tt,[[Q*.148,-.1,.424],[Q*.33,-.098+J*.026,.419],[Q*.54,-.141+J*.06,.394]],.004,o)}e(Tt,s,r,0,-.058,.446,.05,.035,.034);const nt=t(at,.227,.16,-.16);M(nt,[[0,0,0],[.31,.14,.01],[.49,.53,.01],[.37,.78,0]],R?.173:.083,F),e(nt,s,H,.37,.78,0,R?.169:.086),y(at,.265,.743,p,.03),e(at,s,a,0,.67,.298,.064),c.push(Q=>{at.position.x=$+(et?Math.sin(Q*1.8)*1.2:0),at.position.z=dt+(et?Math.cos(Q*1.8)*.66:0),at.position.y=(bt||et?Math.abs(Math.sin(Q*4))*(bt?.54:.14):0)+(m?4.24+.14*Math.sin(Q):h(at.position.x,at.position.z))+j.energy*.4,Tt.rotation.z=.091*Math.sin(Q*1.44)+j.energy*.36;const mt=ft?1-j.energy:0;Tt.rotation.x=mt*.56+j.energy*.21,at.scale.y=1-mt*.41+Math.sin(Q*2)*.015,nt.rotation.z=Math.sin(Q*(O?6:2)+j.energy*3)*(.24+.52*j.energy),at.rotation.y=.19*Math.sin(Q)})}function b(w,D,I,R){const G=t(i,w,h(w,D)-.24,D),O=x("建筑",R%4),k=.78+u()*.61,F=R%2?8:12,H=d(new Jt(6574474).lerp(O.color,.2)),L=d(O.color.clone().multiplyScalar(.6)),$=new De(k,k*1.1,I,F);n(G,new le($,H),0,I/2);const dt=O.curve.map((j,nt)=>j*[1,.95,.72,.6,.44,.2][nt]+(R%4===1?Math.sin(nt*.63)*.35:0)),ft=I+k*2.14;n(G,new le(Zi(dt,k*2.14,k*1.26,F,.056,0,_),L),0,I),e(G,new ge(.12),a,0,ft,0,1,2.8,1);const bt=[],et=[];for(let j=0;j<Math.floor(I);j++)for(let nt=0;nt<8;nt++){const Q=$i*(nt+.5)/8,mt=new nl(.105,.32,_?1:3,_?4:6);mt.translate(Math.sin(Q)*k*(1.075-j*.1/I),j+.6,Math.cos(Q)*k*(1.075-j*.1/I)),et.push(mt)}for(const j of[.36,I-.25,I,I+.12])bt.push(new Ce(k*(j<1?1.1:1.055),.041,_?4:6,_?18:32).rotateX(Math.PI/2).translate(0,j,0));for(const[j,nt]of[[bt,p],[et,a]])n(G,new le(H_(j),nt)),j.forEach(Q=>Q.dispose());const at=E(G,"星塔"),Tt=l(G,16759648,2.9,ft,.46);c.push(j=>Tt.material.opacity=.38+.14*Math.sin(j+R)+at.energy)}function U(){const w=x("物件",/灯/.test(f)?0:/花瓶/.test(f)?1:3),D=t(i,1.66,m?5.12:1.43,-.32),I=E(D,/灯/.test(f)?"愿灯":"星瓶"),R=new jh({color:w.color,emissive:w.color,emissiveIntensity:.42,roughness:.15,clearcoat:1,transparent:!0,opacity:.65,side:xn});n(D,new le(Zi(w.curve,.62,.31,w.fold,.145,2),R),0,-.31);for(const O of[-1,1])y(D,.31*w.curve[O<0?0:5],.31*O,p,.022);e(D,new ge(.119),a,0,0,0,1,1.65,1);const G=l(D,w.color,1.96,0,.65);M(D,[[-.14,.29,0],[-.17,.47,0],[0,.59,0],[.17,.47,0],[.14,.29,0]],.015,p);for(let O=0;O<6;O++){const k=$i*O/6,F=.3*w.curve[0];e(D,new ge(.04),p,F*Math.sin(k),-.38,F*Math.cos(k),1,2.5,1)}c.push(O=>{D.rotation.y=O*.63+I.energy*3,D.position.y=(m?5.1:1.42)+.095*Math.sin(O),G.material.opacity=.58+.21*Math.sin(O*2)+I.energy})}return{person:S,animal:g,tower:b,relic:U,register:E,targets:v}}const Mi=Math.PI*2;function q_(i,t,e,n,s=!1){const r=new eo,o=F_(i.text+cf(i.text)),a=o.text,l=i.plan,c=uf(a,l),u=l?[...l.places,...l.objects,...l.events,l.mood,l.action,a].join(" "):a,f=z=>z.test(u),h=f(/樱花|桃花|秋天|枫叶|落叶/),m=f(/灯塔|海|鲸|船|潜水|游泳|沙滩|湖|水面|河流|水下|大水/),_=h||f(/鹿|神社|木屋|树|森|林|花|草|山|公园|猫|狗|兔|狐狸/),v=f(/雪|冰川|冬天/),p=f(/城|宫殿|塔楼|学校|街|楼|家|房|村|车站|小镇|教室/),d=c||f(/飞|云端|天空|宇宙|星空|太空/),x=f(/雨|风暴/),y=f(/落日|夕阳|晚霞|黄昏|日出|火焰/),M=f(/黑暗|害怕|逃|追赶|恐怖|噩梦|焦虑|紧张|恐惧|不安/),E=new Jt(h?"#ff97c9":y?"#ff9969":v?"#a6e9ff":M?"#da5985":i.hue),S=new Jt(h?"#ffaccb":y?"#ff9261":M?"#8e477e":_?"#81d8cb":m?"#68bfff":"#c28aff").lerp(E,.22),g=t()*30;r.fog=new qs(S,.032);const b=z=>new Qe({color:z,roughness:.62}),U=z=>new Te({color:z});function w(z,Y,W=0,ot=0,gt=0){return Y.position.set(W,ot,gt),z.add(Y),Y}const D=(...z)=>w(z[0],new Re,...z.slice(1)),I=new Ke,R=new Be(1,s?14:24,s?10:16),G=new Ws(1),O=new wn(1,1,9);function k(z,Y,W,ot,gt,P,C,q=C,it=C){const Mt=w(z,new le(Y,W),ot,gt,P);return Mt.scale.set(C,q,it),Mt}const F=U(16770976),H=U(16775137),L=b(1381938),$=b(4405873),dt=b(v?13171455:2583668);r.add(new no(16772863,10060478,1.22));const ft=w(r,new Xs(16768693,2.35),-8,14,6);ft.castShadow=!0,Object.assign(ft.shadow.camera,{left:-16,right:16,bottom:-16,top:16,near:.3,far:45}),ft.shadow.camera.updateProjectionMatrix(),ft.shadow.mapSize.set(1024,1024),ft.shadow.normalBias=.026,ft.shadow.bias=-35e-5,w(r,new Xs(E,2.25),4,4,-7);const bt=w(r,new ld(16759399,0,5),0,0,0),et={value:0},at=new Tn({side:Ze,depthWrite:!1,uniforms:{clock:et,base:{value:S},light:{value:E},seed:{value:g}},vertexShader:`
 varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 varying vec3 v;uniform float clock,seed;uniform vec3 base,light;
 void main(){vec3 n=normalize(v);float h=max(n.y,0.);float a=atan(n.x,n.z);
 vec3 col=mix(base,vec3(.065,.036,.23),smoothstep(-.09,.38,h));
 col=mix(col,vec3(.003,.005,.046),smoothstep(.28,.85,h));
 float t=clock*.14+seed;float s=.43+.08*sin(a*4.+t)+.06*cos(7.*a-t)+.02*sin(17.*a+t);
 col+=light*(.11+.09*sin(80.*a+4.*sin(a*13.+t)))*exp(-abs(h-s)*8.);
 col+=light*.23*exp(-abs(h-s)*45.);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}),Tt=k(r,new Be(1,64,32),at,0,0,0,54),j=n(r,4800,42,32,16775935,.14,t),nt=k(r,R,H,-5,8,-25,3.15);e(nt,E,4.8,0,.85);const Q=(z,Y)=>m?0:Math.sin(z*.33+g)*Math.cos(Y*.41)*.53+.25*Math.sin(Y*.68+z*.15),mt=new li(86,86,s?80:148,s?80:148);mt.rotateX(-Math.PI/2);const X=mt.attributes.position;for(let z=0;z<X.count;z++)X.setY(z,Q(X.getX(z),X.getZ(z)));mt.computeVertexNormals();const J=b(v?11131642:_?1393746:4206693),_t=new Tn({uniforms:{clock:et,base:{value:S}},vertexShader:`
 varying vec3 v;uniform float clock;void main(){v=position;v.y=.06*sin(v.x*1.7+clock)+.07*cos(v.z*2.-clock);gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:`
 varying vec3 v;uniform float clock;uniform vec3 base;
 void main(){vec3 n=normalize(cameraPosition-v);float d=length(cameraPosition-v);
 float wave=sin(16.*v.z+clock+2.*sin(v.x*2.+clock+v.z)+sin(8.*v.x+v.z*9.)+sin(v.x*14.-v.z*17.+clock));
 float b=pow(max(dot(normalize(-n.xz),normalize(vec2(-5.,-25.)+vec2(wave*3.,0.))),0.),75.);
 vec3 col=mix(vec3(.006,.028,.115),base,.08+.042*wave+.56*exp(-.26*d)+smoothstep(4.,45.,d)*.9);
 col+=vec3(1.,.78,.55)*b*smoothstep(.25,1.,wave)*smoothstep(2.,12.,d);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});w(r,new le(mt,m?_t:J)).receiveShadow=!0;const St=new ze;function wt(z,Y,W,ot){const gt=w(r,new Yr(z,Y,s?Math.ceil(W*(W>800?.38:W>=120?.73:1)):W));for(let P=0;P<W;P++)ot(St,P),St.updateMatrix(),P<gt.count&&gt.setMatrixAt(P,St.matrix);return gt}wt(O,$,64,(z,Y)=>{const W=Y*Mi/64,ot=26+t()*10,gt=4+t()*12;z.position.set(Math.cos(W)*ot,-1,Math.sin(W)*ot),z.scale.set(4+t()*5,gt*2,6)});const ct=[];if(_||v||!m&&!p&&!d){for(let z=0;z<245;z++){const Y=t()*46-23,W=t()*46-23;if(Math.abs(Y)<3||Math.hypot(Y,W-4)<5)continue;const ot=1+t()*4;h&&Math.abs(Y)<3.2+.65*ot&&W>-12&&W<7||f(/木屋|风车|雪夜/)&&Math.hypot(Y-2.5,W+6)<5||ct.push([Y,Q(Y,W)-.2,W,ot])}wt(I,L,ct.length,(z,Y)=>{const[W,ot,gt,P]=ct[Y];z.position.set(W,ot+P*.26,gt),z.scale.set(.16,P*.9,.16)}),wt(h?new Ws(1):O,h?b(f(/枫叶|秋天|落叶/)?15297323:16753103):v?b(13493758):dt,ct.length*3,(z,Y)=>{const[W,ot,gt,P]=ct[Math.floor(Y/3)],C=Y%3;z.position.set(W,ot+P*(.46+.22*C),gt),z.scale.setScalar(P*(.28-C*.045)),z.scale.y=P*.56,h&&(z.position.x+=Math.sin(Y*3.7)*.38*P,z.position.y=ot+P*(.67+C*.13),z.scale.set(.37*P,.26*P,.34*P))})}const Dt=[],Et=[];let Lt=0;const st=f(/快乐|开心|温馨|温暖|喜悦|幸福|兴奋|愉悦/),Ct=f(/平静|宁静|安详|思念|想念|怀念/);st&&S.lerp(new Jt("#ffc584"),.42),Ct&&E.lerp(new Jt("#9fdfff"),.36);const ht=[...o.people,...(l==null?void 0:l.people)||[]],yt=X_({scene:r,group:D,shape:k,put:w,ball:R,ink:L,white:H,gold:F,glow:e,moving:Dt,rng:t,text:a,heights:Q,flying:c,compact:s});f(/灯笼|提灯|灯盏|魔法瓶|花瓶|水晶瓶|愿灯|一盏|神灯/)&&yt.relic(),k_({scene:r,group:D,shape:k,ball:R,box:I,cone:O,ink:L,gold:F,white:H,heights:Q,material:b,lit:U,glow:e,moving:Dt,rng:t,text:a,art:yt,compact:s,batch:wt,flying:c});for(const[z,Y]of[...new Set(ht)].filter(W=>W&&!/^(无|自己|我|没有|未知)$/.test(W)).slice(0,4).entries()){const W=o.action(Y),ot=/追逐|奔跑|跑步|追赶|逃跑/.test(W),gt=/跳舞|起舞|旋转/.test(W),P=/跳跃|蹦跳|跳起来/.test(W),C=/低头|鞠躬|哭|点头/.test(W),q=D(r),{limbs:it,state:Mt}=yt.person(q,Y);/小孩|孩子|小朋友/.test(Y)&&q.scale.setScalar(.73);const At=(z%2?1:-1)*((s?1.14:1.65)+Math.floor(z/2)*1.4),Ut=-1-z*.8;Dt.push(lt=>{const Ht=Math.sin(lt*(ot?7:2)+z),Nt=At+(ot?1.5*Math.sin(lt):0);q.position.set(Nt,c?4.15+.32*Math.sin(lt+z):Q(Nt,Ut),Ut),(P||gt)&&(q.position.y+=Math.abs(Math.sin(lt*3.1))*(P?.46:.15)),q.rotation.x=C?.27+.22*Math.sin(lt*2.5):0,q.rotation.z=gt?.12*Math.sin(lt*3):0,q.rotation.y=gt?lt*1.5:-At*.23;for(const{arm:It,leg:Zt,sign:oe}of it)It.rotation.z=oe===1&&(/挥手|招手/.test(W)||Mt.energy>.08)?2.54+.42*Math.sin(lt*5):oe*(c?1.42:gt?1.8+Ht*.55:.27),It.rotation.x=oe*Ht*(ot?.78:.1),Zt.rotation.x=-oe*Ht*(ot?.76:.09)}),e(q,16768407,1.3,1.25,.22)}if(c){for(let ot=0;ot<7;ot++){const gt=ot*Mi/7,P=D(r,Math.sin(gt)*12,5+Math.sin(gt*.5)*6,-Math.cos(gt)*12);P.rotation.y=-gt,Et.push(P);for(const C of[1.86,2.01])w(P,new le(new Ce(C,.022,8,80),C<2?F:H));for(let C=0;C<12;C++){const q=Mi*C/12,it=k(P,new ge(.08),H,Math.sin(q)*1.935,Math.cos(q)*1.935,0,1,C%3?1:2.8,1);it.rotation.z=-q,(!s||C%3===0)&&e(it,E,.93,0,.63)}Dt.push(C=>P.rotation.z=C*.16+ot)}const z=U(16772863);z.transparent=!0,z.opacity=.062,z.depthWrite=!1;const Y=Array.from({length:24},()=>[t()*44-22,1+t()*10,t()*44-22]);wt(new Be(1,9,6),z,120,(ot,gt)=>{const[P,C,q]=Y[Math.floor(gt/5)];ot.position.set(P+gt%5-2,C+t()*.6,q+t()),ot.scale.set(1.3+t(),.5+t()*.48,1.2)});const W=D(r);for(let ot=0;ot<9;ot++){const gt=D(W,t()*11-5,6+t()*2,-7-t()*6);for(const P of[-1,1]){const C=D(gt);k(C,R,H,P*.21,0,0,.245,.025,.091),Dt.push(q=>C.rotation.z=P*(.26+.7*Math.sin(q*4+ot)))}}Dt.push(ot=>{W.rotation.y=ot*.12,W.position.y=Math.sin(ot*.6)*1.4})}if(f(/灯|思念|心愿|愿望|怀念|庙|古镇|节日|烟火|烟花/))for(let z=0;z<24;z++){const Y=D(r,t()*26-13,0,t()*26-13),W=t()*7+2;k(Y,new De(.17,.11,.39,8),F,0,0,0,1),k(Y,I,L,0,-.2,0,.21,.022,.21),e(Y,16750402,2.4,0,.7),Dt.push(ot=>Y.position.y=W+Math.sin(ot*.54+z)*.64)}if(f(/火车|列车|地铁|车厢|铁轨/)){const z=D(r);for(let Y=0;Y<5;Y++){const W=D(z,(Y-2)*3,0,0);k(W,I,b(8926030),0,.91,0,2.92,1.35,1.4),k(W,I,L,0,1.6,0,3.01,.14,1.53);for(const ot of[-.95,0,.95])k(W,I,F,ot,1.12,0,.57,.48,1.42);for(const ot of[-.91,.91])k(W,R,L,ot,.27,0,.29,.29,.77)}Dt.push(Y=>z.position.set((Y*2+25)%50-25,c?5:.4,-6))}function B(z,Y,W,ot){if(c&&Math.hypot(z,W-4)<6)return;const gt=D(r,z,Y,W);k(gt,O,$,0,-ot*.54,0,ot,ot*1.3,ot).rotation.z=Math.PI,k(gt,G,dt,0,0,0,ot*1.06,ot*.23,ot*1.06),Dt.push(P=>gt.position.y=Y+.25*Math.sin(P*.5+z))}if(d||!_&&!p&&!m)for(let z=0;z<14;z++)B((t()-.5)*38,4+t()*8,(t()-.5)*36,.65+t()*1.8);if(p)for(let z=0;z<15;z++)yt.tower((z%2?1:-1)*(4+t()*5),12-z*1.9,2+t()*6,z);if(f(/城堡|宫殿|古堡/)){yt.tower(0,-15,9,0);for(const z of[-1,1])yt.tower(z*2.1,-14,6,1)}if(f(/鲸|鱼|海豚/)){const z=D(r),Y=yt.register(z,"星鲸"),W=new Qe({color:8709887,emissive:3579903,emissiveIntensity:.8});for(let q=0;q<54;q++){const it=t()*3.45-1.75,Mt=t()*2.4+.23,At=Math.sqrt(1-(it/2.35)**2);k(z,R,W,it,.89*At*Math.sin(Mt),.939*At*Math.cos(Mt),.012+t()*.021)}const ot=n(z,200,1.62,.84,10087167,.091,t);ot.position.y=.26;const gt=b(3701428),P=b(12774906);k(z,R,gt,0,0,0,2.35,.88,.93),k(z,R,P,-.25,-.31,0,1.94,.61,.84),k(z,R,gt,1.95,.14,0,1.54,.42,.44).rotation.z=.23;const C=D(z,3.25,.49,0);for(const q of[-1,1])k(C,R,gt,.15,0,q*.66,.55,.12,1).rotation.y=q*.5,k(z,R,gt,.1,-.37,q*.99,.53,.14,.94).rotation.z=-.37,k(z,R,L,-1.34,-.08,q*.764,.089),k(z,R,H,-1.37,-.06,q*.84,.024);for(let q=0;q<16;q++)k(z,R,H,t()*2-1,.87,t()*.13-.065,.023);Dt.push(q=>{z.position.set(Math.sin(q*.23)*5,(c?5.4:2.48)+Y.energy+Math.sin(q*.65)*.68,-4+Math.cos(q*.23)),z.rotation.set(.27,q*.23+.35,.1*Math.cos(q)),C.rotation.z=.36*Math.sin(2*q)})}if(o.animals.forEach((z,Y)=>yt.animal(z,Y,o.action(z))),f(/船|帆/)){const z=D(r,-3.5,0,-4);k(z,G,$,0,.1,0,1.4,.42,.64),k(z,I,L,0,1.24,0,.07,2.5,.07),k(z,O,H,.35,1.48,0,.74,1.88,.1),Dt.push(Y=>z.rotation.z=.09*Math.sin(Y))}if(!m&&!v&&(_||f(/花|草|花园/))){let Y=function(){return new Qe({color:16757983,emissive:7481687})};const z=Array.from({length:840},()=>{const W=t()*32-16,ot=t()*32-16;return[W,Q(W,ot),ot,.14+t()*.29]});wt(new wn(.014,1,4),dt,z.length,(W,ot)=>{const[gt,P,C,q]=z[ot];W.position.set(gt,P+q*.48,C),W.scale.set(1,q,1)}),wt(new as(1),Y(),z.length*5,(W,ot)=>{const[gt,P,C,q]=z[Math.floor(ot/5)],it=ot*Mi/5;W.position.set(gt+Math.sin(it)*.048,P+q,C+Math.cos(it)*.048),W.scale.set(.036,.038,.064),W.rotation.set(-.38,it,0,"YXZ")}),wt(G,F,z.length,(W,ot)=>{const[gt,P,C,q]=z[ot];W.position.set(gt,P+q+.026,C),W.rotation.set(0,0,0),W.scale.setScalar(.032)}),wt(new wn(1,1,3),dt,6200,W=>{const ot=t()*32-16,gt=t()*32-16,P=.06+t()*.23;W.position.set(ot,Q(ot,gt)+P*.4,gt),W.rotation.set(0,t()*Mi,.3),W.scale.set(.025,P,.024)})}const $t=n(r,1700,26,13,x?11787519:16770202,v?.17:.092,t);(x||v)&&Dt.push(z=>{const Y=$t.geometry.attributes.position;for(let W=0;W<Y.count;W++)Y.setY(W,(W*1.618+13-z*(x?4:.67)%13)%13);Y.needsUpdate=!0});const zt=i.text.split(/[，。！？、；,!?\n]+/).map(z=>z.trim()).filter(Boolean).flatMap(z=>z.match(/.{1,26}/gu)||[]).slice(0,8);zt.length||zt.push(i.title);function qt(z){const Y=w(z,new le(new Ce(.25,.009,8,36),F));Y.rotation.x=.56}let Rt=null;const Qt=zt.map((z,Y)=>{const W=Y*Mi/zt.length+.2,ot=6+Y%3*2,gt=Math.sin(W)*ot,P=4-Math.cos(W)*ot,C=c?5+Y%4*2.3:Q(gt,P)+1.35,q=k(r,new ge(.14),F,gt,C,P);return q.scale.set(1,1.75,1),e(q,16760160,1.25,0,1),qt(q),Dt.push(it=>{q.rotation.y=it,q.position.y=C+.15*Math.sin(it+Y)}),q});if(r.traverse(z=>{!s&&z.isMesh&&z.material.isMeshStandardMaterial&&(z.castShadow=!0,z.receiveShadow=!0)}),s&&!m&&!c){const z=new Tn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.015,.009,.065,.49*(1.-smoothstep(.0,.49,length(p))));}"}),Y=new li(1.5,1.2);for(const W of yt.targets){if(/星鲸|夜枭|猫头鹰|星塔|灯塔|小屋|鸟居|星瓶|愿灯/.test(W.name))continue;const ot=w(r,new le(Y,z));ot.rotation.x=-Math.PI/2,Dt.push(()=>{const{x:gt,z:P}=W.p.position;ot.position.set(gt,Q(gt,P)+.045,P),ot.rotation.order="YXZ",ot.rotation.x=-Math.PI/2-Math.atan(Q(gt,P+.5)-Q(gt,P-.5)),ot.rotation.y=Math.atan(Q(gt+.5,P)-Q(gt-.5,P))})}}const Vt=n(r,172,1,1,16768135,.16,t);Vt.visible=!1;let Yt=-1/0,N=null;function T(z,Y){Yt=Y,Vt.position.copy(z),bt.position.copy(z),bt.position.y+=.44}const rt=z_({d:i,story:o,art:yt,scene:r,group:D,put:w,shape:k,glow:e,sparks:n,heights:Q,flying:c,gold:F,white:H,burst:T}),Pt=new Set;let Z="",xt=0;return{scene:r,flying:c,quest:rt,touch(z,Y,W){var P;const ot=z.intersectObjects(yt.targets.map(C=>C.p),!0).find(C=>C.object.isMesh);if(!ot)return;let gt=ot.object;for(;gt&&gt.parent!==r;)gt=gt.parent;if(N=yt.targets.find(C=>C.p===gt),!!N){if(rt.nearby&&((P=rt.step)==null?void 0:P.target)===N){rt.act(W);return}!/塔|小屋|鸟居|灯|星瓶/.test(N.name)&&!rt.locked&&rt.talk.chat(N.name,rt.step),Z="✧ "+xe(N.name)+" · Spark activated",xt=Y+1900,T(ot.point,Y),W(920)}},get passed(){return Lt},get nearest(){return Rt},update(z,Y,W,ot,gt=0){et.value=z,Tt.position.copy(Y),j.rotation.y=z*.009;const P=Math.max(0,(W-Yt)/1350),C=Math.max(0,1-P);for(const lt of yt.targets)lt.energy=Math.max(lt===N?C:0,Math.min(1,Math.max(0,((lt.reaction||0)-W)/1800)));Vt.visible=P<1,Vt.visible&&(Vt.scale.setScalar(.12+P*1.7),Vt.material.opacity=C,Vt.rotation.y=P*2),bt.intensity=C*3,!x&&!v&&($t.rotation.y=z*.026,$t.position.y=.31*Math.sin(z*.64)),Dt.forEach(lt=>lt(z));const q=Y.y;Y.y=0,Y.clampLength(0,20);const it=Q(Y.x,Y.z)+1.6;Y.y=c?Hs.clamp(q,it,16):it,rt.update(z,Y,W,gt);for(const lt of Et){if(!lt.visible)continue;const Ht=lt.worldToLocal(Y.clone());if(Math.abs(Ht.z)<.46&&Math.hypot(Ht.x,Ht.y)<1.86){lt.visible=!1,T(lt.position,W),Lt++,ot(550+60*Lt),Z=Lt===7?"All seven gates lit":"Star gates · "+Lt+" / 7";const Nt=Wo(i,"gate"+Et.indexOf(lt));Nt&&(Z+=" · "+Nt),xt=W+1800}}let Mt=1/0;Rt=null,Qt.forEach((lt,Ht)=>{if(Pt.has(Ht))return;const Nt=Y.distanceTo(lt.position);Nt<1.85?(T(lt.position,W),Pt.add(Ht),lt.visible=!1,Z=[zt[Ht],Wo(i,"piece"+Ht)].filter(Boolean).join(" · "),xt=W+5500,ot(680+Ht*50)):Nt<Mt&&(Mt=Nt,Rt=lt.position)});const At=Rt?Math.atan2(Rt.x-Y.x,Y.z-Rt.z)+gt:0,Ut="↑↗→↘↓↙←↖"[(Math.round(At*8/Mi)%8+8)%8];return[W<xt?"「"+Z+"」":Pt.size===zt.length?"All fragments found":Ut+"  Find a spark · "+Math.ceil(Mt)+" m",Pt.size+" / "+zt.length]},dispose(){r.traverse(z=>{var Y,W;(Y=z.geometry)==null||Y.dispose(),(W=z.material)==null||W.dispose(),z.isInstancedMesh&&z.dispose()}),ft.shadow.dispose(),J.dispose(),_t.dispose()}}}const Y_=""+new URL("atlas-small-1HOPauSb.webp",import.meta.url).href,K_=""+new URL("atlas-CKfR4c88.webp",import.meta.url).href,Hn=Math.PI*2,Ee=i=>document.querySelector(i);function Vc(i){let t=17;for(const e of i)t=Math.imul(t,31)+e.charCodeAt(0)>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function J_(i,t,e,n,s,r,o){const a=new l_({canvas:i,antialias:!0}),l=new eo,c=new Je(68,1,.04,65);l.background=new Jt(1381440),l.fog=new qs(2170960,.055);const u=c.position;u.set(0,1.56,t.length?-1:2);let f=(e==null?void 0:e.yaw)||0,h=(e==null?void 0:e.pitch)??(t.length?0:.28),m=(e==null?void 0:e.idx)||0,_=null;e&&u.copy(e.pos);const v=new AbortController,p=(C,q,it)=>C.addEventListener(q,it,{signal:v.signal}),d=matchMedia("(pointer:coarse), (max-width:700px)").matches;let x=d?1.25:1.6;function y(){a.setPixelRatio(Math.min(devicePixelRatio,x)),a.setSize(innerWidth,innerHeight),c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix()}y(),p(window,"resize",y);function M(C,q,it,Mt=0,At=0,Ut=0){const lt=new le(q,it);return C.add(lt),lt.position.set(Mt,At,Ut),lt}const E=C=>new Te(C),S=new Qe({color:16761964,metalness:.48,roughness:.25}),g=new Qe({color:2433086});l.add(new no(16772607,11638271,1.6));const b=new Xs(16768687,2.6);b.position.set(3,5,3),l.add(b);function U(C,q,it,Mt=.015,At=S){const Ut=M(C,new Ce(q,Mt,8,80),At,0,it);return Ut.rotation.x=Math.PI/2,Ut}const w=new od().load(d?Y_:K_,()=>{D[1].needsUpdate=!0}),D=[0,1].map(C=>{const q=C?w.clone():w;return q.colorSpace=en,q.repeat.x=.497,q.offset.x=C*.5+.001,q.anisotropy=4,q}),I=new li(4.31,8.58),R=new De(.14,.19,8.6,12);for(let C=0;C<12;C++){const q=new Re;l.add(q),q.rotation.y=Hn*C/12;const it=D[+(C%3===0)];M(q,I,E({map:it,color:13024746}),0,4.29,-8),M(q,I,E({map:it,color:8879817}),0,-4.29,-8).scale.y=-1,M(q,R,g,2.14,4.3,-7.89);for(const Mt of[.22,7.98,8.4])M(q,new De(.25,.26,.12,12),S,2.14,Mt,-7.89)}M(l,new is(8.5,100),E({color:593193,transparent:!0,opacity:.77}),0,0).rotation.x=-Math.PI/2;for(const C of[1.2,1.32,3.21,3.28,4.75,4.83,7.5])U(l,C,.012,.01);for(let C=0;C<48;C++){const q=Hn*C/48,it=M(l,new ge(.08),S,Math.sin(q)*3.06,.018,Math.cos(q)*3.06);it.rotation.y=q,it.scale.set(.48,.12,C%4?1:3)}for(const C of[5.8,6.1,8.48])U(l,C===8.48?8:2.7,C,.045);const G=document.createElement("canvas");G.width=G.height=128;const O=G.getContext("2d"),k=O.createRadialGradient(64,64,0,64,64,64);k.addColorStop(0,"white"),k.addColorStop(.28,"#ffffff60"),k.addColorStop(1,"#ffffff00"),O.fillStyle=k,O.fillRect(0,0,128,128);const F=new Ih(G);function H(C,q,it,Mt,At){const Ut=new Ch(new gu({map:F,color:q,transparent:!0,opacity:At,blending:Fs,depthWrite:!1}));return Ut.scale.setScalar(it),Ut.position.y=Mt,C.add(Ut),Ut}function L(C,q,it,Mt,At,Ut,lt=Math.random){const Ht=[];for(let Zt=0;Zt<q;Zt++){const oe=lt()*Hn,ne=Math.sqrt(lt())*it;Ht.push(Math.sin(oe)*ne,lt()*Mt,Math.cos(oe)*ne)}const Nt=new Ae;Nt.setAttribute("position",new ce(Ht,3));const It=new vu(Nt,new el({color:At,size:Ut,map:F,transparent:!0,depthWrite:!1,blending:Fs}));return C.add(It),It}const $=L(l,2600,8,11,16768415,.073);L(l,2600,14,3,11656703,.12).position.y=8.5;const dt=[];for(let C=0;C<3;C++)U(l,1.25+C*.28,4.8,.019).rotation.set(.55+C*.9,C*1.7,.4);const ft=M(l,new Be(.44,36,24),E({color:16772541}),0,4.8);H(ft,16759912,4,0,.83);for(let C=0;C<12;C++){const q=C*Hn/12,it=M(l,new ge(.1),E({color:16766090}),Math.sin(q)*2.7,5.94,Math.cos(q)*2.7);it.scale.y=1.7}function bt(C,q){const it=Vc(C.id+C.text),Mt=q*Hn/12,At=new Re;l.add(At),At.position.set(Math.sin(Mt)*4,0,-Math.cos(Mt)*4);const Ut=new Jt(C.hue).offsetHSL((it()-.5)*.12,0,-.09);for(const[Ue,an,fi,Ri,Ci]of[[.47,.56,.08,.16,g],[.22,.37,.48,.68,g],[.44,.22,.87,.17,S],[.46,.46,.98,.09,g]])M(At,new De(Ue,an,Ri,32),Ci,0,fi);for(const[Ue,an]of[[.55,.065],[.47,.16],[.32,.4],[.245,.74],[.46,1.025]])U(At,Ue,an);U(At,.34,1.03,.012,E({color:Ut}));const lt=new Re;At.add(lt),lt.position.y=1.56;const Ht=.24+it()*.105,Nt=.85+it()*.42,It=it()*.13,Zt=[[0,-.31],[.16,-.3],[Ht,-.21],[Ht+.028,-It],[Ht,.08],[.12,.24],[.085,.29],[.09,.39]],oe=new sl(Zt.map(([Ue,an])=>new Bt(Ue,an*Nt))),ne=new rl(oe.getPoints(44),48),We=new Tn({transparent:!0,depthWrite:!1,uniforms:{tint:{value:Ut}},vertexShader:`
 varying vec3 N,V;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`
 varying vec3 N,V;uniform vec3 tint;
 void main(){vec3 n=normalize(N),v=normalize(V);float f=pow(1.-abs(dot(n,v)),2.);
 float s=pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.6,.7,.3)))),28.);
 gl_FragColor=vec4(tint*(.52+f)+vec3(f*.85+s),.23+.73*f+.68*s);
 #include <colorspace_fragment>
 }`});M(lt,ne,We);const rn=M(lt,new as(.084+it()*.04,0),new td({color:Ut,emissive:Ut,emissiveIntensity:.65,flatShading:!0})),un=U(lt,.177,0,.005);un.rotation.z=it()*3,un.rotation.x=it()*2,L(lt,85,Ht*.74,.34,16777215,.026,it).position.y=-.18,H(lt,Ut,1.6,0,.48),H(lt,Ut,.68,0,.95);const on=.39*Nt;for(const Ue of[on,on-.085])U(lt,.104,Ue,.019);M(lt,new De(.083,.07,.112,20),S,0,on+.052),M(lt,new ge(.058),E({color:Ut}),0,on+.15),U(lt,.161,-.298*Nt,.014);const fn=M(lt,new Be(.43,12,8),E({visible:!1}));fn.userData.i=q,dt.push({base:At,body:lt,core:rn,hit:fn,phase:it()*Hn})}const et=Math.floor(m/12)*12;t.slice(et,et+12).forEach(bt);const at=new Re;l.add(at);for(let C=0;C<36;C++){const q=Hn*C/36,it=2.5+Math.sin(7*q)*1.3,Mt=M(at,new ge(.06),E({color:C%2?16768161:10091263}),Math.sin(q)*it,3.4+Math.cos(q*5)*.64,Math.cos(q)*it);Mt.scale.y=1.8,H(Mt,Mt.material.color,.78,0,.7)}const Tt=Ee("#help"),j=Ee("#focusDream"),nt=Ee("#stick"),Q=new Set,mt=new Bt,X=new hl,J=getComputedStyle(nt).display!=="none";function _t(C){if(m=(C+t.length)%t.length,Math.floor(m/12)*12!==et){o({idx:m,pos:new K(0,1.56,0),yaw:-m%12*Hn/12,pitch:0});return}_=dt[m-et].base.position.clone().multiplyScalar(.51),_.y=1.56,s(460+m%12*24)}let St=!1,wt,ct=null,Dt=null,Et,Lt=0;const st=Ee("#room"),Ct=Ee("#back");let ht=null;const yt=document.createElement("button");yt.id="gate",yt.textContent=xe("✧ 伙伴家园");const B=y_(st,yt,t.length>0),$t=Yu(Ee("#tourBar"),Rt),zt=g_(Ee("#tourBar"),t,C=>{const q=C%12*Hn/12;o({idx:C,yaw:-q,pitch:0,pos:new K(Math.sin(q)*2,1.56,-Math.cos(q)*2),direct:!0})}),qt=document.createElement("button");qt.id="sail",qt.textContent=V("✧ 每周探险","✧ Weekly quest"),Ee("#tourBar").append(qt),qt.onclick=()=>{ht||ct||Dt||(rt(),B.close(),st.classList.add("visiting"),ht=d_({room:st,renderer:a,glow:H,sparks:L,keys:Q,exit:Qt,still:n,ping:s}))};function Rt(C,q){var At;if(["home","plant","wish","decor"].includes(C)&&B.invite()){ht&&Qt();return}if(C==="dream"){ht&&Qt(),B.close(),j.click();return}ht||yt.click();const it=Ee("#haven");if(!it)return;const Mt={expand:"expand",plant:"tab1",decor:"tab2",home:"tab0"}[C];Mt&&!(C==="home"&&it.querySelector("#starterTask:not([hidden])"))&&((At=it.querySelector('[data-action="'+Mt+'"]'))==null||At.click()),(C==="gather"||C==="wish")&&(it.querySelector('[data-life="open"]').click(),C==="wish"&&Ee("#islandLife [data-life=tab4]").click()),it.querySelector("section p").textContent=q}function Qt(){try{$t(Nn()),zt()}catch{}rt(),ht==null||ht.dispose(),ht=null,st.classList.remove("visiting")}yt.onclick=()=>{ct||ht||Dt||(rt(),B.close(),st.classList.add("visiting"),ht=C_(st,a,H,L,n,s,Qt,Q,mt,rt,Rt))};function Vt(C){B.close();const q=t[C],it=dt[C-et];p_(q),Et={idx:C,pos:u.clone(),yaw:f,pitch:h},_=null,rt(),Z=null,a.shadowMap.enabled=!d,a.shadowMap.type=As,ct=q_(q,Vc(q.id+q.text),H,L,d),wt=P_(st,ct.quest,s,()=>St=!1);const Mt=it.body.getWorldPosition(new K),At=new Je(68,c.aspect,.04,80);if(At.position.set(0,ct.flying?5:1.6,c.aspect<.6?5.35:4),ct.flying){const Nt=document.createElement("div");Nt.id="flight",Nt.innerHTML='<button aria-label="Up">↑</button><button aria-label="Down">↓</button>',st.append(Nt);for(const[It,Zt]of[...Nt.children].entries()){const oe=It?"lower":"raise";Zt.onpointerdown=ne=>{Zt.setPointerCapture(ne.pointerId),Q.add(oe)},Zt.onlostpointercapture=()=>Q.delete(oe)}}const Ut=new bn(d?384:640,d?384:640),lt=M(l,new is(1,64),E({map:Ut.texture,transparent:!0,depthTest:!1,fog:!1}));lt.renderOrder=100,lt.position.copy(Mt),Dt={begin:performance.now(),center:Mt,view:At,rt:Ut,portal:lt,from:c.quaternion.clone(),to:null};const Ht=c.clone();Ht.lookAt(Mt),Dt.to=Ht.quaternion,st.className="entering",Ct.textContent="‹ Museum",Ct.onclick=()=>o(Et),Ee("#add").textContent="Journal",Ee("#add").onclick=()=>r(q,Et),Ee(".heading").firstChild.textContent="✧　"+xe(q.title)+"　✧",Ee(".heading div").textContent="",j.textContent="Follow light",j.onclick=()=>{if(q.id==="SKY"&&(ct.passed>=7||!ct.nearest))return o(Et);ct.quest.stop(),St=!St},i.setAttribute("aria-label","Dream world")}function Yt(){if(!Dt)return;const{rt:C,portal:q}=Dt;l.remove(q),q.geometry.dispose(),q.material.dispose(),C.dispose(),Dt=null}function N(C){const{begin:q,center:it,view:Mt,rt:At,portal:Ut,from:lt,to:Ht}=Dt,Nt=n?1:Math.min(1,Math.max(0,(C-q)/2700)),It=Nt*Nt*(3-2*Nt);u.lerpVectors(Et.pos,it,It*.982),c.quaternion.slerpQuaternions(lt,Ht,Math.min(1,It*3)),Ut.quaternion.copy(c.quaternion),Ut.scale.setScalar(.105+.32*It),Ut.material.opacity=Math.min(1,Nt*4);const Zt=c.aspect;Mt.aspect=Zt,Mt.updateProjectionMatrix();const oe=2*u.distanceTo(it)*Math.tan(c.fov*Math.PI/360),ne=Ut.scale.x*2/oe;At.texture.repeat.set(ne/Zt,ne),At.texture.offset.set(.5-ne/Zt/2,.5-ne/2),ct.update(n?0:Nt,Mt.position,C,s),a.setRenderTarget(At),a.render(ct.scene,Mt),a.setRenderTarget(null),a.render(l,c),(ne>Math.hypot(1,Zt)||Nt===1)&&(Yt(),f=h=0,u.copy(Mt.position),Lt=n?0:Nt,st.className="dreaming",rt(),s(1046))}function T(C){if(ct)return;const q=dt[C-et];if(Math.hypot(u.x-q.base.position.x,u.z-q.base.position.z)>2.65){_t(C);return}s(880),Vt(C)}Ee("#prev").onclick=()=>_t(m-1),Ee("#next").onclick=()=>_t(m+1),j.onclick=()=>t.length?T(m):Ee("#add").click();for(const C of["#prev","#next"])Ee(C).hidden=t.length<2;p(window,"keydown",C=>{if(!document.querySelector("#friends,#islandLife[open],#weekBook[open],#album[open]")){if(ht){C.code==="Escape"?Qt():Q.add(C.code);return}if(C.code==="KeyE"&&t.length&&!C.repeat){ct&&!Dt?wt.activate():T(m);return}if(ct&&C.code==="Escape"){o(Et);return}ct!=null&&ct.flying&&C.code==="Space"&&C.preventDefault(),Q.add(C.code)}}),p(window,"keyup",C=>Q.delete(C.code));function rt(){Q.clear(),mt.set(0,0),nt.firstChild.style.transform=""}p(window,"blur",rt);function Pt(C){const q=nt.getBoundingClientRect();mt.set(C.clientX-q.left-48,C.clientY-q.top-48).clampLength(0,34),nt.firstChild.style.transform="translate("+mt.x+"px,"+mt.y+"px)",mt.divideScalar(34)}nt.onpointerdown=C=>{nt.setPointerCapture(C.pointerId),Pt(C)},nt.onpointermove=C=>{nt.hasPointerCapture(C.pointerId)&&Pt(C)},nt.onlostpointercapture=()=>{mt.set(0,0),nt.firstChild.style.transform=""};let Z;i.onpointerdown=C=>{Z||(i.setPointerCapture(C.pointerId),ht==null||ht.start(C),Z={x:C.clientX,y:C.clientY,id:C.pointerId,total:0})},i.onpointermove=C=>{if((Z==null?void 0:Z.id)!==C.pointerId)return;const q=C.clientX-Z.x,it=C.clientY-Z.y;if(Z.total+=Math.hypot(q,it),Z.x=C.clientX,Z.y=C.clientY,ht)return ht.move(C,q,it,Z.total);Z.total>5&&(_=null,f-=q*.005,h=Hs.clamp(h-it*.004,-1.18,1.4))},i.onpointercancel=C=>{C.pointerId===(Z==null?void 0:Z.id)&&(ht==null||ht.finish(!0),Z=null)},i.onpointerup=C=>{if((Z==null?void 0:Z.id)!==C.pointerId)return;const q=Z.total<6;if(Z=null,ht==null||ht.finish(q),!q||Dt)return;if(ht)return ht.tap(C);if(X.setFromCamera(new Bt(2*C.clientX/innerWidth-1,1-2*C.clientY/innerHeight),c),ct){ct.touch(X,performance.now(),s);return}const it=X.intersectObjects(dt.map(Mt=>Mt.hit),!1)[0];it&&T(et+it.object.userData.i)};let xt=performance.now();const z=new K,Y=new K,W=new K(0,1,0);let ot=0,gt=0;function P(C){var oe;const q=Math.min(.075,(C-xt)/1e3);if(xt=C,ht)return ht.frame(C);if(Dt){N(C);return}if(d&&!document.hidden&&(ot++,gt+=q,ot===60)){const ne=gt>2.25?Math.max(.85,x-.2):gt<1.25?Math.min(1.25,x+.1):x;ne!==x&&(x=ne,y()),ot=gt=0}const it=n?0:C*.001;$.rotation.y=it*.018,at.rotation.y=it*.038;const Mt=ne=>Number(Q.has(ne)),At=Mt("ArrowLeft")-Mt("ArrowRight");if(f+=At*q*1.8,z.set(Mt("KeyD")-Mt("KeyA")+mt.x,0,Mt("KeyS")-Mt("KeyW")+Mt("ArrowDown")-Mt("ArrowUp")+mt.y).clampLength(0,1),ct!=null&&ct.quest.talk.current){St=!1,rt(),wt.update();const ne=u.clone(),We=c.quaternion.clone();ct.quest.frameSpeaker(c),a.render(ct.scene,c),u.copy(ne),c.quaternion.copy(We);return}if(ct){const ne=ct.flying?Math.sign(Mt("Space")+Mt("raise")-Mt("ShiftLeft")-Mt("ShiftRight")-Mt("lower")):0;(z.lengthSq()||At||Z||ne)&&(St=!1,ct.quest.stop());const We=ct.quest.destination||(St?ct.nearest:null);if(We){z.subVectors(We,u),ct.flying||(z.y=0);const an=Math.atan2(-z.x,-z.z)-f;f+=Math.atan2(Math.sin(an),Math.cos(an))*(n?1:1-Math.exp(-q*5)),h*=Math.exp(-q*5);const fi=z.length(),Ri=ct.quest.destination?ct.quest.stopDistance:.6;u.addScaledVector(z.normalize(),n?Math.max(0,fi-Ri):Math.min(fi,q*4.4*ct.quest.boost))}else ct.flying&&(z.applyAxisAngle(new K(1,0,0),h),ne&&(z.y=ne)),u.addScaledVector(z.applyAxisAngle(W,f),q*(ct.flying?6.4:4.2));c.rotation.set(h,f,0,"YXZ"),Lt+=n?0:q;const[rn,un]=ct.update(Lt,u,C,s,f);wt.update(),(rn.startsWith("「")||!ct.nearest)&&(St=!1);const on=((oe=t[m])==null?void 0:oe.id)==="SKY"&&(ct.passed>=7||!ct.nearest);j.hidden=!on&&(!ct.nearest||rn.startsWith("「"));const fn=on?"✧ My museum":St?"Stop":"Follow light";j.textContent!==fn&&(j.textContent=fn),Tt.textContent!==rn&&(Tt.textContent=rn);const Ue=ct.flying?(J?"Hold ↑ ↓ to fly":"Space up · Shift down")+"　"+u.y.toFixed(1)+" m　✦ "+un+"　◎ "+ct.passed+"/7":"Fragments　"+un;Ee(".heading div").textContent!==Ue&&(Ee(".heading div").textContent=Ue),a.render(ct.scene,c);return}if((z.lengthSq()||At)&&(_=null),_){const ne=n?1:1-Math.exp(-q*5);u.lerp(_,ne);const We=Math.atan2(-_.x,-_.z)-f;f+=Math.atan2(Math.sin(We),Math.cos(We))*ne,h*=1-ne,u.distanceTo(_)<.01&&Math.cos(We)>.999&&(_=null)}else u.addScaledVector(z.applyAxisAngle(W,f),q*2.9);u.y=0,u.clampLength(0,7.35);for(const ne of dt)z.subVectors(u,ne.base.position),z.length()<.83&&u.copy(ne.base.position).add(z.setLength(.83));u.y=1.56,c.rotation.set(h,f,0,"YXZ"),c.getWorldDirection(Y);let Ut=.86;dt.forEach(({body:ne,base:We,core:rn,phase:un},on)=>{ne.position.y=1.56+.053*Math.sin(it*1.45+un),ne.rotation.y=it*.47+un,rn.rotation.x=it+un,z.subVectors(We.position,u),z.y=0;const fn=z.normalize().dot(Y);!_&&fn>Ut&&(Ut=fn,m=et+on)});const lt=dt[m-et],Ht=lt&&Math.hypot(u.x-lt.base.position.x,u.z-lt.base.position.z)<=2.65,Nt=lt?(Ht?"Visit":"Approach")+" · "+xe(t[m].title):"Write a dream",It=t[m],Zt=It?(t.length>12?"Room "+(et/12+1)+" · ":"")+It.date+"　·　"+It.symbols.split(" · ")[0]+"　·　"+(m+1)+" / "+t.length:"Write a dream to light a bottle";Ee(".heading div").textContent!==Zt&&(Ee(".heading div").textContent=Zt),j.textContent!==Nt&&(j.textContent=Nt,Tt.textContent=J?"Move with joystick · Drag to look · Tap a bottle":"WASD to move · Drag to look · Press E"),a.render(l,c)}return e!=null&&e.direct&&(c.rotation.set(h,f,0,"YXZ"),Vt(m)),e!=null&&e.direct||B.start(),a.setAnimationLoop(P),()=>{Yt(),Qt(),ct==null||ct.dispose(),v.abort(),a.setAnimationLoop(null),l.traverse(C=>{var q,it;(q=C.geometry)==null||q.dispose(),(it=C.material)==null||it.dispose()}),D.forEach(C=>C.dispose()),F.dispose(),a.dispose(),a.forceContextLoss()}}export{J_ as explore};
