import{s as P,j as ss,c as Dn,l as An,t as js,p as ln,a as Se,f as kn,i as Is,b as Ko,d as Jc,e as Or,g as Yr,r as af,h as fo,k as lf,m as Ii,n as vi,o as cf,q as uf,u as Pl,v as ff,w as Br,x as hf,y as Zo,z as df,A as ho,B as pf,C as Fs,D as mf,E as Jo,F as gf,G as xf}from"./index-D6ijmCGy.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xa="188",_f=0,Ll=1,vf=2,Os=1,Mf=2,Ns=3,Ti=0,rn=1,En=2,ns=0,Bs=1,Xs=2,Dl=3,Il=4,Sf=5,ji=100,yf=101,bf=102,Ef=103,wf=104,Tf=200,Af=201,Rf=202,Cf=203,$c=204,Qc=205,Pf=206,Lf=207,Df=208,If=209,Nf=210,Uf=211,Ff=212,Of=213,Bf=214,$o=0,Qo=1,jo=2,qs=3,ta=4,ea=5,na=6,ia=7,qa=0,zf=1,kf=2,ei=0,jc=1,tu=2,eu=3,nu=4,iu=5,su=6,ru=7,ou=300,hi=301,Ai=302,zr=303,kr=304,sa=1e3,jn=1001,ra=1002,Fe=1003,po=1004,Nl=1005,an=1006,Gf=1007,rs=1008,hn=1009,au=1010,lu=1011,Ys=1012,Ya=1013,Hn=1014,dn=1015,Vn=1016,Ka=1017,Za=1018,os=1020,cu=35902,uu=35899,fu=1021,hu=1022,Gn=1023,ii=1026,$n=1027,Ja=1028,$a=1029,Ri=1030,Qa=1031,ja=1033,Gr=33776,Hr=33777,Vr=33778,Wr=33779,oa=35840,aa=35841,la=35842,ca=35843,ua=36196,fa=37492,ha=37496,da=37488,pa=37489,Kr=37490,ma=37491,ga=37808,xa=37809,_a=37810,va=37811,Ma=37812,Sa=37813,ya=37814,ba=37815,Ea=37816,wa=37817,Ta=37818,Aa=37819,Ra=37820,Ca=37821,Pa=36492,La=36494,Da=36495,Ia=36283,Na=36284,Zr=36285,Ua=36286,Hf=3200,Jr=0,Vf=1,fi="",fn="srgb",$r="srgb-linear",Qr="linear",ye="srgb",mo=7680,Wf=519,Xf=512,qf=513,Yf=514,du=515,Kf=516,Zf=517,pu=518,mu=519,gu=35044,Ul="300 es",wn=2e3,Ks=2001;function Jf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $f(){const i=Zs("canvas");return i.style.display="block",i}const Fl={};function jr(...i){const t="THREE."+i.shift();console.log(t,...i)}function xu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=xu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function xe(...i){i=xu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Tn(...i){const t=i.join(" ");t in Fl||(Fl[t]=!0,oe(...i))}function Qf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const jf={[$o]:$o,[jo]:na,[ta]:ta,[qs]:ea,[Qo]:Qo,[na]:jo,[ia]:ia,[ea]:qs};class Li{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ol=1234567;const zs=Math.PI/180,Js=180/Math.PI;function pi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function tl(i,t){return(i%t+t)%t}function th(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function eh(i,t,e){return i!==t?(e-i)/(t-i):0}function ks(i,t,e){return(1-e)*i+e*t}function nh(i,t,e,n){return ks(i,t,1-Math.exp(-e*n))}function ih(i,t=1){return t-Math.abs(tl(i,t*2)-t)}function sh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function rh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function oh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ah(i,t){return i+Math.random()*(t-i)}function lh(i){return i*(.5-Math.random())}function ch(i){i!==void 0&&(Ol=i);let t=Ol+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function uh(i){return i*zs}function fh(i){return i*Js}function hh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function dh(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function to(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ph(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),p=o((t-n)/2),d=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*f,l*p,a*c);break;case"YZY":i.set(l*p,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*p,a*u,a*c);break;case"XZX":i.set(a*u,l*x,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*x,a*c);break;case"ZYZ":i.set(l*x,l*d,a*u,a*c);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function el(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=oo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function nl(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=oo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const as={DEG2RAD:zs,RAD2DEG:Js,generateUUID:pi,clamp:ce,euclideanModulo:tl,mapLinear:th,inverseLerp:eh,lerp:ks,damp:nh,pingpong:ih,smoothstep:sh,smootherstep:rh,randInt:oh,randFloat:ah,randFloatSpread:lh,seededRandom:ch,degToRad:uh,radToDeg:fh,isPowerOfTwo:hh,ceilPowerOfTwo:dh,floorPowerOfTwo:to,setQuaternionFromProperEuler:ph,normalize:nl,denormalize:el},Sl=class Sl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sl.prototype.isVector2=!0;let Gt=Sl;class ms{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],p=r[o+0],d=r[o+1],x=r[o+2],v=r[o+3];if(f!==v||l!==p||c!==d||u!==x){let m=l*p+c*d+u*x+f*v;m<0&&(p=-p,d=-d,x=-x,v=-v,m=-m);let h=1-a;if(m<.9995){const _=Math.acos(m),S=Math.sin(_);h=Math.sin(h*_)/S,a=Math.sin(a*_)/S,l=l*h+p*a,c=c*h+d*a,u=u*h+x*a,f=f*h+v*a}else{l=l*h+p*a,c=c*h+d*a,u=u*h+x*a,f=f*h+v*a;const _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],p=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+u*f+l*d-c*p,t[e+1]=l*x+u*p+c*f-a*d,t[e+2]=c*x+u*d+a*p-l*f,t[e+3]=u*x-a*f-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),p=l(n/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=p*u*f+c*d*x,this._y=c*d*f-p*u*x,this._z=c*u*x+p*d*f,this._w=c*u*f-p*d*x;break;case"YXZ":this._x=p*u*f+c*d*x,this._y=c*d*f-p*u*x,this._z=c*u*x-p*d*f,this._w=c*u*f+p*d*x;break;case"ZXY":this._x=p*u*f-c*d*x,this._y=c*d*f+p*u*x,this._z=c*u*x+p*d*f,this._w=c*u*f-p*d*x;break;case"ZYX":this._x=p*u*f-c*d*x,this._y=c*d*f+p*u*x,this._z=c*u*x-p*d*f,this._w=c*u*f+p*d*x;break;case"YZX":this._x=p*u*f+c*d*x,this._y=c*d*f+p*u*x,this._z=c*u*x-p*d*f,this._w=c*u*f-p*d*x;break;case"XZY":this._x=p*u*f-c*d*x,this._y=c*d*f-p*u*x,this._z=c*u*x+p*d*f,this._w=c*u*f+p*d*x;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],p=n+a+f;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const yl=class yl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return go.copy(this).projectOnVector(t),this.sub(go)}reflect(t){return this.sub(go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yl.prototype.isVector3=!0;let K=yl;const go=new K,Bl=new ms,bl=class bl{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],p=n[2],d=n[5],x=n[8],v=s[0],m=s[3],h=s[6],_=s[1],S=s[4],M=s[7],b=s[2],y=s[5],g=s[8];return r[0]=o*v+a*_+l*b,r[3]=o*m+a*S+l*y,r[6]=o*h+a*M+l*g,r[1]=c*v+u*_+f*b,r[4]=c*m+u*S+f*y,r[7]=c*h+u*M+f*g,r[2]=p*v+d*_+x*b,r[5]=p*m+d*S+x*y,r[8]=p*h+d*M+x*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,p=a*l-u*r,d=c*r-o*l,x=e*f+n*p+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return t[0]=f*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=p*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xo.makeScale(t,e)),this}rotate(t){return Tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xo.makeRotation(-t)),this}translate(t,e){return Tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};bl.prototype.isMatrix3=!0;let le=bl;const xo=new le,zl=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kl=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mh(){const i={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$r]:{primaries:t,whitePoint:n,transfer:Qr,toXYZ:zl,fromXYZ:kl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:zl,fromXYZ:kl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}const me=mh();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ni;class gh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ni===void 0&&(Ni=Zs("canvas")),Ni.width=t.width,Ni.height=t.height;const s=Ni.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ni}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Zs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xh=0;class il{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_o(s[o].image)):r.push(_o(s[o]))}else r=_o(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function _o(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}let _h=0;const vo=new K;class Xe extends Li{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,n=jn,s=jn,r=an,o=rs,a=Gn,l=hn,c=Xe.DEFAULT_ANISOTROPY,u=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=pi(),this.name="",this.source=new il(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vo).x}get height(){return this.source.getSize(vo).y}get depth(){return this.source.getSize(vo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sa:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sa:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=ou;Xe.DEFAULT_ANISOTROPY=1;const El=class El{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=ce(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],f=l[8],p=l[1],d=l[5],x=l[9],v=l[2],m=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,M=(d+1)/2,b=(h+1)/2,y=(u+p)/4,g=(f+v)/4,E=(x+m)/4;return S>M&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=y/n,r=g/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=E/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=g/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-x)*(m-x)+(f-v)*(f-v)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(f-v)/_,this.z=(p-u)/_,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};El.prototype.isVector4=!0;let Ce=El;class vh extends Li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){const a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new il(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends vh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class _u extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mh extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const ro=class ro{constructor(t,e,n,s,r,o,a,l,c,u,f,p,d,x,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,p,d,x,v,m)}set(t,e,n,s,r,o,a,l,c,u,f,p,d,x,v,m){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=p,h[3]=d,h[7]=x,h[11]=v,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ro().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Ui.setFromMatrixColumn(t,0).length(),r=1/Ui.setFromMatrixColumn(t,1).length(),o=1/Ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const p=o*u,d=o*f,x=a*u,v=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+x*c,e[5]=p-v*c,e[9]=-a*l,e[2]=v-p*c,e[6]=x+d*c,e[10]=o*l}else if(t.order==="YXZ"){const p=l*u,d=l*f,x=c*u,v=c*f;e[0]=p+v*a,e[4]=x*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-x,e[6]=v+p*a,e[10]=o*l}else if(t.order==="ZXY"){const p=l*u,d=l*f,x=c*u,v=c*f;e[0]=p-v*a,e[4]=-o*f,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*u,e[9]=v-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const p=o*u,d=o*f,x=a*u,v=a*f;e[0]=l*u,e[4]=x*c-d,e[8]=p*c+v,e[1]=l*f,e[5]=v*c+p,e[9]=d*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const p=o*l,d=o*c,x=a*l,v=a*c;e[0]=l*u,e[4]=v-p*f,e[8]=x*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*f+x,e[10]=p-v*f}else if(t.order==="XZY"){const p=o*l,d=o*c,x=a*l,v=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=p*f+v,e[5]=o*u,e[9]=d*f-x,e[2]=x*f-d,e[6]=a*u,e[10]=v*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sh,t,yh)}lookAt(t,e,n){const s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ai.crossVectors(n,cn),ai.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ai.crossVectors(n,cn)),ai.normalize(),sr.crossVectors(cn,ai),s[0]=ai.x,s[4]=sr.x,s[8]=cn.x,s[1]=ai.y,s[5]=sr.y,s[9]=cn.y,s[2]=ai.z,s[6]=sr.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],p=n[9],d=n[13],x=n[2],v=n[6],m=n[10],h=n[14],_=n[3],S=n[7],M=n[11],b=n[15],y=s[0],g=s[4],E=s[8],I=s[12],w=s[1],L=s[5],O=s[9],A=s[13],G=s[2],k=s[6],U=s[10],H=s[14],q=s[3],C=s[7],Y=s[11],ut=s[15];return r[0]=o*y+a*w+l*G+c*q,r[4]=o*g+a*L+l*k+c*C,r[8]=o*E+a*O+l*U+c*Y,r[12]=o*I+a*A+l*H+c*ut,r[1]=u*y+f*w+p*G+d*q,r[5]=u*g+f*L+p*k+d*C,r[9]=u*E+f*O+p*U+d*Y,r[13]=u*I+f*A+p*H+d*ut,r[2]=x*y+v*w+m*G+h*q,r[6]=x*g+v*L+m*k+h*C,r[10]=x*E+v*O+m*U+h*Y,r[14]=x*I+v*A+m*H+h*ut,r[3]=_*y+S*w+M*G+b*q,r[7]=_*g+S*L+M*k+b*C,r[11]=_*E+S*O+M*U+b*Y,r[15]=_*I+S*A+M*H+b*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],p=t[10],d=t[14],x=t[3],v=t[7],m=t[11],h=t[15],_=l*d-c*p,S=a*d-c*f,M=a*p-l*f,b=o*d-c*u,y=o*p-l*u,g=o*f-a*u;return e*(v*_-m*S+h*M)-n*(x*_-m*b+h*y)+s*(x*S-v*b+h*g)-r*(x*M-v*y+m*g)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],p=t[10],d=t[11],x=t[12],v=t[13],m=t[14],h=t[15],_=e*a-n*o,S=e*l-s*o,M=e*c-r*o,b=n*l-s*a,y=n*c-r*a,g=s*c-r*l,E=u*v-f*x,I=u*m-p*x,w=u*h-d*x,L=f*m-p*v,O=f*h-d*v,A=p*h-d*m,G=_*A-S*O+M*L+b*w-y*I+g*E;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/G;return t[0]=(a*A-l*O+c*L)*k,t[1]=(s*O-n*A-r*L)*k,t[2]=(v*g-m*y+h*b)*k,t[3]=(p*y-f*g-d*b)*k,t[4]=(l*w-o*A-c*I)*k,t[5]=(e*A-s*w+r*I)*k,t[6]=(m*M-x*g-h*S)*k,t[7]=(u*g-p*M+d*S)*k,t[8]=(o*O-a*w+c*E)*k,t[9]=(n*w-e*O-r*E)*k,t[10]=(x*y-v*M+h*_)*k,t[11]=(f*M-u*y-d*_)*k,t[12]=(a*I-o*L-l*E)*k,t[13]=(e*L-n*I+s*E)*k,t[14]=(v*S-x*b-m*_)*k,t[15]=(u*b-f*S+p*_)*k,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,p=r*c,d=r*u,x=r*f,v=o*u,m=o*f,h=a*f,_=l*c,S=l*u,M=l*f,b=n.x,y=n.y,g=n.z;return s[0]=(1-(v+h))*b,s[1]=(d+M)*b,s[2]=(x-S)*b,s[3]=0,s[4]=(d-M)*y,s[5]=(1-(p+h))*y,s[6]=(m+_)*y,s[7]=0,s[8]=(x+S)*g,s[9]=(m-_)*g,s[10]=(1-(p+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ui.set(s[0],s[1],s[2]).length();const a=Ui.set(s[4],s[5],s[6]).length(),l=Ui.set(s[8],s[9],s[10]).length();r<0&&(o=-o),vn.copy(this);const c=1/o,u=1/a,f=1/l;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=u,vn.elements[5]*=u,vn.elements[6]*=u,vn.elements[8]*=f,vn.elements[9]*=f,vn.elements[10]*=f,e.setFromRotationMatrix(vn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=wn,l=!1){const c=this.elements,u=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s);let x,v;if(l)x=r/(o-r),v=o*r/(o-r);else if(a===wn)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ks)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=wn,l=!1){const c=this.elements,u=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s);let x,v;if(l)x=1/(o-r),v=o/(o-r);else if(a===wn)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ks)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ro.prototype.isMatrix4=!0;let ve=ro;const Ui=new K,vn=new ve,Sh=new K(0,0,0),yh=new K(1,1,1),ai=new K,sr=new K,cn=new K,Gl=new ve,Hl=new ms;class si{constructor(t=0,e=0,n=0,s=si.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}si.DEFAULT_ORDER="XYZ";class sl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let bh=0;const Vl=new K,Fi=new ms,Xn=new ve,rr=new K,Ss=new K,Eh=new K,wh=new ms,Wl=new K(1,0,0),Xl=new K(0,1,0),ql=new K(0,0,1),Yl={type:"added"},Th={type:"removed"},Oi={type:"childadded",child:null},Mo={type:"childremoved",child:null};let So=!0,yo=!0;class qe extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qe.DEFAULT_UP.clone();const t=new K,e=new si,n=new ms,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new le}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=So,this.matrixWorldAutoUpdate=yo,this.matrixWorldNeedsUpdate=!1,this.layers=new sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(Wl,t)}rotateY(t){return this.rotateOnAxis(Xl,t)}rotateZ(t){return this.rotateOnAxis(ql,t)}translateOnAxis(t,e){return Vl.copy(t).applyQuaternion(this.quaternion),this.position.add(Vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wl,t)}translateY(t){return this.translateOnAxis(Xl,t)}translateZ(t){return this.translateOnAxis(ql,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rr.copy(t):rr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Ss,rr,this.up):Xn.lookAt(rr,Ss,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(Xn),this.quaternion.premultiply(Fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yl),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Th),Mo.child=t,this.dispatchEvent(Mo),Mo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yl),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,Eh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,wh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),p=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),So}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),So=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yo=t}}qe.DEFAULT_UP=new K(0,1,0);class Pe extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ah={type:"move"};class bo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),h=this._getHandJoint(c,v);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&p>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ah)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mn={h:0,s:0,l:0},Mi={h:0,s:0,l:0};function Eo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ne{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=tl(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Eo(o,r,t+1/3),this.g=Eo(o,r,t),this.b=Eo(o,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){const n=vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return me.workingToColorSpace($e.copy(this),t),Math.round(ce($e.r*255,0,255))*65536+Math.round(ce($e.g*255,0,255))*256+Math.round(ce($e.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace($e.copy(this),e);const n=$e.r,s=$e.g,r=$e.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=fn){me.workingToColorSpace($e.copy(this),t);const e=$e.r,n=$e.g,s=$e.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mn),this.setHSL(Mn.h+t,Mn.s+e,Mn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mn),t.getHSL(Mi),Mn.s===0&&(Mn.h=Mi.h),Mi.s===0&&(Mi.h=Mn.h);const n=ks(Mn.h,Mi.h,e),s=ks(Mn.s,Mi.s,e),r=ks(Mn.l,Mi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new ne;ne.NAMES=vu;class gs{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ne(t),this.density=e}clone(){return new gs(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class tr extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Sn=new K,qn=new K,wo=new K,Yn=new K,Bi=new K,zi=new K,Kl=new K,To=new K,Ao=new K,Ro=new K,Co=new Ce,Po=new Ce,Lo=new Ce;class Qn{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Sn.subVectors(s,e),qn.subVectors(n,e),wo.subVectors(t,e);const o=Sn.dot(Sn),a=Sn.dot(qn),l=Sn.dot(wo),c=qn.dot(qn),u=qn.dot(wo),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const p=1/f,d=(c*l-a*u)*p,x=(o*u-a*l)*p;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Co.setScalar(0),Po.setScalar(0),Lo.setScalar(0),Co.fromBufferAttribute(t,e),Po.fromBufferAttribute(t,n),Lo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Co,r.x),o.addScaledVector(Po,r.y),o.addScaledVector(Lo,r.z),o}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),qn.subVectors(t,e),Sn.cross(qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Sn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Qn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Bi.subVectors(s,n),zi.subVectors(r,n),To.subVectors(t,n);const l=Bi.dot(To),c=zi.dot(To);if(l<=0&&c<=0)return e.copy(n);Ao.subVectors(t,s);const u=Bi.dot(Ao),f=zi.dot(Ao);if(u>=0&&f<=u)return e.copy(s);const p=l*f-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Bi,o);Ro.subVectors(t,r);const d=Bi.dot(Ro),x=zi.dot(Ro);if(x>=0&&d<=x)return e.copy(r);const v=d*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(zi,a);const m=u*x-d*f;if(m<=0&&f-u>=0&&d-x>=0)return Kl.subVectors(r,s),a=(f-u)/(f-u+(d-x)),e.copy(s).addScaledVector(Kl,a);const h=1/(m+v+p);return o=v*h,a=p*h,e.copy(n).addScaledVector(Bi,o).addScaledVector(zi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Di{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)),or.applyMatrix4(t.matrixWorld),this.union(or)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ys),ar.subVectors(this.max,ys),ki.subVectors(t.a,ys),Gi.subVectors(t.b,ys),Hi.subVectors(t.c,ys),!Do(Rh,ki,Gi,Hi,ar)))return!1;li.subVectors(Gi,ki),ci.subVectors(Hi,Gi),Si.subVectors(ki,Hi);let e=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Si.z,Si.y,li.z,0,-li.x,ci.z,0,-ci.x,Si.z,0,-Si.x,-li.y,li.x,0,-ci.y,ci.x,0,-Si.y,Si.x,0];return Do(e,ki,Gi,Hi,ar)?(lr.crossVectors(li,ci),e=[lr.x,lr.y,lr.z],Do(e,ki,Gi,Hi,ar)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Kn=[new K,new K,new K,new K,new K,new K,new K,new K],yn=new K,or=new Di,ki=new K,Gi=new K,Hi=new K,li=new K,ci=new K,Si=new K,ys=new K,ar=new K,lr=new K,yi=new K,Rh=[1,0,0,0,1,0,0,0,1];function Do(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){yi.fromArray(i,r);const a=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),l=t.dot(yi),c=e.dot(yi),u=n.dot(yi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Be=new K,cr=new Gt;let Ch=0;class Cn extends Li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ch++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gu,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?oo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):el(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):nl(t,this.array)}}class Mu extends Cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Su extends Cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends Cn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Ph=new Di,bs=new K,Io=new K;class xs{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ph.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);const e=bs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(Io)),this.expandByPoint(bs.copy(t.center).sub(Io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Lh=0;const mn=new ve,No=new qe,Vi=new K,un=new Di,Es=new Di,Un=new K,ur=new K,fr=new K;class Oe extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jf(t)?Su:Mu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return No.lookAt(t),No.updateMatrix(),this.applyMatrix4(No.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(ur.addVectors(this.boundingBox.min,un.min),fr.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(ur),this.boundingBox.expandByPoint(fr)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Es.setFromBufferAttribute(a),this.morphTargetsRelative?(ur.addVectors(un.min,Es.min),fr.addVectors(un.max,Es.max),un.expandByPoint(ur),un.expandByPoint(fr)):(un.expandByPoint(Es.min),un.expandByPoint(Es.max))}un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Un));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Un.fromBufferAttribute(a,c),l&&(Vi.fromBufferAttribute(t,c),Un.add(Vi)),s=Math.max(s,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new K,l[I]=new K;const u=new K,f=new K,p=new K,d=new Gt,x=new Gt,v=new Gt,m=new K,h=new K;function _(I,w,L){c[I]=c[w]=c[L]=1,u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,w),p.fromBufferAttribute(n,L),d.fromBufferAttribute(r,I),x.fromBufferAttribute(r,w),v.fromBufferAttribute(r,L),f.sub(u),p.sub(u),x.sub(d),v.sub(d);const O=1/(x.x*v.y-v.x*x.y);isFinite(O)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(p,-x.y).multiplyScalar(O),h.copy(p).multiplyScalar(x.x).addScaledVector(f,-v.x).multiplyScalar(O),a[I].add(m),a[w].add(m),a[L].add(m),l[I].add(h),l[w].add(h),l[L].add(h))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,w=S.length;I<w;++I){const L=S[I],O=L.start,A=L.count;for(let G=O,k=Math.min(t.count,O+A);G<k;G+=3)_(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const M=new K,b=new K,y=new K,g=new K;function E(I){y.fromBufferAttribute(s,I),g.copy(y);const w=a[I];M.copy(w),M.sub(y.multiplyScalar(y.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),b.crossVectors(g,w);const O=b.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,O)}for(let I=0,w=n.count;I<w;++I)c[I]&&E(I);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);const s=new K,r=new K,o=new K,a=new K,l=new K,c=new K,u=new K,f=new K;if(t)for(let p=0,d=t.count;p<d;p+=3){const x=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Un.fromBufferAttribute(t,e),Un.normalize(),t.setXYZ(e,Un.x,Un.y,Un.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(l.length*u);let d=0,x=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let h=0;h<u;h++)p[x++]=c[d++]}return new Cn(p,u,f)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Oe,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){const p=c[u],d=t(p,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){const d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],f=r[c];for(let p=0,d=f.length;p<d;p++)u.push(f[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gu,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Zl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Zl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Zl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const tn=new K;class eo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?oo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new eo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):el(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):nl(t,this.data.array)}}const Uo=new K,Ih=new K,Nh=new le;class bn{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Uo.subVectors(n,e).cross(Ih.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Uo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Nh.getNormalMatrix(t),s=this.coplanarPoint(Uo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Uh=0;class mi extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=Bs,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=Qc,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class yu extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Wi;const ws=new K,Xi=new K,qi=new K,Yi=new Gt,Ts=new Gt,bu=new ve,hr=new K,As=new K,dr=new K,Jl=new Gt,Fo=new Gt,$l=new Gt;class Fh extends qe{constructor(t=new yu){if(super(),this.isSprite=!0,this.type="Sprite",Wi===void 0){Wi=new Oe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dh(e,5);Wi.setIndex([0,1,2,0,2,3]),Wi.setAttribute("position",new eo(n,3,0,!1)),Wi.setAttribute("uv",new eo(n,2,3,!1))}this.geometry=Wi,this.material=t,this.center=new Gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xi.setFromMatrixScale(this.matrixWorld),bu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xi.multiplyScalar(-qi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;pr(hr.set(-.5,-.5,0),qi,o,Xi,s,r),pr(As.set(.5,-.5,0),qi,o,Xi,s,r),pr(dr.set(.5,.5,0),qi,o,Xi,s,r),Jl.set(0,0),Fo.set(1,0),$l.set(1,1);let a=t.ray.intersectTriangle(hr,As,dr,!1,ws);if(a===null&&(pr(As.set(-.5,.5,0),qi,o,Xi,s,r),Fo.set(0,1),a=t.ray.intersectTriangle(hr,dr,As,!1,ws),a===null))return;const l=t.ray.origin.distanceTo(ws);l<t.near||l>t.far||e.push({distance:l,point:ws.clone(),uv:Qn.getInterpolation(ws,hr,As,dr,Jl,Fo,$l,new Gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function pr(i,t,e,n,s,r){Yi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ts.x=r*Yi.x-s*Yi.y,Ts.y=s*Yi.x+r*Yi.y):Ts.copy(Yi),i.copy(t),i.x+=Ts.x,i.y+=Ts.y,i.applyMatrix4(bu)}const Zn=new K,Oo=new K,mr=new K,gr=new K;class rl{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oo.copy(t).add(e).multiplyScalar(.5),mr.copy(e).sub(t).normalize(),gr.copy(this.origin).sub(Oo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(mr),a=gr.dot(this.direction),l=-gr.dot(mr),c=gr.lengthSq(),u=Math.abs(1-o*o);let f,p,d,x;if(u>0)if(f=o*l-a,p=o*a-l,x=r*u,f>=0)if(p>=-x)if(p<=x){const v=1/u;f*=v,p*=v,d=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p<=-x?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c):p<=x?(f=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Oo).addScaledVector(mr,p),d}intersectSphere(t,e){if(t.radius<0)return null;Zn.subVectors(t.center,this.origin);const n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=t.x-o.x,p=t.y-o.y,d=t.z-o.z,x=e.x-o.x,v=e.y-o.y,m=e.z-o.z,h=n.x-o.x,_=n.y-o.y,S=n.z-o.z,M=Math.abs(l),b=Math.abs(c),y=Math.abs(u);let g,E,I,w,L,O,A,G,k,U,H,q;if(M>=b&&M>=y?(I=l,O=f,k=x,q=h,l>=0?(g=c,E=u,w=p,L=d,A=v,G=m,U=_,H=S):(g=u,E=c,w=d,L=p,A=m,G=v,U=S,H=_)):b>=y?(I=c,O=p,k=v,q=_,c>=0?(g=u,E=l,w=d,L=f,A=m,G=x,U=S,H=h):(g=l,E=u,w=f,L=d,A=x,G=m,U=h,H=S)):(I=u,O=d,k=m,q=S,u>=0?(g=l,E=c,w=f,L=p,A=x,G=v,U=h,H=_):(g=c,E=l,w=p,L=f,A=v,G=x,U=_,H=h)),I===0)return null;const C=g/I,Y=E/I,ut=1/I,_t=w-C*O,bt=L-Y*O,tt=A-C*k,at=G-Y*k,Mt=U-C*q,$=H-Y*q,st=Mt*at-$*tt,Z=_t*$-bt*Mt,dt=tt*bt-at*_t;if(s){if(st<0||Z<0||dt<0)return null}else if((st<0||Z<0||dt<0)&&(st>0||Z>0||dt>0))return null;const W=st+Z+dt;if(W===0)return null;const J=ut*(st*O+Z*k+dt*q);return(W>0?J<0:J>0)?null:this.at(J/W,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Re extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ql=new ve,bi=new rl,xr=new xs,jl=new K,_r=new K,vr=new K,Mr=new K,tc=new K,ec=new K,nc=new K,Sr=new Gt,yr=new Gt,br=new Gt,Bo=new Ce,Er=new Ce,ic=new K,wr=new K;class ue extends qe{constructor(t=new Oe,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(o&&l){Er.setScalar(0);for(let c=0,u=o.length;c<u;c++){const f=l[c];f!==0&&(Bo.fromBufferAttribute(o[c],e),a?Er.addScaledVector(Bo,f):Er.addScaledVector(Bo.sub(n),f))}n.add(Er)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!(xr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(xr,jl)===null||bi.origin.distanceToSquared(jl)>(t.far-t.near)**2))&&(Ql.copy(r).invert(),bi.copy(t.ray).applyMatrix4(Ql),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=p.length;x<v;x++){const m=p[x],h=o[m.materialIndex],_=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,b=S;M<b;M+=3){const y=a.getX(M),g=a.getX(M+1),E=a.getX(M+2);s=Tr(this,h,t,n,c,u,f,y,g,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=x,h=v;m<h;m+=3){const _=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=Tr(this,o,t,n,c,u,f,_,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=p.length;x<v;x++){const m=p[x],h=o[m.materialIndex],_=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,b=S;M<b;M+=3){const y=M,g=M+1,E=M+2;s=Tr(this,h,t,n,c,u,f,y,g,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=x,h=v;m<h;m+=3){const _=m,S=m+1,M=m+2;s=Tr(this,o,t,n,c,u,f,_,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Oh(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ti,a),l===null)return null;wr.copy(a),wr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(wr);return c<e.near||c>e.far?null:{distance:c,point:wr.clone(),object:i}}function Tr(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,_r),i.getVertexAttribute("position",l,vr),i.getVertexAttribute("position",c,Mr);const u=Oh(i,t,e,n,_r,vr,Mr,ic);if(u){const f=new K;Qn.getBarycoord(ic,_r,vr,Mr,f),s&&(i.getVertexAttribute("uv",a,Sr),i.getVertexAttribute("uv",l,yr),i.getVertexAttribute("uv",c,br),u.uv=new Gt().addScaledVector(Sr,f.x).addScaledVector(yr,f.y).addScaledVector(br,f.z)),r&&(i.getVertexAttribute("uv1",a,Sr),i.getVertexAttribute("uv1",l,yr),i.getVertexAttribute("uv1",c,br),u.uv1=new Gt().addScaledVector(Sr,f.x).addScaledVector(yr,f.y).addScaledVector(br,f.z)),o&&(i.getVertexAttribute("normal",a,tc),i.getVertexAttribute("normal",l,ec),i.getVertexAttribute("normal",c,nc),u.normal=new K().addScaledVector(tc,f.x).addScaledVector(ec,f.y).addScaledVector(nc,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new K,materialIndex:0};Qn.getNormal(_r,vr,Mr,p.normal),u.face=p,u.barycoord=f}return u}class Eu extends Xe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Fe,u=Fe,f,p){super(null,o,a,l,c,u,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sc extends Cn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ki=new ve,rc=new ve,Ar=[],oc=new Di,Bh=new ve,Rs=new ue,Cs=new xs;class ls extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),oc.copy(t.boundingBox).applyMatrix4(Ki),this.boundingBox.union(oc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),Cs.copy(t.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(Cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),t.ray.intersectsSphere(Cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ki),rc.multiplyMatrices(n,Ki),Rs.matrixWorld=rc,Rs.raycast(t,Ar);for(let o=0,a=Ar.length;o<a;o++){const l=Ar[o];l.instanceId=r,l.object=this,e.push(l)}Ar.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Eu(new Float32Array(s*this.count),s,this.count,Ja,dn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ei=new xs,zh=new Gt(.5,.5),Rr=new K;class $s{constructor(t=new bn,e=new bn,n=new bn,s=new bn,r=new bn,o=new bn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],p=r[6],d=r[7],x=r[8],v=r[9],m=r[10],h=r[11],_=r[12],S=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-o,d-u,h-x,b-_).normalize(),s[1].setComponents(c+o,d+u,h+x,b+_).normalize(),s[2].setComponents(c+a,d+f,h+v,b+S).normalize(),s[3].setComponents(c-a,d-f,h-v,b-S).normalize(),n)s[4].setComponents(l,p,m,M).normalize(),s[5].setComponents(c-l,d-p,h-m,b-M).normalize();else if(s[4].setComponents(c-l,d-p,h-m,b-M).normalize(),e===wn)s[5].setComponents(c+l,d+p,h+m,b+M).normalize();else if(e===Ks)s[5].setComponents(l,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);const e=zh.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Rr.x=s.normal.x>0?t.max.x:t.min.x,Rr.y=s.normal.y>0?t.max.y:t.min.y,Rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ac=new ve;class ol{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];ac.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $s),n[s].setFromProjectionMatrix(ac,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $s),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new ol().copy(this)}}class al extends mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const lc=new ve,Fa=new rl,Cr=new xs,Pr=new K;class wu extends qe{constructor(t=new Oe,e=new al){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(s),Cr.radius+=r,t.ray.intersectsSphere(Cr)===!1)return;lc.copy(s).invert(),Fa.copy(t.ray).applyMatrix4(lc);const a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let x=p,v=d;x<v;x++){const m=c.getX(x);Pr.fromBufferAttribute(f,m),cc(Pr,m,l,s,t,e,this)}}else{const p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let x=p,v=d;x<v;x++)Pr.fromBufferAttribute(f,x),cc(Pr,x,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function cc(i,t,e,n,s,r,o){const a=Fa.distanceSqToPoint(i);if(a<e){const l=new K;Fa.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Tu extends Xe{constructor(t=[],e=hi,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class kh extends Xe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class cs extends Xe{constructor(t,e,n=Hn,s,r,o,a=Fe,l=Fe,c,u=ii,f=1){if(u!==ii&&u!==$n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:f};super(p,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new il(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Au extends cs{constructor(t,e=Hn,n=hi,s,r,o=Fe,a=Fe,l,c=ii){const u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Ru extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Qe extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],f=[];let p=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(f,2));function x(v,m,h,_,S,M,b,y,g,E,I){const w=M/g,L=b/E,O=M/2,A=b/2,G=y/2,k=g+1,U=E+1;let H=0,q=0;const C=new K;for(let Y=0;Y<U;Y++){const ut=Y*L-A;for(let _t=0;_t<k;_t++){const bt=_t*w-O;C[v]=bt*_,C[m]=ut*S,C[h]=G,c.push(C.x,C.y,C.z),C[v]=0,C[m]=0,C[h]=y>0?1:-1,u.push(C.x,C.y,C.z),f.push(_t/g),f.push(1-Y/E),H+=1}}for(let Y=0;Y<E;Y++)for(let ut=0;ut<g;ut++){const _t=p+ut+k*Y,bt=p+ut+k*(Y+1),tt=p+(ut+1)+k*(Y+1),at=p+(ut+1)+k*Y;l.push(_t,bt,at),l.push(bt,tt,at),q+=6}a.addGroup(d,q,I),d+=q,p+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ll extends Oe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],u=e/2,f=Math.PI/2*t,p=e,d=2*f+p,x=n*2+r,v=s+1,m=new K,h=new K;for(let _=0;_<=x;_++){let S=0,M=0,b=0,y=0;if(_<=n){const I=_/n,w=I*Math.PI/2;M=-u-t*Math.cos(w),b=t*Math.sin(w),y=-t*Math.cos(w),S=I*f}else if(_<=n+r){const I=(_-n)/r;M=-u+I*e,b=t,y=0,S=f+I*p}else{const I=(_-n-r)/n,w=I*Math.PI/2;M=u+t*Math.sin(w),b=t*Math.cos(w),y=t*Math.sin(w),S=f+p+I*f}const g=Math.max(0,Math.min(1,S/d));let E=0;_===0?E=-.5/s:_===x&&(E=.5/s);for(let I=0;I<=s;I++){const w=I/s,L=w*Math.PI*2,O=Math.sin(L),A=Math.cos(L);h.x=-b*A,h.y=M,h.z=b*O,a.push(h.x,h.y,h.z),m.set(-b*A,y,b*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(w+E,g)}if(_>0){const I=(_-1)*v;for(let w=0;w<s;w++){const L=I+w,O=I+w+1,A=_*v+w,G=_*v+w+1;o.push(L,O,A),o.push(O,G,A)}}}this.setIndex(o),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ll(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class us extends Oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new K,u=new Gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){const d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[p]/t+1)/2,u.y=(o[p+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new us(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class De extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],p=[],d=[];let x=0;const v=[],m=n/2;let h=0;_(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new de(f,3)),this.setAttribute("normal",new de(p,3)),this.setAttribute("uv",new de(d,2));function _(){const M=new K,b=new K;let y=0;const g=(e-t)/n;for(let E=0;E<=r;E++){const I=[],w=E/r,L=w*(e-t)+t;for(let O=0;O<=s;O++){const A=O/s,G=A*l+a,k=Math.sin(G),U=Math.cos(G);b.x=L*k,b.y=-w*n+m,b.z=L*U,f.push(b.x,b.y,b.z),M.set(k,g,U).normalize(),p.push(M.x,M.y,M.z),d.push(A,1-w),I.push(x++)}v.push(I)}for(let E=0;E<s;E++)for(let I=0;I<r;I++){const w=v[I][E],L=v[I+1][E],O=v[I+1][E+1],A=v[I][E+1];(t>0||I!==0)&&(u.push(w,L,A),y+=3),(e>0||I!==r-1)&&(u.push(L,O,A),y+=3)}c.addGroup(h,y,0),h+=y}function S(M){const b=x,y=new Gt,g=new K;let E=0;const I=M===!0?t:e,w=M===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*w,0),p.push(0,w,0),d.push(.5,.5),x++;const L=x;for(let O=0;O<=s;O++){const G=O/s*l+a,k=Math.cos(G),U=Math.sin(G);g.x=I*U,g.y=m*w,g.z=I*k,f.push(g.x,g.y,g.z),p.push(0,w,0),y.x=k*.5+.5,y.y=U*.5*w+.5,d.push(y.x,y.y),x++}for(let O=0;O<s;O++){const A=b+O,G=L+O;M===!0?u.push(G,G+1,A):u.push(G+1,G,A),E+=3}c.addGroup(h,E,M===!0?1:2),h+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xn extends De{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new xn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class er extends Oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const S=new K,M=new K,b=new K;for(let y=0;y<e.length;y+=3)d(e[y+0],S),d(e[y+1],M),d(e[y+2],b),l(S,M,b,_)}function l(_,S,M,b){const y=b+1,g=[];for(let E=0;E<=y;E++){g[E]=[];const I=_.clone().lerp(M,E/y),w=S.clone().lerp(M,E/y),L=y-E;for(let O=0;O<=L;O++)O===0&&E===y?g[E][O]=I:g[E][O]=I.clone().lerp(w,O/L)}for(let E=0;E<y;E++)for(let I=0;I<2*(y-E)-1;I++){const w=Math.floor(I/2);I%2===0?(p(g[E][w+1]),p(g[E+1][w]),p(g[E][w])):(p(g[E][w+1]),p(g[E+1][w+1]),p(g[E+1][w]))}}function c(_){const S=new K;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(_),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function u(){const _=new K;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];const M=m(_)/2/Math.PI+.5,b=h(_)/Math.PI+.5;o.push(M,1-b)}x(),f()}function f(){for(let _=0;_<o.length;_+=6){const S=o[_+0],M=o[_+2],b=o[_+4],y=Math.max(S,M,b),g=Math.min(S,M,b);y>.9&&g<.1&&(S<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function d(_,S){const M=_*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function x(){const _=new K,S=new K,M=new K,b=new K,y=new Gt,g=new Gt,E=new Gt;for(let I=0,w=0;I<r.length;I+=9,w+=6){_.set(r[I+0],r[I+1],r[I+2]),S.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),y.set(o[w+0],o[w+1]),g.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),b.copy(_).add(S).add(M).divideScalar(3);const L=m(b);v(y,w+0,_,L),v(g,w+2,S,L),v(E,w+4,M,L)}}function v(_,S,M,b){b<0&&_.x===1&&(o[S]=_.x-1),M.x===0&&M.z===0&&(o[S]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function h(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new er(t.vertices,t.indices,t.radius,t.detail)}}class Qs extends er{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qs(t.radius,t.detail)}}class ri{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],p=n[s+1]-u,d=(o-u)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Gt:new K);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new K,s=[],r=[],o=[],a=new K,l=new ve;for(let d=0;d<=t;d++){const x=d/t;s[d]=this.getTangentAt(x,new K)}r[0]=new K,o[0]=new K;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Cu extends ri{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Gt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*u-d*f+this.aX,c=p*f+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Gh extends Cu{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function cl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let p=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;p*=u,d*=u,s(o,a,p,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const uc=new K,fc=new K,zo=new cl,ko=new cl,Go=new cl;class Pu extends ri{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new K){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(fc.subVectors(s[0],s[1]).add(s[0]),c=fc);const f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(uc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=uc),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(u),d);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),zo.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,x,v,m),ko.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,x,v,m),Go.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,x,v,m)}else this.curveType==="catmullrom"&&(zo.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),ko.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),Go.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return n.set(zo.calc(l),ko.calc(l),Go.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function hc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Hh(i,t){const e=1-i;return e*e*t}function Vh(i,t){return 2*(1-i)*i*t}function Wh(i,t){return i*i*t}function Gs(i,t,e,n){return Hh(i,t)+Vh(i,e)+Wh(i,n)}function Xh(i,t){const e=1-i;return e*e*e*t}function qh(i,t){const e=1-i;return 3*e*e*i*t}function Yh(i,t){return 3*(1-i)*i*i*t}function Kh(i,t){return i*i*i*t}function Hs(i,t,e,n,s){return Xh(i,t)+qh(i,e)+Yh(i,n)+Kh(i,s)}class Zh extends ri{constructor(t=new Gt,e=new Gt,n=new Gt,s=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Gt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hs(t,s.x,r.x,o.x,a.x),Hs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Jh extends ri{constructor(t=new K,e=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new K){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hs(t,s.x,r.x,o.x,a.x),Hs(t,s.y,r.y,o.y,a.y),Hs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $h extends ri{constructor(t=new Gt,e=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qh extends ri{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jh extends ri{constructor(t=new Gt,e=new Gt,n=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Gt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gs(t,s.x,r.x,o.x),Gs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lu extends ri{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gs(t,s.x,r.x,o.x),Gs(t,s.y,r.y,o.y),Gs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ul extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Gt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(hc(a,l.x,c.x,u.x,f.x),hc(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Gt().fromArray(s))}return this}}var td=Object.freeze({__proto__:null,ArcCurve:Gh,CatmullRomCurve3:Pu,CubicBezierCurve:Zh,CubicBezierCurve3:Jh,EllipseCurve:Cu,LineCurve:$h,LineCurve3:Qh,QuadraticBezierCurve:jh,QuadraticBezierCurve3:Lu,SplineCurve:ul});class gi extends er{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gi(t.radius,t.detail)}}class fl extends Oe{constructor(t=[new Gt(0,-.5),new Gt(.5,0),new Gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/e,f=new K,p=new Gt,d=new K,x=new K,v=new K;let m=0,h=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,h=t[_+1].y-t[_].y,d.x=h*1,d.y=-m,d.z=h*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,h=t[_+1].y-t[_].y,d.x=h*1,d.y=-m,d.z=h*0,x.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(x)}for(let _=0;_<=e;_++){const S=n+_*u*s,M=Math.sin(S),b=Math.cos(S);for(let y=0;y<=t.length-1;y++){f.x=t[y].x*M,f.y=t[y].y,f.z=t[y].x*b,o.push(f.x,f.y,f.z),p.x=_/e,p.y=y/(t.length-1),a.push(p.x,p.y);const g=l[3*y+0]*M,E=l[3*y+1],I=l[3*y+0]*b;c.push(g,E,I)}}for(let _=0;_<e;_++)for(let S=0;S<t.length-1;S++){const M=S+_*t.length,b=M,y=M+t.length,g=M+t.length+1,E=M+1;r.push(b,y,E),r.push(g,E,y)}this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("uv",new de(a,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fl(t.points,t.segments,t.phiStart,t.phiLength)}}class _e extends er{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _e(t.radius,t.detail)}}class di extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,p=e/l,d=[],x=[],v=[],m=[];for(let h=0;h<u;h++){const _=h*p-o;for(let S=0;S<c;S++){const M=S*f-r;x.push(M,-_,0),v.push(0,0,1),m.push(S/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let _=0;_<a;_++){const S=_+c*h,M=_+c*(h+1),b=_+1+c*(h+1),y=_+1+c*h;d.push(S,M,y),d.push(M,b,y)}this.setIndex(d),this.setAttribute("position",new de(x,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new di(t.width,t.height,t.widthSegments,t.heightSegments)}}class hl extends Oe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let f=t;const p=(e-t)/s,d=new K,x=new Gt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const h=r+m/n*o;d.x=f*Math.cos(h),d.y=f*Math.sin(h),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,u.push(x.x,x.y)}f+=p}for(let v=0;v<s;v++){const m=v*(n+1);for(let h=0;h<n;h++){const _=h+m,S=_,M=_+n+1,b=_+n+2,y=_+1;a.push(S,M,y),a.push(M,b,y)}}this.setIndex(a),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ke extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new K,p=new K,d=[],x=[],v=[],m=[];for(let h=0;h<=n;h++){const _=[],S=h/n,M=o+S*a,b=t*Math.cos(M),y=Math.sqrt(t*t-b*b);let g=0;h===0&&o===0?g=.5/e:h===n&&l===Math.PI&&(g=-.5/e);for(let E=0;E<=e;E++){const I=E/e,w=s+I*r;f.x=-y*Math.cos(w),f.y=b,f.z=y*Math.sin(w),x.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),m.push(I+g,1-S),_.push(c++)}u.push(_)}for(let h=0;h<n;h++)for(let _=0;_<e;_++){const S=u[h][_+1],M=u[h][_],b=u[h+1][_],y=u[h+1][_+1];(h!==0||o>0)&&d.push(S,M,y),(h!==n-1||l<Math.PI)&&d.push(M,b,y)}this.setIndex(d),this.setAttribute("position",new de(x,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Le extends Oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],f=[],p=new K,d=new K,x=new K;for(let v=0;v<=n;v++){const m=o+v/n*a;for(let h=0;h<=s;h++){const _=h/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),x.subVectors(d,p).normalize(),u.push(x.x,x.y,x.z),f.push(h/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const h=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,S=(s+1)*(v-1)+m,M=(s+1)*v+m;l.push(h,_,M),l.push(_,S,M)}this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class dl extends Oe{constructor(t=new Lu(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new K,l=new K,c=new Gt;let u=new K;const f=[],p=[],d=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new de(f,3)),this.setAttribute("normal",new de(p,3)),this.setAttribute("uv",new de(d,2));function v(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),_(),h()}function m(S){u=t.getPointAt(S/e,u);const M=o.normals[S],b=o.binormals[S];for(let y=0;y<=s;y++){const g=y/s*Math.PI*2,E=Math.sin(g),I=-Math.cos(g);l.x=I*M.x+E*b.x,l.y=I*M.y+E*b.y,l.z=I*M.z+E*b.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function h(){for(let S=1;S<=e;S++)for(let M=1;M<=s;M++){const b=(s+1)*(S-1)+(M-1),y=(s+1)*S+(M-1),g=(s+1)*S+M,E=(s+1)*(S-1)+M;x.push(b,y,E),x.push(y,g,E)}}function _(){for(let S=0;S<=e;S++)for(let M=0;M<=s;M++)c.x=S/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new dl(new td[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function fs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(dc(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(dc(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function en(i){const t={};for(let e=0;e<i.length;e++){const n=fs(i[e]);for(const s in n)t[s]=n[s]}return t}function dc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ed(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Du(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}const nd={clone:fs,merge:en};var id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pn extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=id,this.fragmentShader=sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=ed(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class rd extends Pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class on extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class od extends on{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ad extends mi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ne(16777215),this.specular=new ne(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ld extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cd extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ho={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(pc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!pc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function pc(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class ud{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){const d=c[f],x=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const fd=new ud;class pl{constructor(t){this.manager=t!==void 0?t:fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}pl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Zi=new WeakMap;class hd extends pl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ho.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Zi.get(o);f===void 0&&(f=[],Zi.set(o,f)),f.push({onLoad:e,onError:s})}return o}const a=Zs("img");function l(){u(),e&&e(this);const f=Zi.get(this)||[];for(let p=0;p<f.length;p++){const d=f[p];d.onLoad&&d.onLoad(this)}Zi.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),Ho.remove(`image:${t}`);const p=Zi.get(this)||[];for(let d=0;d<p.length;d++){const x=p[d];x.onError&&x.onError(f)}Zi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ho.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class dd extends pl{constructor(t){super(t)}load(t,e,n,s){const r=new Xe,o=new hd(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class ml extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class nr extends ml{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Vo=new ve,mc=new K,gc=new K;class Iu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;mc.setFromMatrixPosition(t.matrixWorld),e.position.copy(mc),gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vo,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ks||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Vo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Lr=new K,Dr=new ms,Fn=new K;class Nu extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lr,Dr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,Fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Lr,Dr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,Fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ui=new K,xc=new Gt,_c=new Gt;class nn extends Nu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,xc,_c),e.subVectors(_c,xc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class pd extends Iu{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}}class Uu extends ml{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class gl extends Nu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class md extends Iu{constructor(){super(new gl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hs extends ml{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new md}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ji=-90,$i=1;class xl extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new nn(Ji,$i,t,e);s.layers=this.layers,this.add(s);const r=new nn(Ji,$i,t,e);r.layers=this.layers,this.add(r);const o=new nn(Ji,$i,t,e);o.layers=this.layers,this.add(o);const a=new nn(Ji,$i,t,e);a.layers=this.layers,this.add(a);const l=new nn(Ji,$i,t,e);l.layers=this.layers,this.add(l);const c=new nn(Ji,$i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,p,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class gd extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const vc=new ve;class _l{constructor(t,e,n=0,s=1/0){this.ray=new rl(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new sl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):xe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vc),this}intersectObject(t,e=!0,n=[]){return Oa(t,this,n,e),n.sort(Mc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Oa(t[s],this,n,e);return n.sort(Mc),n}}function Mc(i,t){return i.distance-t.distance}function Oa(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Oa(r[o],t,e,!0)}}function Sc(i,t,e,n){const s=xd(n);switch(e){case fu:return i*t;case Ja:return i*t/s.components*s.byteLength;case $a:return i*t/s.components*s.byteLength;case Ri:return i*t*2/s.components*s.byteLength;case Qa:return i*t*2/s.components*s.byteLength;case hu:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case ja:return i*t*4/s.components*s.byteLength;case Gr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case aa:case ca:return Math.max(i,16)*Math.max(t,8)/4;case oa:case la:return Math.max(i,8)*Math.max(t,8)/2;case ua:case fa:case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case Kr:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _a:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ba:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pa:case La:case Da:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ia:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zr:case Ua:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xd(i){switch(i){case hn:case au:return{byteLength:1,components:1};case Ys:case lu:case Vn:return{byteLength:2,components:1};case Ka:case Za:return{byteLength:2,components:4};case Hn:case Ya:case dn:return{byteLength:4,components:1};case cu:case uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xa}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xa);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _d(i){const t=new WeakMap;function e(l,c){const u=l.array,f=l.usage,p=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,u){const f=c.array,p=c.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,f);else{p.sort(s);let d=0;for(let x=1;x<p.length;x++){const v=p[d],m=p[x];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,p[d]=m)}p.length=d+1;for(let x=0,v=p.length;x<v;x++){const m=p[x];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Md=`#ifdef USE_ALPHAHASH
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
#endif`,Sd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wd=`#ifdef USE_AOMAP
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
#endif`,Td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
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
#endif`,Rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ld=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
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
#endif`,Id=`#ifdef USE_BUMPMAP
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hd=`#define PI 3.141592653589793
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
} // validated`,Vd=`vec3 transformedNormal = objectNormal;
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
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jd=`#ifdef USE_ENVMAP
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
#endif`,$d=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rp=`#ifdef USE_GRADIENTMAP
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
}`,op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,up=`#ifdef USE_ANISOTROPY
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
#endif`,fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mp=`PhysicalMaterial material;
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
#endif`,gp=`uniform sampler2D dfgLUT;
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
}`,xp=`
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rp=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`#ifdef USE_MORPHTARGETS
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
#endif`,Up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
#endif`,Hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,o0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v0=`uniform sampler2D t2D;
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform float backgroundBlurriness;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`#include <common>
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
}`,w0=`#if DEPTH_PACKING == 3200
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
}`,T0=`#define DISTANCE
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
}`,A0=`#define DISTANCE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`uniform float scale;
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#include <common>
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
}`,I0=`uniform vec3 diffuse;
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
}`,N0=`#define LAMBERT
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
}`,U0=`#define LAMBERT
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
}`,F0=`#define MATCAP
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
}`,O0=`#define MATCAP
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
}`,B0=`#define NORMAL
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
}`,z0=`#define NORMAL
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
}`,k0=`#define PHONG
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
}`,G0=`#define PHONG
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
}`,H0=`#define STANDARD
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
}`,V0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,X0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,Z0=`uniform vec3 color;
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
}`,J0=`uniform float rotation;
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
}`,$0=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:vd,alphahash_pars_fragment:Md,alphamap_fragment:Sd,alphamap_pars_fragment:yd,alphatest_fragment:bd,alphatest_pars_fragment:Ed,aomap_fragment:wd,aomap_pars_fragment:Td,batching_pars_vertex:Ad,batching_vertex:Rd,begin_vertex:Cd,beginnormal_vertex:Pd,bsdfs:Ld,iridescence_fragment:Dd,bumpmap_pars_fragment:Id,clipping_planes_fragment:Nd,clipping_planes_pars_fragment:Ud,clipping_planes_pars_vertex:Fd,clipping_planes_vertex:Od,color_fragment:Bd,color_pars_fragment:zd,color_pars_vertex:kd,color_vertex:Gd,common:Hd,defaultnormal_vertex:Vd,displacementmap_pars_vertex:Wd,displacementmap_vertex:Xd,emissivemap_fragment:qd,emissivemap_pars_fragment:Yd,colorspace_fragment:Kd,colorspace_pars_fragment:Zd,envmap_fragment:Jd,envmap_common_pars_fragment:$d,envmap_pars_fragment:Qd,envmap_pars_vertex:jd,envmap_physical_pars_fragment:up,envmap_vertex:tp,fog_vertex:ep,fog_pars_vertex:np,fog_fragment:ip,fog_pars_fragment:sp,gradientmap_pars_fragment:rp,lightmap_pars_fragment:op,lights_lambert_fragment:ap,lights_lambert_pars_fragment:lp,lights_pars_begin:cp,lights_toon_fragment:fp,lights_toon_pars_fragment:hp,lights_phong_fragment:dp,lights_phong_pars_fragment:pp,lights_physical_fragment:mp,lights_physical_pars_fragment:gp,lights_fragment_begin:xp,lights_fragment_maps:_p,lights_fragment_end:vp,lightprobes_pars_fragment:Mp,logdepthbuf_fragment:Sp,logdepthbuf_pars_fragment:yp,logdepthbuf_pars_vertex:bp,logdepthbuf_vertex:Ep,map_fragment:wp,map_pars_fragment:Tp,map_particle_fragment:Ap,map_particle_pars_fragment:Rp,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Pp,morphinstance_vertex:Lp,morphcolor_vertex:Dp,morphnormal_vertex:Ip,morphtarget_pars_vertex:Np,morphtarget_vertex:Up,normal_fragment_begin:Fp,normal_fragment_maps:Op,normal_pars_fragment:Bp,normal_pars_vertex:zp,normal_vertex:kp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:Hp,clearcoat_normal_fragment_maps:Vp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:Kp,project_vertex:Zp,dithering_fragment:Jp,dithering_pars_fragment:$p,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:jp,shadowmap_pars_fragment:t0,shadowmap_pars_vertex:e0,shadowmap_vertex:n0,shadowmask_pars_fragment:i0,skinbase_vertex:s0,skinning_pars_vertex:r0,skinning_vertex:o0,skinnormal_vertex:a0,specularmap_fragment:l0,specularmap_pars_fragment:c0,tonemapping_fragment:u0,tonemapping_pars_fragment:f0,transmission_fragment:h0,transmission_pars_fragment:d0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:x0,background_vert:_0,background_frag:v0,backgroundCube_vert:M0,backgroundCube_frag:S0,cube_vert:y0,cube_frag:b0,depth_vert:E0,depth_frag:w0,distance_vert:T0,distance_frag:A0,equirect_vert:R0,equirect_frag:C0,linedashed_vert:P0,linedashed_frag:L0,meshbasic_vert:D0,meshbasic_frag:I0,meshlambert_vert:N0,meshlambert_frag:U0,meshmatcap_vert:F0,meshmatcap_frag:O0,meshnormal_vert:B0,meshnormal_frag:z0,meshphong_vert:k0,meshphong_frag:G0,meshphysical_vert:H0,meshphysical_frag:V0,meshtoon_vert:W0,meshtoon_frag:X0,points_vert:q0,points_frag:Y0,shadow_vert:K0,shadow_frag:Z0,sprite_vert:J0,sprite_frag:$0};class vl extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Tu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ns});r.uniforms.tEquirect.value=e;const o=new ue(s,r),a=e.minFilter;return e.minFilter===rs&&(e.minFilter=an),new xl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Ou{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xl(1,10,null),this._boxMesh=new ue(new Qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===hi||t.mapping===Ai?(this._cubemapMaterial===null&&(this._cubemapMaterial=bc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function no(i,t,e){return new vl(i,{minFilter:rs,generateMipmaps:t,type:Vn,colorSpace:$r,depthBuffer:e})}function _s(i,t,e){return new Pn({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:rn,blending:ns,depthTest:!1,depthWrite:!1})}function yc(i){return _s(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bc(i){return _s(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Q0=256,Ec=256,j0=512;class tm{constructor(t){this._cubeMapGenerator=new Ou(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(to(6/r),16),Q0),a=Math.min(2*o,Ec),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=no(o,!1,!1),n.texture.minFilter=an);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=em());const p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(f.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===hi||t.mapping===Ai?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(to(s),Ec),j0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=no(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function em(){return _s("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Yt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},zn={basic:{uniforms:en([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:en([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:en([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:en([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:en([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new ne(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:en([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:en([Yt.points,Yt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:en([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:en([Yt.common,Yt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:en([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:en([Yt.sprite,Yt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:en([Yt.common,Yt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:en([Yt.lights,Yt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};zn.physical={uniforms:en([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const Ir={r:0,b:0,g:0},nm=new ve,Bu=new le;Bu.set(-1,0,0,0,1,0,0,0,1);function im(i,t,e,n,s,r){const o=new ne(0);let a=s===!0?0:1,l,c,u=null,f=0,p=null,d=new WeakMap,x=null;function v(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){const g=y.mapping;(g===hi||g===Ai||g===zr||g===kr)&&b.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(b):y=t.get(y)}return y}function m(b){const y=b.background;let g=d.get(b);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(b,g));const E=b.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==E){const I=y.image;if(!(I&&(y.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;x===null&&(x=new tm(i)),g.renderTarget=x.fromTexture(y,E,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=E}return g.renderTarget.texture}function h(b){let y=!1;const g=v(b);g===null?S(o,a):g&&g.isColor&&(S(g,1),y=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,y){const g=v(y);g&&g.isCubeTexture?(c===void 0&&(c=new ue(new Qe(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:fs(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,I,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nm.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bu),c.material.toneMapped=me.getTransfer(g.colorSpace)!==ye,(u!==g||f!==g.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ue(new di(2,2),new Pn({name:"BackgroundMaterial",uniforms:fs(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=me.getTransfer(g.colorSpace)!==ye,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function S(b,y){b.getRGB(Ir,Du(i)),e.buffers.color.setClear(Ir.r,Ir.g,Ir.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),a=y,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,S(o,a)},render:h,addToRenderList:_,dispose:M}}function sm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,o=!1;function a(L,O,A,G,k){let U=!1;const H=f(L,G,A,O);r!==H&&(r=H,c(r.object)),U=d(L,G,A,k),U&&x(L,G,A,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,M(L,O,A,G),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function f(L,O,A,G){const k=G.wireframe===!0;let U=n[O.id];U===void 0&&(U={},n[O.id]=U);const H=L.isInstancedMesh===!0?L.id:0;let q=U[H];q===void 0&&(q={},U[H]=q);let C=q[A.id];C===void 0&&(C={},q[A.id]=C);let Y=C[k];return Y===void 0&&(Y=p(l()),C[k]=Y),Y}function p(L){const O=[],A=[],G=[];for(let k=0;k<e;k++)O[k]=0,A[k]=0,G[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:A,attributeDivisors:G,object:L,attributes:{},index:null}}function d(L,O,A,G){const k=r.attributes,U=O.attributes;let H=0;const q=A.getAttributes();for(const C in q)if(q[C].location>=0){const ut=k[C];let _t=U[C];if(_t===void 0&&(C==="instanceMatrix"&&L.instanceMatrix&&(_t=L.instanceMatrix),C==="instanceColor"&&L.instanceColor&&(_t=L.instanceColor)),ut===void 0||ut.attribute!==_t||_t&&ut.data!==_t.data)return!0;H++}return r.attributesNum!==H||r.index!==G}function x(L,O,A,G){const k={},U=O.attributes;let H=0;const q=A.getAttributes();for(const C in q)if(q[C].location>=0){let ut=U[C];ut===void 0&&(C==="instanceMatrix"&&L.instanceMatrix&&(ut=L.instanceMatrix),C==="instanceColor"&&L.instanceColor&&(ut=L.instanceColor));const _t={};_t.attribute=ut,ut&&ut.data&&(_t.data=ut.data),k[C]=_t,H++}r.attributes=k,r.attributesNum=H,r.index=G}function v(){const L=r.newAttributes;for(let O=0,A=L.length;O<A;O++)L[O]=0}function m(L){h(L,0)}function h(L,O){const A=r.newAttributes,G=r.enabledAttributes,k=r.attributeDivisors;A[L]=1,G[L]===0&&(i.enableVertexAttribArray(L),G[L]=1),k[L]!==O&&(i.vertexAttribDivisor(L,O),k[L]=O)}function _(){const L=r.newAttributes,O=r.enabledAttributes;for(let A=0,G=O.length;A<G;A++)O[A]!==L[A]&&(i.disableVertexAttribArray(A),O[A]=0)}function S(L,O,A,G,k,U,H){H===!0?i.vertexAttribIPointer(L,O,A,k,U):i.vertexAttribPointer(L,O,A,G,k,U)}function M(L,O,A,G){v();const k=G.attributes,U=A.getAttributes(),H=O.defaultAttributeValues;for(const q in U){const C=U[q];if(C.location>=0){let Y=k[q];if(Y===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){const ut=Y.normalized,_t=Y.itemSize,bt=t.get(Y);if(bt===void 0)continue;const tt=bt.buffer,at=bt.type,Mt=bt.bytesPerElement,$=at===i.INT||at===i.UNSIGNED_INT||Y.gpuType===Ya;if(Y.isInterleavedBufferAttribute){const st=Y.data,Z=st.isInterleavedBuffer===!0?st.stride:st.itemSize,dt=Y.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let W=0;W<C.locationSize;W++)h(C.location+W,st.meshPerAttribute);L.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let W=0;W<C.locationSize;W++)m(C.location+W);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let W=0;W<C.locationSize;W++)S(C.location+W,_t/C.locationSize,at,ut,Z*Mt,(dt+_t/C.locationSize*W)*Mt,$)}else{if(Y.isInstancedBufferAttribute){for(let st=0;st<C.locationSize;st++)h(C.location+st,Y.meshPerAttribute);L.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let st=0;st<C.locationSize;st++)m(C.location+st);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let st=0;st<C.locationSize;st++)S(C.location+st,_t/C.locationSize,at,ut,_t*Mt,_t/C.locationSize*st*Mt,$)}}else if(H!==void 0){const ut=H[q];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(C.location,ut);break;case 3:i.vertexAttrib3fv(C.location,ut);break;case 4:i.vertexAttrib4fv(C.location,ut);break;default:i.vertexAttrib1fv(C.location,ut)}}}}_()}function b(){I();for(const L in n){const O=n[L];for(const A in O){const G=O[A];for(const k in G){const U=G[k];for(const H in U)u(U[H].object),delete U[H];delete G[k]}}delete n[L]}}function y(L){if(n[L.id]===void 0)return;const O=n[L.id];for(const A in O){const G=O[A];for(const k in G){const U=G[k];for(const H in U)u(U[H].object),delete U[H];delete G[k]}}delete n[L.id]}function g(L){for(const O in n){const A=n[O];for(const G in A){const k=A[G];if(k[L.id]===void 0)continue;const U=k[L.id];for(const H in U)u(U[H].object),delete U[H];delete k[L.id]}}}function E(L){for(const O in n){const A=n[O],G=L.isInstancedMesh===!0?L.id:0,k=A[G];if(k!==void 0){for(const U in k){const H=k[U];for(const q in H)u(H[q].object),delete H[q];delete k[U]}delete A[G],Object.keys(A).length===0&&delete n[O]}}}function I(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function rm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let p=0;for(let d=0;d<u;d++)p+=c[d];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function om(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Gn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){const E=g===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==hn&&g!==dn&&!E&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(oe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:b,samples:y}}function am(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new bn,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,d){const x=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,h=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{const _=r?0:n,S=_*4;let M=h.clippingState||null;l.value=M,M=u(x,p,S,d);for(let b=0;b!==S;++b)M[b]=e[b];h.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,d,x){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=l.value,x!==!0||m===null){const h=d+v*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<h)&&(m=new Float32Array(h));for(let S=0,M=d;S!==v;++S,M+=4)o.copy(f[S]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}const wc=256,lm=3,cm=20,zu=256,ku=16,um=3,fm=new K,hm=new ne;class io{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ou(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=fm}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,p=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(hm));const m=new xl(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=d,l.autoClearStencil=x,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wc,to(t))}_fromTexture(t,e){t.mapping===hi||t.mapping===Ai?this._setSize(t.image.length===0?wc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=no(t,!1,!1),n=Math.log2(t)-lm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=no(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dm(),this._integrationMaterial=pm());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ku);for(let o=0;o<=n;o++){const a=io.lodToRoughness(o,n);if(o>n-um)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(zu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=mm());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function dm(){return _s("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zu}u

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
	`)}function pm(){return _s("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ku}},`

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
	`)}function mm(){return _s("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cm}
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
	`)}function gm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,d=!1){return p==null?null:d?o(p):r(p)}function r(p){if(p&&p.isTexture){const d=p.mapping;if(d===zr||d===kr)if(t.has(p)){const x=t.get(p).texture;return a(x,p.mapping)}else{const x=p.image;if(x&&x.height>0){const v=new vl(x.height);return v.fromEquirectangularTexture(i,p),t.set(p,v),p.addEventListener("dispose",c),a(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){const d=p.mapping,x=d===zr||d===kr,v=d===hi||d===Ai;if(x||v){let m=e.get(p);const h=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==h)return n===null&&(n=new io(i)),m=x?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{const _=p.image;return x&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new io(i)),m=x?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",u),m.texture):null}}}return p}function a(p,d){return d===zr?p.mapping=hi:d===kr&&(p.mapping=Ai),p}function l(p){let d=0;const x=6;for(let v=0;v<x;v++)p[v]!==void 0&&d++;return d===x}function c(p){const d=p.target;d.removeEventListener("dispose",c);const x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function u(p){const d=p.target;d.removeEventListener("dispose",u);const x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function xm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Tn("WebGLRenderer: "+n+" extension not supported."),s}}}function _m(i,t,e,n){const s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(const m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);const v=r.get(x);v&&(t.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function u(x){const v=x.attributes;for(const m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(x){const v=x.index,m=x.attributes.position;let h=0;if(m===void 0)return;const _=v!==null?v.count:m.count-1,S=m.count>=65535?Su:Mu,M=new S(Math.ceil(_/3)*6,1),b=M.array;if(v!==null){const g=v.array;h=v.version;for(let E=0,I=0;E<_;E+=3){const w=g[E+0],L=g[E+1],O=g[E+2];b[I++]=w,b[I++]=L,b[I++]=L,b[I++]=O,b[I++]=O,b[I++]=w}}else{h=m.version;for(let g=0,E=0;g<_;g+=3){const I=g+0,w=g+1,L=g+2;b[E++]=I,b[E++]=w,b[E++]=w,b[E++]=L,b[E++]=L,b[E++]=I}}M.version=h;const y=r.get(x);y&&t.remove(y),r.set(x,M)}function p(x){const v=r.get(x);if(v){const m=x.index;m!==null&&v.version<m.version&&f(x)}else f(x);return r.get(x)}function d(){for(const x in s){const v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:p,dispose:d}}function vm(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,d){d!==0&&(i.drawElementsInstanced(n,p,r,f*o,d),e.update(p,n,d))}function u(f,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=p[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Mm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:xe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sm(i,t,e){const n=new WeakMap,s=new Ce;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let p=n.get(a);if(p===void 0||p.count!==f){let I=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();const d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let S=0;d===!0&&(S=1),x===!0&&(S=2),v===!0&&(S=3);let M=a.attributes.position.count*S,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const y=new Float32Array(M*b*4*f),g=new _u(y,M,b,f);g.type=dn,g.needsUpdate=!0;const E=S*4;for(let w=0;w<f;w++){const L=m[w],O=h[w],A=_[w],G=M*b*4*w;for(let k=0;k<L.count;k++){const U=k*E;d===!0&&(s.fromBufferAttribute(L,k),y[G+U+0]=s.x,y[G+U+1]=s.y,y[G+U+2]=s.z,y[G+U+3]=0),x===!0&&(s.fromBufferAttribute(O,k),y[G+U+4]=s.x,y[G+U+5]=s.y,y[G+U+6]=s.z,y[G+U+7]=0),v===!0&&(s.fromBufferAttribute(A,k),y[G+U+8]=s.x,y[G+U+9]=s.y,y[G+U+10]=s.z,y[G+U+11]=A.itemSize===4?s.w:1)}}p={count:f,texture:g,size:new Gt(M,b)},n.set(a,p),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function ym(i,t,e,n,s){let r=new WeakMap;function o(c){const u=s.render.frame,f=c.geometry,p=t.get(c,f);if(r.get(p)!==u&&(t.update(p),r.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return p}function a(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}const bm={[jc]:"LINEAR_TONE_MAPPING",[tu]:"REINHARD_TONE_MAPPING",[eu]:"CINEON_TONE_MAPPING",[nu]:"ACES_FILMIC_TONE_MAPPING",[su]:"AGX_TONE_MAPPING",[ru]:"NEUTRAL_TONE_MAPPING",[iu]:"CUSTOM_TONE_MAPPING"};function Em(i,t,e,n,s,r){const o=new Rn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Oe;u.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new de([0,2,0,0,2,0],2));const f=new rd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ue(u,f),d=new gl(-1,1,1,-1,0,1);let x=null,v=null,m=!1,h,_=null,S=[],M=!1,b=performance.now();this.setSize=function(y,g){o.setSize(y,g),a!==null&&a.setSize(y,g),l!==null&&l.setSize(y,g);for(let E=0;E<S.length;E++){const I=S[E];I.setSize&&I.setSize(y,g)}},this.setEffects=function(y){S=y,M=S.length>0&&S[0].isRenderPass===!0;const g=o.width,E=o.height;S.length>0&&a===null&&(a=new Rn(g,E,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(g,E,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));const I=s===!0&&S.some(w=>w.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new cs(g,E),r===!0&&(c.format=$n,c.type=os)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let w=0;w<S.length;w++){const L=S[w];L.setSize&&L.setSize(g,E),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(y,g){if(m||y.toneMapping===ei&&S.length===0)return!1;if(_=g,g!==null){const E=g.width,I=g.height;(o.width!==E||o.height!==I)&&this.setSize(E,I)}return M===!1&&y.setRenderTarget(o),h=y.toneMapping,y.toneMapping=ei,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=h,m=!0;const g=performance.now(),E=(g-b)/1e3;b=g;let I=o,w=a;for(let L=0;L<S.length;L++){const O=S[L];O.enabled!==!1&&(O.render(y,w,I,E),O.needsSwap!==!1&&(I=w,w=w===a?l:a))}if(x!==y.outputColorSpace||v!==y.toneMapping){x=y.outputColorSpace,v=y.toneMapping,f.defines={},me.getTransfer(x)===ye&&(f.defines.SRGB_TRANSFER="");const L=bm[v];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,y.setRenderTarget(_),y.render(p,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}const Gu=new Xe,Hu=new cs(1,1),Vu=new Au(1),Wu=new _u,Xu=new Mh,qu=new Tu,Tc=[],Ac=[],Rc=new Float32Array(16),Cc=new Float32Array(9),Pc=new Float32Array(4);function vs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Tc[s];if(r===void 0&&(r=new Float32Array(s),Tc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ao(i,t){let e=Ac[t];e===void 0&&(e=new Int32Array(t),Ac[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function Rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function Cm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;Pc.set(n),i.uniformMatrix2fv(this.addr,!1,Pc),He(e,n)}}function Pm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;Cc.set(n),i.uniformMatrix3fv(this.addr,!1,Cc),He(e,n)}}function Lm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;Rc.set(n),i.uniformMatrix4fv(this.addr,!1,Rc),He(e,n)}}function Dm(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function Nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function Um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function Fm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function Bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function lo(i){return i.version===0&&(i.compareFunction=mu,i.needsUpdate=!0),i}function km(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lo(Hu):r=Gu,e.setTexture2D(t||r,s)}function Gm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xu,s)}function Hm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lo(Vu):r=qu,e.setTextureCube(t||r,s)}function Vm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wu,s)}function Wm(i){switch(i){case 5126:return wm;case 35664:return Tm;case 35665:return Am;case 35666:return Rm;case 35674:return Cm;case 35675:return Pm;case 35676:return Lm;case 5124:case 35670:return Dm;case 35667:case 35671:return Im;case 35668:case 35672:return Nm;case 35669:case 35673:return Um;case 5125:return Fm;case 36294:return Om;case 36295:return Bm;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return Gm;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Vm}}function Xm(i,t){i.uniform1fv(this.addr,t)}function qm(i,t){const e=vs(t,this.size,2);i.uniform2fv(this.addr,e)}function Ym(i,t){const e=vs(t,this.size,3);i.uniform3fv(this.addr,e)}function Km(i,t){const e=vs(t,this.size,4);i.uniform4fv(this.addr,e)}function Zm(i,t){const e=vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Jm(i,t){const e=vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $m(i,t){const e=vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qm(i,t){i.uniform1iv(this.addr,t)}function jm(i,t){i.uniform2iv(this.addr,t)}function tg(i,t){i.uniform3iv(this.addr,t)}function eg(i,t){i.uniform4iv(this.addr,t)}function ng(i,t){i.uniform1uiv(this.addr,t)}function ig(i,t){i.uniform2uiv(this.addr,t)}function sg(i,t){i.uniform3uiv(this.addr,t)}function rg(i,t){i.uniform4uiv(this.addr,t)}function og(i,t,e){const n=this.cache,s=t.length,r=ao(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=lo(Hu):o=Gu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function ag(i,t,e){const n=this.cache,s=t.length,r=ao(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xu,r[o])}function lg(i,t,e){const n=this.cache,s=t.length,r=ao(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=lo(Vu):o=qu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function cg(i,t,e){const n=this.cache,s=t.length,r=ao(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wu,r[o])}function ug(i){switch(i){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return Km;case 35674:return Zm;case 35675:return Jm;case 35676:return $m;case 5124:case 35670:return Qm;case 35667:case 35671:return jm;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}class fg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wm(e.type)}}class hg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ug(e.type)}}class dg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Wo=/(\w+)(\])?(\[|\.)?/g;function Lc(i,t){i.seq.push(t),i.map[t.id]=t}function pg(i,t,e){const n=i.name,s=n.length;for(Wo.lastIndex=0;;){const r=Wo.exec(n),o=Wo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Lc(e,c===void 0?new fg(a,i,t):new hg(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new dg(a),Lc(e,f)),e=f}}}class Xr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);pg(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Dc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const mg=37297;let gg=0;function xg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Ic=new le;function _g(i){me._getMatrix(Ic,me.workingColorSpace,i);const t=`mat3( ${Ic.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Qr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+xg(i.getShaderSource(t),a)}else return r}function vg(i,t){const e=_g(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Mg={[jc]:"Linear",[tu]:"Reinhard",[eu]:"Cineon",[nu]:"ACESFilmic",[su]:"AgX",[ru]:"Neutral",[iu]:"Custom"};function Sg(i,t){const e=Mg[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Nr=new K;function yg(){me.getLuminanceCoefficients(Nr);const i=Nr.x.toFixed(4),t=Nr.y.toFixed(4),e=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function Eg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Us(i){return i!==""}function Uc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ba(i){return i.replace(Tg,Ag)}function Ag(i,t){const e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ba(e)}const Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oc(i){return i.replace(Rg,Cg)}function Cg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const Pg={[Os]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function Lg(i){return Pg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Dg={[Ai]:"ENVMAP_MODE_REFRACTION"};function Ig(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ng={[qa]:"ENVMAP_BLENDING_MULTIPLY",[zf]:"ENVMAP_BLENDING_MIX",[kf]:"ENVMAP_BLENDING_ADD"};function Ug(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ng[i.combine]||"ENVMAP_BLENDING_NONE"}function Fg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Lg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ig(e),f=Ug(e),p=bg(e),d=Eg(r),x=s.createProgram();let v,m,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Us).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Us).join(`
`),m.length>0&&(m+=`
`)):(v=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),m=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?fe.tonemapping_pars_fragment:"",e.toneMapping!==ei?Sg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,vg("linearToOutputTexel",e.outputColorSpace),yg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Us).join(`
`)),o=Ba(o),o=Uc(o,e),o=Fc(o,e),a=Ba(a),a=Uc(a,e),a=Fc(a,e),o=Oc(o),a=Oc(a),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=h+v+o,S=h+m+a,M=Dc(s,s.VERTEX_SHADER,_),b=Dc(s,s.FRAGMENT_SHADER,S);s.attachShader(x,M),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function y(w){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(M)||"",A=s.getShaderInfoLog(b)||"",G=L.trim(),k=O.trim(),U=A.trim();let H=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,b);else{const C=Nc(s,M,"vertex"),Y=Nc(s,b,"fragment");xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+G+`
`+C+`
`+Y)}else G!==""?oe("WebGLProgram: Program Info Log:",G):(k===""||U==="")&&(q=!1);q&&(w.diagnostics={runnable:H,programLog:G,vertexShader:{log:k,prefix:v},fragmentShader:{log:U,prefix:m}})}s.deleteShader(M),s.deleteShader(b),g=new Xr(s,x),E=wg(s,x)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,mg)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=b,this}let Og=0;class Bg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new zg(t),e.set(t,n)),n}}class zg{constructor(t){this.id=Og++,this.code=t,this.usedTimes=0}}function kg(i){return i===Ri||i===Kr||i===Zr}function Gg(i,t,e,n,s,r){const o=new sl,a=new Bg,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,E,I,w,L,O){const A=w.fog,G=L.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=t.get(g.envMap||k,U),q=p[g.type];let C=n.precision;g.precision!==null&&(C=n.getMaxPrecision(g.precision),C!==g.precision&&oe("WebGLProgram.getParameters:",g.precision,"not supported, using",C,"instead."));const Y=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ut=Y!==void 0?Y.length:0;let _t=0;G.morphAttributes.position!==void 0&&(_t=1),G.morphAttributes.normal!==void 0&&(_t=2),G.morphAttributes.color!==void 0&&(_t=3);let bt,tt,at,Mt;if(q){const Ft=zn[q];bt=Ft.vertexShader,tt=Ft.fragmentShader}else{bt=g.vertexShader,tt=g.fragmentShader;const Ft=a.getVertexShaderStage(g),Jt=a.getFragmentShaderStage(g);a.update(g,Ft,Jt),at=Ft.id,Mt=Jt.id}const $=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),Z=L.isInstancedMesh===!0,dt=L.isBatchedMesh===!0,W=!!g.map,J=!!g.matcap,ft=!!H,xt=ft&&H.isPMREMTexture===!0,Lt=!!g.aoMap,ct=!!g.lightMap,Nt=!!g.bumpMap&&g.wireframe===!1,Et=!!g.normalMap,Dt=!!g.displacementMap,Rt=!!g.emissiveMap,St=!!g.metalnessMap,rt=!!g.roughnessMap,wt=g.anisotropy>0,B=g.clearcoat>0,qt=g.diffuseRoughness>0,Ht=g.dispersion>0,Xt=g.retroreflectivity>0,At=g.iridescence>0,jt=g.sheen>0,Vt=g.transmission>0,Zt=wt&&!!g.anisotropyMap,N=B&&!!g.clearcoatMap,T=B&&!!g.clearcoatNormalMap,it=B&&!!g.clearcoatRoughnessMap,Pt=qt&&!!g.diffuseRoughnessMap,j=At&&!!g.iridescenceMap,lt=At&&!!g.iridescenceThicknessMap,V=jt&&!!g.sheenColorMap,z=jt&&!!g.sheenRoughnessMap,X=!!g.specularMap,ot=!!g.specularColorMap,gt=!!g.specularIntensityMap,D=Vt&&!!g.transmissionMap,nt=Vt&&!!g.thicknessMap,F=!!g.gradientMap,Q=!!g.alphaMap,mt=g.alphaTest>0,Tt=!!g.alphaHash,Bt=!!g.extensions;let ht=ei;g.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ht=i.toneMapping);const Ot=xt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ut={shaderID:q,shaderType:g.type,shaderName:g.name,vertexShader:bt,fragmentShader:tt,defines:g.defines,customVertexShaderID:at,customFragmentShaderID:Mt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:C,batching:dt,batchingColor:dt&&L._colorsTexture!==null,instancing:Z,instancingColor:Z&&L.instanceColor!==null,instancingMorph:Z&&L.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:W,matcap:J,envMap:ft,envMapMode:ft&&H.mapping,envMapPMREM:xt,envMapMaxLod:xt?Ot.length-1:null,envMapSize:xt?Ot[0].width:null,aoMap:Lt,lightMap:ct,bumpMap:Nt,normalMap:Et,displacementMap:Dt,emissiveMap:Rt,normalMapObjectSpace:Et&&g.normalMapType===Vf,normalMapTangentSpace:Et&&g.normalMapType===Jr,packedNormalMap:Et&&g.normalMapType===Jr&&kg(g.normalMap.format),metalnessMap:St,roughnessMap:rt,anisotropy:wt,anisotropyMap:Zt,clearcoat:B,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:it,diffuseRoughness:qt,diffuseRoughnessMap:Pt,dispersion:Ht,retroreflection:Xt,iridescence:At,iridescenceMap:j,iridescenceThicknessMap:lt,sheen:jt,sheenColorMap:V,sheenRoughnessMap:z,specularMap:X,specularColorMap:ot,specularIntensityMap:gt,transmission:Vt,transmissionMap:D,thicknessMap:nt,gradientMap:F,opaque:g.transparent===!1&&g.blending===Bs&&g.alphaToCoverage===!1,alphaMap:Q,alphaTest:mt,alphaHash:Tt,combine:g.combine,mapUv:W&&d(g.map.channel),aoMapUv:Lt&&d(g.aoMap.channel),lightMapUv:ct&&d(g.lightMap.channel),bumpMapUv:Nt&&d(g.bumpMap.channel),normalMapUv:Et&&d(g.normalMap.channel),displacementMapUv:Dt&&d(g.displacementMap.channel),emissiveMapUv:Rt&&d(g.emissiveMap.channel),metalnessMapUv:St&&d(g.metalnessMap.channel),roughnessMapUv:rt&&d(g.roughnessMap.channel),anisotropyMapUv:Zt&&d(g.anisotropyMap.channel),clearcoatMapUv:N&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pt&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:V&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:z&&d(g.sheenRoughnessMap.channel),specularMapUv:X&&d(g.specularMap.channel),specularColorMapUv:ot&&d(g.specularColorMap.channel),specularIntensityMapUv:gt&&d(g.specularIntensityMap.channel),transmissionMapUv:D&&d(g.transmissionMap.channel),thicknessMapUv:nt&&d(g.thicknessMap.channel),alphaMapUv:Q&&d(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Et||wt),vertexNormals:!!G.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(W||Q),fog:!!A,useFog:g.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||G.attributes.normal===void 0&&Et===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:st,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:_t,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:W&&g.map.isVideoTexture===!0&&me.getTransfer(g.map.colorSpace)===ye,decodeVideoTextureEmissive:Rt&&g.emissiveMap.isVideoTexture===!0&&me.getTransfer(g.emissiveMap.colorSpace)===ye,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===En,flipSided:g.side===rn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Bt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&g.extensions.multiDraw===!0||dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function v(g){const E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(const I in g.defines)E.push(I),E.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(m(E,g),h(E,g)),E.push(g.customProgramCacheKey),E.join()}function m(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function h(g,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function _(g){const E=p[g.type];let I;if(E){const w=zn[E];I=nd.clone(w.uniforms)}else I=g.uniforms;return I}function S(g,E){let I=u.get(E);return I!==void 0?++I.usedTimes:(I=new Fg(i,E,g,s),c.push(I),u.set(E,I)),I}function M(g){if(--g.usedTimes===0){const E=c.indexOf(g);c[E]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function b(g){a.remove(g)}function y(){a.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:y}}function Hg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Vg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function zc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function a(p,d,x,v,m,h){let _=i[t];return _===void 0?(_={id:p.id,object:p,geometry:d,material:x,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:m,group:h},i[t]=_):(_.id=p.id,_.object=p,_.geometry=d,_.material=x,_.materialVariant=o(p),_.groupOrder=v,_.renderOrder=p.renderOrder,_.z=m,_.group=h),t++,_}function l(p,d,x,v,m,h,_){_.reversedDepth===!0&&(m=-m);const S=a(p,d,x,v,m,h);x.transmission>0?n.push(S):x.transparent===!0?s.push(S):e.push(S)}function c(p,d,x,v,m,h){const _=a(p,d,x,v,m,h);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):e.unshift(_)}function u(p,d){e.length>1&&e.sort(p||Vg),n.length>1&&n.sort(d||zc),s.length>1&&s.sort(d||zc)}function f(){for(let p=t,d=i.length;p<d;p++){const x=i[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Wg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new kc,i.set(n,[o])):s>=r.length?(o=new kc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new ne};break;case"SpotLight":e={position:new K,direction:new K,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function qg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Yg=0;function Kg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Zg(i){const t=new Xg,e=qg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new K,r=new ve,o=new ve;function a(c){let u=0,f=0,p=0,d=0,x=0,v=0,m=0,h=0,_=0,S=0,M=0,b=0,y=0,g=0,E=0,I=0;c.sort(Kg);for(let L=0,O=c.length;L<O;L++){const A=c[L],G=A.color,k=A.intensity,U=A.distance;let H=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Ri?H=A.shadow.map.texture:H=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=G.r*k,f+=G.g*k,p+=G.b*k;else if(A.isSunLight){const q=t.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const C=A.shadow,Y=e.get(A);Y.shadowIntensity=C.intensity,Y.shadowBias=C.bias,Y.shadowNormalBias=C.normalBias,Y.shadowRadius=C.radius,Y.shadowMapSize.copy(C.mapSize).multiply(C.getFrameExtents()),n.sunShadow[x]=Y,n.sunShadowMap[x]=H;const ut=C.getViewportCount();for(let _t=0;_t<ut;_t++)n.sunShadowMatrix[v+_t]=C.getMatrix(_t),n.sunShadowCascade[v+_t]=C._cascadeData[_t];v+=ut,x++}n.sun[d]=q,d++}else if(A.isDirectionalLight){const q=t.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const C=A.shadow,Y=e.get(A);Y.shadowIntensity=C.intensity,Y.shadowBias=C.bias,Y.shadowNormalBias=C.normalBias,Y.shadowRadius=C.radius,Y.shadowMapSize=C.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=A.shadow.matrix,b++}n.directional[m]=q,m++}else if(A.isSpotLight){const q=t.get(A);q.position.setFromMatrixPosition(A.matrixWorld),q.color.copy(G).multiplyScalar(k),q.distance=U,q.coneCos=Math.cos(A.angle),q.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),q.decay=A.decay,n.spot[_]=q;const C=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,C.updateMatrices(A),A.castShadow&&I++),n.spotLightMatrix[_]=C.matrix,A.castShadow){const Y=e.get(A);Y.shadowIntensity=C.intensity,Y.shadowBias=C.bias,Y.shadowNormalBias=C.normalBias,Y.shadowRadius=C.radius,Y.shadowMapSize=C.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=H,g++}_++}else if(A.isRectAreaLight){const q=t.get(A);q.color.copy(G).multiplyScalar(k),q.halfWidth.set(A.width*.5,0,0),q.halfHeight.set(0,A.height*.5,0),n.rectArea[S]=q,S++}else if(A.isPointLight){const q=t.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),q.distance=A.distance,q.decay=A.decay,A.castShadow){const C=A.shadow,Y=e.get(A);Y.shadowIntensity=C.intensity,Y.shadowBias=C.bias,Y.shadowNormalBias=C.normalBias,Y.shadowRadius=C.radius,Y.shadowMapSize=C.mapSize,Y.shadowCameraNear=C.camera.near,Y.shadowCameraFar=C.camera.far,n.pointShadow[h]=Y,n.pointShadowMap[h]=H,n.pointShadowMatrix[h]=A.shadow.matrix,y++}n.point[h]=q,h++}else if(A.isHemisphereLight){const q=t.get(A);q.skyColor.copy(A.color).multiplyScalar(k),q.groundColor.copy(A.groundColor).multiplyScalar(k),n.hemi[M]=q,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;const w=n.hash;(w.sunLength!==d||w.directionalLength!==m||w.pointLength!==h||w.spotLength!==_||w.rectAreaLength!==S||w.hemiLength!==M||w.numSunShadows!==x||w.numDirectionalShadows!==b||w.numPointShadows!==y||w.numSpotShadows!==g||w.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=S,n.point.length=h,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,w.sunLength=d,w.directionalLength=m,w.pointLength=h,w.spotLength=_,w.rectAreaLength=S,w.hemiLength=M,w.numSunShadows=x,w.numDirectionalShadows=b,w.numPointShadows=y,w.numSpotShadows=g,w.numSpotMaps=E,n.version=Yg++)}function l(c,u){let f=0,p=0,d=0,x=0,v=0,m=0;const h=u.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){const M=c[_];if(M.isSunLight){const b=n.sun[f];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(h),f++}else if(M.isDirectionalLight){const b=n.directional[p];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),p++}else if(M.isSpotLight){const b=n.spot[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(h),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),x++}else if(M.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(h),o.identity(),r.copy(M.matrixWorld),r.premultiply(h),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){const b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(h),d++}else if(M.isHemisphereLight){const b=n.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(h),m++}}}return{setup:a,setupView:l,state:n}}function Gc(i){const t=new Zg(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Jg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Gc(i),t.set(s,[a])):r>=o.length?(a=new Gc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const $g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qg=`uniform sampler2D shadow_pass;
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
}`,jg=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],tx=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Hc=new ve,Ps=new K,Xo=new K;function ex(i,t,e){let n=new $s;const s=new Gt,r=new Gt,o=new Ce,a=new ld,l=new cd,c={},u=e.maxTextureSize,f={[Ti]:rn,[rn]:Ti,[En]:En},p=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:$g,fragmentShader:Qg}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const x=new Oe;x.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ue(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Os;let h=this.type;this.render=function(y,g,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Mf&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Os);const I=i.getRenderTarget(),w=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ns),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const A=h!==this.type;A&&g.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(k=>k.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,k=y.length;G<k;G++){const U=y[G],H=U.shadow;if(H===void 0){oe("WebGLShadowMap:",U,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const q=H.getFrameExtents();s.multiply(q),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,H.mapSize.y=r.y));const C=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=C,H.map===null||A===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ns){if(U.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Rn(s.x,s.y,{format:Ri,type:Vn,minFilter:an,magFilter:an,generateMipmaps:!1}),H.map.texture.name=U.name+".shadowMap",H.map.depthTexture=new cs(s.x,s.y,dn),H.map.depthTexture.name=U.name+".shadowMapDepth",H.map.depthTexture.format=ii,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Fe,H.map.depthTexture.magFilter=Fe}else U.isPointLight?(H.map=new vl(s.x),H.map.depthTexture=new Au(s.x,Hn)):(H.map=new Rn(s.x,s.y),H.map.depthTexture=new cs(s.x,s.y,Hn)),H.map.depthTexture.name=U.name+".shadowMap",H.map.depthTexture.format=ii,this.type===Os?(H.map.depthTexture.compareFunction=C?pu:du,H.map.depthTexture.minFilter=an,H.map.depthTexture.magFilter=an):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Fe,H.map.depthTexture.magFilter=Fe);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const Y=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();U.isPointLight!==!0&&H.updateMatrices(U,E);const ut=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let _t=0;_t<Y;_t++){const bt=H.getCamera(_t);if(U.isPointLight){const tt=H.camera,at=H.matrix,Mt=U.distance||tt.far;Mt!==tt.far&&(tt.far=Mt,tt.updateProjectionMatrix()),Ps.setFromMatrixPosition(U.matrixWorld),tt.position.copy(Ps),Xo.copy(tt.position),Xo.add(jg[_t]),tt.up.copy(tx[_t]),tt.lookAt(Xo),tt.updateMatrixWorld(),at.makeTranslation(-Ps.x,-Ps.y,-Ps.z),Hc.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Hc,tt.coordinateSystem,tt.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(H.map),i.clear());const tt=H.getViewport(_t);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),O.viewport(o)}n=H.getFrustum(_t),M(g,E,bt,U,ut,this.type)}H.isPointLightShadow!==!0&&this.type===Ns&&_(H,E),H.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(I,w,L)};function _(y,g){const E=t.update(v);p.defines.VSM_SAMPLES!==y.blurSamples&&(p.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new Rn(s.x,s.y,{format:Ri,type:Vn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),p.uniforms.shadow_pass.value=y.map.depthTexture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(g,null,E,p,v,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(g,null,E,d,v,null)}function S(y,g,E,I){let w=null;const L=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)w=L;else if(w=E.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const O=w.uuid,A=g.uuid;let G=c[O];G===void 0&&(G={},c[O]=G);let k=G[A];k===void 0&&(k=w.clone(),G[A]=k,g.addEventListener("dispose",b)),w=k}if(w.visible=g.visible,w.wireframe=g.wireframe,I===Ns?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:f[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const O=i.properties.get(w);O.light=E}return w}function M(y,g,E,I,w,L){if(y.visible===!1)return;if(y.layers.test(w)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===Ns)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);const G=t.update(y),k=y.material;if(Array.isArray(k)){const U=G.groups;for(let H=0,q=U.length;H<q;H++){const C=U[H],Y=k[C.materialIndex];if(Y&&Y.visible){const ut=S(y,Y,I,L);y.onBeforeShadow(i,y,g,E,G,ut,C),i.renderBufferDirect(E,null,G,ut,y,C),y.onAfterShadow(i,y,g,E,G,ut,C)}}}else if(k.visible){const U=S(y,k,I,L);y.onBeforeShadow(i,y,g,E,G,U,null),i.renderBufferDirect(E,null,G,U,y,null),y.onAfterShadow(i,y,g,E,G,U,null)}}const A=y.children;for(let G=0,k=A.length;G<k;G++)M(A[G],g,E,I,w,L)}function b(y){y.target.removeEventListener("dispose",b);for(const E in c){const I=c[E],w=y.target.uuid;w in I&&(I[w].dispose(),delete I[w])}}}function nx(i,t){function e(){let D=!1;const nt=new Ce;let F=null;const Q=new Ce(0,0,0,0);return{setMask:function(mt){F!==mt&&!D&&(i.colorMask(mt,mt,mt,mt),F=mt)},setLocked:function(mt){D=mt},setClear:function(mt,Tt,Bt,ht,Ot){Ot===!0&&(mt*=ht,Tt*=ht,Bt*=ht),nt.set(mt,Tt,Bt,ht),Q.equals(nt)===!1&&(i.clearColor(mt,Tt,Bt,ht),Q.copy(nt))},reset:function(){D=!1,F=null,Q.set(-1,0,0,0)}}}function n(){let D=!1,nt=!1,F=null,Q=null,mt=null;return{setReversed:function(Tt){if(nt!==Tt){const Bt=t.get("EXT_clip_control");Tt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),nt=Tt;const ht=mt;mt=null,this.setClear(ht)}},getReversed:function(){return nt},setTest:function(Tt){Tt?st(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(Tt){F!==Tt&&!D&&(i.depthMask(Tt),F=Tt)},setFunc:function(Tt){if(nt&&(Tt=jf[Tt]),Q!==Tt){switch(Tt){case $o:i.depthFunc(i.NEVER);break;case Qo:i.depthFunc(i.ALWAYS);break;case jo:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case ta:i.depthFunc(i.EQUAL);break;case ea:i.depthFunc(i.GEQUAL);break;case na:i.depthFunc(i.GREATER);break;case ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=Tt}},setLocked:function(Tt){D=Tt},setClear:function(Tt){mt!==Tt&&(mt=Tt,nt&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){D=!1,F=null,Q=null,mt=null,nt=!1}}}function s(){let D=!1,nt=null,F=null,Q=null,mt=null,Tt=null,Bt=null,ht=null,Ot=null;return{setTest:function(Ut){D||(Ut?st(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(Ut){nt!==Ut&&!D&&(i.stencilMask(Ut),nt=Ut)},setFunc:function(Ut,Ft,Jt){(F!==Ut||Q!==Ft||mt!==Jt)&&(i.stencilFunc(Ut,Ft,Jt),F=Ut,Q=Ft,mt=Jt)},setOp:function(Ut,Ft,Jt){(Tt!==Ut||Bt!==Ft||ht!==Jt)&&(i.stencilOp(Ut,Ft,Jt),Tt=Ut,Bt=Ft,ht=Jt)},setLocked:function(Ut){D=Ut},setClear:function(Ut){Ot!==Ut&&(i.clearStencil(Ut),Ot=Ut)},reset:function(){D=!1,nt=null,F=null,Q=null,mt=null,Tt=null,Bt=null,ht=null,Ot=null}}}const r=new e,o=new n,a=new s;let l={};const c=new WeakMap;let u={},f={},p={},d=new WeakMap,x=[],v=null,m=!1,h=null,_=null,S=null,M=null,b=null,y=null,g=null,E=new ne(0,0,0),I=0,w=!1,L=null,O=null,A=null,G=null,k=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,q=0;const C=i.getParameter(i.VERSION);C.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(C)[1]),H=q>=1):C.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),H=q>=2);let Y=null,ut={};const _t=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),tt=new Ce().fromArray(_t),at=new Ce().fromArray(bt);function Mt(D,nt,F,Q){const mt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(D,Tt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<F;Bt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(nt+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return Tt}const $={};$[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(qs),Et(!1),Dt(Ll),st(i.CULL_FACE),ct(ns);function st(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Z(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function dt(D,nt){return D===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===nt&&p[i.READ_FRAMEBUFFER]===nt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,nt),p[i.DRAW_FRAMEBUFFER]=nt,p[i.READ_FRAMEBUFFER]=nt,!0):p[D]===nt?!1:(i.bindFramebuffer(D,nt),p[D]=nt,!0)}function W(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),p[D]||null}function J(D,nt){let F=x,Q=!1;if(D){F=d.get(nt),F===void 0&&(F=[],d.set(nt,F));const mt=D.textures;if(F.length!==mt.length||F[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Bt=mt.length;Tt<Bt;Tt++)F[Tt]=i.COLOR_ATTACHMENT0+Tt;F.length=mt.length,Q=!0}}else F[0]!==i.BACK&&(F[0]=i.BACK,Q=!0);Q&&i.drawBuffers(F)}function ft(D){return v!==D?(i.useProgram(D),v=D,!0):!1}const xt={[ji]:i.FUNC_ADD,[yf]:i.FUNC_SUBTRACT,[bf]:i.FUNC_REVERSE_SUBTRACT};xt[Ef]=i.MIN,xt[wf]=i.MAX;const Lt={[Tf]:i.ZERO,[Af]:i.ONE,[Rf]:i.SRC_COLOR,[$c]:i.SRC_ALPHA,[Nf]:i.SRC_ALPHA_SATURATE,[Df]:i.DST_COLOR,[Pf]:i.DST_ALPHA,[Cf]:i.ONE_MINUS_SRC_COLOR,[Qc]:i.ONE_MINUS_SRC_ALPHA,[If]:i.ONE_MINUS_DST_COLOR,[Lf]:i.ONE_MINUS_DST_ALPHA,[Uf]:i.CONSTANT_COLOR,[Ff]:i.ONE_MINUS_CONSTANT_COLOR,[Of]:i.CONSTANT_ALPHA,[Bf]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(D,nt,F,Q,mt,Tt,Bt,ht,Ot,Ut){if(D===ns){m===!0&&(Z(i.BLEND),m=!1);return}if(m===!1&&(st(i.BLEND),m=!0),D!==Sf){if(D!==h||Ut!==w){if((_!==ji||b!==ji)&&(i.blendEquation(i.FUNC_ADD),_=ji,b=ji),Ut)switch(D){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFunc(i.ONE,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xe("WebGLState: Invalid blending: ",D);break}else switch(D){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dl:xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Il:xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xe("WebGLState: Invalid blending: ",D);break}S=null,M=null,y=null,g=null,E.set(0,0,0),I=0,h=D,w=Ut}return}mt=mt||nt,Tt=Tt||F,Bt=Bt||Q,(nt!==_||mt!==b)&&(i.blendEquationSeparate(xt[nt],xt[mt]),_=nt,b=mt),(F!==S||Q!==M||Tt!==y||Bt!==g)&&(i.blendFuncSeparate(Lt[F],Lt[Q],Lt[Tt],Lt[Bt]),S=F,M=Q,y=Tt,g=Bt),(ht.equals(E)===!1||Ot!==I)&&(i.blendColor(ht.r,ht.g,ht.b,Ot),E.copy(ht),I=Ot),h=D,w=!1}function Nt(D,nt){D.side===En?Z(i.CULL_FACE):st(i.CULL_FACE);let F=D.side===rn;nt&&(F=!F),Et(F),D.blending===Bs&&D.transparent===!1?ct(ns):ct(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const Q=D.stencilWrite;a.setTest(Q),Q&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),St(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(D){L!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),L=D)}function Dt(D){D!==_f?(st(i.CULL_FACE),D!==O&&(D===Ll?i.cullFace(i.BACK):D===vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),O=D}function Rt(D){D!==A&&(H&&i.lineWidth(D),A=D)}function St(D,nt,F){D?(st(i.POLYGON_OFFSET_FILL),(G!==nt||k!==F)&&(G=nt,k=F,o.getReversed()&&(nt=-nt,F=-F),i.polygonOffset(nt,F))):Z(i.POLYGON_OFFSET_FILL)}function rt(D){D?st(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function wt(D){D===void 0&&(D=i.TEXTURE0+U-1),Y!==D&&(i.activeTexture(D),Y=D)}function B(D,nt,F){F===void 0&&(Y===null?F=i.TEXTURE0+U-1:F=Y);let Q=ut[F];Q===void 0&&(Q={type:void 0,texture:void 0},ut[F]=Q),(Q.type!==D||Q.texture!==nt)&&(Y!==F&&(i.activeTexture(F),Y=F),i.bindTexture(D,nt||$[D]),Q.type=D,Q.texture=nt)}function qt(){const D=ut[Y];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ht(){try{i.compressedTexImage2D(...arguments)}catch(D){xe("WebGLState:",D)}}function Xt(){try{i.compressedTexImage3D(...arguments)}catch(D){xe("WebGLState:",D)}}function At(){try{i.texSubImage2D(...arguments)}catch(D){xe("WebGLState:",D)}}function jt(){try{i.texSubImage3D(...arguments)}catch(D){xe("WebGLState:",D)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){xe("WebGLState:",D)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){xe("WebGLState:",D)}}function N(){try{i.texStorage2D(...arguments)}catch(D){xe("WebGLState:",D)}}function T(){try{i.texStorage3D(...arguments)}catch(D){xe("WebGLState:",D)}}function it(){try{i.texImage2D(...arguments)}catch(D){xe("WebGLState:",D)}}function Pt(){try{i.texImage3D(...arguments)}catch(D){xe("WebGLState:",D)}}function j(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function lt(D,nt){f[D]!==nt&&(i.pixelStorei(D,nt),f[D]=nt)}function V(D){tt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),tt.copy(D))}function z(D){at.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),at.copy(D))}function X(D,nt){let F=c.get(nt);F===void 0&&(F=new WeakMap,c.set(nt,F));let Q=F.get(D);Q===void 0&&(Q=i.getUniformBlockIndex(nt,D.name),i.uniformBlockBinding(nt,Q,Q),F.set(D,Q))}function ot(D,nt,F){const mt=c.get(nt).get(D);l[mt]!==F&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,F),l[mt]=F)}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Y=null,ut={},p={},l={},d=new WeakMap,x=[],v=null,m=!1,h=null,_=null,S=null,M=null,b=null,y=null,g=null,E=new ne(0,0,0),I=0,w=!1,L=null,O=null,A=null,G=null,k=null,tt.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Z,bindFramebuffer:dt,getBoundFramebuffer:W,drawBuffers:J,useProgram:ft,setBlending:ct,setMaterial:Nt,setFlipSided:Et,setCullFace:Dt,setLineWidth:Rt,setPolygonOffset:St,setScissorTest:rt,activeTexture:wt,bindTexture:B,unbindTexture:qt,compressedTexImage2D:Ht,compressedTexImage3D:Xt,texImage2D:it,texImage3D:Pt,pixelStorei:lt,getParameter:j,updateUBOMapping:X,uniformBlockBinding:ot,texStorage2D:N,texStorage3D:T,texSubImage2D:At,texSubImage3D:jt,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Zt,scissor:V,viewport:z,reset:gt}}function ix(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,u=new WeakMap,f=new Set;let p;const d=new WeakMap,x=new Set,v=new FinalizationRegistry(N=>x.delete(N));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(N,T){return m?new OffscreenCanvas(N,T):Zs("canvas")}function _(N,T,it){let Pt=1;const j=Zt(N);if((j.width>it||j.height>it)&&(Pt=it/Math.max(j.width,j.height)),Pt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const lt=Math.floor(Pt*j.width),V=Math.floor(Pt*j.height);p===void 0&&(p=h(lt,V));const z=T?h(lt,V):p;return z.width=lt,z.height=V,z.getContext("2d").drawImage(N,0,0,lt,V),oe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+lt+"x"+V+")."),z}else return"data"in N&&oe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),N;return N}function S(N){return N.type===dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function M(N){i.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(N,T,it,Pt,j,lt=!1){if(N!==null){if(i[N]!==void 0)return i[N];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let V;Pt&&(V=t.get("EXT_texture_norm16"),V||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=T;if(T===i.RED&&(it===i.FLOAT&&(z=i.R32F),it===i.HALF_FLOAT&&(z=i.R16F),it===i.UNSIGNED_BYTE&&(z=i.R8),it===i.UNSIGNED_SHORT&&V&&(z=V.R16_EXT),it===i.SHORT&&V&&(z=V.R16_SNORM_EXT)),T===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(z=i.R8UI),it===i.UNSIGNED_SHORT&&(z=i.R16UI),it===i.UNSIGNED_INT&&(z=i.R32UI),it===i.BYTE&&(z=i.R8I),it===i.SHORT&&(z=i.R16I),it===i.INT&&(z=i.R32I)),T===i.RG&&(it===i.FLOAT&&(z=i.RG32F),it===i.HALF_FLOAT&&(z=i.RG16F),it===i.UNSIGNED_BYTE&&(z=i.RG8),it===i.UNSIGNED_SHORT&&V&&(z=V.RG16_EXT),it===i.SHORT&&V&&(z=V.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(z=i.RG8UI),it===i.UNSIGNED_SHORT&&(z=i.RG16UI),it===i.UNSIGNED_INT&&(z=i.RG32UI),it===i.BYTE&&(z=i.RG8I),it===i.SHORT&&(z=i.RG16I),it===i.INT&&(z=i.RG32I)),T===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(z=i.RGB8UI),it===i.UNSIGNED_SHORT&&(z=i.RGB16UI),it===i.UNSIGNED_INT&&(z=i.RGB32UI),it===i.BYTE&&(z=i.RGB8I),it===i.SHORT&&(z=i.RGB16I),it===i.INT&&(z=i.RGB32I)),T===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),it===i.UNSIGNED_INT&&(z=i.RGBA32UI),it===i.BYTE&&(z=i.RGBA8I),it===i.SHORT&&(z=i.RGBA16I),it===i.INT&&(z=i.RGBA32I)),T===i.RGB&&(it===i.UNSIGNED_SHORT&&V&&(z=V.RGB16_EXT),it===i.SHORT&&V&&(z=V.RGB16_SNORM_EXT),it===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),it===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),T===i.RGBA){const X=lt?Qr:me.getTransfer(j);it===i.FLOAT&&(z=i.RGBA32F),it===i.HALF_FLOAT&&(z=i.RGBA16F),it===i.UNSIGNED_BYTE&&(z=X===ye?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT&&V&&(z=V.RGBA16_EXT),it===i.SHORT&&V&&(z=V.RGBA16_SNORM_EXT),it===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function g(N,T){let it;return N?T===null||T===Hn||T===os?it=i.DEPTH24_STENCIL8:T===dn?it=i.DEPTH32F_STENCIL8:T===Ys&&(it=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hn||T===os?it=i.DEPTH_COMPONENT24:T===dn?it=i.DEPTH_COMPONENT32F:T===Ys&&(it=i.DEPTH_COMPONENT16),it}function E(N,T){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==Fe&&N.minFilter!==an?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function I(N){const T=new WeakRef(N);n.get(N).__ref=T,x.add(T),v.register(N,T,T)}function w(N){const T=n.get(N).__ref;T!==void 0&&(x.delete(T),v.unregister(T))}function L(N){A(N.target)}function O(N){G(N.target)}function A(N){N.removeEventListener("dispose",L),w(N),U(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&f.delete(N)}function G(N){N.removeEventListener("dispose",O),w(N),q(N)}function k(){for(const N of x){const T=N.deref();T!==void 0&&(T.isRenderTarget===!0?G(T):A(T))}x.clear(),f.clear()}function U(N){const T=n.get(N);if(T.__webglInit===void 0)return;const it=N.source,Pt=d.get(it);if(Pt){const j=Pt[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&H(N),Object.keys(Pt).length===0&&d.delete(it)}n.remove(N)}function H(N){const T=n.get(N);i.deleteTexture(T.__webglTexture);const it=N.source,Pt=d.get(it);delete Pt[T.__cacheKey],o.memory.textures--}function q(N){const T=n.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();const it=N.depthTexture;if(it&&it.renderTarget===N&&A(it),N.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let lt=0;lt<T.__webglFramebuffer[j].length;lt++)i.deleteFramebuffer(T.__webglFramebuffer[j][lt]);else i.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)i.deleteFramebuffer(T.__webglFramebuffer[j]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Pt=N.textures;for(let j=0,lt=Pt.length;j<lt;j++){const V=n.get(Pt[j]);V.__webglTexture&&(i.deleteTexture(V.__webglTexture),o.memory.textures--),n.remove(Pt[j])}n.remove(N)}let C=0;function Y(){C=0}function ut(){return C}function _t(N){C=N}function bt(){const N=C;return N>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),C+=1,N}function tt(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function at(N,T){const it=n.get(N);if(N.isVideoTexture&&jt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&it.__version!==N.version){const Pt=N.image;if(Pt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(Pt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(it,N,T);return}}else N.isExternalTexture&&(it.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+T)}function Mt(N,T){const it=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&it.__version!==N.version){ct(it,N,T);return}else N.isExternalTexture&&(it.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+T)}function $(N,T){const it=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&it.__version!==N.version){ct(it,N,T);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+T)}function st(N,T){const it=n.get(N);if(N.version>0&&it.__version!==N.version){Nt(it,N,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+T)}const Z={[sa]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[ra]:i.MIRRORED_REPEAT},dt={[Fe]:i.NEAREST,[po]:i.NEAREST_MIPMAP_NEAREST,[Nl]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Gf]:i.LINEAR_MIPMAP_NEAREST,[rs]:i.LINEAR_MIPMAP_LINEAR},W={[Xf]:i.NEVER,[mu]:i.ALWAYS,[qf]:i.LESS,[du]:i.LEQUAL,[Yf]:i.EQUAL,[pu]:i.GEQUAL,[Kf]:i.GREATER,[Zf]:i.NOTEQUAL};function J(N,T){let it=T.magFilter,Pt=T.minFilter;if(T.type===dn&&T.format!==ii&&T.format!==$n&&t.has("OES_texture_float_linear")===!1&&((it!==Fe||Pt!==Fe&&Pt!==po)&&Tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),it=Fe,Pt=Pt!==Fe&&Pt!==an&&T.mipmaps.length>0?po:Fe),i.texParameteri(N,i.TEXTURE_WRAP_S,Z[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Z[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Z[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,dt[it]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,dt[Pt]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,W[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Fe||T.minFilter!==Nl&&T.minFilter!==rs||T.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ft(N,T){let it=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",L),I(T));const Pt=T.source;let j=d.get(Pt);j===void 0&&(j={},d.set(Pt,j));const lt=tt(T);if(lt!==N.__cacheKey){j[lt]===void 0&&(j[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,it=!0),j[lt].usedTimes++;const V=j[N.__cacheKey];V!==void 0&&(j[N.__cacheKey].usedTimes--,V.usedTimes===0&&H(T)),N.__cacheKey=lt,N.__webglTexture=j[lt].texture}return it}function xt(N,T,it){return Math.floor(Math.floor(N/it)/T)}function Lt(N,T,it,Pt){const lt=N.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,it,Pt,T.data);else{lt.sort((gt,D)=>gt.start-D.start);let V=0;for(let gt=1;gt<lt.length;gt++){const D=lt[V],nt=lt[gt],F=D.start+D.count,Q=xt(nt.start,T.width,4),mt=xt(D.start,T.width,4);nt.start<=F+1&&Q===mt&&xt(nt.start+nt.count-1,T.width,4)===Q?D.count=Math.max(D.count,nt.start+nt.count-D.start):(++V,lt[V]=nt)}lt.length=V+1;const z=e.getParameter(i.UNPACK_ROW_LENGTH),X=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let gt=0,D=lt.length;gt<D;gt++){const nt=lt[gt],F=Math.floor(nt.start/4),Q=Math.ceil(nt.count/4),mt=F%T.width,Tt=Math.floor(F/T.width),Bt=Q,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,mt,Tt,Bt,ht,it,Pt,T.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,X),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function ct(N,T,it){let Pt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Pt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Pt=i.TEXTURE_3D);const j=ft(N,T),lt=T.source;e.bindTexture(Pt,N.__webglTexture,i.TEXTURE0+it);const V=n.get(lt);if(lt.version!==V.__version||j===!0){if(e.activeTexture(i.TEXTURE0+it),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ht=me.getPrimaries(me.workingColorSpace),Ot=T.colorSpace===fi?null:me.getPrimaries(T.colorSpace),Ut=T.colorSpace===fi||ht===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let X=_(T.image,!1,s.maxTextureSize);X=Vt(T,X);const ot=r.convert(T.format,T.colorSpace),gt=r.convert(T.type);let D=y(T.internalFormat,ot,gt,T.normalized,T.colorSpace,T.isVideoTexture);J(Pt,T);let nt;const F=T.mipmaps,Q=T.isVideoTexture!==!0,mt=V.__version===void 0||j===!0,Tt=lt.dataReady,Bt=E(T,X);if(T.isDepthTexture)D=g(T.format===$n,T.type),mt&&(Q?e.texStorage2D(i.TEXTURE_2D,1,D,X.width,X.height):e.texImage2D(i.TEXTURE_2D,0,D,X.width,X.height,0,ot,gt,null));else if(T.isDataTexture)if(F.length>0){Q&&mt&&e.texStorage2D(i.TEXTURE_2D,Bt,D,F[0].width,F[0].height);for(let ht=0,Ot=F.length;ht<Ot;ht++)nt=F[ht],Q?Tt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,nt.width,nt.height,ot,gt,nt.data):e.texImage2D(i.TEXTURE_2D,ht,D,nt.width,nt.height,0,ot,gt,nt.data);T.generateMipmaps=!1}else Q?(mt&&e.texStorage2D(i.TEXTURE_2D,Bt,D,X.width,X.height),Tt&&Lt(T,X,ot,gt)):e.texImage2D(i.TEXTURE_2D,0,D,X.width,X.height,0,ot,gt,X.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Q&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,D,F[0].width,F[0].height,X.depth);for(let ht=0,Ot=F.length;ht<Ot;ht++)if(nt=F[ht],T.format!==Gn)if(ot!==null)if(Q){if(Tt)if(T.layerUpdates.size>0){const Ut=Sc(nt.width,nt.height,T.format,T.type);for(const Ft of T.layerUpdates){const Jt=nt.data.subarray(Ft*Ut/nt.data.BYTES_PER_ELEMENT,(Ft+1)*Ut/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Ft,nt.width,nt.height,1,ot,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,nt.width,nt.height,X.depth,ot,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,D,nt.width,nt.height,X.depth,0,nt.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,nt.width,nt.height,X.depth,ot,gt,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,D,nt.width,nt.height,X.depth,0,ot,gt,nt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Q&&mt&&e.texStorage2D(i.TEXTURE_2D,Bt,D,F[0].width,F[0].height);for(let ht=0,Ot=F.length;ht<Ot;ht++)nt=F[ht],T.format!==Gn?ot!==null?Q?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,nt.width,nt.height,ot,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,D,nt.width,nt.height,0,nt.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?Tt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,nt.width,nt.height,ot,gt,nt.data):e.texImage2D(i.TEXTURE_2D,ht,D,nt.width,nt.height,0,ot,gt,nt.data)}else if(T.isDataArrayTexture)if(Q){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,D,X.width,X.height,X.depth),Tt)if(T.layerUpdates.size>0){const ht=Sc(X.width,X.height,T.format,T.type);for(const Ot of T.layerUpdates){const Ut=X.data.subarray(Ot*ht/X.data.BYTES_PER_ELEMENT,(Ot+1)*ht/X.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,X.width,X.height,1,ot,gt,Ut)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,ot,gt,X.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,X.width,X.height,X.depth,0,ot,gt,X.data);else if(T.isData3DTexture)Q?(mt&&e.texStorage3D(i.TEXTURE_3D,Bt,D,X.width,X.height,X.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,ot,gt,X.data)):e.texImage3D(i.TEXTURE_3D,0,D,X.width,X.height,X.depth,0,ot,gt,X.data);else if(T.isFramebufferTexture){if(mt)if(Q)e.texStorage2D(i.TEXTURE_2D,Bt,D,X.width,X.height);else{let ht=X.width,Ot=X.height;for(let Ut=0;Ut<Bt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,D,ht,Ot,0,ot,gt,null),ht>>=1,Ot>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),X.hasAttribute("drawable")||X.setAttribute("drawable",""),X.parentNode!==ht){ht.appendChild(X),f.add(T),ht.onpaint=Jt=>{const ae=Jt.changedElements;for(const It of f)ae.includes(It.image)&&(It.needsUpdate=!0)},ht.requestPaint();return}let Ot;try{Ot=ht.getElementImageDefaultSize(X)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;ht.requestPaint();return}const Ut=Math.ceil(Ot.width),Ft=Math.ceil(Ot.height);if(Ut===0||Ft===0)return;(mt||N.__width!==Ut||N.__height!==Ft)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ut,Ft,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Ut,N.__height=Ft),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,X,{width:Ut,height:Ft}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(F.length>0){if(Q&&mt){const ht=Zt(F[0]);e.texStorage2D(i.TEXTURE_2D,Bt,D,ht.width,ht.height)}for(let ht=0,Ot=F.length;ht<Ot;ht++)nt=F[ht],Q?Tt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,ot,gt,nt):e.texImage2D(i.TEXTURE_2D,ht,D,ot,gt,nt);T.generateMipmaps=!1}else if(Q){if(mt){const ht=Zt(X);e.texStorage2D(i.TEXTURE_2D,Bt,D,ht.width,ht.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,gt,X)}else e.texImage2D(i.TEXTURE_2D,0,D,ot,gt,X);S(T)&&T.mipmapsAutoUpdate===!0&&M(Pt),V.__version=lt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Nt(N,T,it){if(T.image.length!==6)return;const Pt=ft(N,T),j=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+it);const lt=n.get(j);if(j.version!==lt.__version||Pt===!0){e.activeTexture(i.TEXTURE0+it);const V=me.getPrimaries(me.workingColorSpace),z=T.colorSpace===fi?null:me.getPrimaries(T.colorSpace),X=T.colorSpace===fi||V===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);const ot=T.isCompressedTexture||T.image[0].isCompressedTexture,gt=T.image[0]&&T.image[0].isDataTexture,D=[];for(let Ft=0;Ft<6;Ft++)!ot&&!gt?D[Ft]=_(T.image[Ft],!0,s.maxCubemapSize):D[Ft]=gt?T.image[Ft].image:T.image[Ft],D[Ft]=Vt(T,D[Ft]);const nt=D[0],F=r.convert(T.format,T.colorSpace),Q=r.convert(T.type);let mt=y(T.internalFormat,F,Q,T.normalized,T.colorSpace);const Tt=T.isVideoTexture!==!0,Bt=lt.__version===void 0||Pt===!0,ht=j.dataReady;let Ot=E(T,nt);J(i.TEXTURE_CUBE_MAP,T);let Ut;if(T.isDepthTexture){if(mt=g(T.format===$n,T.type),Bt)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,nt.width,nt.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,mt,nt.width,nt.height,0,F,Q,null)}else if(ot){Tt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,mt,nt.width,nt.height);for(let Ft=0;Ft<6;Ft++){Ut=D[Ft].mipmaps;for(let Jt=0;Jt<Ut.length;Jt++){const ae=Ut[Jt];T.format!==Gn?F!==null?Tt?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Jt,0,0,ae.width,ae.height,F,ae.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Jt,mt,ae.width,ae.height,0,ae.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Jt,0,0,ae.width,ae.height,F,Q,ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Jt,mt,ae.width,ae.height,0,F,Q,ae.data)}}}else{if(Ut=T.mipmaps,Tt&&Bt){Ut.length>0&&Ot++;const Ft=Zt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,mt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(gt){Tt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,D[Ft].width,D[Ft].height,F,Q,D[Ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,mt,D[Ft].width,D[Ft].height,0,F,Q,D[Ft].data);for(let Jt=0;Jt<Ut.length;Jt++){const It=Ut[Jt].image[Ft].image;Tt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Jt+1,0,0,It.width,It.height,F,Q,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Jt+1,mt,It.width,It.height,0,F,Q,It.data)}}else{Tt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,F,Q,D[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,mt,F,Q,D[Ft]);for(let Jt=0;Jt<Ut.length;Jt++){const ae=Ut[Jt];Tt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Jt+1,0,0,F,Q,ae.image[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Jt+1,mt,F,Q,ae.image[Ft])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),lt.__version=j.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Et(N,T,it,Pt,j,lt){const V=r.convert(it.format,it.colorSpace),z=r.convert(it.type),X=y(it.internalFormat,V,z,it.normalized,it.colorSpace),ot=n.get(T),gt=n.get(it);if(gt.__renderTarget=T,!ot.__hasExternalTextures){const D=Math.max(1,T.width>>lt),nt=Math.max(1,T.height>>lt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,lt,X,D,nt,T.depth,0,V,z,null):e.texImage2D(j,lt,X,D,nt,0,V,z,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),At(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,j,gt.__webglTexture,0,Xt(T)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Pt,j,gt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(N,T,it){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){const Pt=T.depthTexture,j=Pt&&Pt.isDepthTexture?Pt.type:null,lt=g(T.stencilBuffer,j),V=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt(T),lt,T.width,T.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt(T),lt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,lt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,N)}else{const Pt=T.textures;for(let j=0;j<Pt.length;j++){const lt=Pt[j],V=r.convert(lt.format,lt.colorSpace),z=r.convert(lt.type),X=y(lt.internalFormat,V,z,lt.normalized,lt.colorSpace);At(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt(T),X,T.width,T.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt(T),X,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,X,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(N,T,it){const Pt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(T.depthTexture);j.__renderTarget=T;const lt=Pt?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||lt.width!==T.width||lt.height!==T.height)&&(lt.width=T.width,lt.height=T.height,T.depthTexture.needsUpdate=!0),Pt?st(T.depthTexture,0):at(T.depthTexture,0);const V=j.__webglTexture,z=Xt(T),X=Pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+it:i.TEXTURE_2D,ot=T.depthTexture.format===$n?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ii)At(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,X,V,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,ot,X,V,0);else if(T.depthTexture.format===$n)At(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,X,V,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,ot,X,V,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(N){const T=n.get(N),it=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const Pt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Pt){const j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Pt.removeEventListener("dispose",j)};Pt.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=Pt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(it)for(let Pt=0;Pt<6;Pt++)Rt(T.__webglFramebuffer[Pt],N,Pt);else N.texture.mipmaps.length>0?Rt(T.__webglFramebuffer[0],N,0):Rt(T.__webglFramebuffer,N,0);else if(it){T.__webglDepthbuffer=[];for(let Pt=0;Pt<6;Pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Pt]),T.__webglDepthbuffer[Pt]===void 0)T.__webglDepthbuffer[Pt]=i.createRenderbuffer(),Dt(T.__webglDepthbuffer[Pt],N,!1);else{const j=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer[Pt];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,lt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Dt(T.__webglDepthbuffer,N,!1);else{const j=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(N,T,it){const Pt=n.get(N);T!==void 0&&Et(Pt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&St(N)}function wt(N){const T=N.texture,it=n.get(N),Pt=n.get(T);N.addEventListener("dispose",O),I(N);const j=N.textures,lt=N.isWebGLCubeRenderTarget===!0,V=j.length>1;if(V||(Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture()),Pt.__version=T.version,o.memory.textures++),lt){it.__webglFramebuffer=[];for(let z=0;z<6;z++)if(T.mipmaps.length>0){it.__webglFramebuffer[z]=[];for(let X=0;X<T.mipmaps.length;X++)it.__webglFramebuffer[z][X]=i.createFramebuffer()}else it.__webglFramebuffer[z]=i.createFramebuffer()}else{if(T.mipmaps.length>0){it.__webglFramebuffer=[];for(let z=0;z<T.mipmaps.length;z++)it.__webglFramebuffer[z]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(V)for(let z=0,X=j.length;z<X;z++){const ot=n.get(j[z]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&At(N)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let z=0;z<j.length;z++){const X=j[z];it.__webglColorRenderbuffer[z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[z]);const ot=r.convert(X.format,X.colorSpace),gt=r.convert(X.type),D=y(X.internalFormat,ot,gt,X.normalized,X.colorSpace,N.isXRRenderTarget===!0),nt=Xt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,D,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,it.__webglColorRenderbuffer[z])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(it.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,Pt.__webglTexture),J(i.TEXTURE_CUBE_MAP,T);for(let z=0;z<6;z++)if(T.mipmaps.length>0)for(let X=0;X<T.mipmaps.length;X++)Et(it.__webglFramebuffer[z][X],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,X);else Et(it.__webglFramebuffer[z],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);S(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(V){for(let z=0,X=j.length;z<X;z++){const ot=j[z],gt=n.get(ot);let D=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(D=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,gt.__webglTexture),J(D,ot),Et(it.__webglFramebuffer,N,ot,i.COLOR_ATTACHMENT0+z,D,0),S(ot)&&M(D)}e.unbindTexture()}else{let z=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(z=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,Pt.__webglTexture),J(z,T),T.mipmaps.length>0)for(let X=0;X<T.mipmaps.length;X++)Et(it.__webglFramebuffer[X],N,T,i.COLOR_ATTACHMENT0,z,X);else Et(it.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,z,0);S(T)?M(z):T.mipmaps.length>0&&i.texParameteri(z,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&St(N)}function B(N){const T=N.textures;for(let it=0,Pt=T.length;it<Pt;it++){const j=T[it];if(S(j)&&j.mipmapsAutoUpdate===!0){const lt=b(N),V=n.get(j).__webglTexture;e.bindTexture(lt,V),M(lt),e.unbindTexture()}}}const qt=[];function Ht(N){if(N.samples>0){if(At(N)===!1){const T=N.textures,it=N.width,Pt=N.height;let j=i.COLOR_BUFFER_BIT;const lt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=n.get(N),z=T.length>1;if(z)for(let ot=0;ot<T.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let ot=0;ot<T.length;ot++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,V.__webglColorRenderbuffer[ot]);const gt=n.get(T[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,it,Pt,0,0,it,Pt,j,i.NEAREST),l===!0&&(qt.length=0,qt.push(i.COLOR_ATTACHMENT0+ot),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&qt.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),z)for(let ot=0;ot<T.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,V.__webglColorRenderbuffer[ot]);const gt=n.get(T[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Xt(N){return Math.min(s.maxSamples,N.samples)}function At(N){const T=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function jt(N){const T=o.render.frame;u.get(N)!==T&&(u.set(N,T),N.update())}function Vt(N,T){const it=N.colorSpace,Pt=N.format,j=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||it!==$r&&it!==fi&&(me.getTransfer(it)===ye?(Pt!==Gn||j!==hn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xe("WebGLTextures: Unsupported texture color space:",it)),T}function Zt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=bt,this.resetTextureUnits=Y,this.getTextureUnits=ut,this.setTextureUnits=_t,this.setTexture2D=at,this.setTexture2DArray=Mt,this.setTexture3D=$,this.setTextureCube=st,this.rebindTextures=rt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=At,this.dispose=k}function sx(i,t){function e(n,s=fi){let r;const o=me.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===au)return i.BYTE;if(n===lu)return i.SHORT;if(n===Ys)return i.UNSIGNED_SHORT;if(n===Ya)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===fu)return i.ALPHA;if(n===hu)return i.RGB;if(n===Gn)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===$n)return i.DEPTH_STENCIL;if(n===Ja)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===Ri)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===Gr||n===Hr||n===Vr||n===Wr)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oa||n===aa||n===la||n===ca)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ua||n===fa||n===ha||n===da||n===pa||n===Kr||n===ma)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ua||n===fa)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ha)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===da)return r.COMPRESSED_R11_EAC;if(n===pa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Kr)return r.COMPRESSED_RG11_EAC;if(n===ma)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ga||n===xa||n===_a||n===va||n===Ma||n===Sa||n===ya||n===ba||n===Ea||n===wa||n===Ta||n===Aa||n===Ra||n===Ca)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ga)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_a)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===va)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ma)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ya)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ba)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ea)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ta)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Aa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ra)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ca)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pa||n===La||n===Da)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pa)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===La)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ia||n===Na||n===Zr||n===Ua)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ia)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ox=`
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

}`;class ax{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ru(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Pn({vertexShader:rx,fragmentShader:ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lx extends Li{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,p=null,d=null,x=null;const v=typeof XRWebGLBinding<"u",m=new ax,h={},_=e.getContextAttributes();let S=null,M=null;const b=[],y=[],g=new Gt;let E=null,I=null;const w=new nn;w.viewport=new Ce;const L=new nn;L.viewport=new Ce;const O=[w,L],A=new gd;let G=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let at=b[tt];return at===void 0&&(at=new bo,b[tt]=at),at.getTargetRaySpace()},this.getControllerGrip=function(tt){let at=b[tt];return at===void 0&&(at=new bo,b[tt]=at),at.getGripSpace()},this.getHand=function(tt){let at=b[tt];return at===void 0&&(at=new bo,b[tt]=at),at.getHandSpace()};function U(tt){const at=y.indexOf(tt.inputSource);if(at===-1)return;const Mt=b[at];Mt!==void 0&&(Mt.update(tt.inputSource,tt.frame,c||o),Mt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function H(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",q);for(let tt=0;tt<b.length;tt++){const at=y[tt];at!==null&&(y[tt]=null,b[tt].disconnect(at))}G=null,k=null,m.reset();for(const tt in h)delete h[tt];if(t.setRenderTarget(S),d=null,p=null,f=null,s=null,M=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(g.width,g.height,!1),I!==null){const tt=I.camera;tt.fov=I.fov,tt.zoom=I.zoom,tt.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",H),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,$=null,st=null;_.depth&&(st=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=_.stencil?$n:ii,$=_.stencil?os:Hn);const Z={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Z),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Rn(p.textureWidth,p.textureHeight,{format:Gn,type:hn,depthTexture:new cs(p.textureWidth,p.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{const Mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Rn(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(tt){for(let at=0;at<tt.removed.length;at++){const Mt=tt.removed[at],$=y.indexOf(Mt);$>=0&&(y[$]=null,b[$].disconnect(Mt))}for(let at=0;at<tt.added.length;at++){const Mt=tt.added[at];let $=y.indexOf(Mt);if($===-1){for(let Z=0;Z<b.length;Z++)if(Z>=y.length){y.push(Mt),$=Z;break}else if(y[Z]===null){y[Z]=Mt,$=Z;break}if($===-1)break}const st=b[$];st&&st.connect(Mt)}}function C(tt,at){at===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(at.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let at=tt.near,Mt=tt.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),A.near=L.near=w.near=at,A.far=L.far=w.far=Mt,(G!==A.near||k!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),G=A.near,k=A.far),A.layers.mask=tt.layers.mask|6,w.layers.mask=A.layers.mask&-5,L.layers.mask=A.layers.mask&-3;const $=tt.parent,st=A.cameras;C(A,$);for(let Z=0;Z<st.length;Z++)C(st[Z],$);A.projectionMatrix.copy(w.projectionMatrix),A.projectionMatrixInverse.copy(w.projectionMatrixInverse),I===null&&tt.isPerspectiveCamera&&(I={camera:tt,fov:tt.fov,zoom:tt.zoom}),Y(tt,A,$)};function Y(tt,at,Mt){Mt===null?tt.matrix.copy(at.matrixWorld):(tt.matrix.copy(Mt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(at.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(at.projectionMatrix),tt.projectionMatrixInverse.copy(at.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Js*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(tt){l=tt,p!==null&&(p.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(tt){return h[tt]};let ut=null;function _t(tt,at){if(u=at.getViewerPose(c||o),x=at,u!==null){const Mt=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let $=!1;Mt.length!==A.cameras.length&&(A.cameras.length=0,$=!0);for(let W=0;W<Mt.length;W++){const J=Mt[W];let ft=null;if(d!==null)ft=d.getViewport(J);else{const Lt=f.getViewSubImage(p,J);ft=Lt.viewport,W===0&&(t.setRenderTargetTextures(M,Lt.colorTexture,Lt.depthStencilTexture),t.setRenderTarget(M))}let xt=O[W];xt===void 0&&(xt=new nn,xt.layers.enable(W),xt.viewport=new Ce,O[W]=xt),xt.matrix.fromArray(J.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(J.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(ft.x,ft.y,ft.width,ft.height),W===0&&(A.matrix.copy(xt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),$===!0&&A.cameras.push(xt)}const st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const W=f.getDepthInformation(Mt[0]);W&&W.isValid&&W.texture&&m.init(W,s.renderState)}if(st&&st.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let W=0;W<Mt.length;W++){const J=Mt[W].camera;if(J){let ft=h[J];ft||(ft=new Ru,h[J]=ft);const xt=f.getCameraImage(J);ft.sourceTexture=xt}}}}for(let Mt=0;Mt<b.length;Mt++){const $=y[Mt],st=b[Mt];$!==null&&st!==void 0&&st.update($,at,c||o)}ut&&ut(tt,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),x=null}const bt=new Fu;bt.setAnimationLoop(_t),this.setAnimationLoop=function(tt){ut=tt},this.dispose=function(){}}}const cx=new ve,Yu=new le;Yu.set(-1,0,0,0,1,0,0,0,1);function ux(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Du(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,_,S,M){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(m,h):h.isMeshLambertMaterial?(r(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(m,h),f(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(m,h),p(m,h),h.isMeshPhysicalMaterial&&d(m,h,M)):h.isMeshMatcapMaterial?(r(m,h),x(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),v(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,_,S):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===rn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===rn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const _=t.get(h),S=_.envMap,M=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Yu),m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,_,S){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*_,m.scale.value=S*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function p(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function d(m,h,_){m.ior.value=h.ior,h.diffuseRoughness>0&&(m.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===rn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.retroreflectivity>0&&(m.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,h){h.matcap&&(m.matcap.value=h.matcap)}function v(m,h){const _=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fx(i,t,e,n){let s={},r={};function o(_,S){const M=S.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,S){let M=s[_.id];M===void 0&&(x(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));const b=S.program;n.updateUBOMapping(_,b);const y=t.render.frame;r[_.id]!==y&&(c(_),r[_.id]=y)}function l(_){const S=i.createBuffer(),M=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){const S=s[_.id],M=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,g=M.length;y<g;y++){const E=M[y];if(Array.isArray(E))for(let I=0,w=E.length;I<w;I++)u(E[I],y,I,b);else u(E,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,S,M,b){if(p(_,S,M,b)===!0){const y=_.__offset,g=_.value;if(Array.isArray(g)){let E=0;for(let I=0;I<g.length;I++){const w=g[I],L=v(w,!0);f(w,_.__data,E),E+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function f(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function p(_,S,M,b){const y=_.value,g=S+"_"+M;if(Array.isArray(y)){b[g]===void 0&&(b[g]=[]);const E=b[g];let I=!1;for(let w=0;w<y.length;w++)d(y[w],E,w)===!0&&(I=!0);return I}return d(y,b,g)}function d(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{const b=S[M];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function x(_){const S=_.uniforms;let M=0;const b=16;for(let g=0,E=S.length;g<E;g++){const I=Array.isArray(S[g])?S[g]:[S[g]];for(let w=0,L=I.length;w<L;w++){const O=I[w],A=Array.isArray(O.value)?O.value:[O.value],G=Array.isArray(S[g])||Array.isArray(O.value);let k=M;for(let H=0,q=A.length;H<q;H++){const C=A[H],Y=v(C,G),ut=M%b,_t=ut%Y.boundary,bt=ut+_t;M+=_t,bt!==0&&b-bt<Y.storage&&(M+=b-bt),H===0&&(k=M),M+=Y.storage}const U=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new U((M-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}const y=M%b;return y>0&&(M+=b-y),_.__size=M,_.__cache={},this}function v(_,S){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){const S=_.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function h(){for(const _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:h}}const hx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let On=null;function dx(){return On===null&&(On=new Eu(hx,16,16,Ri,Vn),On.name="DFG_LUT",On.minFilter=an,On.magFilter=an,On.wrapS=jn,On.wrapT=jn,On.generateMipmaps=!1,On.needsUpdate=!0),On}class px{constructor(t={}){const{canvas:e=$f(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:d=hn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;const v=d,m=new Set([ja,Qa,$a]),h=new Set([hn,Hn,Ys,os,Ka,Za]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let b=null,y=null;const g=[],E=[];let I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let L=!1,O=null,A=null,G=null,k=null;this._outputColorSpace=fn;let U=0,H=0,q=null,C=-1,Y=null;const ut=new Ce,_t=new Ce;let bt=null;const tt=new ne(0);let at=0,Mt=e.width,$=e.height,st=1,Z=null,dt=null;const W=new Ce(0,0,Mt,$),J=new Ce(0,0,Mt,$);let ft=!1;const xt=new $s,Lt=new ol;let ct=!1,Nt=!1;const Et=new ve,Dt=new K,Rt=new Ce,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function wt(){return q===null?st:1}let B=n;function qt(R,et){return e.getContext(R,et)}let Ht,Xt,At,jt,Vt,Zt,N,T,it,Pt,j,lt,V,z,X,ot,gt,D,nt,F,Q,mt,Tt;try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Xa}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),B===null){const et="webgl2";if(B=qt(et,R),B===null)throw qt(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(R){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),xe("WebGLRenderer: "+R.message),R}function Bt(){Ht=new xm(B),Ht.init(),Q=new sx(B,Ht),Xt=new om(B,Ht,t,Q),At=new nx(B,Ht),Xt.reversedDepthBuffer&&p&&At.buffers.depth.setReversed(!0),A=B.createFramebuffer(),G=B.createFramebuffer(),k=B.createFramebuffer(),jt=new Mm(B),Vt=new Hg,Zt=new ix(B,Ht,At,Vt,Xt,Q,jt),N=new gm(w),T=new _d(B),mt=new sm(B,T),it=new _m(B,T,jt,mt),Pt=new ym(B,it,T,mt,jt),D=new Sm(B,Xt,Zt),X=new am(Vt),j=new Gg(w,N,Ht,Xt,mt,X),lt=new ux(w,Vt),V=new Wg,z=new Jg(Ht),gt=new im(w,N,At,Pt,x,l),ot=new ex(w,Pt,Xt),Tt=new fx(B,jt,Xt,At),nt=new rm(B,Ht,jt),F=new vm(B,Ht,jt),jt.programs=j.programs,w.capabilities=Xt,w.extensions=Ht,w.properties=Vt,w.renderLists=V,w.shadowMap=ot,w.state=At,w.info=jt}v!==hn&&(I=new Em(v,e.width,e.height,a,s,r));const ht=new lx(w,B);this.xr=ht,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const R=Ht.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ht.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(R){R===void 0||R===st||(st=R,this.setSize(Mt,$,!1))},this.getSize=function(R){return R.set(Mt,$)},this.setSize=function(R,et,yt=!0){if(ht.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=R,$=et,e.width=Math.floor(R*st),e.height=Math.floor(et*st),yt===!0&&(e.style.width=R+"px",e.style.height=et+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,et)},this.getDrawingBufferSize=function(R){return R.set(Mt*st,$*st).floor()},this.setDrawingBufferSize=function(R,et,yt){Mt=R,$=et,st=yt,e.width=Math.floor(R*yt),e.height=Math.floor(et*yt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,et)},this.setEffects=function(R){if(v===hn){xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let et=0;et<R.length;et++)if(R[et].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ut)},this.getViewport=function(R){return R.copy(W)},this.setViewport=function(R,et,yt,pt){R.isVector4?W.set(R.x,R.y,R.z,R.w):W.set(R,et,yt,pt),At.viewport(ut.copy(W).multiplyScalar(wt()).round())},this.getScissor=function(R){return R.copy(J)},this.setScissor=function(R,et,yt,pt){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,et,yt,pt),At.scissor(_t.copy(J).multiplyScalar(wt()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(R){At.setScissorTest(ft=R)},this.setOpaqueSort=function(R){Z=R},this.setTransparentSort=function(R){dt=R},this.getClearColor=function(R){return R.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(R=!0,et=!0,yt=!0){let pt=0;if(R){let vt=!1;if(q!==null){const zt=q.texture.format;vt=m.has(zt)}if(vt){const zt=q.texture.type,$t=h.has(zt),kt=gt.getClearColor(),Kt=gt.getClearAlpha(),se=kt.r,re=kt.g,pe=kt.b;$t?(_[0]=se,_[1]=re,_[2]=pe,_[3]=Kt,B.clearBufferuiv(B.COLOR,0,_)):(S[0]=se,S[1]=re,S[2]=pe,S[3]=Kt,B.clearBufferiv(B.COLOR,0,S))}else pt|=B.COLOR_BUFFER_BIT}et&&(pt|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),yt&&(pt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),pt!==0&&B.clear(pt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),O=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),I!==null&&I.dispose(),gt.dispose(),V.dispose(),z.dispose(),Zt.dispose(),Vt.dispose(),N.dispose(),Pt.dispose(),it.dispose(),mt.dispose(),Tt.dispose(),j.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",ie),ht.removeEventListener("sessionend",we),be.stop()};function Ot(R){R.preventDefault(),jr("WebGLRenderer: Context Lost."),L=!0}function Ut(){jr("WebGLRenderer: Context Restored."),L=!1;const R=jt.autoReset,et=ot.enabled,yt=ot.autoUpdate,pt=ot.needsUpdate,vt=ot.type;Bt(),jt.autoReset=R,ot.enabled=et,ot.autoUpdate=yt,ot.needsUpdate=pt,ot.type=vt}function Ft(R){xe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Jt(R){const et=R.target;et.removeEventListener("dispose",Jt),ae(et)}function ae(R){It(R),Vt.remove(R)}function It(R){const et=Vt.get(R).programs;et!==void 0&&(et.forEach(function(yt){j.releaseProgram(yt)}),(R.isShaderMaterial||R.isNodeMaterial)&&j.releaseShaderCache(R))}this.renderBufferDirect=function(R,et,yt,pt,vt,zt){et===null&&(et=St);const $t=vt.isMesh&&vt.matrixWorld.determinantAffine()<0,kt=sf(R,et,yt,pt,vt);At.setMaterial(pt,$t);let Kt=yt.index,se=1;if(pt.wireframe===!0){if(Kt=it.getWireframeAttribute(yt),Kt===void 0)return;se=2}const re=yt.drawRange,pe=yt.attributes.position;let ee=re.start*se,he=(re.start+re.count)*se;zt!==null&&(ee=Math.max(ee,zt.start*se),he=Math.min(he,(zt.start+zt.count)*se)),Kt!==null?(ee=Math.max(ee,0),he=Math.min(he,Kt.count)):pe!=null&&(ee=Math.max(ee,0),he=Math.min(he,pe.count));const Ne=he-ee;if(Ne<0||Ne===1/0)return;mt.setup(vt,pt,kt,yt,Kt);let Te,Ee=nt;if(Kt!==null&&(Te=T.get(Kt),Ee=F,Ee.setIndex(Te)),vt.isMesh)pt.wireframe===!0?(At.setLineWidth(pt.wireframeLinewidth*wt()),Ee.setMode(B.LINES)):Ee.setMode(B.TRIANGLES);else if(vt.isLine){let Ke=pt.linewidth;Ke===void 0&&(Ke=1),At.setLineWidth(Ke*wt()),vt.isLineSegments?Ee.setMode(B.LINES):vt.isLineLoop?Ee.setMode(B.LINE_LOOP):Ee.setMode(B.LINE_STRIP)}else vt.isPoints?Ee.setMode(B.POINTS):vt.isSprite&&Ee.setMode(B.TRIANGLES);if(vt.isBatchedMesh)if(Ht.get("WEBGL_multi_draw"))Ee.renderMultiDraw(vt._multiDrawStarts,vt._multiDrawCounts,vt._multiDrawCount);else{const Ke=vt._multiDrawStarts,Qt=vt._multiDrawCounts,je=vt._multiDrawCount,Me=Kt?T.get(Kt).bytesPerElement:1,xi=Vt.get(pt).currentProgram.getUniforms();for(let Ze=0;Ze<je;Ze++)xi.setValue(B,"_gl_DrawID",Ze),Ee.render(Ke[Ze]/Me,Qt[Ze])}else if(vt.isInstancedMesh)Ee.renderInstances(ee,Ne,vt.count);else if(yt.isInstancedBufferGeometry){const Ke=yt._maxInstanceCount!==void 0?yt._maxInstanceCount:1/0,Qt=Math.min(yt.instanceCount,Ke);Ee.renderInstances(ee,Ne,Qt)}else Ee.render(ee,Ne)};function Ct(R,et,yt,pt){O!==null&&R.isNodeMaterial&&O.setObject(pt,R),ct===!0&&X.setState(R,yt,!1),R.transparent===!0&&R.side===En&&R.forceSinglePass===!1?(R.side=rn,R.needsUpdate=!0,Ms(R,et,pt),R.side=Ti,R.needsUpdate=!0,Ms(R,et,pt),R.side=En):Ms(R,et,pt)}this.compile=function(R,et,yt=null){yt===null&&(yt=R),O!==null&&O.renderStart(R,et,yt),y=z.get(yt),y.init(et),E.push(y),yt.traverseVisible(function(vt){vt.isLight&&vt.layers.test(et.layers)&&(y.pushLight(vt),vt.castShadow&&y.pushShadow(vt))}),R!==yt&&R.traverseVisible(function(vt){vt.isLight&&vt.layers.test(et.layers)&&(y.pushLight(vt),vt.castShadow&&y.pushShadow(vt))}),y.setupLights(),O!==null&&O.updateLights(y.state.lightsArray),Nt=this.localClippingEnabled,ct=X.init(this.clippingPlanes,Nt),ct===!0&&X.setGlobalState(this.clippingPlanes,et),O!==null&&ot.render(y.state.shadowsArray,yt,et);const pt=new Set;return R.traverse(function(vt){if(!(vt.isMesh||vt.isPoints||vt.isLine||vt.isSprite))return;const zt=vt.material;if(zt)if(Array.isArray(zt))for(let $t=0;$t<zt.length;$t++){const kt=zt[$t];Ct(kt,yt,et,vt),pt.add(kt)}else Ct(zt,yt,et,vt),pt.add(zt)}),y=E.pop(),O!==null&&O.renderEnd(),pt},this.compileAsync=function(R,et,yt=null){const pt=this.compile(R,et,yt);return new Promise(vt=>{function zt(){if(pt.forEach(function($t){const Kt=Vt.get($t).currentProgram;(Kt===void 0||Kt.isReady())&&pt.delete($t)}),pt.size===0){vt(R);return}setTimeout(zt,10)}Ht.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let Wt=null;function te(R){Wt&&Wt(R)}function ie(){be.stop()}function we(){be.start()}const be=new Fu;be.setAnimationLoop(te),typeof self<"u"&&be.setContext(self),this.setAnimationLoop=function(R){Wt=R,ht.setAnimationLoop(R),R===null?be.stop():be.start()},ht.addEventListener("sessionstart",ie),ht.addEventListener("sessionend",we),this.render=function(R,et){if(et!==void 0&&et.isCamera!==!0){xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(R,et);const yt=ht.enabled===!0&&ht.isPresenting===!0,pt=I!==null&&(q===null||yt)&&I.begin(w,q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(et),et=ht.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,et,q),y=z.get(R,E.length),y.init(et),y.state.textureUnits=Zt.getTextureUnits(),E.push(y),Et.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),et.isArrayCamera?Lt.setFromArrayCamera(et):xt.setFromProjectionMatrix(Et,wn,et.reversedDepth),Nt=this.localClippingEnabled,ct=X.init(this.clippingPlanes,Nt),b=V.get(R,g.length),b.init(),g.push(b),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){const $t=w.xr.getDepthSensingMesh();$t!==null&&Ie($t,et,-1/0,w.sortObjects)}Ie(R,et,0,w.sortObjects),b.finish(),O!==null&&O.updateLights(y.state.lightsArray),w.sortObjects===!0&&b.sort(Z,dt),rt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,rt&&gt.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),ct===!0&&X.beginShadows();const vt=y.state.shadowsArray;if(ot.render(vt,R,et),ct===!0&&X.endShadows(),(pt&&I.hasRenderPass())===!1){const $t=b.opaque,kt=b.transmissive;if(y.setupLights(),et.isArrayCamera){const Kt=et.cameras;if(kt.length>0)for(let se=0,re=Kt.length;se<re;se++){const pe=Kt[se];In($t,kt,R,pe)}rt&&gt.render(R);for(let se=0,re=Kt.length;se<re;se++){const pe=Kt[se];Ye(b,R,pe,pe.viewport)}}else kt.length>0&&In($t,kt,R,et),rt&&gt.render(R),Ye(b,R,et)}q!==null&&H===0&&(Zt.updateMultisampleRenderTarget(q),Zt.updateRenderTargetMipmap(q)),pt&&I.end(w),R.isScene===!0&&R.onAfterRender(w,R,et),mt.resetDefaultState(),C=-1,Y=null,E.pop(),E.length>0?(y=E[E.length-1],Zt.setTextureUnits(y.state.textureUnits),ct===!0&&X.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,O!==null&&O.renderEnd()};function Ie(R,et,yt,pt){if(R.visible===!1)return;if(R.layers.test(et.layers)){if(R.isGroup)yt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(et);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){const $t=et.isArrayCamera?Lt:xt;if(!R.frustumCulled||R.intersectsFrustum($t)){pt&&Rt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Et);const kt=Pt.update(R),Kt=R.material;Kt.visible&&b.push(R,kt,Kt,yt,Rt.z,null,et)}}else if(R.isMesh||R.isLine||R.isPoints){const $t=et.isArrayCamera?Lt:xt;if(!R.frustumCulled||R.intersectsFrustum($t)){const kt=Pt.update(R),Kt=R.material;if(pt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Rt.copy(R.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),Rt.copy(kt.boundingSphere.center)),Rt.applyMatrix4(R.matrixWorld).applyMatrix4(Et)),Array.isArray(Kt)){const se=kt.groups;for(let re=0,pe=se.length;re<pe;re++){const ee=se[re],he=Kt[ee.materialIndex];he&&he.visible&&b.push(R,kt,he,yt,Rt.z,ee,et)}}else Kt.visible&&b.push(R,kt,Kt,yt,Rt.z,null,et)}}}const zt=R.children;for(let $t=0,kt=zt.length;$t<kt;$t++)Ie(zt[$t],et,yt,pt)}function Ye(R,et,yt,pt){const{opaque:vt,transmissive:zt,transparent:$t}=R;y.setupLightsView(yt),ct===!0&&X.setGlobalState(w.clippingPlanes,yt),pt&&At.viewport(ut.copy(pt)),vt.length>0&&pn(vt,et,yt),zt.length>0&&pn(zt,et,yt),$t.length>0&&pn($t,et,yt),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function In(R,et,yt,pt){if((yt.isScene===!0?yt.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[pt.id]===void 0){const ee=Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[pt.id]=new Rn(1,1,{generateMipmaps:!0,type:ee?Vn:hn,minFilter:rs,samples:Math.max(4,Xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}const zt=y.state.transmissionRenderTarget[pt.id],$t=pt.viewport||ut;zt.setSize($t.z*w.transmissionResolutionScale,$t.w*w.transmissionResolutionScale);const kt=w.getRenderTarget(),Kt=w.getActiveCubeFace(),se=w.getActiveMipmapLevel();w.setRenderTarget(zt),w.getClearColor(tt),at=w.getClearAlpha(),at<1&&w.setClearColor(16777215,.5),w.clear(),rt&&gt.render(yt);const re=w.toneMapping;w.toneMapping=ei;const pe=pt.viewport;if(pt.viewport!==void 0&&(pt.viewport=void 0),y.setupLightsView(pt),ct===!0&&X.setGlobalState(w.clippingPlanes,pt),pn(R,yt,pt),Zt.updateMultisampleRenderTarget(zt),Zt.updateRenderTargetMipmap(zt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let he=0,Ne=et.length;he<Ne;he++){const Te=et[he],{object:Ee,geometry:Ke,material:Qt,group:je}=Te;if(Qt.side===En&&Ee.layers.test(pt.layers)){const Me=Qt.side;Qt.side=rn,Qt.needsUpdate=!0,Wn(Ee,yt,pt,Ke,Qt,je),Qt.side=Me,Qt.needsUpdate=!0,ee=!0}}ee===!0&&(Zt.updateMultisampleRenderTarget(zt),Zt.updateRenderTargetMipmap(zt))}w.setRenderTarget(kt,Kt,se),w.setClearColor(tt,at),pe!==void 0&&(pt.viewport=pe),w.toneMapping=re}function pn(R,et,yt){const pt=et.isScene===!0?et.overrideMaterial:null;for(let vt=0,zt=R.length;vt<zt;vt++){const $t=R[vt],{object:kt,geometry:Kt,group:se}=$t;let re=$t.material;re.allowOverride===!0&&pt!==null&&(re=pt),kt.layers.test(yt.layers)&&Wn(kt,et,yt,Kt,re,se)}}function Wn(R,et,yt,pt,vt,zt){O!==null&&vt.isNodeMaterial&&O.setObject(R,vt),R.onBeforeRender(w,et,yt,pt,vt,zt),R.modelViewMatrix.multiplyMatrices(yt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),vt.onBeforeRender(w,et,yt,pt,R,zt),vt.transparent===!0&&vt.side===En&&vt.forceSinglePass===!1?(vt.side=rn,vt.needsUpdate=!0,w.renderBufferDirect(yt,et,pt,vt,R,zt),vt.side=Ti,vt.needsUpdate=!0,w.renderBufferDirect(yt,et,pt,vt,R,zt),vt.side=En):w.renderBufferDirect(yt,et,pt,vt,R,zt),R.onAfterRender(w,et,yt,pt,vt,zt)}function wl(R){let et=0;for(const yt of R)yt.texture!==null&&et++;return et}function Ms(R,et,yt){et.isScene!==!0&&(et=St);const pt=Vt.get(R),vt=y.state.lights,zt=y.state.shadowsArray,$t=vt.state.version,kt=j.getParameters(R,vt.state,zt,et,yt,y.state.lightProbeGridArray),Kt=j.getProgramCacheKey(kt);let se=pt.programs;pt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?et.environment:null,pt.fog=et.fog;const re=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;pt.envMap=N.get(R.envMap||pt.environment,re),pt.envMapRotation=pt.environment!==null&&R.envMap===null?et.environmentRotation:R.envMapRotation,se===void 0&&(R.addEventListener("dispose",Jt),se=new Map,pt.programs=se,pt.programVariants=new Map);let pe=se.get(Kt);if(pe!==void 0){if(pt.currentProgram===pe&&pt.lightsStateVersion===$t)return Al(R,kt),pe}else kt.uniforms=j.getUniforms(R),O!==null&&R.isNodeMaterial&&O.build(R,yt,kt),R.onBeforeCompile(kt,w),pe=j.acquireProgram(kt,Kt),se.set(Kt,pe),pt.uniforms=kt.uniforms;const ee=pt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ee.clippingPlanes=X.uniform),Al(R,kt),pt.needsLights=of(R),pt.lightsStateVersion=$t,pt.needsLights&&(ee.ambientLightColor.value=vt.state.ambient,ee.sunLights.value=vt.state.sun,ee.sunLightShadows.value=vt.state.sunShadow,ee.directionalLights.value=vt.state.directional,ee.directionalLightShadows.value=vt.state.directionalShadow,ee.spotLights.value=vt.state.spot,ee.spotLightShadows.value=vt.state.spotShadow,ee.rectAreaLights.value=vt.state.rectArea,ee.ltc_1.value=vt.state.rectAreaLTC1,ee.ltc_2.value=vt.state.rectAreaLTC2,ee.pointLights.value=vt.state.point,ee.pointLightShadows.value=vt.state.pointShadow,ee.hemisphereLights.value=vt.state.hemi,ee.sunShadowMatrix.value=vt.state.sunShadowMatrix,ee.sunShadowCascade.value=vt.state.sunShadowCascade,ee.directionalShadowMatrix.value=vt.state.directionalShadowMatrix,ee.spotLightMatrix.value=vt.state.spotLightMatrix,ee.spotLightMap.value=vt.state.spotLightMap,ee.pointShadowMatrix.value=vt.state.pointShadowMatrix),pt.numLightProbeGrids=wl(y.state.lightProbeGridArray),pt.currentProgram=pe,pt.uniformsList=null,pe}function nf(R,et,yt,pt,vt){const zt=Vt.get(R),$t=zt.currentProgram.id+","+pt+","+vt;let kt=zt.programVariants.get($t);return kt===void 0?(kt=Ms(R,et,yt),zt.programVariants.set($t,kt)):(zt.currentProgram=kt,zt.uniformsList=null,zt.outputColorSpace=pt,zt.toneMapping=vt),kt}function Tl(R){if(R.uniformsList===null){const et=R.currentProgram.getUniforms();R.uniformsList=Xr.seqWithValue(et.seq,R.uniforms)}return R.uniformsList}function Al(R,et){const yt=Vt.get(R);yt.outputColorSpace=et.outputColorSpace,yt.batching=et.batching,yt.batchingColor=et.batchingColor,yt.instancing=et.instancing,yt.instancingColor=et.instancingColor,yt.instancingMorph=et.instancingMorph,yt.skinning=et.skinning,yt.morphTargets=et.morphTargets,yt.morphNormals=et.morphNormals,yt.morphColors=et.morphColors,yt.morphTargetsCount=et.morphTargetsCount,yt.numClippingPlanes=et.numClippingPlanes,yt.numIntersection=et.numClipIntersection,yt.vertexAlphas=et.vertexAlphas,yt.vertexTangents=et.vertexTangents,yt.toneMapping=et.toneMapping}function sf(R,et,yt,pt,vt){et.isScene!==!0&&(et=St),Zt.resetTextureUnits();const zt=et.fog,$t=pt.isMeshStandardMaterial||pt.isMeshLambertMaterial||pt.isMeshPhongMaterial?et.environment:null,kt=q===null?w.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:me.workingColorSpace,Kt=pt.isMeshStandardMaterial||pt.isMeshLambertMaterial&&!pt.envMap||pt.isMeshPhongMaterial&&!pt.envMap,se=N.get(pt.envMap||$t,Kt),re=pt.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,pe=!!yt.attributes.tangent&&(!!pt.normalMap||pt.anisotropy>0),ee=!!yt.morphAttributes.position,he=!!yt.morphAttributes.normal,Ne=!!yt.morphAttributes.color;let Te=ei;pt.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Te=w.toneMapping);const Ee=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,Ke=Ee!==void 0?Ee.length:0,Qt=Vt.get(pt),je=y.state.lights;if(ct===!0&&(Nt===!0||R!==Y)){const Ae=R===Y&&pt.id===C;X.setState(pt,R,Ae)}let Me=!1,xi=!1;pt.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==je.state.version||vt.isBatchedMesh&&Qt.batching===!1||!vt.isBatchedMesh&&Qt.batching===!0||vt.isBatchedMesh&&Qt.batchingColor===!0&&vt._colorsTexture===null||vt.isBatchedMesh&&Qt.batchingColor===!1&&vt._colorsTexture!==null||vt.isInstancedMesh&&Qt.instancing===!1||!vt.isInstancedMesh&&Qt.instancing===!0||vt.isSkinnedMesh&&Qt.skinning===!1||!vt.isSkinnedMesh&&Qt.skinning===!0||vt.isInstancedMesh&&Qt.instancingColor===!0&&vt.instanceColor===null||vt.isInstancedMesh&&Qt.instancingColor===!1&&vt.instanceColor!==null||vt.isInstancedMesh&&Qt.instancingMorph===!0&&vt.morphTexture===null||vt.isInstancedMesh&&Qt.instancingMorph===!1&&vt.morphTexture!==null||Qt.envMap!==se||pt.fog===!0&&Qt.fog!==zt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==X.numPlanes||Qt.numIntersection!==X.numIntersection)||Qt.vertexAlphas!==re||Qt.vertexTangents!==pe||Qt.morphTargets!==ee||Qt.morphNormals!==he||Qt.morphColors!==Ne||Qt.morphTargetsCount!==Ke||Qt.numLightProbeGrids!==wl(y.state.lightProbeGridArray)?Me=!0:(Qt.outputColorSpace!==kt||Qt.toneMapping!==Te)&&(xi=!0):(Me=!0,Qt.__version=pt.version);let Ze=Qt.currentProgram;(Me===!0||xi===!0)&&(Ze=xi===!0?nf(pt,et,vt,kt,Te):Ms(pt,et,vt),O&&pt.isNodeMaterial&&O.onUpdateProgram(pt,Ze,Qt));let ir=!1,oi=!1,_i=!1;const ge=Ze.getUniforms(),Ve=Qt.uniforms;if(At.useProgram(Ze.program)&&(ir=!0,oi=!0,_i=!0),pt.id!==C&&(C=pt.id,oi=!0),ir||Y!==R){At.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ge.setValue(B,"projectionMatrix",R.projectionMatrix),ge.setValue(B,"viewMatrix",R.matrixWorldInverse);const ze=ge.map.cameraPosition;ze!==void 0&&ze.setValue(B,Dt.setFromMatrixPosition(R.matrixWorld)),Xt.logarithmicDepthBuffer&&ge.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(pt.isMeshPhongMaterial||pt.isMeshToonMaterial||pt.isMeshLambertMaterial||pt.isMeshBasicMaterial||pt.isMeshStandardMaterial||pt.isShaderMaterial)&&ge.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),Y!==R&&(Y=R,oi=!0,_i=!0)}if(Qt.needsLights&&(je.state.sunShadowMap.length>0&&ge.setValue(B,"sunShadowMap",je.state.sunShadowMap,Zt),je.state.directionalShadowMap.length>0&&ge.setValue(B,"directionalShadowMap",je.state.directionalShadowMap,Zt),je.state.spotShadowMap.length>0&&ge.setValue(B,"spotShadowMap",je.state.spotShadowMap,Zt),je.state.pointShadowMap.length>0&&ge.setValue(B,"pointShadowMap",je.state.pointShadowMap,Zt)),vt.isSkinnedMesh){ge.setOptional(B,vt,"bindMatrix"),ge.setOptional(B,vt,"bindMatrixInverse");const Ae=vt.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ge.setValue(B,"boneTexture",Ae.boneTexture,Zt))}vt.isBatchedMesh&&(ge.setOptional(B,vt,"batchingTexture"),ge.setValue(B,"batchingTexture",vt._matricesTexture,Zt),ge.setOptional(B,vt,"batchingIdTexture"),ge.setValue(B,"batchingIdTexture",vt._indirectTexture,Zt),ge.setOptional(B,vt,"batchingColorTexture"),vt._colorsTexture!==null&&ge.setValue(B,"batchingColorTexture",vt._colorsTexture,Zt));const _n=yt.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&D.update(vt,yt,Ze),(oi||Qt.receiveShadow!==vt.receiveShadow)&&(Qt.receiveShadow=vt.receiveShadow,ge.setValue(B,"receiveShadow",vt.receiveShadow)),(pt.isMeshStandardMaterial||pt.isMeshLambertMaterial||pt.isMeshPhongMaterial)&&pt.envMap===null&&et.environment!==null&&(Ve.envMapIntensity.value=et.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=dx()),oi){if(ge.setValue(B,"toneMappingExposure",w.toneMappingExposure),Qt.needsLights&&rf(Ve,_i),zt&&pt.fog===!0&&lt.refreshFogUniforms(Ve,zt),lt.refreshMaterialUniforms(Ve,pt,st,$,y.state.transmissionRenderTarget[R.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){const Ae=M;let ze=0;for(const Nn of y.state.lightProbeGridArray)Nn.texture!==null&&(Ae.textures[ze]=Nn.texture,Ae.min[ze]=Nn.boundingBox.min,Ae.max[ze]=Nn.boundingBox.max,Ae.resolution[ze]=Nn.resolution,Ae.intensity[ze]=Nn.intensity,ze++);for(const Nn in Ae)Ae[Nn].length=ze;Ve.probesSH.value=Ae.textures,Ve.probesMin.value=Ae.min,Ve.probesMax.value=Ae.max,Ve.probesResolution.value=Ae.resolution,Ve.probesIntensity.value=Ae.intensity}Xr.upload(B,Tl(Qt),Ve,Zt)}if(pt.isShaderMaterial&&pt.uniformsNeedUpdate===!0&&(Xr.upload(B,Tl(Qt),Ve,Zt),pt.uniformsNeedUpdate=!1),pt.isSpriteMaterial&&ge.setValue(B,"center",vt.center),ge.setValue(B,"modelViewMatrix",vt.modelViewMatrix),ge.setValue(B,"normalMatrix",vt.normalMatrix),ge.setValue(B,"modelMatrix",vt.matrixWorld),pt.uniformsGroups!==void 0){const Ae=pt.uniformsGroups;for(let ze=0,Nn=Ae.length;ze<Nn;ze++){const Cl=Ae[ze];Tt.update(Cl,Ze),Tt.bind(Cl,Ze)}}return Ze}function rf(R,et){R.ambientLightColor.needsUpdate=et,R.sunLights.needsUpdate=et,R.sunLightShadows.needsUpdate=et,R.directionalLights.needsUpdate=et,R.directionalLightShadows.needsUpdate=et,R.pointLights.needsUpdate=et,R.pointLightShadows.needsUpdate=et,R.spotLights.needsUpdate=et,R.spotLightShadows.needsUpdate=et,R.rectAreaLights.needsUpdate=et,R.hemisphereLights.needsUpdate=et}function of(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(R,et,yt){const pt=Vt.get(R);pt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,pt.__autoAllocateDepthBuffer===!1&&(pt.__useRenderToTexture=!1),Vt.get(R.texture).__webglTexture=et,Vt.get(R.depthTexture).__webglTexture=pt.__autoAllocateDepthBuffer?void 0:yt,pt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,et){const yt=Vt.get(R);yt.__webglFramebuffer=et,yt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(R,et=0,yt=0){q=R,U=et,H=yt;let pt=null,vt=!1,zt=!1;if(R){const kt=Vt.get(R);if(kt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(B.FRAMEBUFFER,kt.__webglFramebuffer),ut.copy(R.viewport),_t.copy(R.scissor),bt=R.scissorTest,At.viewport(ut),At.scissor(_t),At.setScissorTest(bt),C=-1;return}else if(kt.__webglFramebuffer===void 0)Zt.setupRenderTarget(R);else if(kt.__hasExternalTextures)Zt.rebindTextures(R,Vt.get(R.texture).__webglTexture,Vt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const re=R.depthTexture;if(kt.__boundDepthTexture!==re){if(re!==null&&Vt.has(re)&&(R.width!==re.image.width||R.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(R)}}const Kt=R.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(zt=!0);const se=Vt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(se[et])?pt=se[et][yt]:pt=se[et],vt=!0):R.samples>0&&Zt.useMultisampledRTT(R)===!1?pt=Vt.get(R).__webglMultisampledFramebuffer:Array.isArray(se)?pt=se[yt]:pt=se,ut.copy(R.viewport),_t.copy(R.scissor),bt=R.scissorTest}else ut.copy(W).multiplyScalar(st).round(),_t.copy(J).multiplyScalar(st).round(),bt=ft;if(yt!==0&&(pt=A),At.bindFramebuffer(B.FRAMEBUFFER,pt)&&At.drawBuffers(R,pt),At.viewport(ut),At.scissor(_t),At.setScissorTest(bt),vt){const kt=Vt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+et,kt.__webglTexture,yt)}else if(zt){const kt=et;for(let Kt=0;Kt<R.textures.length;Kt++){const se=Vt.get(R.textures[Kt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Kt,se.__webglTexture,yt,kt)}}else if(R!==null&&yt!==0){const kt=Vt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,kt.__webglTexture,yt)}C=-1};function Rl(R){const et=Vt.get(R);return(et.__readFormat!==R.format||et.__readType!==R.type)&&(et.__readFormat=R.format,et.__readType=R.type,et.__formatReadable=Xt.textureFormatReadable(R.format),et.__typeReadable=Xt.textureTypeReadable(R.type)),et}this.readRenderTargetPixels=function(R,et,yt,pt,vt,zt,$t,kt=0){if(!(R&&R.isWebGLRenderTarget)){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=Vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&$t!==void 0&&(Kt=Kt[$t]),Array.isArray(Kt)&&(Kt=Kt[0]),Kt){const se=At.getBoundFramebuffer(B.READ_FRAMEBUFFER);At.bindFramebuffer(B.READ_FRAMEBUFFER,Kt);try{const re=R.textures[kt],pe=re.format,ee=re.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+kt);const he=Rl(re);if(he.__formatReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=R.width-pt&&yt>=0&&yt<=R.height-vt&&B.readPixels(et,yt,pt,vt,Q.convert(pe),Q.convert(ee),zt)}finally{At.bindFramebuffer(B.READ_FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(R,et,yt,pt,vt,zt,$t,kt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=Vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&$t!==void 0&&(Kt=Kt[$t]),Array.isArray(Kt)&&(Kt=Kt[0]),Kt)if(et>=0&&et<=R.width-pt&&yt>=0&&yt<=R.height-vt){const se=At.getBoundFramebuffer(B.READ_FRAMEBUFFER);At.bindFramebuffer(B.READ_FRAMEBUFFER,Kt);const re=R.textures[kt],pe=re.format,ee=re.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+kt);const he=Rl(re);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ne=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ne),B.bufferData(B.PIXEL_PACK_BUFFER,zt.byteLength,B.STREAM_READ),B.readPixels(et,yt,pt,vt,Q.convert(pe),Q.convert(ee),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(B.READ_FRAMEBUFFER,se);const Te=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Qf(B,Te,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ne),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,zt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ne),B.deleteSync(Te),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,et=null,yt=0){const pt=Math.pow(2,-yt),vt=Math.floor(R.image.width*pt),zt=Math.floor(R.image.height*pt),$t=et!==null?et.x:0,kt=et!==null?et.y:0;Zt.setTexture2D(R,0),At.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,yt,0,0,$t,kt,vt,zt),At.unbindTexture()},this.copyTextureToTexture=function(R,et,yt=null,pt=null,vt=0,zt=0){let $t,kt,Kt,se,re,pe,ee,he,Ne;const Te=R.isCompressedTexture?R.mipmaps[zt]:R.image;if(yt!==null)$t=yt.max.x-yt.min.x,kt=yt.max.y-yt.min.y,Kt=yt.isBox3?yt.max.z-yt.min.z:1,se=yt.min.x,re=yt.min.y,pe=yt.isBox3?yt.min.z:0;else{const ge=Math.pow(2,-vt);$t=Math.floor(R.width*ge),kt=Math.floor(R.height*ge),R.isDataArrayTexture?Kt=Te.depth:R.isData3DTexture?Kt=Math.floor(Te.depth*ge):Kt=1,se=0,re=0,pe=0}pt!==null?(ee=pt.x,he=pt.y,Ne=pt.z):(ee=0,he=0,Ne=0);const Ee=Q.convert(et.format),Ke=Q.convert(et.type);let Qt;et.isData3DTexture?(Zt.setTexture3D(et,0),Qt=B.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(Zt.setTexture2DArray(et,0),Qt=B.TEXTURE_2D_ARRAY):(Zt.setTexture2D(et,0),Qt=B.TEXTURE_2D),At.activeTexture(B.TEXTURE0),At.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,et.flipY),At.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),At.pixelStorei(B.UNPACK_ALIGNMENT,et.unpackAlignment);const je=At.getParameter(B.UNPACK_ROW_LENGTH),Me=At.getParameter(B.UNPACK_IMAGE_HEIGHT),xi=At.getParameter(B.UNPACK_SKIP_PIXELS),Ze=At.getParameter(B.UNPACK_SKIP_ROWS),ir=At.getParameter(B.UNPACK_SKIP_IMAGES);At.pixelStorei(B.UNPACK_ROW_LENGTH,Te.width),At.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Te.height),At.pixelStorei(B.UNPACK_SKIP_PIXELS,se),At.pixelStorei(B.UNPACK_SKIP_ROWS,re),At.pixelStorei(B.UNPACK_SKIP_IMAGES,pe);const oi=R.isDataArrayTexture||R.isData3DTexture,_i=et.isDataArrayTexture||et.isData3DTexture;if(R.isDepthTexture){const ge=Vt.get(R),Ve=Vt.get(et),_n=Vt.get(ge.__renderTarget),Ae=Vt.get(Ve.__renderTarget);At.bindFramebuffer(B.READ_FRAMEBUFFER,_n.__webglFramebuffer),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ze=0;ze<Kt;ze++)oi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Vt.get(R).__webglTexture,vt,pe+ze),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Vt.get(et).__webglTexture,zt,Ne+ze)),B.blitFramebuffer(se,re,se+$t,re+kt,ee,he,ee+$t,he+kt,B.DEPTH_BUFFER_BIT,B.NEAREST);At.bindFramebuffer(B.READ_FRAMEBUFFER,null),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(vt!==0||R.isRenderTargetTexture||Vt.has(R)){const ge=Vt.get(R),Ve=Vt.get(et);At.bindFramebuffer(B.READ_FRAMEBUFFER,G),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let _n=0;_n<Kt;_n++)oi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ge.__webglTexture,vt,pe+_n):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ge.__webglTexture,vt),_i?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ve.__webglTexture,zt,Ne+_n):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ve.__webglTexture,zt),vt!==0?B.blitFramebuffer(se,re,se+$t,re+kt,ee,he,ee+$t,he+kt,B.COLOR_BUFFER_BIT,B.NEAREST):_i?B.copyTexSubImage3D(Qt,zt,ee,he,Ne+_n,se,re,$t,kt):B.copyTexSubImage2D(Qt,zt,ee,he,se,re,$t,kt);At.bindFramebuffer(B.READ_FRAMEBUFFER,null),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else _i?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Qt,zt,ee,he,Ne,$t,kt,Kt,Ee,Ke,Te.data):et.isCompressedArrayTexture?B.compressedTexSubImage3D(Qt,zt,ee,he,Ne,Te.width,Te.height,Kt,Ee,Te.data):B.texSubImage3D(Qt,zt,ee,he,Ne,$t,kt,Kt,Ee,Ke,Te):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,zt,ee,he,$t,kt,Ee,Ke,Te.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,zt,ee,he,Te.width,Te.height,Ee,Te.data):B.texSubImage2D(B.TEXTURE_2D,zt,ee,he,$t,kt,Ee,Ke,Te);At.pixelStorei(B.UNPACK_ROW_LENGTH,je),At.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Me),At.pixelStorei(B.UNPACK_SKIP_PIXELS,xi),At.pixelStorei(B.UNPACK_SKIP_ROWS,Ze),At.pixelStorei(B.UNPACK_SKIP_IMAGES,ir),zt===0&&et.generateMipmaps===!0&&et.mipmapsAutoUpdate===!0&&B.generateMipmap(Qt),At.unbindTexture()},this.initRenderTarget=function(R){Vt.get(R).__webglFramebuffer===void 0&&Zt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Zt.setTextureCube(R,0):R.isData3DTexture?Zt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Zt.setTexture2DArray(R,0):Zt.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){U=0,H=0,q=null,At.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}const ti={fish:["银鳞鱼","Silverscale",4,2],ore:["星矿","Star ore",5,3],wood:["星木","Wood",4,2],dew:["月露","Dew",3,1],dust:["星砂","Dust",6,3],stew:["月露鱼汤","Moon soup",0,8],grill:["星火烤鱼","Star roast",0,12],tank:["星海鱼缸","Star aquarium",0,17],clock:["潮汐钟","Tide clock",0,21],spring:["樱花灯","Bloom lantern"],summer:["珊瑚灯","Coral lantern"],fall:["枫叶灯","Maple lantern"],winter:["冰晶灯","Frost lantern"],coin:["月币","Coins"]},za={stew:{fish:1,dew:1},grill:{fish:2,dust:1},tank:{fish:1,ore:2,wood:1},clock:{ore:3,wood:2,dust:1}},mx=[["winter","冰湖星祭","Frozen Lake Festival",{ore:3,stew:1}],["spring","花朝集会","Blossom Fair",{wood:2,fish:2}],["summer","潮汐夜市","Summer Tides",{fish:3,dew:1}],["fall","丰收晚宴","Harvest Feast",{grill:1,wood:2}]],gn=i=>P(...ti[i]),Ci=(i,t)=>{var n;const e=["wood","dew","dust"].indexOf(t);return e>=0?i.bag[e]:((n=i.life)==null?void 0:n.stock[t])||0},ka=(i,t)=>Object.entries(t).every(([e,n])=>Ci(i,e)>=n);function sn(i,t,e){if(["tank","clock","spring","summer","fall","winter"].includes(t)&&(e>0||Ci(i,t)>0)){const s=i.keepsakes??(i.keepsakes=[]);s.includes(t)||s.push(t)}const n=["wood","dew","dust"].indexOf(t);n>=0?i.bag[n]+=e:i.life.stock[t]=Ci(i,t)+e}function Pi(i){const t=new Date(i),e=t.getMonth(),n=t.getFullYear(),s=Math.floor(Date.UTC(n,e,t.getDate())/864e5),r=mx[Math.floor((e+1)%12/3)];return{serial:s,season:r,festival:r[0]+(n+(e===11?1:0)),tasks:["fish","ore",["cook","sell","craft"][s%3]]}}function Ln(i,t){const e=i.life??(i.life={stock:{coin:10},jobs:{},festivals:[],thanks:{},boost:0}),{serial:n}=Pi(t);return(!e.day||e.day.serial!==n)&&(e.day={serial:n,progress:{},claimed:[],wishes:[]}),e}function Ku(i){return Array.from(i).reduce((t,e)=>t+e.codePointAt(0),0)}const Zu=(i,t)=>["fish","ore","stew","grill"][(Ku(i)+t)%4],Vs=(i,t)=>["fish","ore","wood"][(Ku(i)+t)%3];function gx(i,t,e){var r;const n=Ln(i,e),s=[];for(const o of t){const a=(r=n.jobs)[o]??(r[o]={since:e}),l=Math.max(0,Math.floor((e-a.since)/9e4));if(!l)continue;const c=Vs(o,Pi(a.since).serial),u=Math.min(l,6)*(1+Math.min(2,Math.floor((n.thanks[o]||0)/3)));sn(i,c,u),s.push({who:o,id:c,n:u}),a.since+=l*9e4}return s}function xx(i,t,e,n=[],s=Date.now()){var d,x;const r=Ln(i,s),o=r.day,{festival:a,season:l,tasks:c}=Pi(s);let u={},f={},p=t;if(t==="catch"&&["fish","ore"].includes(e)){i.gathers=Math.min(2,(i.gathers||0)+1);const v=n.some(m=>Vs(m,o.serial)===e);f[e]=1+Number(v)+ +(r.boost>0),r.boost&&r.boost--,p=e}else if(t==="make"&&Object.hasOwn(za,e))u=za[e],f[e]=1,p=["stew","grill"].includes(e)?"cook":"craft";else if(t==="eat"&&["stew","grill"].includes(e)){if(r.boost||!Ci(i,e))return;u[e]=1,r.boost=e==="stew"?3:5}else if(t==="buy"&&((d=ti[e])!=null&&d[2]))u.coin=ti[e][2],f[e]=1;else if(t==="sell"&&((x=ti[e])!=null&&x[3]))u[e]=1,f.coin=ti[e][3];else if(t==="wish"&&n.includes(e)){if(o.wishes.includes(e))return;u[Zu(e,o.serial)]=1,f={coin:12,dust:1}}else if(t==="daily"&&c.includes(e)){if(o.claimed.includes(e)||!o.progress[e])return;f={coin:6,wood:1}}else if(t==="season"&&e===a){if(r.festivals.includes(a))return;u=l[3],f={[l[0]]:1,coin:15}}else return;if(ka(i,u)){t==="wish"&&(o.wishes.push(e),r.thanks[e]=(r.thanks[e]||0)+1),t==="daily"&&o.claimed.push(e),t==="season"&&r.festivals.push(a),o.progress[p]=(o.progress[p]||0)+1;for(const[v,m]of Object.entries(u))sn(i,v,-m);for(const[v,m]of Object.entries(f))sn(i,v,m);return f}}const Ml=[["霜晶湾","Frost Bay","霜铃兔","Frost Hare","霜羽","Frost plume",10481663,4678030,"❄"],["樱雾岛","Bloom Isle","樱羽雀","Bloom Finch","花羽","Bloom plume",16755928,5600377,"✿"],["珊瑚礁","Coral Reef","潮汐鲸","Tide Whale","海羽","Tide plume",5832676,2124160,"≈"],["琥珀林","Amber Grove","枫灯狐","Maple Fox","枫羽","Maple plume",16759396,8409690,"❖"]];function ds(i=Date.now()){const{serial:t}=Pi(i),e=Math.floor((t+3)/7),n=e*7-3,s=Math.floor((new Date(n*864e5).getUTCMonth()+1)%12/3);let r=e;function o(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}function a(p){for(let d=p.length-1;d>0;d--){const x=Math.floor(o()*(d+1));[p[d],p[x]]=[p[x],p[d]]}return p}const l=a([0,1,2,3]),c=a([0,1,2,3]),u=a([0,1,2,3]).concat(e%4),f=new Date((n+7)*864e5);return{week:e,season:s,order:l,layout:c,echo:u,pattern:e%4,end:f.getUTCMonth()+1+"/"+f.getUTCDate(),angle:(o()-.5)*.55}}const co=(i,t)=>{var e;return((e=i.voyage)==null?void 0:e.week)===t?i.voyage:{week:t,lit:0,petals:[],chest:!1,echo:0}};function _x(i,t,e,n=Date.now()){var o,a;const s=ds(n);if(t!==s.week||((o=i.voyage)==null?void 0:o.week)>t)return!1;const r=co(i,t);if(e==="chest"){if(r.chest||r.lit!==4)return!1;r.chest=!0;const l=i.beacons??(i.beacons=[]);l.includes(s.season)||l.push(s.season),Ln(i,n),sn(i,"beacon"+s.season,1),sn(i,"coin",20)}else if(Number.isInteger(e)&&e>=4&&e<=6){if(r.petals.includes(e))return!1;if(r.petals.push(e),r.petals.length===3){const l=i.visitors??(i.visitors=[]),c=Ml[s.season][2];l.includes(c)||l.push(c),Ln(i,n),sn(i,"dust",3)}}else if(Number.isInteger(e)&&e>=0&&e<4)if(r.chest){if(r.echo>=5)return!1;if(r.echo=s.echo[r.echo]===e?r.echo+1:0,r.echo===5){const l=(a=i.album??(i.album={})).plumes??(a.plumes=[]);l.includes(s.season)||l.push(s.season),Ln(i,n),sn(i,"coin",35)}}else{if(r.lit===4)return!1;r.lit=s.order[r.lit]===e?r.lit+1:0}else return!1;return i.voyage=r,!0}const We=6,es=32,vx=[3,7,14,12],Vc=i=>/鹿|鲸|狗/.test(i)?"ward":/狐|猫(?!头鹰)/.test(i)?"track":/鸟|雀|猫头鹰/.test(i)?"insight":"swift";function Mx(i){let t=i*1987;const e=d=>(t=Math.imul(t,1664525)+1013904223>>>0,Math.floor(t/4294967296*d)),n=Array.from({length:We*We},()=>[]),s=[es],r=new Set(s);for(;s.length;){const d=s.at(-1),x=[d-1,d+1,d-We,d+We].filter(m=>m>=0&&m<We*We&&!r.has(m)&&(Math.abs(d-m)===We||Math.floor(d/We)===Math.floor(m/We)));if(!x.length){s.pop();continue}const v=x[e(x.length)];n[d].push(v),n[v].push(d),r.add(v),s.push(v)}function o(d,x){const v=[d],m=new Map([[d,null]]);for(const _ of v)for(const S of n[_])m.has(S)||(m.set(S,_),v.push(S));const h=[];for(let _=x;_!=null&&_!==d;_=m.get(_))h.unshift(_);return h}const a=n.map((d,x)=>x).sort((d,x)=>o(es,d).length-o(es,x).length),l=a.at(-1),c=[a[9+e(5)],a[21+e(6)]],u=a.filter(d=>d!==l&&d!==es&&!c.includes(d)&&n[d].length===1).at(-1)??a[18],f=c.map(()=>1+e(13)),p=[e(3),e(3),e(3),e(3)];return{links:n,guardian:l,locks:c,secret:u,path:o,lamps:f,strikes:p}}function Ga(i,t,e=0){var s;const n=co(i,t);return(e?(s=n.islands)==null?void 0:s[e]:n.ruins)||{lit:[],chest:!1,won:!1}}function Sx(i,t,e,n=Date.now(),s=0){var a;if(!Number.isInteger(s)||s<0||s>3||ds(n).week!==t||((a=i.voyage)==null?void 0:a.week)>t)return!1;const r=co(i,t),o=Ga(i,t,s);if(e===0||e===1){if(o.lit.includes(e))return!1;o.lit.push(e)}else if(e==="chest"){if(o.chest)return!1;o.chest=!0,Ln(i,n),sn(i,"relic",1),sn(i,"dust",5)}else if(e==="won"){if(o.won||o.lit.length!==2)return!1;o.won=!0,Ln(i,n),sn(i,"coin",60),(i.album??(i.album={})).aegis=!0}else return!1;return o.chest&&o.won&&Ju(i,s,n),s?(r.islands??(r.islands={}))[s]=o:r.ruins=o,i.voyage=r,!0}function Ju(i,t,e){const n=i.album??(i.album={});n.lore=!0;const s=n.chapters??(n.chapters=[]);return s.includes(t)?!1:(s.push(t),Ln(i,e),sn(i,"totem"+t,1),!0)}function yx(i){var t;return!((t=i.album)!=null&&t.lore)||i.album.chapters?!1:Ju(i,0,Date.now())}const uo=[{name:["天空之城","Sky City"],boss:["风翼狮鹫","Wind griffin"],story:["狮鹫把城里最后一阵风藏在钥匙中。钟声响起，沉睡百年的浮岛终于再次起航。","The griffin hid the last wind inside the key. As the bells ring, the city sails again after a century asleep."],colors:[9549805,8551332,14600089,16768393,15723519],signs:["☀","☾","✦"]},{name:["海底遗迹","Sunken Ruins"],boss:["潮汐水母","Tide medusa"],story:["钥匙是一枚鲸歌音叉。水母点亮珊瑚，失散的鲸群循着歌声找到了回家的路。","The key hums like a whale. The medusa lights the coral, and a lost pod follows the song home."],colors:[342360,1267047,3115401,7208946,16748214],signs:["≈","◇","☾"]},{name:["魔法森林","Enchanted Grove"],boss:["古树鹿灵","Elder stag"],story:["鹿灵用钥匙打开树洞，里面藏着每个离家孩子的笑声。风吹过时，整片森林都笑了。","The stag unlocks a hollow full of laughter left by children who grew up. A breeze sets the whole forest laughing."],colors:[1262142,2380359,5804118,14286733,16753883],signs:["♧","✿","☀"]},{name:["冰雪城堡","Ice Castle"],boss:["霜晶王后","Frost queen"],story:["王后把最后一场春雨冻成了钥匙。你们把它捧暖，城堡的每一扇窗都开出了花。","The queen froze the last spring rain into a key. Warmed in your hands, it makes flowers bloom in every castle window."],colors:[3491457,5732268,10081789,12255231,13347839],signs:["❄","♢","✦"]}];function bx(i,t){if(i===1){let n=0,s=0;const r=t%2?4:2;return{view:()=>[P("潮汐池","Tide pools")+" "+n+"/3 · "+s+"/5",P("让右池恰好有 "+r+" 格水。倒水直到满或空。","Leave "+r+" units on the right. Pour until full or empty."),[P("满左","Fill L"),P("满右","Fill R"),"→","←",P("清左","Drain L"),P("清右","Drain R")]],press(o){if(o===0&&(n=3),o===1&&(s=5),o===2){const a=Math.min(n,5-s);n-=a,s+=a}if(o===3){const a=Math.min(s,3-n);s-=a,n+=a}return o===4&&(n=0),o===5&&(s=0),s===r}}}if(i===2){const n=[0,1,2,3],s=["✿","♧","❀","✾"];for(let o=3;o>0;o--){const a=t%(o+1);[n[a],n[o]]=[n[o],n[a]],t=Math.floor(t/2)}let r=0;return{view:()=>[P("花径 ","Bloom ")+r+"/4",P("按花瓣数从少到多授粉，点错重来。","Pollinate from fewest petals to most. Mistakes reset."),n.map((o,a)=>s[a]+" "+(o+3))],press(o){return r=n[o]===r?r+1:0,r===4}}}const e=[1+t%3,t%4,(t+1)%4];return{view:()=>[P("冰轮 ","Ice dials ")+e.map(n=>"↑→↓←"[n]).join("　"),P("全部转向上。转一格，右邻也会转。","Point all arrows up. Each dial turns its right neighbor too."),["1 ↻","2 ↻","3 ↻"]],press(n){for(let s=n;s<Math.min(3,n+2);s++)e[s]=(e[s]+1)%4;return e.every(s=>s===0)}}}function Ex(i,t,e){return(t+[2,0,1,e%2?2:0][i])%3}function wx(i,t,e,n,s){const[r,o,a,l,c]=uo[i].colors,u=new gi(1,0),f=new xn(1,1,8),p=new De(1,1,1,8),d=new Le(1,.07,5,24),x=new Map;function v(h,_,S,M,b,y,g,E=s,I=!1,w=0){const L=e(t,h,_,S,M,b,y,g,E,I);L.rotation.z=w;const O=E.uuid+L.material.uuid;x.has(O)||x.set(O,[]),x.get(O).push(L)}function m(h,_,S,M){v(h,S/2,_,M,S,M,o,p);for(const b of[.5,S-.42,S])v(h,b,_,M*1.16,.18,M*1.16,a,p);v(h,S+M,_,M*1.15,M*2,M*1.15,i===3?l:c,f),v(h,S+M*2+.25,_,.14,.42,.14,l,n,!0);for(let b=0;b<6;b++)v(h+Math.sin(b*1.047)*M*.95,S*.65,_+Math.cos(b*1.047)*M*.95,.14,.75,.14,l,s,!0)}for(let h=0;h<32;h++){const _=h*Math.PI/16,S=19+3*(h%3),M=S*Math.sin(_),b=S*Math.cos(_),y=3+h%6;if(i===0)m(M,b,y,1.35),v(M,-1,b,3.6,1.1,2.3,16512767,u),v(M-1.8,-.65,b,1.8,1.5,1.6,16512767,u);else if(i===1){v(M,y/2,b,.72,y,.72,a,p),v(M,y,b,2,.42,2,o);for(let g=-2;g<=2;g++)v(M+g*.46,1.1,b+1.4,.14,2.8-Math.abs(g)*.5,.14,c,p,!1,-g*.32);for(let g=0;g<3;g++)v(M+.44*g,y+g*.8,b,.17,.17,.17,l,u,!0)}else if(i===2){v(M,2,b,.74,5,.74,5452871,p);for(let g=-1;g<=1;g++)v(M+g*1.3,y*.7+1-Math.abs(g),b,2.6,2,2.6,g===0?a:o,u);v(M,2.3,b+1,.32,.52,.32,c,n,!0)}else m(M,b,y+2,1.9),v(M,0,b,3.7,2,3.7,15268607,u)}for(let h=0;h<36;h++){const _=h%6*4-12,S=Math.floor(h/6)*4-12;if(i===0)v(_,2.1,S,.48,.08,.48,l,p),h%3===0&&v(_,2.47,S,.56,.56,.56,l,d,!0);else if(i===1){for(let M=-1;M<=1;M++)v(_+M*.2,1.96,S,.065,.86-Math.abs(M)*.18,.065,c,p,!1,-M*.58);v(_,2.52,S,.085,.085,.085,l,u,!0)}else if(i===2){v(_,1.78,S,.68,.37,.68,a,u),v(_,2.08,S,.26,.26,.26,c,u,!0);for(let M=0;M<3;M++)v(_+.3+M*.34,.17,S+.46,.16,.22,.16,M%2?l:c,u)}else for(let M=-1;M<=1;M++)v(_+.24*M,1.94,S,.24,1.65-Math.abs(M)*.7,.24,M?c:l,f,!1,-M*.36)}for(let h=-10;h<=10;h+=4)for(let _=-10;_<=10;_+=4){const S=(_+h)%8===0?1:-1,M=_+S*1.4,b=h-1.38;if(i===0){for(let y=0;y<3;y++)v(M+y*.22,.3+y*.16,b,.34,.17,.32,16773091,u);v(M,.83,b,.29,.29,.29,l,d,!0)}else if(i===1){for(let y=0;y<4;y++)v(M+.18*Math.cos(y*3),.33+y*.34,b,.1,.1,.1,l,d,!0);for(let y=-1;y<=1;y++)v(M+y*.17,.25,b+.22,.08,.54,.08,c,p,!1,-y*.44)}else if(i===2){v(M,.38,b,.13,.83,.13,16766622,p),v(M,.79,b,.45,.28,.45,c,u);for(let y=-1;y<=1;y++)v(M+y*.19,.99-Math.abs(y)*.055,b,.056,.056,.056,l,u,!0)}else for(let y=-1;y<=1;y++)v(M+y*.2,.52,b,.16,.78-Math.abs(y)*.25,.16,y?c:l,n,!1,-y*.43)}for(const h of x.values()){const _=new ls(h[0].geometry,h[0].material,h.length);h.forEach((S,M)=>{S.updateMatrix(),_.setMatrixAt(M,S.matrix),t.remove(S)}),t.add(_)}}function Tx(i,t,e,n){const[,s,r,o,a]=uo[i].colors,l=new gi(1,1),c=(u,f,p,d,x,v,m,h=l,_=0)=>{const S=e(t,u,f,p,d,x,v,m,h,m===o);S.rotation.z=_};c(0,1.62,0,.79,i===1?.55:.97,.74,i===1?a:s);for(const u of[-1,1])if(c(.32*u,1.72,.68,.105,.17,.085,o,n),i===0){c(0,1.42,.85,.23,.26,.36,r,n);for(let f=0;f<5;f++)c(u*(.85+f*.21),1.7+f*.12,0,.24,.95-f*.08,.14,f%2?o:a,n,-u*.6)}else if(i===1)for(let f=0;f<4;f++)c(u*(.11+f*.18),.88,0,.055,.63+f*.025,.055,f%2?o:r,l,u*.16);else if(i===2){c(u*.65,2.65,0,.085,.84,.095,r,l,-u*.44);for(let f=0;f<3;f++)c(u*(.76+f*.23),2.54+f*.3,0,.065,.36,.065,o,n,-u*.72)}else{c(u*.6,1.12,0,.47,.98,.47,r,n,u*.55);for(let f=0;f<3;f++)c(u*f*.22,2.55,0,.16,.64-f*.1,.16,o,n,-u*f*.25)}}function ps(i,t,e,n,s){let r=7;for(const _ of i)r=r*31+_.charCodeAt(0)>>>0;const o=new Pe;t.add(o);const a=new ne().setHSL(r%360/360,.83,.73),l=s.form;l&&a.lerp(new ne(l.color),.72);const c=s.skin;c&&a.setHex({aegis:16760180,plume0:10481663,plume1:16755928,plume2:5832676,plume3:16759396,rose:16749254,aqua:6220543,star:11901439}[c]);const u=new on({color:a,emissive:a,emissiveIntensity:.47,roughness:.18}),f=new Re({color:16770471}),p=new Re({color:1188675}),d=new ke(1,14,10);function x(_,S,M,b,y,g,E,I=d){const w=new ue(I,_);return w.position.set(S,M,b),w.scale.set(y,g,E),o.add(w),w}x(u,0,0,0,.155,.142,.14);const v=[];for(const _ of[-1,1])x(p,_*.054,0,.13,.013,.023,.012),v.push(x(f,_*.182,.035,-.022,.111,.035,.046)),/狐|猫|兔|狗|鹿/.test(i)&&(x(u,_*.095,.128,0,.062,/兔/.test(i)?.225:.124,.055,new xn(1,1,6)).rotation.z=-_*.24);x(f,0,.238,0,1,1,1,new Le(.12,.009,6,26)).rotation.x=1.3;const m=new Pe;if(o.add(m),l){const _=new _e(1);for(let S=0;S<6;S++){const M=S*Math.PI/3;if(l.id==="wind"){const b=S%2?1:-1,y=Math.floor(S/2);x(u,b*(.26-y*.025),.1-y*.06,-.04,.165-y*.02,.028,.03,_).rotation.z=b*(.65-y*.32)}else{const b=l.id==="bloom",y=x(S%2?f:u,Math.cos(M)*.19,b?.22:Math.sin(M)*.24,b?Math.sin(M)*.19:-.08,.04,b?.074:.038,.035,_);m.add(y)}}l.id==="moon"&&m.add(x(f,0,0,-.08,1,1,1,new Le(.24,.007,5,32))),s.master&&x(f,0,.36,0,.05,.085,.05,_)}if(c!=null&&c.startsWith("plume")||/霜铃兔|樱羽雀|潮汐鲸|枫灯狐/.test(i))for(const _ of[-1,1])for(let S=0;S<4;S++){const M=x(S===3?f:u,_*(.16+S*.034),.13-S*.042,-.09,.034,.15-S*.014,.035,new _e(1));M.rotation.z=-_*(.55+S*.24)}if(c==="aqua")for(const _ of[-1,1])for(let S=0;S<3;S++){const M=x(u,_*(.21+S*.017),.105-S*.065,-.06,.165,.036,.02);M.rotation.z=_*(.6-S*.33)}if(c==="rose")for(let _=0;_<8;_++){const S=_*Math.PI/4;x(_%2?f:u,Math.cos(S)*.15,.155,Math.sin(S)*.15,.048,.06,.038,new _e(1))}if(c==="star"){const _=x(u,0,-.09,0,1,1,1,new Le(.235,.012,6,32));_.rotation.x=1.2;for(let S=-2;S<=2;S++)x(f,.075*S,-.18-.03*(2-Math.abs(S)),-.07,.025,.06,.025,new _e(1))}if(c==="aegis"){for(let _=-2;_<=2;_++)x(f,_*.067,.22+.024*(2-Math.abs(_)),.09,.044,.085,.035,new _e(1));x(u,0,.31,.11,.035,.07,.035,new _e(1))}if(n(o,a,1.24,0,.67),!e)return o;const h=e.register(o,i);return h.spirit=!0,(_,S,M,b,y,g=1)=>{const E=g*(innerWidth<620?.48:1.28);o.position.set(_.x+E*Math.cos(S)-2.15*Math.sin(S),_.y+.36+.09*Math.sin(M*2),_.z-E*Math.sin(S)-2.15*Math.cos(S)),b&&o.position.lerp(y,.22),u.emissiveIntensity=b?1.2+.4*Math.sin(M*7):.47,m.rotation[(l==null?void 0:l.id)==="moon"?"z":"y"]=M*.7,o.rotation.y=S-g*.22,v.forEach((I,w)=>I.rotation.z=(w?1:-1)*(.45+.53*Math.sin(M*6)))}}function Ax({room:i,renderer:t,glow:e,sparks:n,keys:s,joy:r,reset:o,exit:a,chart:l,id:c,swap:u,still:f,ping:p}){const d=ds(),x=uo[c],[v,m,h,_]=x.colors,S=Mx(d.week+c*7919),M=ss();c===0&&Dn(yx);let b=Ga(An(),d.week,c);const y=[...new Set([...js(M),...Object.keys(M.friends).filter(It=>ln(It,M).unlocked)])],g=new tr,E=new nn(68,innerWidth/innerHeight,.04,125);g.background=new ne(v),g.fog=new gs(v,.035),g.add(new nr(16772351,9924257,1.8));const I=new hs(16770732,2.3);I.position.set(-8,14,6),g.add(I);const w=n(g,980,44,20,_,.18),L=It=>new K((It%We-2.5)*4,0,(Math.floor(It/We)-2.5)*4),O=It=>Math.floor((It.z+12)/4)*We+Math.floor((It.x+12)/4),A=new Qe(1,1,1),G=new _e(1),k=new Map;function U(It,Ct,Wt,te,ie,we,be,Ie,Ye=A,In=!1){const pn=Ie+":"+In;k.has(pn)||k.set(pn,In?new Re({color:Ie}):new on({color:Ie,flatShading:!0}));const Wn=new ue(Ye,k.get(pn));return It.add(Wn),Wn.position.set(Ct,Wt,te),Wn.scale.set(ie,we,be),Wn}U(g,0,-1,0,19,1.9,19,3289173,new De(1,.77,1,18)),U(g,0,-.23,0,18,.3,18,m,new De(1,1,1,18)),U(g,0,-2.5,0,120,.1,120,1656427);const H=U(g,-10,11,-27,3,3,3,16770988,new ke(1,24,16),!0);e(H,16767634,4,0,.6),wx(c,g,U,G,A);const q=U(g,0,-2.42,0,22,22,22,_,new Le(1,.001,4,64),!0);q.rotation.x=Math.PI/2;const C=[],Y=[];function ut(It,Ct,Wt){const te=Wt?4.22:.28,ie=Wt?.28:4.22;C.push([It,Ct,te/2+.235,ie/2+.235]),Y.push(U(g,It,.61,Ct,te,1.22,ie,m),U(g,It,1.25,Ct,te+.04,.09,ie+.04,h),U(g,It,.96,Ct,te+.02,.038,ie+.02,_,A,!0))}for(let It=0;It<We*We;It++){const{x:Ct,z:Wt}=L(It);Y.push(U(g,Ct,-.09,Wt,3.98,.18,3.98,It%2?m:v));for(const te of S.links[It]){const ie=L(te).sub(L(It)).normalize();for(let we=0;we<3;we++){const be=.7+we*.48;Y.push(U(g,Ct+ie.x*be,.012,Wt+ie.z*be,.13,.018,.13,9156794))}}if(It%3===1){const te=U(g,Ct-1.6,.45,Wt-1.6,.08,.36,.08,16768902,G,!0);e(te,16756050,7,0,.52)}S.links[It].includes(It+1)||ut(Ct+2,Wt,!1),S.links[It].includes(It+We)||ut(Ct,Wt+2,!0),It%We===0&&ut(Ct-2,Wt,!1),It<We&&ut(Ct,Wt-2,!0),Y.push(U(g,Ct-2,.8,Wt-2,.48,1.65,.48,3748703),U(g,Ct-2,1.84,Wt-2,.16,.29,.16,_,G,!0))}for(const It of k.values()){const Ct=Y.filter(te=>te.material===It);if(!Ct.length)continue;const Wt=new ls(Ct[0].geometry,It,Ct.length);Ct.forEach((te,ie)=>{te.updateMatrix(),Wt.setMatrixAt(ie,te.matrix),g.remove(te)}),g.add(Wt)}const _t=It=>{const Ct=new Pe;return Ct.position.copy(L(It)),g.add(Ct),Ct},bt=S.locks.map(It=>{const Ct=_t(It);U(Ct,0,.22,0,.72,.44,.72,4338519,new De(1,1,1,8));const Wt=U(Ct,0,1.1,0,.44,.65,.44,16759410,G,!0);return e(Ct,16760420,3,1,.85),Wt}),tt=_t(S.secret);U(tt,0,.36,0,1.36,.72,.87,11687235);for(const It of[-.48,.48])U(tt,It,.4,0,.12,.86,.99,16762717);U(tt,0,.85,0,1.45,.18,.96,16702322),e(tt,16761960,3,1,.8);const at=_t(S.guardian);Tx(c,at,U,G),e(at,_,5,1.5,.6);const Mt=L(es),$=new Pe;g.add($),U($,0,.45,0,.24,.39,.24,16772004,G,!0),e($,16762209,1.15,.47,.76);const st=new Uu(16763522,5,6);st.position.y=1.55,$.add(st);const Z=n(g,400,17,3,16768392,.14),dt=new Map;let W,J,ft,xt=0,Lt=.4,ct=performance.now(),Nt=[],Et=-1,Dt=-1,Rt="",St=0,rt=!1,wt=!1,B=!1,qt=0;const Ht=[...S.lamps],Xt=Ht.map((It,Ct)=>bx(c,It+Ct));let At,jt,Vt=0;const Zt=[],N=n(g,100,1.6,2,_,.28);N.visible=!1;const T=document.createElement("div");T.id="ruins",i.append(T),i.classList.add("islandWalk","inRuins");const it=(It,Ct,Wt,te)=>{const ie=document.createElement(Ct);return ie.textContent=Wt,te&&(ie.onclick=te),It.append(ie),ie},Pt=it(T,"div","");Pt.className="rBar",it(Pt,"button",P("回馆","Exit"),a),it(Pt,"button",P("海图","Chart"),l);const j=it(Pt,"button",P("换岛","Islands"),u);j.id="swapIsland";const lt=it(Pt,"button","",()=>Q((y.indexOf(W)+1)%y.length)),V=it(T,"canvas","");V.width=V.height=264,V.id="rMap";const z=V.getContext("2d"),X=it(T,"div","");X.className="rPanel";const ot=it(X,"strong",""),gt=it(X,"div",""),D=it(X,"div","");gt.setAttribute("aria-live","polite");const nt=it(T,"output","");nt.hidden=!0;function F(It,Ct,Wt){const te=it(D,"button",Ct,Wt);return te.dataset.ruin=It,te}function Q(It){if(W=y[It],jt&&(jt.visible=!1),At=y.length>1?y[(It+1)%y.length]:null,At&&!dt.has(At)){const Ct=ps(At,g,null,e,ln(At,M));Ct.scale.setScalar(2),dt.set(At,Ct)}if(jt=dt.get(At),jt&&(jt.visible=!0),ft=Vc(W||""),J&&J!==jt&&(J.visible=!1),!dt.has(W)){const Ct=W?ps(W,g,null,e,ln(W,M)):new Pe;W||(g.add(Ct),e(Ct,_,1,0,1)),Ct.scale.setScalar(2),dt.set(W,Ct)}J=dt.get(W),J.visible=!0,lt.textContent=(W?Se(W):P("萤火","Firefly"))+" · "+{ward:P("守护","Shield"),track:P("寻宝","Scout"),insight:P("解锁","Insight"),swift:P("疾行","Dash")}[ft]+(y.length>1?" ↻":""),At&&(lt.textContent=Se(W)+" × "+Se(At)+" ↻"),lt.disabled=y.length<2,ft==="track"&&(wt=!0),Rt==="boss"&&ft!=="ward"&&(rt=!1),mt(),Ut()}function mt(){z.fillStyle="#071533e6",z.fillRect(0,0,264,264),z.strokeStyle="#a1bde2",z.lineWidth=4;for(const[Ct,Wt,te,ie]of C)z.beginPath(),z.moveTo(132+10*(Ct-(te>ie?2:0)),132+10*(Wt-(te<ie?2:0))),z.lineTo(132+10*(Ct+(te>ie?2:0)),132+10*(Wt+(te<ie?2:0))),z.stroke();z.lineWidth=3,z.strokeStyle="#91ffe7",z.beginPath(),z.moveTo(132+Mt.x*10,132+Mt.z*10);for(const Ct of Nt)z.lineTo(132+Ct.x*10,132+Ct.z*10);z.stroke();function It(Ct,Wt,te){const ie=L(Ct);z.fillStyle=te,z.font="bold 28px system-ui",z.textAlign="center",z.fillText(Wt,132+ie.x*10,142+ie.z*10)}S.locks.forEach((Ct,Wt)=>It(Ct,b.lit.includes(Wt)?"✓":String(Wt+1),"#ffdd87")),It(S.guardian,"♛","#ff97ca"),(wt||b.chest)&&It(S.secret,"◆","#9bfdea"),z.save(),z.translate(132+Mt.x*10,132+Mt.z*10),z.rotate(-xt),z.fillStyle="white",z.beginPath(),z.moveTo(0,-12),z.lineTo(-9,10),z.lineTo(9,10),z.fill(),z.restore()}const Tt=It=>{Rt||B||(Nt=[L(O(Mt)),...S.path(O(Mt),It).map(L)],Ut(),mt())};V.onclick=It=>{const Ct=V.getBoundingClientRect(),Wt=te=>Math.max(0,Math.min(5,Math.floor((te*26.4-1.2)/4)));Tt(Wt((It.clientX-Ct.left)/Ct.width)+6*Wt((It.clientY-Ct.top)/Ct.height))};function Bt(It){const Ct=Dn(Wt=>Sx(Wt,d.week,It,Date.now(),c));return Ct?(b=Ga(Ct,d.week,c),p(880),mt(),!0):(Ut(P("请重新进岛，检查存档或活动时间。","Re-enter and check storage or the week.")),!1)}const ht=x.signs;function Ot(It){return performance.now()<Vt&&Zt.includes(It)}function Ut(It=""){if(D.replaceChildren(),tt.visible=!b.chest&&(wt||Dt===S.secret),at.visible=!b.won,bt.forEach((Ct,Wt)=>{Ct.visible=!b.lit.includes(Wt)}),lt.disabled=y.length<2||Rt==="boss",X.classList.toggle("expanded",!!Rt),B){ot.textContent=P("新一周已开启","A new week begins"),gt.textContent=P("回馆后重新登岛。","Exit and re-enter.");return}if(Rt==="lock"&&c){const Ct=Xt[Et],[Wt,te,ie]=Ct.view();ot.textContent=Wt,gt.textContent=te,ie.forEach((we,be)=>F("lamp"+be,we,()=>{p(380+be*50),Ct.press(be)&&Bt(Et)&&(Rt=""),Ut()})),(ft==="insight"||Ot("insight"))&&F("solve",P("星灵解锁","Unlock"),()=>{Bt(Et)&&(Rt="",Ut())})}else if(Rt==="lock")ot.textContent=P("共鸣机关 · ","Resonance · ")+Ht[Et].toString(2).padStart(4,"0").split("").reverse().map(Ct=>Ct==="1"?"●":"○").join(" "),gt.textContent=P("点击会翻转自身和相邻灯。让四盏灯全亮。","Flip a lamp and its neighbors. Light all four."),vx.forEach((Ct,Wt)=>F("lamp"+Wt,String(Wt+1),()=>{Ht[Et]^=Ct,p(430+Wt*85),Ht[Et]===15&&Bt(Et)?(Rt="",Ut(P("机关解开了！","Seal released!"))):Ut()})),(ft==="insight"||Ot("insight"))&&F("solve",P("星灵解锁","Unlock"),()=>{Bt(Et)&&(Rt="",Ut())});else if(Rt==="boss"){ot.textContent=P(...x.boss)+" · "+(St+1)+"/4　"+ht[S.strikes[St]]+(rt?" ♡":"");const Ct=[P("☀ 克 ☾，☾ 克 ✦，✦ 克 ☀","☀ beats ☾, ☾ beats ✦, ✦ beats ☀"),P("模仿水母的潮汐符号。","Match the medusa’s sign."),P("跟随下一季：♧ → ✿ → ☀ → ♧","Next season: ♧ → ✿ → ☀ → ♧"),St%2?P("退一格：❄ ← ♢ ← ✦ ← ❄","Step back in ❄ → ♢ → ✦ → ❄"):P("镜像：选择相同符号。","Mirror the same sign.")];gt.textContent=(It||"")+" "+Ct[c],ht.forEach((Wt,te)=>F("counter"+te,Wt,()=>{if(te===Ex(c,S.strikes[St],St)){if(St===3){Bt("won")&&(Rt="story",Ut());return}St++,p(650),Ut()}else rt?(rt=!1,Ut(P("伙伴替你挡住了反击！","Your friend blocked the strike!"))):(St=0,Ut(P("重新挑战。","Retry.")))}))}else if(Rt==="story")ot.textContent=P("守护者的誓言","The keeper’s oath"),gt.textContent=(b.chest?P(...x.story)+" ✦ "+P(...kn["totem"+c]):P("「我在等一把钥匙。」去迷宫尽头的岔路找隐藏宝箱。","“I await a key.” Search a dead end for a hidden chest."))+P(" 已获守望星冠和 60 月币。"," Keeper crown and 60 coins earned.");else{const Ct=S.locks.indexOf(Dt),Wt=S.locks.find((te,ie)=>!b.lit.includes(ie))??S.guardian;ot.textContent=P(...x.name)+" · "+P("机关 ","Seals ")+b.lit.length+"/2",gt.textContent=It||(Nt.length?P("正在寻路，移动可中断","Following trail. Move to stop."):P("拖动环顾，点地图行走。","Drag to look. Tap map to walk.")),Dt===S.secret&&!b.chest?F("cache",P("开启暗箱","Open cache"),()=>{Bt("chest")&&(Rt=b.won?"story":"",Ut(P("古钥匙、星砂 ×5 和秘钥座！","Key, 5 dust and a key shrine!")))}):Ct>=0&&!b.lit.includes(Ct)?F("lock",P("解机关","Puzzle"),()=>{Et=Ct,Rt="lock",o(),Nt=[],Ut()}):Dt===S.guardian&&b.lit.length===2&&!b.won?F("duel",P("挑战守护者","Challenge"),()=>{Rt="boss",St=0,rt=ft==="ward"||performance.now()<Vt,o(),Nt=[],Ut()}):b.won?F("story",P("重读誓言","Story"),()=>{Rt="story",Ut()}):F("guide",Wt===S.guardian?P("去守护者","Guardian"):P("去机关","Find seal"),()=>Tt(Wt)),!b.chest&&Dt!==S.secret&&F("seek",P("寻宝","Treasure"),()=>{if(ft==="track"||Ot("track"))Tt(S.secret);else{const te=L(S.secret),ie=(te.z<0?P("北","north"):P("南","south"))+(te.x<0?P("西","west"):P("东","east"));gt.textContent=P("暗箱藏在"+(te.x<0?"西":"东")+(te.z<0?"北":"南")+"方的岔路尽头。","Search the "+ie+" dead ends.")}})}if(At&&!b.won&&!Rt&&!B){const Ct=[ft,Vc(At)],Wt=Ct.includes("track")?P("双星寻宝","Twin trail"):Ct.includes("insight")?P("共鸣解锁","Twin key"):P("星盾疾行","Star rush"),te=F("combo",Wt,()=>{Zt.splice(0,2,...Ct),Vt=performance.now()+15e3,Ct.includes("track")&&(wt=!0),p(1046),mt(),Ut(P("合击 15 秒，疾行和护盾","15s dash + shield")+(Ct.includes("insight")?P("、解锁"," + unlock"):""))});te.disabled=performance.now()<Vt}Rt&&F("close","×",()=>{Rt="",Ut()})}Dt=es,Q(0);const Ft=(It,Ct)=>!C.some(([Wt,te,ie,we])=>Math.abs(It-Wt)<ie&&Math.abs(Ct-te)<we),Jt=new K;let ae=0;return{start(){},finish(){},tap(){},move(It,Ct,Wt){Rt||(xt-=Ct*.006,Lt=as.clamp(Lt+Wt*.005,.25,1.18))},frame(It){const Ct=Math.max(0,Math.min(.075,(It-ct)/1e3));if(ct=It,It>qt&&(qt=It+1500,!B&&ds().week!==d.week&&(B=!0,Rt="",Nt=[],Ut())),!Rt&&!B){const ie=r.x+Number(s.has("KeyD"))-Number(s.has("KeyA")),we=r.y+Number(s.has("KeyS"))-Number(s.has("KeyW"));xt+=Ct*2*(Number(s.has("ArrowLeft"))-Number(s.has("ArrowRight")));const be=It<Vt?10:ft==="swift"?7:4.6;if(ie||we)Nt=[],Jt.set(ie*Math.cos(xt)+we*Math.sin(xt),0,we*Math.cos(xt)-ie*Math.sin(xt)).clampLength(0,1).multiplyScalar(Ct*be),Ft(Mt.x+Jt.x,Mt.z)&&(Mt.x+=Jt.x),Ft(Mt.x,Mt.z+Jt.z)&&(Mt.z+=Jt.z);else if(Nt.length){const Ie=Nt[0],Ye=Mt.distanceTo(Ie);Mt.lerp(Ie,f||Ye<.04?1:Math.min(1,Ct*be/Ye)),Mt.distanceTo(Ie)<.03&&(Nt.shift(),Nt.length||Ut())}O(Mt)!==Dt&&(Dt=O(Mt),Ut())}if($.position.copy(Mt),J.position.set(Mt.x+.52*Math.cos(xt),.94+(f?0:.13*Math.sin(It*.003)),Mt.z-.52*Math.sin(xt)),J.rotation.y=xt,jt&&(jt.position.set(Mt.x-.56*Math.cos(xt),.88+(f?0:.1*Math.cos(It*.004)),Mt.z+.56*Math.sin(xt)),jt.rotation.y=xt),N.visible=It<Vt,f||(N.rotation.y=It*.004),nt.hidden=!N.visible,N.visible){const ie="✦ "+Math.ceil((Vt-It)/1e3)+"s";nt.textContent!==ie&&(nt.textContent=ie)}N.position.copy(Mt),Vt&&It>=Vt&&(Vt=0,Ut()),at.rotation.y=Math.atan2(Mt.x-at.position.x,Mt.z-at.position.z);const Wt=innerHeight>innerWidth?8.2:7.5,te=Math.cos(Lt)*Wt;E.aspect!==innerWidth/innerHeight&&(E.aspect=innerWidth/innerHeight,E.updateProjectionMatrix()),E.position.set(Mt.x+te*Math.sin(xt),1.15+Math.sin(Lt)*Wt,Mt.z+te*Math.cos(xt)),E.lookAt(Mt.x,.62,Mt.z),f||(Z.rotation.y=It*7e-5),f||(w.rotation.y=It*25e-6,at.position.y=.2*Math.sin(It*.002),bt.forEach(ie=>ie.rotation.y=It*.001)),It-ae>75&&(mt(),ae=It),t.render(g,E)},dispose(){i.classList.remove("islandWalk","inRuins"),T.remove(),g.traverse(It=>{var Ct,Wt;It.isInstancedMesh&&It.dispose(),(Ct=It.geometry)==null||Ct.dispose(),(Wt=It.material)==null||Wt.dispose()})}}}function Rx({room:i,chart:t,renderer:e,glow:n,sparks:s,keys:r,exit:o,still:a,ping:l}){const c=ds(),u=Ml[c.season],f=u[6],p=["☾","✦","◇","☀"];let d=co(An(),c.week);const x=ss(),v=js(x)[0]||Object.keys(x.friends).find(St=>ln(St,x).unlocked),m=v?Se(v):P("引路萤火","Firefly"),h=new tr,_=new gl(-7,7,7,-7,.1,80);_.position.set(0,15,13),_.lookAt(0,0,0);const S=new Pe;h.add(S,new nr(16772863,5461126,2.1));const M=new hs(16772305,2.2);M.position.set(-6,10,4),h.add(M);const b=s(h,360,10,6,f,.18),y=[P("从左往右 ","Left to right "),P("从右往左 ","Right to left "),P("先两端后中间 ","Outer pair first "),P("先中间后两端 ","Inner pair first ")],g=[[0,1,2,3],[3,2,1,0],[0,3,1,2],[1,2,0,3]][c.pattern],E=[];g.forEach((St,rt)=>E[St]=c.order[rt]);function I(St,rt,wt,B,qt,Ht=!1){const Xt=new ue(St,Ht?new Re({color:rt}):new on({color:rt,flatShading:!0}));return S.add(Xt),Xt.position.set(wt,B,qt),Xt}const w=(St,rt,wt,B,qt,Ht)=>I(new De(St,St*.91,rt,12),Ht,wt,B,qt);w(5.35,1.4,0,-.96,0,3421273);const L=w(5.2,.36,0,-.33,0,u[7]);w(5.12,.04,0,-.54,0,f);for(let St=0;St<3;St++){const rt=I(new Le(5.6+St*.55,.016,4,72),St===0?f:5462158,0,-1.15,0,!0);rt.rotation.x=Math.PI/2}for(let St=0;St<26;St++){const rt=St*2.4+c.angle,wt=4.7+St%4*.12,B=wt*Math.sin(rt),qt=wt*Math.cos(rt);St%4===0?(w(.08,.7,B,.18,qt,5519705),I(c.season===0?new xn(.5,1.35,6):new gi(.49,0),f,B,.83,qt)):I(new _e(.16+St%3*.06),St%3?u[7]:f,B,.04,qt).scale.y=1+St%4*.5}const O=v?ps(v,h,null,n,ln(v,x)):new Pe;v||(h.add(O),n(O,16768902,1,0,1)),O.scale.setScalar(2.3),O.position.set(0,.8,1.35);const A=new Pe;h.add(A);const G=new ue(new ke(.19,14,10),new Re({color:16772546}));A.add(G),n(A,16760156,1.4,0,.94),A.position.set(0,.34,1.5);const k=document.createElement("div");k.id="voyage",i.append(k);const U=(St,rt,wt,B)=>{const qt=document.createElement(rt);return qt.textContent=wt,B&&(qt.onclick=B),St.append(qt),qt},H=U(k,"div","");H.className="vTop",U(H,"strong",P(u[0],u[1])+" · "+P("至 ","Until ")+c.end),U(H,"button",P("迷宫","Maze"),t),U(H,"button",P("回馆","Exit"),o);const q=U(k,"div","");q.className="vInfo";const C=U(q,"strong",""),Y=U(q,"div","");Y.setAttribute("aria-live","polite");const ut=U(q,"div",""),_t=U(ut,"button",m+" · "+P("引路","Guide"),Lt),bt=U(ut,"button","",()=>{const St=[4,5,6].find(rt=>!d.petals.includes(rt));St&&xt(St)}),tt=new Map;I(new Qe(1.25,.67,.85),12086321,0,.2,0);const at=I(new Qe(1.32,.18,.93),16767618,0,.61,0,!0);for(const St of[-.46,.46])I(new Qe(.11,.86,.98),16761187,St,.28,0);I(new Qe(.28,.31,.15),16765569,0,.35,.44,!0),I(new _e(.113),f,0,.35,.55,!0);for(let St=0;St<2;St++){const rt=I(new Le(1.16+St*.22,.022,4,48),f,0,-.11,0,!0);rt.rotation.x=Math.PI/2}const Mt=[];let $=null,st=null,Z=0,dt=performance.now(),W=0,J=!1;function ft(St,rt,wt,B){const qt=new K(rt,.34,wt),Ht=U(k,"button",B,()=>xt(St));Ht.className="vMark",Ht.dataset.rune=St;const Xt=I(new _e(St<4?.43:.24),St<4?16768420:f,rt,.52,wt,!0);n(Xt,f,1.5,0,.65),tt.set(St,{pos:qt,b:Ht,stone:Xt})}for(let St=0;St<4;St++){const rt=St*Math.PI/2+c.angle,wt=3.4*Math.cos(rt),B=3.4*Math.sin(rt);w(.76,.4,wt,.02,B,4340325),w(.64,.07,wt,.25,B,f),ft(c.layout[St],wt,B,p[c.layout[St]]);const qt=I(new Qe(1.65,.04,.085),f,wt*.58,-.085,B*.58,!0);qt.rotation.y=-rt,Mt[c.layout[St]]=qt;for(const Ht of[-.32,.32]){const Xt=I(new Qe(.32,.055,.28),9999799,wt*.58+Ht*Math.cos(rt),-.09,B*.58+Ht*Math.sin(rt));Xt.rotation.y=-rt}}for(let St=0;St<3;St++){const rt=(St+c.week%4+.5)*Math.PI/2+c.angle;ft(St+4,3.35*Math.cos(rt),3.35*Math.sin(rt),u[8])}ft("chest",0,0,"✧");function xt(St){J||(d.chest&&St<4&&Z&&(Z=0,ct()),st=St,$=tt.get(St).pos.clone())}function Lt(){if(!J){if(d.chest&&d.echo<5){Z=performance.now()+4e3,ct();return}d.chest||xt(d.lit===4?"chest":c.order[d.lit])}}function ct(St=""){const rt=d.chest&&d.echo<5;L.material.color.setHex(rt?5320819:u[7]),b.material.color.setHex(rt?16761087:f),h.background=new ne(rt?2298946:664647);for(const[B,{b:qt,stone:Ht}]of tt){qt.hidden=B==="chest"?d.lit!==4||d.chest:B>=4?d.petals.includes(B):d.echo===5,Ht.visible=!qt.hidden&&B!=="chest";const Xt=typeof B=="number"&&B<4&&!d.chest&&c.order.slice(0,d.lit).includes(B);B<4&&Mt[B].material.color.setHex((rt?c.echo.slice(0,d.echo).includes(B):Xt||d.chest)?16771729:3222614),qt.classList.toggle("lit",Xt),qt.disabled=Xt||J}at.rotation.x=d.chest?-1:0,at.position.y=d.chest?.93:.61,_t.hidden=d.echo===5,_t.textContent=rt?P("重看星序","Reveal code"):m+" · "+P("引路","Guide"),bt.textContent=u[8]+" "+d.petals.length+"/3 · "+Se(u[2]),bt.disabled=d.petals.length===3;const wt=rt?c.echo:E;C.textContent=d.echo===5?P("秘境通过 · ","Vault cleared · ")+P(u[4],u[5]):rt?P("回声秘境 ","Echo vault ")+d.echo+"/5　"+wt.map((B,qt)=>Z>performance.now()||qt<d.echo?p[B]:"·").join(" "):d.lit===4?P("✧ 打开中央宝箱","✧ Open the chest"):y[c.pattern]+wt.map(B=>p[B]).join(" "),Y.textContent=St||(rt?P("记住星序后依次点亮，解锁限定外观。","Repeat the code to unlock a look."):d.echo===5?P("在伙伴收藏册换装。","Equip in Collections → Friends."):P("按线索点石碑，收集三枚季节印记。","Tap runes in order. Gather 3 seasonal seals."))}function Nt(St){const rt=Dn(B=>_x(B,c.week,St));if(!rt){ct(P("进度已变化，请返回重进或检查存储。","Reopen the island or check storage."));return}d=rt.voyage;let wt="";St==="chest"?(Z=performance.now()+4800,wt="✦ "+P(...kn["beacon"+c.season])+P(" +20 月币 · 记住星序！"," +20 coins · Memorize!")):St>=4?wt=d.petals.length===3?Se(u[2])+P(" 已入住！ +3 星砂"," joined! +3 dust"):P("季节印记 +1","Seasonal seal +1"):d.echo===5?wt=P("外观已解锁 · 35 月币","Look unlocked · 35 coins"):(d.chest?d.echo:d.lit)===0&&(wt=P("顺序不对，重新开始。","Wrong rune. Start again.")),l(wt?520:760),ct(wt)}function Et(){const St=innerWidth>innerHeight*1.4,rt=Math.min(innerWidth*(St?.6:.96),innerHeight-(St?40:212)),wt=Math.max(7,rt/10.7),B=St?innerWidth*.32:innerWidth*.5,qt=St?innerHeight*.52:(innerHeight-60)*.5;_.left=-B/wt,_.right=(innerWidth-B)/wt,_.top=qt/wt,_.bottom=-(innerHeight-qt)/wt,_.updateProjectionMatrix(),_.updateMatrixWorld();for(const{pos:Ht,b:Xt}of tt.values()){const At=Ht.clone().project(_);Xt.style.left=(At.x+1)*50+"%",Xt.style.top=(1-At.y)*50+"%"}}Et(),d.chest&&d.echo<5&&(Z=performance.now()+4e3),ct(),window.addEventListener("resize",Et);const Dt=new _l,Rt=new bn(new K(0,1,0),-.34);return{start(){},move(){},finish(){},tap(St){Dt.setFromCamera(new Gt(St.clientX/innerWidth*2-1,1-St.clientY/innerHeight*2),_);const rt=Dt.ray.intersectPlane(Rt,new K);rt&&Math.hypot(rt.x,rt.z)<5&&(st=null,$=rt)},frame(St){const rt=Math.max(0,Math.min(.08,(St-dt)/1e3));dt=St,St>W&&(W=St+1500,!J&&ds().week!==c.week&&(J=!0,Z=0,$=null,ct(P("新岛已开放，请回馆重新出发。","A new island awaits. Exit and re-enter.")),_t.disabled=bt.disabled=!0)),Z&&St>=Z&&(Z=0,d.echo<5&&ct());const wt=Number(r.has("KeyD"))-Number(r.has("KeyA")),B=Number(r.has("KeyS"))-Number(r.has("KeyW"));if((wt||B)&&($=null,A.position.x+=wt*rt*4,A.position.z+=B*rt*4,A.position.clampLength(0,5),A.position.y=.34),$){const qt=A.position.distanceTo($);A.position.lerp($,a||qt<.04?1:Math.min(1,rt*7/qt)),A.position.distanceTo($)<.04&&($=null,st!==null&&Nt(st),st=null)}if(O.position.lerp(A.position.clone().add(new K(.58,.53+Math.sin(a?0:St*.003)*.11,.3)),a?1:.13),!a){b.rotation.y+=rt*.03;for(const{stone:qt}of tt.values())qt.rotation.y+=rt}e.render(h,_)},dispose(){window.removeEventListener("resize",Et),k.remove(),h.traverse(St=>{var rt,wt;(rt=St.geometry)==null||rt.dispose(),(wt=St.material)==null||wt.dispose()})}}}const $u=[["#48dbff","潮汐来信","海浪","Waves"],["#63f6bc","林间秘语","森林","Forest"],["#c4a1ff","失重漫游","飞翔","Flight"],["#909cff","午夜迷宫","迷路","Getting lost"],["#ff9dbb","旧日放映厅","家人","Family"],["#ffcc72","奇遇手记","沙漠","Desert"],["#ffa7d0","樱雨回廊","樱花","Cherry blossoms"],["#a3eaff","雪灯夜话","雪村","Snow village"],["#64dcff","守灯人的海","灯塔","Lighthouse"],["#ff995f","风的信笺","风车","Windmill"]],so=["tank","clock","spring","summer","fall","winter"],Ls={aegis:["守望星冠","Keeper crown"],plume0:["霜羽","Frost plume"],plume1:["花羽","Bloom plume"],plume2:["海羽","Tide plume"],plume3:["枫羽","Maple plume"],aqua:["潮光羽","Tide wings"],rose:["绯樱冠","Petal crown"],star:["星环斗篷","Orbit mantle"]};function Cx(i){!i.id||i.id==="SKY"||Dn(t=>{const e=t.album??(t.album={}),n=e.seen??(e.seen=[]);return n.includes(i.id)?!1:(n.push(i.id),!0)})}function Ha(i,t,e){var d,x;const n=i.album||{},s=Object.keys(e.friends).map(v=>ln(v,e)),r=new Set([...n.seen||[],...Object.keys(i.claims||{}).map(v=>v.split(".")[0]),...s.flatMap(v=>v.memories.map(m=>m.id)),...t.filter(v=>v.adventure).map(v=>v.id)]),o=i.plots[0].flatMap(v=>(v==null?void 0:v.room)||[]).filter(Boolean),a=so.filter(v=>{var m,h,_,S,M;return((m=i.life)==null?void 0:m.stock[v])>0||o.some(b=>b.id===v)||((h=i.keepsakes)==null?void 0:h.includes(v))||((S=(_=i.life)==null?void 0:_.festivals)==null?void 0:S.some(b=>b.startsWith(v)))||v==="clock"&&((M=i.week)==null?void 0:M.paid.includes(6))}),l=t.filter(v=>r.has(v.id)),c=new Set(l.map(v=>v.hue)),u=$u.filter(([v])=>c.has(v)).length,f=s.reduce((v,m)=>v+m.score,0),p=[["first","点灯人","Lamplighter","探索梦境","Explore dreams",l.length,1],["sea","逐浪者","Wave rider","探索不同主题","Explore themes",u,3,"aqua"],["week","月湾居民","Bay resident","领取七日成长奖励","Claim journey rewards",((d=i.week)==null?void 0:d.paid.length)||0,7,"orrery"],["friends","知心旅伴","Kindred soul","累计伙伴好感","Earn hearts",f,15,"rose"],["tales","藏星人","Star keeper","解锁小岛奇遇","Discover island tales",i.events.length,3,"tree"],["rare","寻宝家","Treasure hunter","集齐不同珍藏","Collect rare items",a.length,3,"star"],["worlds","梦境绘图师","Dream cartographer","探索不同主题","Explore themes",u,10],["evolve","星契导师","Spirit mentor","进化伙伴","Evolve spirits",s.filter(v=>v.form).length,3],["library","百梦馆长","Grand archivist","探索不同梦瓶","Explore bottles",l.length,100],["master","星灵守护者","Spirit guardian","培养大师伙伴","Master spirits",s.filter(v=>v.master).length,3],["seasons","四季拾光者","Season collector","集齐四季灯","Collect seasonal lamps",a.filter(v=>so.indexOf(v)>1).length,4],["month","守夜人","Night watch","累计签到","Check in",((x=i.week)==null?void 0:x.count)||0,30]];return{a:n,friends:s,visited:r,found:a,tasks:p,n:u}}function Px(i,t,e,n){const s=Ha(i,t,e).tasks.find(a=>a[0]===n);if(!s||s[5]<s[6])return!1;const r=i.album??(i.album={}),o=r.paid??(r.paid=[]);return o.includes(n)?!1:(o.push(n),r.title=n,kn[s[7]]&&(Ln(i,Date.now()),sn(i,s[7],1)),!0)}function Lx(i,t,e){const n=(a,l,c,u)=>{const f=document.createElement(l);return f.textContent=c,u&&(f.onclick=u),a.append(f),f},s=n(i,"button","",o);s.id="albumOpen";function r(){try{const{a,tasks:l}=Ha(An(),t,ss()),c=l.find(f=>f[0]===a.title),u=l.filter(f=>{var p;return f[5]>=f[6]&&!((p=a.paid)!=null&&p.includes(f[0]))}).length;s.textContent=(c?"✧ "+P(c[1],c[2])+" · ":"")+P("成就与图鉴","Collections")+(u?"  ✦ "+u:"")}catch{s.hidden=!0}}r();function o(){const a=n(document.body,"dialog","");a.id="album",a.ariaLabel=P("成就与图鉴","Collections");const l=n(a,"div","");l.className="albumTop";const c=n(l,"strong","");n(l,"button","×",()=>a.close()).ariaLabel=P("关闭","Close");const u=n(a,"div","");u.className="albumTabs";const f=n(a,"small","");f.setAttribute("role","status");const p=n(a,"div","");p.className="albumGrid";let d=0;const x=[P("成就","Awards"),P("梦境","Dreams"),P("伙伴","Friends"),P("珍藏","Rare")].map((m,h)=>n(u,"button",m,()=>{d=h,v(),p.scrollTop=0}));function v(m=""){var A,G,k,U,H;const h=p.scrollTop,_=ss(),S=An(),{tasks:M,visited:b,found:y,friends:g,a:E,n:I}=Ha(S,t,_),w=E.paid||[],L=(q,C)=>{const Y=n(p,"div","");return n(Y,"strong",q),n(Y,"small",C),Y};function O(q,C){const Y=Dn(q);r(),v(Y?C:P("未保存，请重试","Could not save. Try again."))}if(x.forEach((q,C)=>q.setAttribute("aria-pressed",String(d===C))),p.replaceChildren(),c.textContent=[P("终身成就","Lifetime awards")+" · "+w.length+"/"+M.length,P("梦境图鉴","Dream atlas")+" · "+I+"/10",P("伙伴收藏册","Companions")+" · "+g.length,P("珍藏","Rare finds")+" · "+(y.length+(((A=S.beacons)==null?void 0:A.length)||0)+(((G=E.plumes)==null?void 0:G.length)||0)+(((k=S.visitors)==null?void 0:k.length)||0))+"/18"][d],f.textContent=m||[P("领奖后自动佩戴称号，可随时更换。","Claim a title to wear it. Switch anytime."),P("进入梦瓶点亮主题，试飞不计入。","Visit a personal dream to light its theme."),P("在梦里交谈结识伙伴。外观会随伙伴登岛、入梦。","Meet friends in dreams. Looks travel with them."),P("已获得的物品放置或出售后仍会留在图鉴。","Placed or sold items stay in your collection.")][d],d===0){const q=C=>w.includes(C[0])?2:C[5]>=C[6]?0:1;for(const[C,Y,ut,_t,bt,tt,at,Mt]of M.sort(($,st)=>q($)-q(st))){const $=Ls[Mt]?P("外观 · ","Look · ")+P(...Ls[Mt]):Mt?P("家具 · ","Decor · ")+P(...kn[Mt]):"",st=L("✧ "+P(Y,ut),P(_t,bt)+"  "+Math.min(tt,at)+"/"+at),Z=n(st,"progress","");Z.max=at,Z.value=tt,$&&n(st,"small",$);const dt=w.includes(C);if(dt||tt>=at){const W=n(st,"button",E.title===C?P("佩戴中","Wearing"):dt?P("佩戴","Wear"):P("领取","Claim"),()=>O(J=>{var ft;return dt?(ft=J.album)!=null&&ft.paid.includes(C)?(J.album.title=C,!0):!1:Px(J,t,_,C)},P("已佩戴 · ","Wearing · ")+P(Y,ut)+(Mt&&!dt?Ls[Mt]?P(" · 在伙伴页换装"," · Dress up in Friends"):P(" · 进屋摆放家具"," · Place inside a house"):"")));W.disabled=E.title===C,W.dataset.award=C}}}else if(d===1){const q=new Map;t.forEach((C,Y)=>{q.has(C.hue)||q.set(C.hue,[]),q.get(C.hue).push(Y)});for(const[C,Y,ut,_t]of $u){const bt=q.get(C)||[],tt=bt.filter(Mt=>b.has(t[Mt].id)).length,at=L((tt?"✦ ":"◇ ")+Se(Y),bt.length?P("已探索 ","Visited ")+tt+"/"+bt.length:P("线索 · ","Hint · ")+P(ut,_t));if(at.style.borderLeftColor=C,bt.length){let Mt=bt.find(Z=>!b.has(t[Z].id))??bt[0];const $=()=>b.has(t[Mt].id)?P("重温","Replay"):P("探索","Explore");if(bt.length>1){const Z=n(at,"select","");Z.ariaLabel=Se(Y);for(const dt of bt){const W=t[dt];n(Z,"option",(b.has(W.id)?"✦ ":"◇ ")+W.date+" · "+W.symbols).value=dt}Z.value=Mt,Z.onchange=()=>{Mt=Number(Z.value),st.textContent=$()}}else n(at,"small",t[Mt].date+" · "+t[Mt].symbols);const st=n(at,"button",$(),()=>{a.close(),e(Mt)})}}}else if(d===2){const q=M.filter(C=>w.includes(C[0])&&Ls[C[7]]).map(C=>C[7]);E.aegis&&q.push("aegis"),q.push(...(E.plumes||[]).map(C=>"plume"+C));for(const C of g){const Y=L(Se(C.id)+(js(_).includes(C.id)?P(" · 在队"," · Team"):""),"♥ "+C.score+" · "+C.memories.length+P(" 场梦"," dreams")+" · "+Se(C.nature));if(n(Y,"small",C.form?Se(C.form.name):C.unlocked?P("已结契","Bonded"):P("2 场梦和 5 ♥ 后可组队","Team up at 2 dreams and 5 ♥")),q.length)for(const ut of["",...q]){const _t=n(Y,"button",ut?P(...Ls[ut]):P("原貌","Original"),()=>O(bt=>{var at;const tt=(at=bt.album).skins??(at.skins={});return tt[C.id]=ut,!0},P("换装成功，下次见面生效","Equipped for your next meeting")));_t.disabled=(((U=E.skins)==null?void 0:U[C.id])||"")===ut,_t.dataset.skin=ut}}for(const C of["白狐狸","白鹿","猫头鹰","鲸鱼","兔子"])_.friends[C]||L("◇ "+Se(C),P("试着梦见它，再和它说说话。","Dream of this friend and say hello."))}else{uo.forEach((q,C)=>{var ut;const Y=(ut=E.chapters)==null?void 0:ut.includes(C);L((Y?"✦ ":"◇ ")+P(...q.name)+" · "+P(...kn["totem"+C]),Y?P(...q.story):P("同一周打开暗箱并击败守护者。","Open the cache and defeat the keeper in one week."))}),E.lore&&!((H=E.chapters)!=null&&H.length)&&L(P("✦ 守护者的誓言","✦ The keeper’s oath"),P("第一只迷路的伙伴把钥匙藏在岔路尽头，自己留下来为后来者点灯。","The first lost companion hid the key in a dead end and stayed to light the way.")),Ml.forEach((q,C)=>{var bt,tt,at;const Y=[(bt=S.visitors)==null?void 0:bt.includes(q[2]),(tt=S.beacons)==null?void 0:tt.includes(C),(at=E.plumes)==null?void 0:at.includes(C)],ut=[Se(q[2]),P(...kn["beacon"+C]),P(q[4],q[5])],_t=L(q[8]+" "+P(q[0],q[1])+" · "+Y.filter(Boolean).length+"/3",P("每周探险 · 印记 / 宝箱 / 秘境","Weekly · Seals / Chest / Vault"));ut.forEach((Mt,$)=>n(_t,"small",(Y[$]?"✦ ":"◇ ")+Mt))});for(const q of so)L((y.includes(q)?"✦ ":"◇ ")+gn(q),y.includes(q)?P("已收藏","Collected"):so.indexOf(q)<2?P("在小岛「生活」制作","Craft in Island Life"):P("在对应季节的活动中兑换","Redeem at the seasonal festival"))}p.scrollTop=h}v(),a.onclose=()=>a.remove(),a.showModal()}return r}const Va=[{wood:2},{dew:2},{dust:2},{wood:3,dew:2},{fish:2},{ore:3},{coin:30}],Qu=[{coin:8},{wood:3},{dust:3},{dew:4},{coin:15},{wood:4,dust:2},{clock:1,coin:50}],Bn=[["窗边的信","Window Letter","用建房礼包建一间小屋，再邀我入住吧。","Build a lodge with your kit and invite me in.","home"],["瓶中寻星","Starlight","点梦瓶进入自己的梦，跟着光收集一枚碎片。没有梦瓶就先记梦吧。","Enter your own bottle and follow the light to a fragment. Write a dream first if needed.","dream"],["月湾采集","Gather","在「生活」钓鱼或采矿，成功两次就好。","Catch fish or mine twice in Life.","gather"],["新岸线","New shores","攒齐 4 星木、2 月露、2 星砂，和我扩建小岛。","Gather 4 wood, 2 dew and 2 dust to grow our island.","expand"],["花间访客","Garden Visitor","种花浇水，花开后别急着收，留在岛上等我带来萤火虫。","Water a flower. Leave it in bloom and stay on the island until I visit.","plant"],["小小心愿","Make a wish","去「生活」看看伙伴的心愿，送出一份礼物。","Visit Wishes in Life and give a friend a gift.","wish"],["月湾合奏","Moon Bay Duet","在两场梦中与另一位伙伴攒够 5 ♥。放一件装饰，留在岛上等两位居民相聚。","Earn 5 ♥ with another friend across two dreams. Place decor and stay for two residents to meet.","decor"]];function Ws(i,t=Date.now()){var l;const e=i.week||{count:0,paid:[]},n=[0,1,2].map(c=>i.events.some(u=>u.which===c)),s=i.gathers||0,r=[n[0],Object.keys(i.claims||{}).some(c=>c.includes(".piece")),s>=2,!!i.level,n[1],Object.values(((l=i.life)==null?void 0:l.thanks)||{}).some(Boolean),n[2]],o=r.map((c,u)=>u<e.count&&c&&!e.paid.includes(u)),a=Pi(t).serial;return{w:e,today:a,can:e.last==null||a>e.last,done:r,ready:o,n:s}}function Dx(i,t,e=Date.now()){const{w:n,today:s,can:r,ready:o}=Ws(i,e);let a;if(t===-1){if(!r)return;a=Va[n.count%7],n.count++,n.last=s}else{if(!Number.isInteger(t)||!o[t])return;n.paid.push(t),a=Qu[t]}i.week=n,Ln(i,e);for(const[l,c]of Object.entries(a))sn(i,l,c);return a}const Ur=i=>Object.entries(i).map(([t,e])=>gn(t)+" ×"+e).join(" · ");function ju(i,t){return!i.starter&&[0,4,5,6].includes(t)?P("先领一位伙伴，带它登岛吧。","Adopt a companion and visit the island together."):P(Bn[t][2],Bn[t][3])}function Ix(i){var a;if(!((a=i.starter)!=null&&a.paid))return"";const{w:t,ready:e,can:n,done:s}=Ws(i),r=Bn.findIndex((l,c)=>c<t.count&&!s[c]),o=e.some(Boolean)?P("礼物准备好啦，点领奖吧！","Your gift is ready. Tap Claim!"):r>=0?ju(i,r):n?P("今天的签到礼物还在等你！","Your check-in gift is waiting!"):"";return o?Se(i.starter.name)+" · "+o:""}function tf(i,t,e=()=>{}){const n=document.createElement("button");n.className="weekBtn",i.prepend(n);function s(r){var a;const o=Ws(r);if(n.textContent=o.can?P("✦ 签到","✦ Check in"):o.ready.some(Boolean)?P("✦ 领奖","✦ Claim"):P("七日成长","Journey"),i.tagName==="SECTION"&&((a=r.starter)!=null&&a.name)){const l=Bn.findIndex((c,u)=>u<o.w.count&&!o.done[u]);n.textContent=Se(r.starter.name)+" · "+(!o.can&&!o.ready.some(Boolean)&&l>=0?P(Bn[l][0],Bn[l][1])+" ›":n.textContent)}}try{s(An())}catch{n.hidden=!0}return n.onclick=()=>{const r=document.createElement("dialog");r.id="weekBook",r.setAttribute("aria-label",P("七日成长","Seven-day journey")),document.body.append(r);const o=setInterval(()=>{var c;r.open&&Ws(An()).can&&((c=r.querySelector("#dailyCheck"))!=null&&c.disabled)&&l()},3e4);r.onclose=()=>{clearInterval(o),r.remove()};const a=(c,u,f,p)=>{const d=document.createElement(u);return d.textContent=f,c.append(d),p&&(d.onclick=p),d};function l(c=""){var g,E;const u=An(),{w:f,can:p,done:d,ready:x,n:v}=Ws(u);s(u),r.replaceChildren(),r.scrollTop=0;const m=a(r,"header","");a(m,"strong",P("七日成长","Seven-day journey")+" · "+Math.min(7,f.count)+"/7"),a(m,"button","×",()=>r.close()).ariaLabel=P("关闭","Close"),a(r,"small",c||P("每天签到解锁一项，漏签不重置。每签到七次循环发奖。","Check in to unlock a step. Missed days won’t reset progress. Gifts repeat every 7 visits.")).setAttribute("role","status");function _(I){let w;const L=Dn(O=>!!(w=Dx(O,I)));L&&e(L),l(L?"✦ +"+Ur(w):L===!1?P("存储空间不足","Check storage"):P("进度已更新","Progress updated"))}const S=a(r,"button",p?P("今日签到 · ","Check in · ")+Ur(Va[f.count%7]):P("✓ 已签到 · 明日 ","✓ Checked in · Next ")+Ur(Va[f.count%7]),()=>_(-1));S.disabled=!p,S.id="dailyCheck";const M=x.indexOf(!0)>=0?x.indexOf(!0):Bn.findIndex((I,w)=>!f.paid.includes(w)&&!d[w]&&w<f.count),b=((g=u.starter)==null?void 0:g.name)||Object.keys(((E=u.life)==null?void 0:E.jobs)||{})[0],y=a(r,"p",(b?Se(b):P("守梦人","Dream keeper"))+" · "+(M<0?f.paid.length===7?P("七段旅程都完成了！明天再一起看海吧。","All seven complete! Meet me by the sea tomorrow."):P("明天再来找我吧。","See you tomorrow."):x[M]?P("做到了！快收下礼物吧。","You did it! Claim your gift."):ju(u,M)));p&&M<0&&f.count<7&&(y.textContent=(b?Se(b):P("守梦人","Dream keeper"))+" · "+P("签到后和我一起出发吧！","Check in and join me!")),Bn.forEach(([I,w,,,L],O)=>{const A=a(r,"div",""),G=a(A,"div",O+1+" · "+P(I,w)+(O===2?" "+Math.min(v,2)+"/2":""));a(G,"small",Ur(Qu[O]));const k=f.paid.includes(O),U=O>=f.count,H=a(A,"button",k?"✓":U?P("未解锁","Locked"):x[O]?P("领取","Claim"):P("前往","Go"),()=>{if(x[O])return _(O);r.close(),t(L,P(Bn[O][2],Bn[O][3]))});H.disabled=k||U,H.dataset.day=O+1,O===M&&(A.className="current")})}l(),r.showModal()},s}const ef=["白狐狸","白鹿","猫头鹰"];function Wc(){var i;try{return(i=An().starter)==null?void 0:i.name}catch{return null}}function Nx(i,t){return i.starter||!ef.includes(t)?!1:(i.starter={name:t},i.bag[1]+=2,!0)}function qr(i){return!i.starter||i.starter.paid?-1:i.events.some(t=>t.which===0)?2:i.plots[0].some(Boolean)?1:0}function Ux(i,t){return qr(i)!==t?!1:t===0?(i.starter.kitUsed||(Is.cottage[3].forEach((e,n)=>i.bag[n]+=e),i.starter.kitUsed=!0),Ko(i,0,0,"cottage")):t===1?Jc(i,0,[i.starter.name]):t!==2?!1:(i.starter.paid=!0,Ln(i,Date.now()).stock.coin+=20,i.bag[2]+=3,!0)}function Fx(i,t){var e;return[(e=t.starter)!=null&&e.kitUsed?P("重新放置松果屋","Restore lodge"):P("✦ 1/3  用礼包建松果屋","✦ 1/3  Build free lodge"),P("✦ 2/3  邀伙伴入住，找彩蛋","✦ 2/3  Welcome your friend"),P("✦ 3/3  拆信领 20 月币和 3 星砂","✦ 3/3  Read letter · +20 coins +3 dust")][i]}const Xc="bublaxy:museum-tour:v1";function Ox(i,t,e){const n=document.createElement("div");n.id="tourBar";const s=document.createElement("button");s.id="tourOpen",s.textContent=P("✧ 导览","✧ Guide");const r=document.createElement("div");r.id="tourCard",r.hidden=!0,r.innerHTML='<strong></strong><p aria-live="polite"></p><div><button id="tourSkip"></button><button id="tourGo"></button><button id="tourNext"></button></div>',n.append(t,s,r),i.append(n);const o=[[P("瓶中的梦","Dreams in bottles"),e?P("拖动环顾，轻点发光的梦瓶走近它，再点一次重温梦境。","Drag to look around. Tap a glowing bottle to approach, then tap again to enter."):P("记下一场梦，它就会变成发光的梦瓶。点梦瓶可以回到梦里。","Write a dream to light your first bottle. Tap it to return to that world."),e?P("找梦瓶","Find bottle"):P("记梦","Write"),()=>i.querySelector("#focusDream").click()],[P("伙伴家园 · 梦境小岛","Companion island"),P("从「伙伴家园」登岛，在「生活」里钓鱼、做饭。在两场梦里结识同一位伙伴，攒够 5 ♥ 就能邀它入住。","Open Spirit haven to visit your island. Tap Life to fish or cook. Meet a friend in two dreams and earn 5 ♥ to have them move in."),P("去小岛","Visit"),()=>t.click()],[P("隐藏彩蛋 · 窗边的信","Secret · Window Letter"),P("在岛上建一间小屋，等伙伴回来休息。打开「奇遇」还能找到另外两条线索。","Build a cottage and wait for a resident to rest. Open Tales for two more clues."),P("看奇遇","Tales"),()=>{var M;t.click(),(M=i.querySelector('[data-action="tab3"]'))==null||M.click()}]],a=ss(),l=ef.filter(M=>!ln(M,a).unlocked),c=document.createElement("div");c.id="starterChoices",r.querySelector("p").after(c);let u=l[0];function f(M){u=M,Array.from(c.children).forEach((b,y)=>b.setAttribute("aria-pressed",String(l[y]===M)))}for(const M of l){const b=document.createElement("button");b.textContent=Se(M),b.onclick=()=>f(M),c.append(b)}f(u);const p=()=>u&&!Wc();function d(){s.textContent=p()&&r.hidden?P("✦ 领伙伴","✦ Adopt"):P("✧ 导览","✧ Guide")}d();let x=0;const v=r.querySelector("#tourSkip"),m=r.querySelector("#tourNext"),h=r.querySelector("#tourGo");function _(){if(!r.hidden){r.hidden=!0,d(),s.setAttribute("aria-expanded","false");try{localStorage.setItem(Xc,"1")}catch{}}}function S(M){x=M;const[b,y,g]=o[M];r.hidden=!1,d(),s.setAttribute("aria-expanded","true"),r.querySelector("strong").textContent="✦ "+(M+1)+" / 3　"+b,r.querySelector("p").textContent=y,v.textContent=M?P("上一步","Back"):P("跳过","Skip"),h.textContent=g,m.textContent=M===2?P("完成","Done"):P("下一步","Next"),c.hidden=!!M||!p(),c.hidden||(r.querySelector("strong").textContent=P("✦ 选择你的第一位伙伴","✦ Choose a companion"),r.querySelector("p").textContent=P("限选一只，陪你登岛。赠松果屋礼包和 2 月露。","Pick one for your island. Includes a free lodge kit and 2 dew."),h.textContent=P("领取并登岛","Adopt & visit")),r.scrollTop=0}return s.onclick=()=>r.hidden?S(0):_(),v.onclick=()=>x?S(x-1):_(),m.onclick=()=>x===2?_():S(x+1),h.onclick=()=>{if(!c.hidden){if(!Dn(y=>Nx(y,u))&&!Wc()){r.querySelector("p").textContent=P("无法保存，请检查浏览器存储空间。","Check storage and try again.");return}_(),t.click();return}const M=o[x][3];_(),M()},{close:_,invite(){return p()?(S(0),!0):!1},start(){try{if(localStorage.getItem(Xc))return}catch{}S(0)}}}const Fr=i=>Object.entries(i).map(([t,e])=>gn(t)+" ×"+e).join(" · "),qc=i=>i==="fish"?P("渔夫","Fisher"):i==="ore"?P("矿工","Miner"):P("伐木工","Woodcutter"),Bx=[["采集","Gather"],["厨房","Cook"],["制作","Craft"],["商店","Shop"],["心愿","Wishes"],["日历","Events"]],zx={fish:["钓到鱼","Catch a fish"],ore:["开采星矿","Mine ore"],cook:["烹饪一次","Cook a meal"],craft:["制作家具","Craft furniture"],sell:["卖出物品","Sell an item"]};function kx({ui:i,garden:t,world:e,names:n,ping:s,reset:r,still:o,note:a}){const l=document.createElement("dialog");l.id="islandLife",document.body.append(l);function c($,st,Z,dt){const W=document.createElement(st);return dt&&(W.className=dt),W.textContent=Z,$.append(W),W}function u($,st,Z,dt,W=!1){const J=c($,"button",Z);return J.dataset.life=st,J.disabled=W,J.onclick=dt,J}const f=u(i.querySelector("#islandTools"),"open",P("生活","Life"),()=>G(0)),p=c(l,"div","","lifeHead");c(p,"strong",P("月湾 · 岛上生活","Moon Bay · Island Life")),u(p,"close","×",()=>l.close()).ariaLabel=P("关闭","Close");const d=c(l,"div","","wallet"),x=c(l,"nav",""),v=Bx.map(($,st)=>u(x,"tab"+st,P(...$),()=>G(st))),m=c(l,"div","","lifeContent"),h=c(l,"div","","lifeStatus");h.setAttribute("role","status");let _,S=0,M,b,y="",g=0,E,I=0;const w=performance.now(),L=P("保存失败，请检查浏览器存储空间","Check browser storage to save"),O=$=>Ci(_,$);function A($){let st=[];const Z=Dn(dt=>(st=gx(dt,n,$),!0));if(!Z){f.disabled=!0,a.textContent=L;return}_=Z,E=_.life.day,b=E.serial,g=Math.min(...n.map(dt=>_.life.jobs[dt].since+9e4)),st.length&&(y=st.map(dt=>Se(dt.who)+" +"+Fr({[dt.id]:dt.n})).join(" · "),l.open||(a.textContent=y))}A(Date.now());function G($){_&&(r(),clearTimeout(M),S=$,l.open||(A(Date.now()),l.showModal()),Y(),h.textContent=y||P("所有物品自动保存在此浏览器","Items are saved in this browser."),y="",m.scrollTop=0)}l.onclose=()=>{var $;clearTimeout(M),_&&(($=t.refresh)==null||$.call(t,An())),r()};function k($,st){clearTimeout(M);let Z;const dt=Dn(J=>(Z=xx(J,$,st,n),!!Z));if(!dt){h.textContent=dt===!1?L:P("材料不足或奖励已领取","Missing supplies or already claimed");return}_=dt,E=_.life.day,b=E.serial,s(830);const W=m.scrollTop;Y(),m.scrollTop=W,h.textContent=$==="eat"?P("下一轮采集加成 ×","Extra yield for ")+_.life.boost+P(" 次"," gathers"):($==="wish"?Se(st)+P("很开心！ "," is delighted! "):"")+"✦ +"+Fr(Z)}const U=$=>c(m,"p",$);function H($,st){const Z=c(m,"div","","lifeRow"),dt=c(Z,"div","");return c(dt,"strong",$),c(dt,"small",st),Z}function q(){const $=c(m,"div","","activityScene");$.innerHTML='<svg viewBox="0 0 340 124" aria-hidden="true"><circle cx="84" cy="38" r="21" fill="#ffe6b5"/><path d="M0 75L54 42L104 72L193 19L248 59L309 25L340 57V124H0Z" fill="#475982"/><path d="M0 71Q93 59 195 71T340 74V124H0Z" fill="#206888"/><path d="M0 101L39 68L71 65L130 87L76 89L66 124H0Z" fill="#3e928e"/><path d="M204 124L260 46L280 72L310 48L340 91V124Z" fill="#332d5a"/><path d="M258 95L247 67L254 56L269 83L281 61L287 81L273 98Z" fill="#8fe7fa"/><path d="M88 83H159M114 84V100M146 84V98" stroke="#e5a76d" stroke-width="6"/><path d="M35 110H55M126 117H185M175 90H213M66 78H98" stroke="#9ee9eb" stroke-width="2"/><g class="bobber"><path d="M128 78L171 44L189 96" fill="none" stroke="#ffdaa1" stroke-width="2"/><circle cx="189" cy="96" r="5" fill="#ff9868"/></g></svg>';const st=c(m,"div","","lifeActions"),Z=u(st,"fish",P("抛竿","Cast line"),()=>{dt.disabled=!0,Z.disabled=!0,$.classList.add("cast"),h.textContent=P("等待浮漂下沉…","Wait for the float to dip…"),M=setTimeout(()=>{s(670),Z.disabled=!1,$.classList.add("bite"),Z.textContent=P("收竿！","Reel in!"),h.textContent=P("上钩了，快收竿！","A bite! Reel it in."),Z.onclick=()=>k("catch","fish"),M=setTimeout(()=>{Y(),h.textContent=P("鱼游走了，再试一次吧","It got away. Try again.")},o?12e3:4600)},900+Math.random()*1500)}),dt=u(st,"mine",P("采矿","Mine"),()=>{st.replaceChildren(),$.remove();const W=c(m,"div","","oreGrid");m.prepend(W);let J=0,ft=-1;function xt(){let Lt=(ft+1+Math.floor(Math.random()*8))%9;ft<0&&(Lt=Math.floor(Math.random()*9)),ft=Lt,W.replaceChildren(),h.textContent=P("点击发光的晶簇","Tap the glowing crystal")+" · "+J+"/3";for(let ct=0;ct<9;ct++){const Nt=u(W,ct===Lt?"vein":"rock",ct===Lt?"✦":"◆",()=>{if(ct!==Lt){h.textContent=P("这是岩石，找亮起的星星","Look for the bright star.");return}s(430+J*118),++J===3?k("catch","ore"):xt()});Nt.ariaLabel=ct===Lt?P("晶簇","Crystal"):P("岩石","Rock")}}xt()});U(P("钓鱼等浮漂下沉再收竿。采矿连续点亮三颗星。","Reel in when the float dips. Strike three glowing crystals to mine.")),n.length&&U(n.map(W=>Se(W)+" · "+qc(Vs(W,b))).join(" / ")),_.life.boost&&U(P("料理加成剩余 ","Meal bonus left: ")+_.life.boost)}function C(){d.replaceChildren();for(const $ of["coin","fish","ore","wood","dew","dust"])c(d,"span",gn($)+" "+O($))}function Y(){if(clearTimeout(M),m.replaceChildren(),C(),v.forEach(($,st)=>$.setAttribute("aria-pressed",String(st===S))),S===0)return q();if(S===1||S===2){U(S===1?P("吃下料理可让每次采集多得一份，效果不能叠加。","Eat for +1 per gather. Finish one meal bonus before the next."):P("进屋选择空位摆放。收起时家具会退回背包。","Choose an empty spot inside a home. Removed pieces return to your bag."));for(const[$,st]of Object.entries(za)){if(S===1!==["stew","grill"].includes($))continue;const Z=H(gn($)+" ×"+O($),Fr(st));u(Z,$,P("制作","Make"),()=>k("make",$),!ka(_,st)),S===1&&u(Z,"eat"+$,P("吃","Eat")+" ×"+($==="stew"?3:5),()=>k("eat",$),!O($)||!!_.life.boost)}if(S===1&&_.life.boost&&U(P("加成剩余 ","Boost left: ")+_.life.boost),S===2)for(const[$]of Object.entries(ti))!ti[$][2]&&!ti[$][3]&&$!=="coin"&&O($)&&U(gn($)+" ×"+O($))}else if(S===3){U(P("价格单位为月币，每次交易一件。","Prices in coins. Trade one item at a time."));for(const[$,[,,st,Z]]of Object.entries(ti)){if(!Z)continue;const dt=H(gn($)+" ×"+O($),"");st&&u(dt,"buy"+$,P("买 ","Buy ")+st,()=>k("buy",$),O("coin")<st),u(dt,"sell"+$,P("卖 ","Sell ")+Z,()=>k("sell",$),!O($))}}else if(S===4){n.length?U(P("每 90 秒工作一次，离线最多积累 6 轮。渔夫和矿工帮你额外采集一份。每实现 3 个心愿，产量 +1，最高 3。","Residents work every 90 s, up to 6 rounds away. Fishers and miners add one to matching gathers. Each 3 wishes raise work yield by one, up to 3.")):U(P("与同一伙伴相遇两场梦并达到 5 ♥，即可入住。","Reach 5 ♥ with a friend in two dreams to welcome them home."));for(const $ of n){const st=Zu($,b),Z=E.wishes.includes($),dt=H(Se($)+" · "+qc(Vs($,b))+"　♡ "+(_.life.thanks[$]||0),Z?P("谢谢你的礼物！","Thanks for the gift!"):P("今天我想要","Today I’d love ")+gn(st)+" ×1");u(dt,"wish-"+$,Z?"✓":P("赠送","Give"),()=>k("wish",$),Z||!O(st))}}else{const{tasks:$,season:st,festival:Z}=Pi(Date.now()),[dt,W,J,ft]=st,xt=_.life.festivals.includes(Z),Lt=H("✧ "+P(W,J),Fr(ft)+" → "+gn(dt)+" +15 "+gn("coin"));u(Lt,"festival",xt?"✓":P("兑换","Redeem"),()=>k("season",Z),xt||!ka(_,ft)),U(P("每年 3、6、9、12 月换季，限定灯可在室内摆放。每日任务于本地午夜刷新。","Seasons change in March, June, September and December. Place the special lamp indoors. Daily tasks reset at local midnight."));for(const ct of $){const Nt=E.claimed.includes(ct),Et=H(P(...zx[ct]),"+6 "+gn("coin")+" · +1 "+gn("wood"));u(Et,"claim"+ct,Nt?"✓":P("领取","Claim"),()=>k("daily",ct),Nt||!E.progress[ct])}}}const ut=new Pe;e.add(ut);const _t=new Pe,bt=new Pe;ut.add(_t,bt);function tt($,st,Z,dt,W,J,ft=!1){const xt=new ue(st,ft?new Re({color:Z}):new on({color:Z}));return xt.position.set(dt,W,J),$.add(xt),xt}for(let $=0;$<6;$++)tt(_t,new Qe(1,.12,.3),$%2?12028526:8477012,0,.04,$*.32-.4);for(const $ of[-.41,.41])tt(_t,new De(.06,.07,1.4,8),8409159,$,.06,.92),tt(_t,new ke(.105,9,7),16768904,$,.78,.92,!0);for(let $=0;$<7;$++){const st=$*2.39,Z=tt(bt,new _e(.22+$*.024),$%2?7859967:6576263,.41*Math.cos(st),.31,.4*Math.sin(st),$%2);Z.scale.y=1.7,Z.rotation.z=Math.cos(st)*.34}function at(){var Z,dt;const $=Date.now();if(_&&!f.disabled&&$>=I&&(I=$+1e3,$>=g||Pi($).serial!==b)&&!((Z=t.drag)!=null&&Z.active)){const W=b;A($),l.open&&W!==b?G(S):l.open?(C(),S!==0&&Y(),h.textContent=y):_&&((dt=t.refresh)==null||dt.call(t,_))}ut.visible=t.inside<0;const st=t.radius;_t.position.set(-st*.69,0,st*.67),_t.rotation.y=-.78,bt.position.set(st*.78,0,st*.56)}function Mt($,st){if(!_||t.inside>=0||Math.floor((st-w)/1e3)%18<13)return;const Z=Vs($,b),dt=Z==="fish"?_t.position:bt.position;return Z==="wood"?[0,1,-t.radius*.84]:[dt.x*.9,1.18,dt.z*.9]}return{tap($){if(!ut.visible||f.disabled)return!1;const st=$.intersectObjects(ut.children,!0)[0];return st?(G(0),l.querySelector(st.object.parent===_t?"[data-life=fish]":"[data-life=mine]").click(),!0):!1},get active(){return l.open},show:G,update:at,target:Mt,dispose(){clearTimeout(M),l.onclose=null,l.remove()}}}function Gx({world:i,cam:t,ui:e,room:n,keys:s,joy:r,reset:o,garden:a,sun:l,stars:c,still:u,terrain:f,rim:p,woods:d,moon:x,make:v,note:m}){const h=document.createElement("div");h.id="islandTools",e.querySelector("output").after(h);const _=["walk","sky","weather"].map(J=>{const ft=document.createElement("button");return ft.dataset.action=J,h.append(ft),ft}),[S,M,b]=_;M.title=P("切换时段，↻ 表示自动","Change time · ↻ means automatic"),b.title=P("切换天气，↻ 表示自动","Change weather · ↻ means automatic"),S.disabled=!a.walk;const y=new K(0,1.37,3.55),g=new K,E=new K(0,1,0);let I=0,w=-.15,L=performance.now(),O=-1,A=-1,G="",k=0,U=0;const H=()=>Math.floor(Date.now()/6e4)%4,q=[P("晨曦","Dawn"),P("白昼","Day"),P("黄昏","Dusk"),P("夜晚","Night")],C=[15645074,8441582,10971810,1381440].map(J=>new ne(J)),Y=[P("晴","Clear"),P("雨","Rain"),P("雪","Snow")],ut=v(new us(36,64),2251143,0,-.56,0);ut.rotation.x=-Math.PI/2;const _t=[];for(let J=0;J<4;J++){const ft=v(new hl(1,1.008,96),8781814,0,-.535,0,!0);ft.rotation.x=-Math.PI/2,ft.material.transparent=!0,_t.push(ft)}const bt=new Float32Array(540);for(let J=0;J<bt.length;J++)bt[J]=Math.random()*18-9;const tt=new Oe;tt.setAttribute("position",new Cn(bt,3));const at=new wu(tt,new al({color:15137279,size:.056,transparent:!0,opacity:.78}));i.add(at);const Mt=new ls(new ke(1,10,7),new Re({color:16772572,transparent:!0,opacity:.52,depthWrite:!1}),48),$=new ve;for(let J=0;J<48;J++){const ft=Math.floor(J/4),xt=ft*2.4,Lt=15+ft%3*2,ct=J%4;Mt.setMatrixAt(J,$.makeScale(1.9,.36+ct%3*.32,1.1).setPosition(Math.sin(xt)*Lt+ct*.97,2+ft%5*.82,Math.cos(xt)*Lt))}const st=new ls(new di(1,1),new Re({color:11335167,transparent:!0,opacity:.49}),380);for(let J=0;J<380;J++){const ft=4.55+J*17%83/5;st.setMatrixAt(J,$.makeRotationX(-Math.PI/2).scale(new K(.08+J%8*.08,.028,1)).setPosition(Math.sin(J*2.4)*ft,-.51,Math.cos(J*2.4)*ft))}i.add(Mt,st);const Z=[ut,..._t,at,Mt,st],dt=i.children.find(J=>J.isHemisphereLight);S.onclick=()=>{o(),a.walk(),a.walking&&(I=0,w=-.12,y.set(0,1.35,a.radius-.41),a.blocked(y.x,y.z)&&y.set(0,1.35,0)),m.textContent=a.walking?P("摇杆或 WASD 移动 · 拖动环顾 · 点房屋进入","Stick or WASD to move · Drag to look · Tap a home"):P("直接拖动物件 · 点选旋转","Drag items to move · Tap to rotate")},M.onclick=()=>{O=O===-1?(k+1)%4:O===H()?-1:(O+1)%4},b.onclick=()=>{A=A===-1?(U+1)%3:A===Math.floor(Date.now()/9e4)%3?-1:(A+1)%3};function W(J){const ft=Math.min(.08,(J-L)/1e3);L=J;const xt=a.inside>=0,Lt=a.walking;k=O<0?H():O,U=A<0?Math.floor(Date.now()/9e4)%3:A;const ct=[xt,Lt,k,U,O,A,a.radius].join("/");if(ct!==G){G=ct,n.classList.toggle("islandWalk",Lt),e.classList.toggle("roaming",Lt),S.textContent=Lt?P("俯视","Overview"):P("漫游","Walk"),M.textContent=(O<0?"↻ ":"")+q[k],b.textContent=(A<0?"↻ ":"")+Y[U],h.hidden=xt,e.querySelector("h2").textContent="✧ "+(xt?a.cabin.id==="cottage"?P("松果屋","Pine Lodge"):P("观星塔","Star Tower"):P("月湾小岛","Moon Bay Island"))+" ✧",ut.material.color.set([5020602,3515050,5925023,1520745][k]),Mt.material.color.set([16769206,16775152,16162230,5722765][k]);for(const Dt of[...f,...Z])Dt.visible=!xt;at.visible=!xt&&U>0,at.material.size=U===1?.042:.091,c.visible=!xt&&k!==1;const Et=a.radius/4.3;p.forEach(Dt=>Dt.scale.set(Et,Dt.geometry.type==="TorusGeometry"?Et:1,Et)),d.forEach(Dt=>{var Rt;(Rt=Dt.userData).original??(Rt.original=Dt.position.clone()),Dt.position.x=Dt.userData.original.x*Et*1.09,Dt.position.z=Dt.userData.original.z*Et*1.09}),l.intensity=xt?2.6:[1.9,2.45,1.7,1.32][k],l.color.set(xt?16770748:[16766362,16775135,16755846,10466815][k]),dt.intensity=xt?2:U?1.48:1.9,x.material.color.set(k===1?16772511:16770762),i.fog.density=xt?.007:(U===1?.033:.016)*(Lt?1:1/Et);for(const Dt of f)(Dt===x||Dt.userData.celestial)&&(Dt.position.z=-a.radius-2.2)}i.background.lerp(xt?C[3]:C[k],u?1:1-Math.exp(-ft*2.5)),i.fog.color.copy(i.background);const Nt=u?0:J/1e3;if(!Lt&&!xt&&!a.editing){const Et=u?0:Math.sin(J/9500)*.085;x.rotation.y=Et}if(Mt.rotation.y=Nt*.009,st.rotation.y=Nt*.012,st.material.opacity=.33+.15*Math.sin(Nt*1.93),_t.forEach((Et,Dt)=>{const Rt=(Nt*.17+Dt*.25)%1;Et.scale.setScalar(a.radius+.2+Rt*3),Et.material.opacity=.5*(1-Rt)}),at.visible&&!u){for(let Et=1;Et<bt.length;Et+=3)bt[Et]-=ft*(U===1?7:1.2),bt[Et]<-.5&&(bt[Et]+=9);tt.attributes.position.needsUpdate=!0,at.rotation.y=Nt*(U===1?.04:.12)}if(t.aspect=innerWidth/innerHeight,t.clearViewOffset(),t.fov=Lt?71:42,Lt){const Et=Dt=>Number(s.has(Dt));I+=ft*1.85*(Et("ArrowLeft")-Et("ArrowRight")),g.set(r.x+Et("KeyD")-Et("KeyA"),0,r.y+Et("KeyS")-Et("KeyW")+Et("ArrowDown")-Et("ArrowUp")).clampLength(0,1).applyAxisAngle(E,I).multiplyScalar(ft*2.7);for(const Dt of["x","z"])y[Dt]+=g[Dt],(Math.hypot(y.x,y.z)>a.radius-.16||a.blocked(y.x,y.z))&&(y[Dt]-=g[Dt]);t.position.copy(y),t.rotation.set(w,I,0,"YXZ")}else{const Et=xt||a.editing,Dt=xt?3.6:a.radius+.23,Rt=Et?Math.max(2*Dt/(.66*t.aspect),Dt*5.5):Math.max(10,8.65/t.aspect)*a.radius/4.3,St=Et?1.045:.39;t.position.set(0,(Et?.55:1)+Rt*Math.sin(St),Rt*Math.cos(St)),t.lookAt(0,Et?.55:1,0),innerHeight<=550&&t.aspect>1?t.setViewOffset(innerWidth,innerHeight,innerWidth*.21,0,innerWidth,innerHeight):Et&&t.setViewOffset(innerWidth,innerHeight,0,innerHeight*.055,innerWidth,innerHeight)}t.updateProjectionMatrix(),t.updateMatrixWorld()}return{frame:W,look(J,ft){I-=J*.005,w=as.clamp(w-ft*.005,-1.1,1.15)},activity(J,ft){var xt;return a.inside>=0?((xt=a.cabin.room)==null?void 0:xt.find(ct=>(ct==null?void 0:ct.id)===(k===3?"bed":k===1?"desk":"seat")))?k===3?P("在云朵床上打盹","is napping on the cloud bed"):k===1?P("正在绘制星图","is charting the stars"):P("在贝壳椅上休息","is resting in the shell chair"):P("正在房间里探险","is exploring the room"):U===1?P("在听雨声","is listening to the rain"):U===2?P("在追逐小雪花","is chasing snowflakes"):k===3?P("在数星星","is counting stars"):J%2?P("正在海边散步","is strolling by the sea"):P("在寻找今天的第一束花","is looking for flowers")},routine(J,ft){var xt;if(a.inside>=0){const Lt=((xt=a.cabin.room)==null?void 0:xt.filter(Boolean))||[],ct=Lt.find(Nt=>Nt.id===(k===3?"bed":k===1?"desk":"seat"))||Lt[J%Lt.length];return ct?[ct.pos[0]+(J%2?.34:-.34)+Math.sin((ct.angle||0)*Math.PI/4)*.43,k===3?.82:1.14,ct.pos[1]+Math.cos((ct.angle||0)*Math.PI/4)*.43+J%3*.39]:[Math.sin(J*2.4)*1.67,.92,Math.cos(J*2.4)*1.5]}if(U===2&&Math.floor(ft/6e3)%4===3){const Lt=J*2.4+(u?0:ft/1800);return[Math.sin(Lt)*a.radius*.65,1.3+.24*Math.sin(Lt*3),Math.cos(Lt)*a.radius*.65]}if(a.plots&&(k===3||U===1)&&Math.floor((ft+J*750)/6e3)%4!==1){const Lt=a.plots[0].flatMap((ct,Nt)=>ct?[Nt]:[]);if(Lt.length){const[ct,Nt]=Or({plots:a.plots},0,Lt[J%Lt.length]),Dt=(a.plots[0][Lt[J%Lt.length]].angle||0)*Math.PI/4;return[ct+Math.sin(Dt)*.96+(J%2?.42:-.42),.54,Nt+Math.cos(Dt)*.96]}}},dispose(){n.classList.remove("islandWalk"),o()}}}function Yc(i,t){const e=(o,a,l,c,u,f,p,d=!1)=>{const x=new ue(new Qe(c,u,f),d?new Re({color:p}):new on({color:p,roughness:.6}));return i.add(x),x.position.set(o,a,l),x};if(t==="room"||t==="tower"){for(let a=0;a<12;a++)e(0,-.09,a*.5-2.75,6,.18,.49,a%2?9791323:8937812);const o=t==="tower"?3557748:7030879;for(const a of[-2,2])e(a,1.42,-3,2,2.84,.12,o);for(const a of[.4,2.62])e(0,a,-3,2,a<1?.8:.42,.1,o);e(0,1.6,-3.08,2,1.64,.05,t==="tower"?7912959:16760455,!0);for(const a of[-1,1]){const l=t==="tower"?4343428:12341871;for(let c=0;c<3;c++)e(a*(1.01+c*.112),1.54,-2.85,.145,1.95-c*.08,.11,l).rotation.z=a*.065;e(a*1.13,1.22,-2.75,.41,.08,.09,16435324),e(a*2,1.72,-2.85,.24,.47,.19,16766064,!0);for(const c of[1.47,1.98])e(a*2,c,-2.85,.33,.08,.28,16435324);e(a*2,2.36,-2.84,.032,.72,.035,16435324);for(let c=0;c<5;c++)e(1.4*a,.038,-.45+c*.43,.18,.03,.055,15052704)}e(0,.81,-2.87,2.65,.11,.35,8867659);for(const a of[-1,0,1])e(a,1.62,-2.99,.07,1.7,.12,16435324);e(0,1.6,-3,2,.06,.13,16435324);for(const a of[-3,3])e(a,.32,0,.1,.64,6,o),e(a,.68,0,.16,.07,6,16435324),e(a,1.42,-3,.17,2.86,.19,8867659);e(0,2.87,-3,6.2,.13,.2,16435324),e(0,.012,.4,2.75,.022,2.3,4279684);for(const a of[-1,1])e(a*1.28,.03,.4,.035,.01,2.2,16435324)}else if(t.startsWith("totem")){const o=Number(t.at(-1)),a=[16764265,7929343,16745419,8764927][o];if(e(0,.15,0,.78,.3,.72,4337745),e(0,.33,0,.84,.08,.78,16435324),o===3){e(0,.89,-.31,.78,1.1,.14,a);for(let l=-2;l<=2;l++)e(l*.16,1.4-Math.abs(l)*.08,-.31,.11,.6,.11,a,!0);for(const l of[-.34,.34])e(l,.55,0,.12,.36,.72,16435324)}else{const l=new ue(new ke(.28,16,12),new Re({color:a}));l.position.y=1,i.add(l);for(let c=0;c<8;c++){const u=c*Math.PI/4;o===0?e(.32*Math.sin(u),.7,.32*Math.cos(u),.05,.5+c*.04,.05,16435324):e(.3*Math.sin(u),.66,.3*Math.cos(u),.15,.63,.15,o===1?8379370:9630871).rotation.z=-.65*Math.sin(u)}}}else if(t==="relic"){e(0,.12,0,.7,.24,.7,4337745),e(0,.29,0,.55,.1,.55,16435324),e(0,.84,0,.09,.95,.09,16435324,!0);for(const a of[.51,.7])e(.1,a,0,.25,.09,.09,16435324,!0);const o=new ue(new Le(.24,.055,8,22),new Re({color:16768895}));o.position.y=1.49,i.add(o),e(0,1.49,0,.14,.14,.14,8387327,!0).rotation.z=.785}else if(t==="orrery"||t==="tree"){e(0,.08,0,.55,.16,.55,4337745),e(0,.19,0,.45,.08,.45,16435324),e(0,.57,0,.09,.76,.09,16435324);const o=(a,l,c,u,f)=>{const p=new ue(a,new Re({color:l}));return p.position.set(c,u,f),i.add(p),p};if(t==="orrery"){o(new ke(.15,16,10),16771764,0,.95,0);for(let a=0;a<3;a++){const l=.26+a*.09,c=o(new Le(l,.014,6,36),16435324,0,.95,0);c.rotation.set(.45+a*.52,a*.84,a*.3);const u=o(new ke(.052,10,8),[16751055,8253183,10983935][a],0,0,0);c.add(u),u.position.set(l*Math.cos(a*2),l*Math.sin(a*2),0)}}else for(let a=0;a<14;a++){const l=a*2.4,c=.4-a*.023,u=.68+a*.061,f=e(0,u-.1,0,.034,.034,.034,16435324),p=new K(Math.cos(l)*c,u-.65,Math.sin(l)*c);f.position.copy(p).multiplyScalar(.5),f.position.y+=.65,f.scale.y=p.length()/.034,f.quaternion.setFromUnitVectors(new K(0,1,0),p.clone().normalize()),o(new _e(.12),[8388590,13020415,16763114][a%3],p.x,u,p.z).scale.y=1.65}}else if(t.startsWith("beacon")){const o=[10481663,16755928,5832676,16759396][Number(t.slice(-1))];for(let l=0;l<5;l++){const c=.66-l*.07;e(0,.13+.23*l,0,c,.23,c,l%2?4337745:15325103)}e(0,1.17,0,.68,.1,.68,16435324),e(0,1.42,0,.38,.4,.38,o,!0);for(const l of[-.23,.23])for(const c of[-.23,.23])e(l,1.42,c,.055,.4,.055,16435324);const a=new ue(new xn(.49,.42,6),new on({color:4337745}));a.position.y=1.82,i.add(a),e(0,2.08,0,.1,.15,.1,o,!0)}else if(t==="tank"){e(0,.27,0,1.12,.54,.59,4337745),e(0,.84,0,1.08,.61,.52,1674665,!0);for(const o of[.54,1.16])e(0,o,0,1.14,.06,.61,16435324);for(const o of[-.52,.52])e(o,.84,.27,.045,.61,.045,16435324);for(let o=0;o<3;o++){const a=o*.29-.26,l=.78+.13*Math.sin(o*3.8);e(a,l,.278,.18,.09,.025,16767879,!0),e(a-.11,l,.28,.062,.062,.026,16748169,!0).rotation.z=.78}}else if(t==="clock"){e(0,.7,0,.61,1.4,.47,8867659),e(0,.4,.24,.26,.52,.04,4337745),e(0,.46,.28,.022,.43,.02,16435324),e(0,.29,.28,.13,.13,.03,16435324).rotation.z=.78,e(0,1.43,0,.71,.11,.52,16435324);const o=new ue(new us(.246,24),new Re({color:16770493}));o.position.set(0,1.04,.25),i.add(o),e(0,1.11,.27,.033,.16,.02,4337745),e(.06,1.04,.27,.145,.033,.02,4337745)}else if(t==="bed")e(0,.22,0,1.04,.4,1.35,8867659),e(0,.49,0,1.08,.2,1.36,16773338),e(0,.64,.19,1.1,.15,.9,8094669),e(0,.65,-.46,.77,.18,.32,16767715),e(0,.52,-.68,1.12,.92,.09,16435324);else if(t==="desk"){e(0,.69,0,1.09,.12,.77,8867659);for(const o of[-.44,.44])for(const a of[-.3,.3])e(o,.35,a,.09,.7,.09,16435324);e(0,.76,0,.73,.025,.45,16768409),e(.17,.78,0,.27,.018,.28,5204372).rotation.y=.55}else if(t==="shelf"){e(0,.88,-.17,1.19,1.76,.13,4337745);for(const o of[-.61,.61])e(o,.88,0,.08,1.76,.41,8867659);for(let o=0;o<4;o++)if(e(0,.1+o*.53,0,1.32,.09,.42,16435324),o<3)for(let a=0;a<6;a++)e(-.47+.18*a,.34+o*.53,.05,.157,.33+a%3*.05,.28,[10016712,13260656,4351896][(o+a)%3])}else if(t==="seat"){e(0,.24,0,.69,.46,.62,4337745),e(0,.51,0,.7,.14,.62,16030632);for(let o=-2;o<=2;o++)e(.14*o,.77,-.29,.145,.66-.06*Math.abs(o),.16,16760753).rotation.z=-o*.095}else{e(0,.07,0,.42,.14,.42,8867659),e(0,.59,0,.08,1.16,.08,16435324);const o=new ue(new ke(.29,18,12),new Re({color:16770469}));if(t!=="light"){const l={winter:10678271,spring:16752076,summer:4386748,fall:16745545}[t];o.material.color.setHex(l);for(let c=0;c<6;c++)e(.27*Math.cos(c*1.047),1.22+.27*Math.sin(c*1.047),0,.124,.124,.11,l,!0).rotation.z=.78}o.position.y=1.22,i.add(o);const a=new ue(new Le(.36,.025,6,24),new Re({color:16435324}));a.position.y=1.22,a.rotation.x=1.1,i.add(a)}}function Hx(i,t,e,n){let s;function r(l,c){const u=l.intersectObjects(i.children,!0).find(x=>{var v;return(v=x.object.parent)==null?void 0:v.userData.handle});if(!u)return;const f=u.object.parent,[p,d]=f.userData.handle;s={group:f,row:p,i:d,inside:c,plane:new bn(new K(0,1,0),-u.point.y),offset:f.position.clone().sub(u.point),origin:f.position.clone()}}function o(l,c){if(!s)return;const u=l.ray.intersectPlane(s.plane,new K);if(!u)return;u.add(s.offset);const f=[u.x,u.z].map(p=>Math.round(p*100)/100);s.valid=Yr(c,s.row,s.i,f,s.inside),s.group.position.set(f[0],s.valid?0:.24,f[1]),s.to=f,t(s.valid?P("松开放置","Release to place"):P("此处放不下，松开撤回","No space here. Release to undo."))}function a(l){if(!s)return!1;const{row:c,i:u,group:f,inside:p,to:d,origin:x,valid:v}=s;return f.position.copy(x),s=null,!l&&v?(n(c,u),e(m=>{if(!Yr(m,c,u,d,p))return!1;const h=p<0?m.plots[c][u]:m.plots[0][p].room[u];return h?(h.pos=d,!0):!1},P("已移动","Moved"))):l||t(P("已放回原位","Returned to the original spot")),!0}return{start:r,move:o,finish:a,get active(){return!!s}}}function Vx({ui:i,note:t,world:e,make:n,orb:s,glow:r,dispose:o,ping:a,pets:l,routeWeek:c}){const u=i.querySelector("section"),f=document.createElement("output");f.id="supplies",i.querySelector("div").after(f);const p=document.createElement("div"),d=document.createElement("div");p.id="projects",d.id="workbench",u.prepend(p,d);const x=[P("建屋","Build"),P("花圃","Plant"),P("装饰","Decor"),P("奇遇","Tales")];let v=-1,m=0,h,_=!1,S=-1,M=-1,b=-1,y=!1;const g=()=>v>=0&&v<3||b>=0,E=new Pe;e.add(E);const I=P("收集梦境碎片、穿越星门或完成剧情，带回更多材料。","Collect fragments, cross gates or finish a dream for supplies."),w=P("无法保存，请检查浏览器存储空间。","Check your browser storage to save."),L=W=>t.textContent=W;try{h=An()}catch{_=!0,L(w)}const O=(W,J,ft,xt)=>{const Lt=document.createElement("button");return Lt.textContent=J,Lt.onclick=ft,xt&&(Lt.dataset.action=xt),W.append(Lt),Lt},A=x.map((W,J)=>O(p,W,()=>{v=v===J?-1:J,m=0,v>=0&&v<3&&(m=Math.max(0,h.plots[v].findIndex(ft=>!ft))),tt(),at()},"tab"+J));if(_)return p.hidden=!0,h={level:0},{update(){},target(){},tap(){},feast(){},inside:-1,radius:4.3};const G=document.createElement("button");G.id="starterTask",u.prepend(G);const k=tf(u,c,W=>{h=W,tt()}),U=u.querySelector(".weekBtn"),H=Ix(h);H&&L(H),G.onclick=()=>{const W=qr(h);W<0||(W===2&&(v=3,m=0),bt(J=>Ux(J,W),[P("松果屋建好了！","Your lodge is ready!"),P("窗台上多了一封信。","A letter appeared on the sill."),P("已领取 20 月币和 3 星砂！","Received 20 coins and 3 dust!")][W]))};const q=Hx(E,L,bt,(W,J)=>{v=W,m=J}),C=O(p,"",()=>{v=v===4?-1:4,tt(),at()},"expand"),Y=W=>{b=W,v=0,m=0,y=!1,tt(),at(),L(P("拖动家具摆放，点击选中","Drag furniture to place it. Tap to select."))};function ut(){b=-1,v=-1,y=!1,tt(),at(),L(P("返回小岛","Back on the island"))}const _t=W=>P(Is[W][1],Is[W][2]);function bt(W,J){const ft=Dn(W);if(!ft){L(ft===!1?w:I);return}h=ft,a(784),L(J),tt(),at()}function tt(){var Rt,St;q.finish(!0);const W=qr(h);if(U.hidden=W>=0||b>=0||v>=0,U.hidden||k(h),G.hidden=b>=0||v>=0||W<0,W>=0&&(G.textContent=Fx(W,h)),p.hidden=b>=0,i.classList.toggle("interior",b>=0),C.textContent=P("扩建","Grow"),f.textContent=af.map((rt,wt)=>["♧","◊","✧"][wt]+" "+P(...rt)+" "+h.bag[wt]).join("　"),A.forEach((rt,wt)=>rt.setAttribute("aria-pressed",String(wt===v))),A[3].textContent=x[3]+" "+h.events.length+"/3",d.replaceChildren(),d.hidden=v<0,u.classList.toggle("working",v>=0),v<0)return;const J=document.createElement("div");d.append(J);function ft(rt){m=(m+rt+xt)%xt,tt(),at()}const xt=b>=0?Pl.length:v===4?1:v===3?fo.length:h.plots[v].length;O(J,"‹",()=>ft(-1),"prev").ariaLabel=P("上一个","Previous");const Lt=document.createElement("strong");J.append(Lt),Lt.textContent=v===4?P("岛屿","Island")+" Lv."+(1+(h.level||0)):(b>=0?P("家具","Furniture"):x[v])+"　"+(m+1)+" / "+xt,O(J,"›",()=>ft(1),"next").ariaLabel=P("下一个","Next"),O(J,"×",()=>{if(b>=0)return ut();v=-1,tt(),at()},"close").ariaLabel=P("关闭","Close");const ct=document.createElement("small");if(d.append(ct),v===4){J.querySelectorAll("button").forEach((wt,B)=>wt.hidden=B<2);const rt=lf[h.level||0];ct.textContent=rt?P("增加一栋房屋、一块花圃和一件装饰的空间","Adds space for a home, a garden bed and a decoration."):P("已扩建到最大面积","Your island is fully expanded."),rt&&(O(d,P("扩建 · ","Expand · ")+Ii(rt),()=>bt(uf,P("新岸线升起了！","A new shoreline rises!")),"grow").disabled=rt.some((wt,B)=>wt>h.bag[B]));return}const Nt=()=>O(d,P("↻ 旋转","↻ Rotate"),()=>bt(rt=>{const wt=b>=0?rt.plots[0][b].room[m]:rt.plots[v][m];return wt?(wt.angle=((wt.angle||0)+1)%8,!0):!1},P("已旋转 45°","Rotated 45°")),"rotate");if(b>=0){const rt=h.plots[0][b],wt=(Rt=rt.room)==null?void 0:Rt[m];if(ct.textContent=_t(rt.id)+" · "+(wt?P(...kn[wt.id]):P("选择家具后拖动摆放","Choose a piece, then drag to place.")),wt)Nt(),O(d,P("收起","Remove"),()=>bt(B=>{const qt=B.plots[0][b].room[m];return qt?(kn[qt.id][3]&&sn(B,qt.id,1),B.plots[0][b].room[m]=null,!0):!1},P("已收起","Removed")),"remove");else for(const[B,qt]of Object.entries(kn))qt[3]&&!Ci(h,B)||O(d,P(...qt),()=>bt(Ht=>{var jt;const Xt=(jt=Ht.plots[0][b]).room??(jt.room=Array(Pl.length).fill(null)),At=ff(Ht,0,m,b,B);if(Xt[m]||!At)return!1;if(qt[3]){if(!Ci(Ht,B))return!1;sn(Ht,B,-1)}return Xt[m]={id:B,pos:At},!0},P("已摆放","Placed")),B);O(d,P("出门","Outside"),ut,"outside");return}if(v===3){const rt=h.events.find(qt=>qt.which===m),wt=fo[m],B=[P("建好房屋，等伙伴回家休息。","Build a home and wait for a resident to rest."),P("留一朵盛开的花，等伙伴来访。","Leave a flower in bloom for a visitor."),P("摆放装饰，等两位伙伴相聚。","Place a decoration and let two friends meet.")];ct.textContent=rt?rt.actors.map(Se).join(" × ")+" · "+P(wt[0],wt[1])+" — "+P(wt[2],wt[3])+" +"+Ii(wt[4]):"◇ "+B[m];return}const Et=h.plots[v][m];function Dt(rt,wt,B){return O(d,wt,()=>bt(qt=>Ko(qt,v,m,rt),B),rt)}if(Et)if(v===1){ct.id="growing";const rt=vi(Et);ct.textContent=_t(Et.id)+" · "+(rt?P("盛开","In bloom"):Math.ceil((Et.due-Date.now())/1e3)+" s")+(Et.tended?P(" · 伙伴照料 −15 秒"," · Tended −15 s"):"");const wt="+"+Ii(Et.id==="lily"?[0,3,1]:[2,1,1]);rt?Dt("harvest",P("收获 ","Harvest ")+wt,wt):Dt("water",Et.water?P("已浇水","Watered"):P("浇水 −30 秒","Water −30 s"),P("嫩芽舒展开了。","The leaves unfurl.")).disabled=!!Et.water}else{const rt=Ii(Is[Et.id][3]);if(ct.textContent=_t(Et.id)+" · "+P("拖动或点空地移动","Drag or tap empty ground"),Nt(),v===0&&O(d,P("进屋","Enter"),()=>Y(m),"enter"),(St=Et.room)!=null&&St.some(Boolean)){ct.textContent+=P(" · 拆除前请收起家具"," · Remove furniture before reclaiming");return}Dt("store",P("拆回材料 ","Reclaim ")+rt,"+"+rt)}else{ct.textContent=I;for(const[rt,[wt,,,B]]of Object.entries(Is)){if(wt!==v)continue;const qt=Dt(rt,_t(rt)+" · "+Ii(B),_t(rt)+" ✧ "+P("已放置","Placed"));qt.disabled=B.some((Ht,Xt)=>h.bag[Xt]<Ht)}}}function at(){var Nt;if(o(E),E.clear(),b>=0){const Et=h.plots[0][b],Dt=new Pe;E.add(Dt),Yc(Dt,Et.id==="cottage"?"room":"tower");for(const Rt of[-2,2])r(Dt,16758384,1.7,1.68,.74).position.set(Rt,1.68,-2.72);(Nt=Et.room)==null||Nt.forEach((Rt,St)=>{if(!Rt)return;const rt=new Pe;if(E.add(rt),rt.position.set(Rt.pos[0],0,Rt.pos[1]),rt.rotation.y=(Rt.angle||0)*Math.PI/4,rt.userData.handle=[0,St],Yc(rt,Rt.id),Rt.id==="light"&&r(rt,16764800,1.6,1.2,.76),St===m){const wt=new ue(new Le(kn[Rt.id][2],.025,6,32),new Re({color:7929855}));wt.rotation.x=Math.PI/2,wt.position.y=.065,rt.add(wt)}});return}let W,J=null;const ft=Et=>(Et.userData.plot=J,W?(Et.position.sub(W.position),W.add(Et)):E.add(Et),Et),xt=(...Et)=>ft(s(...Et)),Lt=(Et,Dt,Rt,St,rt,wt)=>ft(n(new De(St,St*1.15,rt,10),wt,Et,Dt,Rt)),ct=16763765;h.plots.forEach((Et,Dt)=>Et.forEach((Rt,St)=>{const[rt,wt]=Or(h,Dt,St);W=new Pe,E.add(W),W.position.set(rt,0,wt),W.rotation.y=((Rt==null?void 0:Rt.angle)||0)*Math.PI/4,Rt&&(W.userData.handle=[Dt,St]),J=[Dt,St];const B=h.plots[Dt][St],qt=Dt===v&&St===m;if((qt||!B&&v===Dt)&&(ft(n(new Le([.87,.53,.52][Dt],qt?.045:.015,5,32),qt?8454143:ct,rt,.09,wt,!0)).rotation.x=Math.PI/2),!!B)if(Dt===0){const Ht=B.id==="observatory",Xt=Ht?1.82:1.16;Lt(rt,Xt/2,wt,.64,Xt,Ht?5334686:11693157);for(const jt of[.1,Xt])Lt(rt,jt,wt,.71,.085,ct);if(Ht)xt(.71,3575219,rt,Xt,wt).scale.y=1.03,ft(n(new Le(.53,.035,6,28),ct,rt,Xt+.69,wt,!0)).rotation.z=.5;else for(let jt=0;jt<3;jt++)ft(n(new xn(1-.2*jt,.86,10),[4732788,8474777,13137308][jt],rt,Xt+.39+jt*.33,wt));xt(.095,ct,rt,Xt+1.51,wt,!0);const At=xt(.3,ct,rt,.38,wt+.62,!0);At.scale.set(.8,1.55,.4),r(At,ct,1.9,0,.8);for(const jt of[-.46,.46])xt(.11,ct,rt+jt,Xt-.29,wt+.46,!0)}else if(Dt===1){Lt(rt,.08,wt,.44,.17,9918068);const Ht=vi(B),Xt=B.id==="lily",At=Ht?.77:B.water?.52:.33;Lt(rt,At/2,wt,.04,At,6344864);for(const Zt of[-1,1])xt(.19,5952660,rt+Zt*.15,.28,wt).scale.set(1,.4,.52);const jt=Xt?16756191:8584683;if(Ht)for(let Zt=0;Zt<6;Zt++){const N=Zt*Math.PI/3,T=xt(.138,jt,rt+Math.cos(N)*.21,At+Math.sin(N)*.19,wt,!0);T.scale.set(Xt?1.45:1,Xt?.72:1.55,.8),T.rotation.z=N}const Vt=xt(.14,Ht?ct:jt,rt,At,wt+.06,!0);Ht&&r(Vt,jt,1.7,0,.8)}else{const Ht=B.id==="crystal";if(Lt(rt,.54,wt,.045,1.08,ct),xt(.08,16764531,rt,.64,wt+.16,!0).scale.set(.6,1.25,1.65),B.id==="chime"){Lt(rt,1.16,wt,.39,.09,ct);for(let At=-1;At<=1;At++)Lt(rt+At*.23,.85,wt,.034,.65-.17*Math.abs(At),8519679)}else{const At=Ht?7728895:ct,jt=ft(n(Ht?new _e(.37):new ke(.253,12,8),At,rt,1.13,wt,!0));jt.scale.y=1.37,r(jt,At,2.25,0,.94)}}})),W=null,J=null;for(const Et of h.events)if(Et.which===2&&(ft(n(new Le(.72,.032,6,40),ct,0,1.19,0,!0)).rotation.x=1.2),Et.which===1)for(let Dt=0;Dt<9;Dt++)xt(.044,16449400,Math.sin(Dt*2.4)*1.94,.6+.54*Math.sin(Dt),1.6+.5*Math.cos(Dt),!0);M=h.plots[1].map(Et=>+vi(Et)).join("")}tt(),at();const Mt=performance.now();function $(W){var Lt;const J=W.intersectObjects(E.children,!0).find(ct=>{var Nt;return((Nt=ct.object.parent)==null?void 0:Nt.userData.handle)||ct.object.userData.plot});if(!J){if(!g()||!(b>=0?(Lt=h.plots[0][b].room)==null?void 0:Lt[m]:h.plots[v][m]))return;const Nt=W.ray.intersectPlane(new bn(new K(0,1,0),0),new K);if(!Nt)return;const Et=[Nt.x,Nt.z];if(!Yr(h,v,m,Et,b)){L(P("这里没有足够的空间","Not enough space here"));return}bt(Dt=>{var St;const Rt=b>=0?(St=Dt.plots[0][b].room)==null?void 0:St[m]:Dt.plots[v][m];return!Rt||!Yr(Dt,v,m,Et,b)?!1:(Rt.pos=Et,!0)},P("已移动","Moved"));return}const[ft,xt]=J.object.parent.userData.handle||J.object.userData.plot;if(y&&ft===0)return Y(xt);y=!1,v=ft,m=xt,tt(),at()}function st(){const W=new Date().toDateString();if(!h.plots[0].some(Boolean)||h.daily===W||!l().length)return;const J=l()[0].name,ft=Dn(xt=>xt.daily===W||!xt.plots[0].some(Boolean)?!1:(xt.daily=W,xt.bag[1]++,xt.bag[2]++,!0));ft?(h=ft,tt(),L(Se(J)+P("分享星果，送来今日礼物 · 月露 +1 · 星砂 +1"," shared star fruit. Daily gift · Dew +1 · Dust +1"))):ft===!1&&L(w)}function Z(W,J){const ft=Math.floor(Math.max(0,W-Mt)/6e3)%4;if(ft===3)return;const xt=h.plots[ft],Lt=xt.flatMap((Rt,St)=>Rt?[St]:[]);if(!Lt.length)return;const ct=Lt[(ft===2?Math.floor(J/2):J)%Lt.length],[Nt,Et]=Or(h,ft,ct),Dt=(xt[ct].angle||0)*Math.PI/4;return ft===0?[Nt+Math.sin(Dt)*1.1+(J%2?1:-1)*.42,.6,Et+Math.cos(Dt)*1.1]:[Nt+(J%2?1:-1)*(.47+.2*Math.floor(J/2)),ft===0?.62:1.3,Et+(ft===0?1.03:.35)]}function dt(W,J){if(q.active||b>=0)return;const ft=Math.floor(W/1e3);if(ft===S)return;S=ft;const xt=Math.max(0,W-Mt),Lt=l().map(Dt=>Dt.name),ct=Math.floor(xt/6e3)%4;if(!J&&Lt.length&&xt%6e3>1900&&ct<3){const Dt=h.plots[1].findIndex(Rt=>Rt&&!Rt.tended&&!vi(Rt));if(ct===1&&Dt>=0&&bt(Rt=>Ko(Rt,1,Dt,"tend"),Se(Lt[0])+P("帮花圃浇了水。"," watered the garden.")),!(ct===0&&xt<24e3&&qr(h)===1)&&!h.events.some(Rt=>Rt.which===ct)&&h.plots[ct].some(Rt=>Rt&&(ct!==1||vi(Rt)))&&(ct!==2||Lt.length>=2)){const Rt=fo[ct];bt(St=>Jc(St,ct,Lt),"✧ "+P(Rt[0],Rt[1])+" · "+P(Rt[2],Rt[3])+" +"+Ii(Rt[4]))}}M!==h.plots[1].map(Dt=>+vi(Dt)).join("")&&(at(),tt());const Nt=d.querySelector("#growing"),Et=h.plots[1][m];Nt&&Et&&!vi(Et)&&(Nt.textContent=Nt.textContent.replace(/\d+ s/,Math.ceil((Et.due-Date.now())/1e3)+" s"))}return{target:Z,update:dt,tap:$,feast:st,drag:q,move(W){q.move(W,h)},refresh(W){h=W,tt()},get editing(){return g()},get inside(){return b},get walking(){return y},get radius(){return cf(h)},get plots(){return h.plots},get cabin(){return h.plots[0][b]},walk(){y=!y,v=-1,tt(),at()},blocked(W,J){return h.plots[0].some((ft,xt)=>{if(!ft)return!1;const[Lt,ct]=Or(h,0,xt);return Math.hypot(W-Lt,J-ct)<.88})}}}function Wx(i,t,e,n,s,r,o,a,l,c,u){const f=new tr,p=new nn(42,1,.1,80);f.background=new ne(1381440),f.fog=new gs(3154003,.036),f.add(new nr(16772863,8939770,2));const d=new hs(16772016,2.3);d.position.set(-4,7,4),f.add(d);const x=(Z,dt,W,J,ft,xt=!1)=>{const Lt=new ue(Z,xt?new Re({color:dt}):new on({color:dt}));return Lt.position.set(W,J,ft),f.add(Lt),Lt},v=(Z,dt,W)=>x(new De(Z,Z*.92,.22,64),W,0,dt,0),m=(Z,dt,W,J,ft,xt)=>x(new ke(Z,20,12),dt,W,J,ft,xt),h=16766615;v(4.4,-.32,5720451),v(4.3,-.15,3372407);for(const Z of[1.05,4.29])x(new Le(Z,.035,6,80),h,0,.01,0,!0).rotation.x=Math.PI/2;const _=[f.children[2],f.children[3],f.children[5]];v(1,.01,3775424);const S=m(1.12,16770748,0,3,-5,!0);e(S,h,7,0,.88);for(const Z of[1.45,1.58])x(new Le(Z,.014,6,80),h,0,3,-5,!0);for(const Z of f.children.slice(f.children.indexOf(S)))Z.userData.celestial=!0;const M=n(f,950,9,8,16769195,.08);for(let Z=0;Z<13;Z++){const dt=Z*.31-.3,W=Math.cos(dt)*3.82,J=-Math.sin(dt)*3.82,ft=.6+Z*7%5*.19;x(new De(.045,.11,ft),7753847,W,ft/2,J),m(.55,Z%2?9788065:3438978,W,ft,J).scale.y=1.3,m(.34,14323112,W-.28,ft+.32,J+.15)}const b=f.children.slice(f.children.indexOf(M)+1),y=m(.15,16756067,0,.65,0,!0);e(y,h,1.7,0,.95);for(let Z=0;Z<8;Z++){const dt=Z*Math.PI/4,W=m(.15,16754887,.38*Math.sin(dt),.29,.38*Math.cos(dt));W.scale.set(.85,.45,1.85),W.rotation.order="YXZ",W.rotation.y=dt,W.rotation.x=-.28}const g=new ls(new _e(.065),new Re,160);f.add(g);for(let Z=0;Z<g.count;Z++){const dt=3.15+.88*Math.abs(Math.sin(Z*7));g.setMatrixAt(Z,new ve().makeTranslation(dt*Math.cos(Z*2.4),.1+.09*Math.sin(Z),dt*Math.sin(Z*2.4))),g.setColorAt(Z,new ne([16756703,16769689,9108462][Z%3]))}const E=f.children.slice(2);_.push(g);const I=document.createElement("div");I.id="haven",I.innerHTML='<h2>✧　月湾家园　✧</h2><div></div><section style="position:static;transform:none"><p aria-live="polite"></p><button>召集</button><button>星契组队</button><button>下一组</button><button>回馆</button></section>',i.append(I);const[w,L,O,A]=I.querySelectorAll("button"),G=I.querySelector("p"),k=ss(),U=js(k),H=[...new Set([...U,...Object.keys(k.friends).filter(Z=>ln(Z,k).unlocked)])];let q=0,C=[],Y=0;const ut=Z=>Z.traverse(dt=>{var W,J;dt.isInstancedMesh&&dt.dispose(),(W=dt.geometry)==null||W.dispose(),(J=dt.material)==null||J.dispose()});function _t(){for(const dt of C)f.remove(dt),ut(dt);C=H.slice(q,q+6).map(dt=>{const W=ps(dt,f,null,e,ln(dt,k));return W.name=dt,W.scale.setScalar(2.3),W});const Z=Zo(U,k);I.querySelector("div").textContent=H.length+" 位居民　"+(Z?U.join(" × ")+" · "+Z.rank:"轻触星灵，听听它的心事"),G.textContent=C.length?C.map(dt=>dt.name).join("　"):"在两场梦里结识同一位伙伴，积累 5 ♥ 后入住",O.hidden=H.length<=6,w.hidden=!C.length,Br(I)}_t();const bt=Vx({ui:I,note:G,world:f,make:x,orb:m,glow:e,dispose:ut,ping:r,pets:()=>C,routeWeek:u}),tt=Gx({world:f,cam:p,ui:I,room:i,keys:a,joy:l,reset:c,garden:bt,sun:d,stars:M,still:s,terrain:E,rim:_,woods:b,moon:S,make:x,note:G}),at=kx({ui:I,garden:bt,world:f,names:H,ping:r,reset:c,still:s,note:G});O.onclick=()=>{q=q+6>=H.length?0:q+6,_t()},w.onclick=()=>{Y=performance.now()+6500,r(784),G.textContent=C.map(Z=>Z.name).join("、")+"围在月泉边分享星果。",Br(G),bt.feast()},L.onclick=()=>{o(),hf()},A.onclick=o;const Mt=new _l,$=new K;function st(Z){return Mt.setFromCamera(new Gt(Z.clientX/innerWidth*2-1,1-Z.clientY/innerHeight*2),p),Mt}return{start(Z){var dt;bt.walking||(dt=bt.drag)==null||dt.start(st(Z),bt.inside)},move(Z,dt,W,J){var ft;bt.walking?tt.look(dt,W):J>=6&&((ft=bt.move)==null||ft.call(bt,st(Z)))},finish(Z){var dt;(dt=bt.drag)==null||dt.finish(Z)},tap(Z){if(Mt.setFromCamera(new Gt(Z.clientX/innerWidth*2-1,1-Z.clientY/innerHeight*2),p),bt.editing&&bt.inside<0)return bt.tap(Mt);const dt=Mt.intersectObjects(C,!0)[0];if(!dt)return at.tap(Mt)||bt.tap(Mt);let W=dt.object;for(;W.parent!==f;)W=W.parent;W.userData.happy=performance.now()+2e3,r(660);const J=C.find(xt=>xt!==W),ft=J&&Zo([W.name,J.name],k);G.textContent=ft!=null&&ft.count?W.name+"「和"+J.name+"一起走过 "+ft.count+" 场梦了。下次去"+ft.site+"吧！」":W.name+"「"+ln(W.name,k).voice+"」",Br(G),(bt.inside>=0||bt.walking)&&(G.textContent=Se(W.name)+" · "+tt.activity(C.indexOf(W),performance.now())),J&&(J.userData.happy=performance.now()+1500)},frame(Z){at.update(),at.active||bt.update(Z,Z<Y),tt.frame(Z);const dt=s?0:Z*.001;y.position.y=.64+.08*Math.sin(dt*2),y.scale.setScalar(Z<Y?1.8:1),M.rotation.y=dt*.035,C.forEach((W,J)=>{const ft=Z<Y&&bt.inside<0,xt=Z<W.userData.happy,Lt=J*6.283/C.length+1.57+dt*.36,ct=(dt+J*.28)%24,Nt=ct>18&&!ft,Et=ct>11&&!Nt&&!ft,Dt=Nt?(J%2?2:-2)+(Math.floor(J/2)-1)*.55:Et?J%2?.57:-.57:Math.sin(Lt)*(ft?1.28:2.32),Rt=Nt?-.72+Math.floor(J/2)*.44:Et?1.7-Math.floor(J/2)*1.48:Math.cos(Lt)*(ft?1.28:2),St=(Nt?.42:1.02)+(xt?.65:0)+Math.sin(dt*(Et?6:2)+J)*.12,rt=!ft&&(at.target(W.name,Z)||tt.routine(J,Z)||bt.target(Z,J));W.scale.setScalar(bt.inside>=0?1.57:2.3),rt&&bt.inside>=0&&(rt[0]=as.clamp(rt[0],-2.6,2.6),rt[2]=as.clamp(rt[2],-2.6,2.6)),W.position.lerp(rt?$.set(rt[0],rt[1]+(xt?.65:0)+Math.sin(dt*2)*.08,rt[2]):$.set(Dt,St,Rt),s||!W.userData.ready?1:.055),W.userData.ready=!0,W.rotation.y=Et||ft?-Math.sign(Dt)*1.12:Math.sin(Lt)*.36,rt&&(W.rotation.y=J%2?-1:1),W.rotation.z=(rt?rt[1]<1:Nt)?1.02:Math.sin(dt*3+J)*.13}),t.render(f,p)},dispose(){at.dispose(),tt.dispose(),ut(f),I.remove()}}}function Xx(i,t,e,n){const s=document.createElement("div");s.id="quest",s.innerHTML='<div class="chapter"></div><button id="journey"></button><div id="choice" hidden><button>Keep</button><button>Release</button></div><div id="reply" role="status"></div>',i.append(s);const[r,o,a,l]=s.children,c=document.createElement("div");c.id="seal";const u=document.createElement("div");c.append(u);for(const m of t.symbols){const h=document.createElement("button");h.textContent=m,h.onclick=()=>{t.rune(m,e),v()},c.append(h)}const f=document.createElement("button");f.id="cast",f.onclick=()=>{n(),t.cast(e),v()},l.before(c,f);const p=(m,h)=>{h=Se(h),m.textContent!==h&&(m.textContent=h)},d=document.createElement("div");d.id="conversation",d.setAttribute("role","dialog"),i.append(d),d.hidden=!0;let x=null;const v=()=>{var S,M,b;const m=t.talk.current;if(m!==x&&(x=m,d.hidden=!m,i.classList.toggle("talking",!!m),d.replaceChildren(),m)){n(),t.stop();const y=document.createElement("strong"),g=document.createElement("p");y.textContent="✧　"+m.name+(m.rank?"　"+m.rank:""),g.textContent=m.line,d.append(y,g),m.options.forEach(([E],I)=>{const w=document.createElement("button");w.textContent=E,w.onclick=()=>{t.talk.current===m&&(e(620+I*100),t.talk.choose(I),v())},d.append(w)}),Br(d),d.scrollTop=0,d.querySelector("button").focus({preventScroll:!0})}if(m)return;const h=t.step;p(r,"✧ "+t.title+"　"+Math.min(t.index+1,t.steps.length)+" / "+t.steps.length);const _=t.talk.partner;if(f.hidden=!_||!h||t.nearby&&!t.locked||!t.locked&&t.guide,f.hidden||p(f,t.talk.pair?"♢ "+t.talk.pair.names.join(" × ")+" · "+(t.talk.pair.count>=3?"三术合一":t.talk.pair.name):"✧ "+t.talk.visitor+" · "+(t.locked?((S=_.form)==null?void 0:S.id)==="moon"?"月读解印":"点亮一纹":((M=_.form)==null?void 0:M.id)==="wind"?"乘风追踪":((b=_.form)==null?void 0:b.id)==="bloom"?"花域寻踪":"星术引路")),c.hidden=!t.locked,t.locked&&p(u,"Tap in order　"+t.code.map((y,g)=>g<t.progress?"✓":y).join("  ")),o.hidden=!h||t.locked,a.hidden=!!h||!!t.answer,h){const y=h.prompt;p(o,t.nearby?"✦ "+y+" · Act":t.guide?"Stop · "+y:"Go to "+h.label+"　"+t.distance),o.classList.toggle("ready",t.nearby)}p(l,t.message||(!h&&!t.answer?"Where should the starlight go?":"")),s.hidden=!!t.answer&&!t.message};return o.onclick=()=>{n(),t.act(e),v()},a.children[0].onclick=()=>{t.finish("keep",e),v()},a.children[1].onclick=()=>{t.finish("release",e),v()},{update:v,activate:()=>{o.hidden||o.click()}}}const qx=/小魔女|魔法师|巫师|女巫|星术师|王子|公主|女王|国王|小精灵|精灵|旅人|探险家|水手|妈妈|爸爸|奶奶|爷爷|朋友|同学|姐姐|妹妹|哥哥|弟弟|陌生人|小女孩|小男孩|老师|外婆|外公|伙伴|小孩|孩子/g,Yx=/[黑白橙橘金灰]?(?:色的?|小)?(?:狐狸|猫咪|猫(?!头鹰)|狗狗|狗|兔子|兔)/g,Kx=/猫头鹰|夜枭|白鹿|小鹿|梅花鹿|鹿|鲸鱼|鲸|海豚/g,Zx=/跳舞|起舞|旋转|挥手|招手|奔跑|跑步|追赶|追逐|逃跑|跳跃|蹦跳|跳起来|鞠躬|低头|哭泣|哭了|睡着|睡觉|打盹|躲藏|带路|跟随|点头|唱歌|飞翔|飞舞|飞行|飞起来/g,Jx=/(?:没有|并没有|并未|并不|不会|没|别|不再|从未|不是|不想|不敢|无法|不能|不)(?:一只|一个|在|再|任何|看到|看见|正在|了|地)*$/,Wa=i=>{var t;return((t=i.match(/猫头鹰|狐狸|猫|狗|兔|鹿|鲸|海豚/))==null?void 0:t[0])||i};function $x(i){var v,m;const t=i.replace(/(?:没有|没|并无|不存在|未曾)(?:看见|看到|遇到|遇见|出现)?(?:一只|一个|任何|了)?(?:猫头鹰|白鹿|小鹿|鹿|白狐狸|狐狸|小猫|猫|狗|兔子|鲸鱼|灯塔|城堡|木屋|神社|下雨|下雪|妈妈|爸爸|妹妹|哥哥)/g,""),e=[...new Set(t.match(qx)||[])].slice(0,4),n=[...new Set(t.match(Yx)||[])].slice(0,3),s=[...e,...n,...t.match(Kx)||[]].sort((h,_)=>_.length-h.length),r=new RegExp([...s,"我们","我","她","他","它"].join("|"),"g"),o=new Map;let a=[],l,c;for(const h of t.split(/[，。！？、；,!?\n]|然后|接着|后来|最后|随后/)){const _=[...h.matchAll(r),...h.matchAll(Zx)].sort((M,b)=>M.index-b.index);let S=-1;for(const M of _){const b=M[0],y=h.slice(0,M.index);if(!Jx.test(y))if(s.includes(b)||/^(我|我们|他|她|它)$/.test(b)){let g=b;if(b==="它"&&(g=c),(b==="他"||b==="她")&&(g=l),e.includes(g)?l=g:s.includes(g)&&(c=g),b==="我们"){a=e;continue}if(!g)continue;a=S>=0&&/^(和|与|跟|还有)$/.test(h.slice(S,M.index))?[...a,g]:[g],S=M.index+b.length}else for(const g of a){if(g==="我")continue;const E=Wa(g);o.has(E)||o.set(E,[]),o.get(E).push(b)}}}const u=/丢失|遗失|弄丢|丢了|找不到|寻找|找回|搜寻|藏着|藏起/.test(t),f=/迷路|受伤|走散|被困|害怕|哭泣|救出|救了|救下/.test(t),p=(v=t.match(/钥匙|项链|花束|戒指|贝壳|羽毛|信封|[一封]信(?!号)|宝石|星星|月亮|灯笼|提灯|愿灯|水晶|铃铛|蝴蝶|花瓣/))==null?void 0:v[0],d=p!=null&&p.endsWith("信")?"信笺":p||(f?"暖光":"星砂"),x=(m=t.match(/(?:交给|还给|送给|递给|送到|给了)(?:了)?([^，。！？]{1,12})/))==null?void 0:m[1];return{text:t,people:e,animals:n,actions:o,action:h=>{var _;return((_=o.get(Wa(h)))==null?void 0:_.join(" "))||""},lost:u,rescue:f,item:d,gift:p,recipient:x}}const qo={星角鹿:/白鹿|小鹿|鹿/,月光猫头鹰:/猫头鹰|夜枭/,星鲸:/鲸鱼|鲸|海豚|鱼/,朱砂鸟居:/神社|鸟居|古寺|寺庙|樱花/,引航灯塔:/灯塔|海岸|海边|海岛|航海/,松林小屋:/木屋|雪夜|雪村|小屋|山村|风车/,星塔:/城堡|宫殿|塔楼|城市|小镇/,愿灯:/提灯|灯笼|愿灯|一盏/,星瓶:/星瓶|花瓶|魔法瓶/};function Qx(i,t,e){var v,m;const{text:n,item:s,lost:r,rescue:o,recipient:a}=i,l=[],c=[],u=new Set;for(const h of t){const{name:_}=h;if(u.has(_))continue;u.add(_);const S=n.search(qo[_]||_);if(S<0)continue;const M=/鸟居|灯塔|小屋|星塔|愿灯|星瓶/.test(_),b=_==="松林小屋"?((v=n.match(/小屋|木屋|风车/))==null?void 0:v[0])||"木屋":_==="引航灯塔"?"灯塔":_==="朱砂鸟居"?n.includes("神社")?"神社":"鸟居":qo[_]?n.match(qo[_])[0]:_,y=i.action(_),g=M?/灯|塔/.test(_)?"点亮":b==="风车"?"转动":/小屋/.test(_)?"敲门":"唤醒":o?"安抚":/睡/.test(y)?"轻唤":/跳舞|起舞/.test(y)?"共舞":/挥手|招手/.test(y)?"挥手":"结伴",E={at:S,target:h,label:b,verb:g,kind:M?"place":"meet"};(M?c:l).push(E)}l.sort((h,_)=>h.at-_.at),c.sort((h,_)=>h.at-_.at);const f=a&&l.find(h=>a.includes(h.label)||a.includes(Wa(h.label))),p=l.filter(h=>h!==f).slice(0,2),d={kind:"collect",label:s,verb:r?"找回":"拾取",at:i.gift?n.indexOf(i.gift):1/0};if(p.push(d),c.length&&p.push(...c.slice(0,2)),p.sort((h,_)=>h.at-_.at),o&&c.length&&l.length&&!f){const h=c[c.length-1],_=p.indexOf(h);_>=0&&p.splice(_,1),p.push({...h,verb:"护送至"})}f?p.push({...f,kind:"give",verb:"交给"}):r&&l.length&&!o&&p.push({...l[0],kind:"give",verb:"归还"}),(p.length===1||s==="钥匙"||e||/穿过|追逐|带路|跟着|逃离/.test(n))&&p.splice(p.at(-1).kind==="give"?p.length-1:p.length,0,{kind:"cross",label:e?"云上星环":"回声之门",verb:s==="钥匙"?"解锁":"穿过"});const x=f?s+"的归途":o?"迷途相遇":r?"失落的"+s:e?"逐风之旅":c.length?c[0].label+"之约":l.length?l[0].label+"的邀请":"拾光之旅";for(const h of p){const{verb:_,label:S}=h;h.prompt={归还:"把"+s+"还给"+S,共舞:"与"+S+"共舞",结伴:"邀请"+S+"同行",挥手:"向"+S+"挥手",敲门:"敲响"+S+"的门",护送至:"护送"+((m=l[0])==null?void 0:m.label)+"到"+S}[_]||_+S}return{title:x,steps:p}}function jx(i,t,e){var H,q;const{text:n,item:s}=t,o=((H=e.find(C=>C.kind==="place"))==null?void 0:H.label)||(/海|鲸/.test(n)?"潮汐深处":/森林|树/.test(n)?"林间":"夜空"),[a,l,c]=/雪|冬/.test(n)?["雪中火种","积雪下面，有一团火一直没有熄灭。","❄"]:/海|船|鲸/.test(n)?["潮汐贝壳","退潮的时候，有只贝壳叫了你的名字。","≈"]:/花|神社|鹿/.test(n)?["月下花种","有一颗种子只在月光下发芽。","❀"]:["迷途星核","有颗星星一直找不到回家的路。","✦"],u=((q=e.find(C=>C.kind==="meet"||C.kind==="give"))==null?void 0:q.label)||"守梦人";function f(C){return/狐/.test(C)?"嘘，听听我尾巴上的铃声。":/鹿/.test(C)?"我角上的光，能照见藏起来的路。":/猫头鹰/.test(C)?"咕，我在树梢看见了另一条路。":/猫/.test(C)?"喵，月亮把秘密藏在了爪印里。":/狗/.test(C)?"汪！我闻到一条熟悉的小路。":/兔/.test(C)?"我的耳朵听见了地下的回声。":/鲸/.test(C)?"跟着我的歌声，别怕深水。":/奶奶|外婆|妈妈/.test(C)?"慢些走，我还记得你小时候的愿望。":/妹妹|弟弟/.test(C)?"你终于来了！我想给你看个秘密。":"我在"+o+"等你很久了。"}const p=t.rescue?"我一路走到这里，却找不到回去的路。":t.lost?"我知道"+s+"掉在哪里了。":/伤心|难过|孤独|哭/.test(n)?"你不用一个人走完这段路。":"你也听见那阵回声了吗？",d=e.find(C=>["meet","give"].includes(C.kind))||e[0],x=[],v=new Set,m=df(i),h=m?Zo(js()):null,_=e.filter(C=>C.kind==="meet"||C.kind==="give").map(C=>C.label).find(C=>{var Y;return(Y=ho(i,C))==null?void 0:Y.memories.some(ut=>ut.id!==i.id)}),S=m||_,M=S&&ho(i,S),b=M==null?void 0:M.memories.find(C=>C.id!==i.id),y=m?M??ln(m):null,g=y==null?void 0:y.form,E=m&&b;function I(C,Y){const ut=ho(i,C);return ut?ut.line+" "+Y:Y}let w="direct",L=null;function O(C,Y,ut){const _t=ln(C);L={name:C,line:Y,options:ut,rank:i.id==="SKY"||C==="守梦人"?"":_t.rank+" ♥ "+_t.score}}function A(C,Y){const ut=C.label;if(C===d)O(u,I(u,f(u)+p),[["一起继续走",Y],["问起另一条路",()=>{O(u,l+" 如果绕道去找它，你愿意吗？",[["去找"+a,()=>{w="detour",e.splice(e.indexOf(C)+1,0,{kind:"secret",label:a,verb:"探查",prompt:"探查"+a}),Y()}],["先完成约定",Y]])}]]),b&&L.options.push([E?"✦ 与"+S+"缔结星契":"✧ 追寻"+S+"的旧梦",()=>{O(S,M.line+" 那场梦留下了一盏灯。我们把它带来吧。",[["接起两场梦",()=>{w=E?"pact":"memory",e.splice(e.indexOf(C)+1,0,{kind:"beacon",label:"旧梦之灯",prompt:"唤回《"+b.title+"》",memory:!0}),Y()}],["留在此刻",Y]])}]),g&&L.options.push(["✦ "+S+" · "+g.site,()=>{e.splice(e.indexOf(C)+1,0,{kind:"beacon",trial:!0,label:g.site,prompt:"与"+S+"探查"+g.site}),Y()}]),h!=null&&h.count&&L.options.push(["♢ 双人秘境 · "+h.site,()=>{e.splice(e.indexOf(C)+1,0,{kind:"beacon",duo:!0,label:h.site,prompt:h.action}),Y()}]);else if(C.duo)O(m,h.line,[["听听"+h.names[1]+"的想法",()=>O(h.names[1],h.reply,[[h.action,()=>{w="duet",Y()}],["留待下次",Y]])]]);else if(C.trial){const _t=()=>O(S,y.voice+" 《"+b.title+"》的光落在这里。"+g.story,[[g.answers[0],()=>{w="trial",Y()}],[g.answers[1],()=>O(S,"光慢慢暗了下去。要不要再试一次？",[["再试一次",_t],["让它安睡",Y]])]]);_t()}else if(C.memory)O(S,(b.gift?"你送的"+b.gift:"那束星光")+"还在。要把它带到下一场梦吗？",[["一起守护它",Y],["把光送回过去",()=>{w=E?"homecoming":"echo",Y()}]]);else if(C.kind==="secret")O(u,"它在你手心里发亮。你想把这点光留给谁？",[["送给"+u,()=>{w="bond",Fs(i,u,"gift",a),Y()}],["让它照亮"+o,()=>{w="beacon",e.splice(e.indexOf(C)+1,0,{kind:"beacon",label:"许愿台",prompt:"在许愿台点灯"}),Y()}]]);else if(C.kind==="meet"||C.kind==="give"){const _t=C.kind==="give";O(ut,_t?"这是给我的"+s+"吗？我还以为再也见不到它了。":f(ut)+"要我陪你走一段吗？",[[_t?"把它交给你":"请跟我来",Y],["说起"+u,()=>O(ut,(w==="bond"?"我认得那束光。":"原来你们遇见了。")+"我会在这里留一盏灯。",[["点亮约定之灯",()=>{e.splice(e.indexOf(C)+1,0,{kind:"beacon",label:"约定之灯",prompt:"点亮约定之灯"}),Y()}]])]])}else Y()}function G(C,Y){L||O(C,I(C,f(C)),[["下一步去哪儿？",()=>O(C,Y?"去找"+Y.label+"吧。青色星芒会指路。":"你的故事已经走到尽头，下次也许会不同。",[["谢谢你",()=>{}]])],["晚点见",()=>{}]])}function k(C){const Y=L==null?void 0:L.options[C];if(!Y)return;const ut=mf(L.name);Fs(i,ut,"choice",Y[0]),L.main&&v.add(ut),L.main&&x.push(L.name+" · "+Y[0]),L=null,Y[1]()}function U(C){if(w==="duet")return{named:h.ends[C?0:1],ending:h.names.join("和")+"在"+h.site+"一同"+h.action+"。"+(C?"你把这段回忆带回了伙伴家园。":"它化作星光，为后来的人指路。"),choices:x.slice()};if(w==="trial")return{named:(y.master?"星耀 · ":"")+g.ending[C?0:1],ending:S+"与你唤醒了"+g.site+"。"+g.result[C?0:1]+(y.master?" 从此，两场梦之间多了一扇只有你们能打开的星门。":""),choices:x.slice()};if(b&&["memory","pact","homecoming","echo"].includes(w))return{named:{memory:["昨日来信","隔梦相望"],echo:["回声邮局","逆流的星"],pact:["双梦守望者","并翼星河"],homecoming:["归途灯塔","穿梦信使"]}[w][C?0:1],ending:S+(["homecoming","echo"].includes(w)?"把灯送回了《"+b.title+"》。":"把《"+b.title+"》的灯带到了这里。")+(C?"两场梦在瓶中相连。":"天上多了一道星桥。"),choices:x.slice(),source:b.id};const Y=w==="bond"?C?"掌心的约定":"两颗同行星":w==="beacon"?C?"不灭的灯":"星河归途":C?"瓶底留光":"夜空来信",ut=w==="bond"?u+"收下了"+a+"，"+(C?"把一半光藏进了你的口袋。":"你们的影子化作并肩的双星。"):w==="beacon"?o+(C?"从此有了一盏永不熄灭的灯。":"亮起了一条通向银河的小路。"):u+(C?"在瓶底留下一枚印记。":"抬头看着光点飞回星空。");return{named:Y,ending:ut,choices:x.slice()}}return{visitor:m,pair:h,partner:y,complete(C){var ut;const Y=[];if(m&&v.add(m),h){v.add(h.names[1]);const _t=pf(h,i);Y.push(_t?"双人同行 "+_t+" 场 · "+h.site:"小队羁绊未保存")}for(const _t of v){if(_t==="守梦人"||i.id==="SKY")continue;if(!Fs(i,_t,"finish",C.named)){Y.push("羁绊未保存");continue}const bt=ln(_t);Y.push(_t+" ♥ "+bt.score+(bt.unlocked?_t===m||_t===(h==null?void 0:h.names[1])?" · "+bt.stage+(((ut=bt.form)==null?void 0:ut.name)||""):" · 可邀请同行":""))}return Y.join("　")},get current(){return L},get branch(){return w},sign:c,begin(C,Y){A(C,Y),L&&C!==d&&["give","meet"].includes(C.kind)&&(L.line=I(L.name,L.line)),L&&(L.main=!0)},chat:G,choose(C){const Y=L==null?void 0:L.main;k(C),Y&&L&&(L.main=!0)},ending:U}}const Ds=Math.PI*2;function t_({d:i,story:t,art:e,scene:n,group:s,put:r,shape:o,glow:a,sparks:l,heights:c,flying:u,gold:f,white:p,burst:d}){const{title:x,steps:v}=Qx(t,e.targets,u),m=jx(i,t,v),h=m.visitor?ps(m.visitor,n,e,a,m.partner):null,_=m.pair,S=_==null?void 0:_.names[1],M=S&&ln(S),b=S&&ps(S,n,e,a,M),y=(j,lt)=>{var V,z,X;return((z=(V=m.partner)==null?void 0:V.form)==null?void 0:z.id)===j||((X=M==null?void 0:M.form)==null?void 0:X.id)===j||(_==null?void 0:_.index)===lt||(_==null?void 0:_.count)>=3},g=y("wind",0),E=y("moon",1),I=y("bloom",2);let w=null;function L(j){if(!(!h||!B()||m.current)){if(w=B(),Fs(i,m.visitor,"skill",!0),S&&Fs(i,S,"skill",!0),j(880),At){const lt=E?Ht.length:1;for(let V=0;V<lt&&At;V++)Vt(Ht[Xt],j);return}St=!Lt,Nt=_?_.names.join(" × ")+" · "+_.name+" · "+(_.count>=3?"三术合一":_.power):m.visitor+"「"+m.partner.voice+"」",Et=Dt+2300}}const O=new Re({color:8911615}),A=s(n),G=s(n),k=s(n),U=(j,lt,V,z)=>r(j,new ue(new Le(lt,V,6,40),z)),H=new _e(1),q=new Qe,{item:C}=t;if(C==="钥匙"){U(A,.16,.037,f).position.y=.2,o(A,q,f,0,-.16,0,.052,.46,.052);for(const j of[-.34,-.21])o(A,q,f,.078,j,0,.15,.044,.052);A.rotation.z=-.54}else if(/信/.test(C)){o(A,q,p,0,0,0,.65,.4,.06);for(const j of[-1,1])o(A,q,f,j*.152,.082,.04,.364,.019,.014).rotation.z=j*.58;o(A,H,O,0,0,.06,.091)}else if(/星|光|砂/.test(C))for(let j=0;j<5;j++){const lt=Ds*j/5;o(A,H,f,.149*Math.sin(lt),.149*Math.cos(lt),0,.14,.24,.116).rotation.z=-lt}else if(/花|蝶|贝壳|羽毛/.test(C)){const j=new Re({color:16759271});for(let lt=0;lt<7;lt++){const V=Ds*lt/7;o(A,H,j,.15*Math.sin(V),.15*Math.cos(V),0,.109,.192,.074).rotation.z=-V}o(A,H,f,0,0,.07,.133)}else U(A,.31,.019,f),o(A,H,O,0,0,0,.18,.28,.18);a(A,5372666,1.83,0,.94),U(G,1.46,.037,O),U(G,1.56,.018,f);for(let j=0;j<10;j++){const lt=Ds*j/10;o(G,H,p,Math.sin(lt)*1.51,Math.cos(lt)*1.51,0,.064,.143,.064).rotation.z=-lt}const Y=o(k,H,O,0,.35,0,.12,.24,.12);a(k,6160375,1.4,.35,.91),U(k,.42,.017,O).rotation.x=Math.PI/2;let ut=123;for(const j of i.id+i.text)ut=Math.imul(ut,31)+j.codePointAt(0)>>>0;const _t=()=>(ut=Math.imul(ut,1664525)+1013904223>>>0)/4294967296,bt=l(n,165,2.25,4.5,10027007,.14,_t);bt.visible=!1;const tt=_t()>.5?1:-1;A.position.set(tt*(1.1+_t()*1.45),0,-3-_t()*5),G.position.set(-tt*(1.3+_t()*1.3),0,-8-_t()*4),G.rotation.y=tt*.22;const at=(j,lt)=>u?lt:c(j.x,j.z)+1.42,Mt=at(A.position,6+_t()*3);G.position.y=at(G.position,8+_t()*4);const $=s(n),st=s($),Z=new Re({color:16750543});for(let j=0;j<8;j++){const lt=j*Ds/8;o(st,H,j%2?Z:f,.27*Math.sin(lt),.27*Math.cos(lt),0,.125,.29,.093).rotation.z=-lt}a(st,16751324,2.5,0,.89);const dt=s($);U(dt,.39,.024,f),o(dt,H,p,0,0,0,.22,.46,.22),a(dt,16764528,3,0,.93);const W=new K,J=new K,ft=new K;let xt=0,Lt=!1,ct="",Nt="",Et=0,Dt=0,Rt,St=!1,rt=0;const wt=new K,B=()=>v[xt],qt=["☾","✦","❀"],Ht=Array.from({length:3},()=>qt[Math.floor(_t()*3)]);let Xt=0,At=!1;const jt=s(G);U(jt,.62,.043,f),o(jt,new ke(.174,20,12),f,0,.12,0,1),o(jt,q,f,0,-.11,0,.16,.41,.13),jt.visible=C==="钥匙";function Vt(j,lt){if(!(!At||!Lt)){if(j!==Ht[Xt]){if(I&&w===B()){Nt="花冠护住了已点亮的星纹",Et=Dt+1800,lt(440);return}Xt=0,Nt="星纹熄灭了，按顺序再试一次",Et=Dt+1600,lt(262);return}Xt++,lt(540+Xt*112),Nt="",Et=0,Xt===Ht.length&&(At=!1,jt.visible=!1,Zt(lt))}}function Zt(j){const lt=B();if(!(!lt||m.current)){if(!Lt){St=!St;return}if(St=!1,lt.kind==="cross"&&C==="钥匙"&&Xt<Ht.length){At=!0,Nt="",Et=0;return}m.begin(lt,()=>N(lt,j))}}function N(j,lt){const V=j.target;V&&(V.reaction=Dt+2250),j.kind==="meet"?(Rt&&Rt!==V&&(Rt.arrived=wt.clone()),Rt=V,wt.copy(V.p.position),Nt=j.verb==="安抚"?j.label+"放松下来，跟上了你":j.label+"回应了你，与你同行"):j.kind==="secret"?(Nt=m.branch==="bond"?"伙伴接住了光，身边亮起一圈星尘。":"远处浮现了一座许愿台。",Rt&&m.branch==="bond"&&a(Rt.p,16751057,2.8,1,.85)):j.kind==="beacon"?(Nt="暖光穿过了整片夜空。",a(n,16758872,8,0,.9).position.copy(W)):j.kind==="give"?(Nt=j.label+"接过了"+C+"，向你点头",Rt===V&&(Rt=null)):j.kind==="collect"?Nt="你拾起了"+C:j.kind==="cross"?Nt="门后传来你自己的回声":(Nt=j.verb==="护送至"?"暖光照亮了归途，伙伴平安到家了":j.label+"亮起了引路的光",j.verb==="护送至"&&Rt&&(Rt.arrived=W.clone(),Rt.arrived.z+=1.45,Rt=null)),d(W,Dt),lt(550+xt*82),Et=Dt+2100,Lt=!1,xt++,$.visible=k.visible=A.visible=G.visible=!1}function T(j,lt){if(ct||B())return;ct=j==="keep"?"收藏":"放飞";const V={title:x,answer:ct,...m.ending(j==="keep"),route:v.map(gt=>gt.prompt)},{ending:z}=V;function X(gt){const D=gt.endings||[gt.adventure].filter(Boolean);gt.endings=[V,...D.filter(nt=>(nt.named||nt.answer)!==V.named)],gt.adventure=V}X(i);let ot=!1;try{const gt="dream.v1."+i.id,D=localStorage.getItem(gt);if(D){const nt=JSON.parse(D);nt.text===i.text&&(X(nt),i.endings=nt.endings,localStorage.setItem(gt,JSON.stringify(nt)),ot=!0)}}catch{}Nt=[Jo(i,"end"),z+(ot?" 已写入档案 ":"")+m.complete(V)].filter(Boolean).join("　"),Et=Dt+6500,rt=Dt,lt(1174),bt.position.copy(J),bt.position.y-=1.3,bt.visible=!0}function it(j,lt,V,z){Dt=V,b==null||b(lt,z,j,!!B()&&w===B(),W,-1),h==null||h(lt,z,j,!!B()&&w===B(),W),J.copy(lt);const X=B();for(const Q of e.targets)if(Q.arrived){const{x:mt,z:Tt}=Q.arrived;Q.p.position.set(mt,c(mt,Tt),Tt),Q.p.rotation.y=.12*Math.sin(j)}if(Rt&&(X==null?void 0:X.kind)==="give"&&X.target===Rt&&(Rt.arrived=wt.clone(),Rt=null),Rt){const Q=innerWidth<600,mt=Q?.75:1.1,Tt=Q?3.6:2.4,Bt=ft.set(lt.x-mt*Math.cos(z)-Tt*Math.sin(z),0,lt.z+mt*Math.sin(z)-Tt*Math.cos(z)),ht=j>0,Ot=ht?Math.min(1,(V-(Rt.last||V))*.004):1;Rt.last=V,wt.lerp(Bt,Ot);const Ut=Rt.p,Ft=/鲸|猫头鹰/.test(Rt.name);Ut.position.set(wt.x,(u?lt.y-(Ft?-.32:1.08):c(wt.x,wt.z)+(Ft?2.24:0))+(ht?.08*Math.abs(Math.sin(j*6)):0),wt.z),Ut.rotation.y=z+.34*Math.sin(j*2),Ft&&/鲸/.test(Rt.name)&&Ut.scale.setScalar(.37)}if(bt.visible){const Q=(V-rt)/4400;bt.rotation.y=j*.85,bt.material.opacity=Math.max(0,1-Q),ct==="放飞"&&j?bt.position.y=J.y-1.3+5*Q:bt.scale.setScalar(1-.68*Math.min(Q,1)),Q>=1&&(bt.visible=!1)}if(k.visible=!!X,A.visible=(X==null?void 0:X.kind)==="collect",G.visible=(X==null?void 0:X.kind)==="cross",$.visible=(X==null?void 0:X.kind)==="secret"||(X==null?void 0:X.kind)==="beacon",!X)return;if($.visible){const Q=X.kind==="secret";st.visible=Q,dt.visible=!Q,$.position.set(Q?-tt*4:tt*5,0,Q?6:-5),$.position.y=at($.position,Q?7:5)+.13*Math.sin(j*2),$.rotation.y=Math.atan2(lt.x-$.position.x,lt.z-$.position.z),st.rotation.z=j*.55,W.copy($.position)}else if(A.visible)A.position.y=Mt+.15*Math.sin(j*1.8),A.rotation.y=.76*Math.sin(j),W.copy(A.position);else if(G.visible)W.copy(G.position);else{const Q=X.target;W.copy(Q.p.position),X.kind==="place"?(W.y=at(W,4.8),/星塔|灯塔|小屋/.test(Q.name)&&(W.z+=2.3)):/鲸|猫头鹰/.test(Q.name)||(W.y+=1.25)}k.position.copy(W),k.position.y+=X.kind==="cross"?1.86:A.visible?.66:.95,Y.position.y=.35+.11*Math.sin(j*3),k.rotation.y=j;const ot=W.x-lt.x,gt=W.z-lt.z,D=Math.hypot(ot,gt,u?W.y-lt.y:0);Lt=D<Pt.stopDistance+.46,G.visible&&C==="钥匙"&&(G.rotation.y=Math.atan2(-ot,-gt)),Lt?St=!1:At=!1;const nt=Math.atan2(ot,-gt)+z,F="↑↗→↘↓↙←↖"[(Math.round(nt*8/Ds)%8+8)%8];Pt.distance=F+" "+Math.ceil(D)+" m"}const Pt={talk:m,frameSpeaker(j){var gt,D;k.visible=!1;const lt=(gt=m.current)==null?void 0:gt.name,V=e.targets.find(nt=>nt.name===lt)||((D=v.find(nt=>nt.label===lt))==null?void 0:D.target);if(!V)return;const z=V.p.position.clone();z.y+=V.spirit||/猫头鹰|鲸/.test(V.name)?0:/鹿/.test(V.name)?1.35:/猫|狗|兔|狐/.test(V.name)?1.05:1.35;const X=V.spirit?1.15:/鲸/.test(V.name)?6:j.aspect<.7?2.9:2.45,ot=/鲸/.test(V.name)?new K().subVectors(j.position,z):new K(0,0,1).applyQuaternion(V.p.quaternion);ot.y=0,ot.lengthSq()<.001&&(ot.z=1),ot.setLength(X),j.position.copy(z).add(ot),j.position.y+=.24,z.y-=X*.13,j.lookAt(z)},cast:L,get boost(){return St&&w===B()?g?(_==null?void 0:_.index)===0||(_==null?void 0:_.count)>=3?3:2:1.35:1},get stopDistance(){var j,lt;return I&&w===B()&&((j=B())==null?void 0:j.kind)!=="cross"?4:((lt=B())==null?void 0:lt.kind)==="cross"?C==="钥匙"?3.65:.65:2},title:x,steps:v,code:Ht,symbols:qt,rune:Vt,get locked(){return At},get progress(){return Xt},update:it,act:Zt,finish:T,get destination(){return St?W:null},get guide(){return St},stop(){St=!1},get nearby(){return Lt},get step(){return B()},get index(){return xt},get answer(){return ct},get message(){return Dt<Et?Nt:""}};return Pt}const Yo=Math.PI*2;function e_({scene:i,group:t,shape:e,ball:n,box:s,cone:r,ink:o,gold:a,white:l,heights:c,material:u,lit:f,glow:p,moving:d,rng:x,text:v,art:m,compact:h,batch:_,flying:S}){const M=A=>A.test(v),b=u(8009282),y=u(12987942),g=u(16772561),E=u(2184310),I=(A,G)=>t(i,A,c(A,G),G),w=(A,G,k,U,H,q,C,Y)=>e(A,s,G,k,U,H,q,C,Y),L=(A,G,k,U,H)=>{const q=new K(...k),C=new K(...U),Y=C.clone().sub(q),ut=q.lerp(C,.5);e(A,new De(.64,1,1,7),G,ut.x,ut.y,ut.z,H,Y.length(),H).quaternion.setFromUnitVectors(new K(0,1,0),Y.normalize())},O=M(/狐狸|猫咪|小狗|兔子/)?1.65:0;if(M(/鹿/)){const A=I(O,-1.45),G=m.register(A,"星角鹿"),k=u(M(/白鹿|雪鹿/)?16773858:13138759);e(A,n,k,0,.88,0,.34,.38,.61),e(A,n,k,0,1.19,.33,.235,.47,.233).rotation.x=.27;const U=t(A,0,1.57,.46);e(U,n,k,0,0,0,.33,.32,.34),e(U,n,g,0,-.108,.235,.207,.154,.183),e(U,n,o,0,-.066,.402,.076,.048,.04);for(const H of[-1,1]){e(U,n,k,H*.353,.154,0,.091,.205,.081).rotation.z=-H*.86,e(U,n,o,H*.168,.024,.282,.047,.067,.035),e(U,n,l,H*.16,.045,.31,.014);for(const Y of[-.33,.31])L(A,k,[.16*H,.07,Y],[.196*H,.88,Y],.069),e(A,n,o,H*.16,.066,Y,.075,.071,.09);for(let Y=0;Y<5;Y++)e(A,n,l,H*(.25+.056*Math.sin(Y*.79)),1+Y%2*.081,Y*.122-.26,.03);const q=[[H*.13,.2,0],[H*.23,.51,-.06],[H*.45,.68,-.1],[H*.52,.88,-.08]];for(let Y=1;Y<q.length;Y++)L(U,a,q[Y-1],q[Y],.046-Y*.006);L(U,a,q[1],[H*.17,.76,-.1],.023),L(U,a,q[2],[H*.36,.93,-.08],.021);const C=e(U,new _e(.048),a,...q[3],1,1.53,1);p(C,16761975,.61,0,.83)}d.push(H=>{A.rotation.y=-.42+.18*Math.sin(H),U.rotation.x=Math.sin(H*.82)*.11+G.energy*.48,U.rotation.z=.09*Math.sin(H*1.44),S&&(A.position.y=4+.2*Math.sin(H))})}if(M(/猫头鹰|夜枭/)){const A=t(i),G=m.register(A,"月光猫头鹰");e(A,n,b,0,0,0,.34,.435,.28),e(A,n,g,0,-.12,.1,.26,.29,.22);for(const k of[-1,1]){e(A,r,b,k*.205,.374,0,.139,.228,.13).rotation.z=-k*.33;for(const[H,q,C]of[[g,.194,.184],[a,.312,.109],[o,.365,.084],[l,.44,.019]])e(A,n,H,k*.14,.119,q,C);const U=t(A,k*.263,.022,0);for(let H=0;H<4;H++)e(U,n,H%2?E:b,k*(.21+H*.037),.04-H*.064,0,.288,.076,.08);d.push(H=>U.rotation.z=k*Math.sin(H*5)*.54)}e(A,r,a,0,.005,.366,.057,.152,.058).rotation.x=-2.93,d.push(k=>A.position.set(1+.58*Math.sin(k*.73),(S?5.6:2.14)+.21*Math.cos(k*1.5)+G.energy,-1.36))}if(M(/神社|鸟居|古寺|寺庙|樱花/)){const A=I(0,-6.8),G=m.register(A,"朱砂鸟居");for(const U of[-1,1]){w(A,y,2*U,2,0,.34,4.9,.35),w(A,o,2*U,.3,0,.44,1,.46),w(A,a,2*U,.82,0,.45,.075,.47),w(A,o,2*U,4.06,0,.69,.18,.6);for(let H=0;H<3;H++){const q=U*(1.34-H*.388);w(A,b,q,3.23,0,.023,.55,.023);const C=e(A,n,y,q,2.92,0,.165,.203,.165);e(A,n,a,q,2.731,0,.096,.041,.096),p(C,16750135,5,0,.89)}}w(A,y,0,3.55,0,5.64,.24,.22),w(A,y,0,4.33,0,6.16,.27,.48),w(A,o,0,4.53,0,6.7,.22,.71),w(A,b,0,3.97,.16,.58,.84,.13),e(A,new _e(.16),a,0,3.96,.26,1,1.55,.5);for(const U of[-1,1])w(A,o,U*3.39,4.62,0,.86,.21,.71).rotation.z=U*.24;const k=p(A,16756313,4,3.25,.25);d.push(U=>k.material.opacity=.19+.07*Math.sin(U)+G.energy*.62)}if(M(/灯塔|海岸|海边|海岛|航海/)){const A=I(4,-9),G=m.register(A,"引航灯塔");e(A,new Qs(1),o,0,-.25,0,3,1.12,2.7);for(let q=0;q<6;q++)e(A,new De(1-(q+1)*.065,1-q*.065,1,16),q%2?g:y,0,q+1,0,1);e(A,new De(1,1,.2,16),E,0,6.55,0,1),e(A,new De(.58,.58,1,12),a,0,7.1,0,1),e(A,r,y,0,8,0,1,.95,1);for(let q=0;q<6;q++)w(A,o,.58*Math.sin(q*Yo/6),7.1,.58*Math.cos(q*Yo/6),.08,1.16,.08);const k=p(A,16767626,6,7,.9),U=t(A,0,7,0),H=e(U,r,new Re({color:16772513,transparent:!0,opacity:.09,depthWrite:!1,blending:Xs}),0,0,6,1.5,12,1.5);H.rotation.x=-Math.PI/2,d.push(q=>{U.rotation.y=q*.59,k.material.opacity=.59+.32*Math.cos(q*.59)+G.energy})}if(M(/木屋|雪夜|雪村|小屋|山村|风车/)){const A=I(2.5,-6),G=m.register(A,"松林小屋");w(A,b,0,1,0,3.6,2.55,3);for(const U of[-1,1])w(A,M(/雪/)?g:E,U,2.75,0,2.7,.25,3.65).rotation.z=-U*.62,w(A,a,U*1.08,1.3,1.51,.72,.83,.06),w(A,b,U*1.08,1.3,1.56,.07,.85,.056),w(A,b,U*1.08,1.3,1.56,.74,.07,.056);e(A,new xn(2.53,1.39,4),b,0,2.78,0,1,1,.83).rotation.y=Math.PI/4,w(A,o,0,.74,1.536,.83,1.73,.09),w(A,b,1,3.31,0,.52,1.7,.62);const k=p(A,16758097,3,1.27,.62);if(k.position.z=1.64,d.push(U=>k.material.opacity=.46+.06*Math.sin(U*3)+G.energy),M(/风车/)){const U=t(A,0,3.03,1.96);for(let H=0;H<4;H++){const q=t(U);q.rotation.z=H*Yo/4,w(q,b,0,1.31,0,.105,2.62,.1),w(q,g,.25,1.71,0,.44,1.65,.07)}e(U,n,a,0,0,.1,.23),d.push(H=>U.rotation.z=H*.48)}}if(M(/樱花|桃花|枫叶|秋天|落叶/)){const A=M(/枫叶|秋天|落叶/),G=f(A?16750139:16759519),k=Array.from({length:h?120:260},()=>[x()*22-11,x()*9,x()*22-11]),U=_(new gi(.052),G,k.length,(q,C)=>{q.position.set(...k[C]),q.scale.set(.82,1.44,.32),q.rotation.set(0,C*.23,C)}),H=new qe;d.push(q=>{for(let C=0;C<U.count;C++){const[Y,ut,_t]=k[C];H.position.set(Y+.58*Math.sin(q+C),(ut+9-q*.57%9)%9,_t+.39*Math.cos(C+q)),H.rotation.set(q+C,C,q*.83+C),H.scale.set(.82,1.44,.32),H.updateMatrix(),U.setMatrixAt(C,H.matrix)}U.instanceMatrix.needsUpdate=!0})}}const n_=[{kind:"人物",name:"紫色星月礼裙，宽裙摆收腰",radii:[9,7,5,3,5,4],color:"紫",detail:"星月",finish:"绒毛"},{kind:"人物",name:"青色羽翼斗篷",radii:[8,1,3,6,4,2],color:"青",detail:"羽翼",finish:"金属"},{kind:"人物",name:"粉色荷花裙",radii:[9,7,5,3,5,4],color:"粉",detail:"花瓣",finish:"水晶"},{kind:"人物",name:"银色收腰长袍",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"},{kind:"动物",name:"橙色狐狸，圆肚细颈",radii:[9,7,5,3,5,4],color:"橙",detail:"花瓣",finish:"金属"},{kind:"动物",name:"白色猫咪",radii:[9,7,5,3,5,4],color:"白",detail:"花瓣",finish:"金属"},{kind:"动物",name:"金色小狗",radii:[9,7,5,3,5,4],color:"金",detail:"花瓣",finish:"金属"},{kind:"动物",name:"银灰兔子",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"绒毛"},{kind:"建筑",name:"蓝色流线尖塔",radii:[9,6,4,3,2,1],color:"蓝",detail:"流苏",finish:"金属"},{kind:"建筑",name:"紫色洋葱圆顶",radii:[9,6,4,3,2,1],color:"紫",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"青色宝塔飞檐",radii:[9,6,4,3,2,1],color:"青",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"红色锥形钟楼",radii:[9,6,4,3,2,1],color:"红",detail:"花瓣",finish:"金属"},{kind:"物件",name:"金色流苏提灯",radii:[9,6,4,3,2,1],color:"金",detail:"流苏",finish:"金属"},{kind:"物件",name:"蓝水晶花瓶",radii:[9,7,5,3,5,4],color:"蓝",detail:"花瓣",finish:"水晶"},{kind:"物件",name:"粉色莲花灯",radii:[4,7,8,7,5,3],color:"粉",detail:"花瓣",finish:"金属"},{kind:"物件",name:"银色魔法瓶",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"}];function i_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Oe;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){const f=i[u];let p=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const x in f.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(f.attributes[x]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const x in f.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(f.morphAttributes[x]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=f.index.count;else if(f.attributes.position!==void 0)x=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,u),c+=x}}if(e){let u=0;const f=[];for(let p=0;p<i.length;++p){const d=i[p].index;for(let x=0;x<d.count;++x)f.push(d.getX(x)+u);u+=i[p].attributes.position.count}l.setIndex(f)}for(const u in r){const f=Kc(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<f;++p){const d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][p]);const x=Kc(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}}return l}function Kc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const f=u.isInterleavedBufferAttribute?dn:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new Cn(o,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const f=l/e;for(let p=0,d=u.count;p<d;p++)for(let x=0;x<e;x++){const v=u.getComponent(p,x);a.setComponent(p+f,x,v)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const s_=new Float64Array(1);new Int32Array(s_.buffer);const ts=Math.PI*2,r_={金:16759368,银:11782911,白:16774370,蓝:3565252,青:1617071,绿:5815156,紫:10247900,粉:15892648,红:12598352,橙:15429937,黑:2498617,棕:8737331};function Qi(i,t,e,n,s,r=0,o=!1){const a=new ul(i.map((d,x)=>new Gt(d,t*x/(i.length-1)))),l=[],c=[],u=o?32:64,f=o?14:32;a.getPoints(f).forEach(({x:d,y:x},v)=>{for(let m=0;m<u;m++){const h=ts*m/u,_=e*d*(1+s*Math.cos(n*h+r*v/f));l.push(Math.cos(h)*_,x,Math.sin(h)*_);const S=v*u+m,M=v*u+(m+1)%u;v&&c.push(S-u,S,M,M,M-u,S-u)}});const p=new Oe;return p.setAttribute("position",new de(l,3)),p.setIndex(c),p.computeVertexNormals(),p}function o_({scene:i,group:t,shape:e,put:n,ball:s,ink:r,white:o,gold:a,glow:l,moving:c,rng:u,text:f,heights:p,flying:d,compact:x}){const v=[],m=new on({color:16762999,metalness:.52,roughness:.23,emissive:5580808}),h=(w,L=.44)=>new on({color:w,roughness:L,side:En});function _(w,L=null){const O=n_.filter(k=>k.kind===w),A=O[L??Math.floor(u()*O.length)],G=new ne(r_[A.color]).offsetHSL((u()-.5)*.045,0,0);return{...A,color:G,fold:6+Math.floor(u()*8),curve:A.radii.map(k=>k/9*(.91+u()*.18))}}const S=(w,L,O,A=m,G=.012)=>{const k=n(w,new ue(new Le(L,G,8,44),A),0,O);return k.rotation.x=Math.PI/2,k};function M(w,L,O,A){const G=new Pu(L.map(k=>new K(...k)));return n(w,new ue(new dl(G,18,O,7),A))}function b(w,L){const O={p:w,name:L,energy:0};return v.push(O),O}function y(w,L){const O=/紫色|紫裙/.test(f)?0:/粉色/.test(f)?2:null,A=_("人物",O),{color:G,curve:k,fold:U}=A,H=/魔女|魔法师|巫师|女巫|星术师/.test(L),q=/公主|王子|国王|女王/.test(L),C=/探险家|旅人|水手/.test(L),Y=/精灵/.test(L);H&&G.set(5719725),q&&G.set(12337516),C&&G.set(3437690),Y&&G.set(4832412);const ut=h(G,A.finish==="金属"?.3:.56),_t=h(/奶奶|爷爷|老人/.test(L)?13222869:3482423),bt=h(16762777),tt=h(16157831),at=t(w,0,1.5,0),Mt=b(w,L);if(H){e(at,s,ut,0,.263,-.04,.52,.052,.46),n(at,new ue(Qi([1,.85,.57,.43,.2,.012],.67,.316,8,.04),ut),0,.245,-.04).rotation.z=.19,S(at,.29,.348,m,.027),e(at,new _e(.071),a,-.13,.916,-.04,1,1.62,1);const W=t(w,.58,.15,.18);e(W,new De(.025,.034,1.59,7),m,0,.72,0,1);const J=e(W,new _e(.13),a,0,1.64,0,1,1.55,1);l(J,9559807,1.13,0,.82),c.push(ft=>{J.rotation.y=ft,W.position.y=.19+.06*Math.sin(ft*2)})}else if(q){S(at,.235,.286,m,.039);for(let W=0;W<9;W++){const J=W*ts/9;e(at,new xn(.076,.202,5),m,Math.sin(J)*.23,.38,Math.cos(J)*.23,1,W%3?1:1.47,1)}e(at,new _e(.063),a,0,.352,.281,1,1.44,1)}else if(C)e(at,s,ut,0,.222,0,.42,.044,.39),e(at,s,ut,0,.281,0,.291,.164,.284),S(at,.288,.301,m,.021),e(w,s,_t,0,.881,-.235,.308,.331,.183);else if(Y){for(const W of[-1,1])e(at,s,bt,.294*W,.01,0,.064,.174,.064).rotation.z=-W*.95,e(at,s,m,.357*W,.1,0,.022);S(at,.24,.433,a,.012)}const $=[.44,.37,.275,.172,.196,.15].map((W,J)=>W*(.75+.32*k[J])),st=.34+u()*.13;n(w,new ue(Qi($,1.22-st,1,U,.076,1.8),ut),0,st),S(w,$[0],st+.01,m,.019),S(w,$[3]+.012,st+(1.22-st)*.6,m,.029),e(w,s,bt,0,1.236,0,.093,.13,.092),e(at,s,bt,0,0,0,.26,.274,.246),e(at,s,_t,0,.066,-.068,.302,.285,.265);for(let W=-4;W<=4;W++){const J=W*.285;e(at,s,_t,.232*Math.sin(J),.184+.027*Math.sin(W),.218*Math.cos(J),.077,.108+.03*Math.cos(W),.06).rotation.z=.39}const Z=[],dt=[];for(const W of[-1,1]){const J=W;e(at,s,_t,J*.245,.01,.04,.062,.193,.11),e(at,s,_t,J*.237,.221,-.086,.118,.118,.118),e(at,s,m,J*.25,-.14,.106,.025,.047,.025),dt.push(e(at,s,r,J*.103,.001,.226,.035,.05,.023)),e(at,s,o,J*.095,.019,.246,.011),e(at,s,tt,J*.147,-.062,.196,.042,.019,.013),M(at,[[.065*J,.079,.233],[.108*J,.091,.218],[.144*J,.078,.199]],.009,_t);const ft=t(w,J*.173,1.158,0);e(ft,s,ut,0,-.061,0,.107,.125,.107),e(ft,s,bt,0,-.279,0,.055,.185,.056),S(ft,.058,-.39,m,.011),e(ft,s,bt,0,-.47,0,.06,.083,.053),e(ft,s,bt,.044,-.455,.029,.03,.048,.026);const xt=t(w,J*.102,.57,0);e(xt,s,o,0,-.26,0,.075,.275,.077),e(xt,s,ut,0,-.504,.034,.094,.072,.139),e(xt,s,m,0,-.48,.144,.043,.027,.025),Z.push({arm:ft,leg:xt,sign:W});for(let Lt=0;Lt<5;Lt++){const ct=Lt*ts/5;e(at,s,Lt%2?a:ut,J*.217+Math.cos(ct)*.042,.178+.043*Math.sin(ct),.186,.034,.032,.027)}}M(at,[[-.039,-.084,.231],[0,-.097,.232],[.039,-.084,.231]],.007,h(11289675)),S(w,.171,1.202),e(w,new _e(.054),a,0,1.12,.202,1,1.4,1);for(let W=0;W<U;W++){const J=ts*W/U;e(w,new _e(.028),a,Math.sin(J)*$[0],st-.024,Math.cos(J)*$[0],1,1.55,1)}if(Y||d||A.detail==="羽翼")for(const W of[-1,1])for(let J=0;J<6;J++){const ft=e(w,s,h(J%2?16768957:16774655),W*(.38+J*.029),.83+J*.07,-.21,.085,.34+J*.036,.046);ft.rotation.z=W*(-1.99+J*.23)}return c.push(W=>{at.rotation.z=.05*Math.sin(W*1.5)+Mt.energy*.26,at.rotation.y=.12*Math.sin(W*.9),dt.forEach(J=>J.scale.y=.05*(Math.cos(W*2+1.3)>.996?.14:1))}),{limbs:Z,state:Mt}}function g(w,L,O){const A=/狐/.test(w),G=/兔/.test(w),k=/狗|犬/.test(w),U=_("动物",A?0:k?2:G?3:1),H=h(/白/.test(w)?16774107:/黑/.test(w)?3156288:/橘|橙/.test(w)?14846526:U.color,.86),q=h(16773849),C=h(16160662),Y=[0,1.62,-.75][L],ut=[-1,-2.35,-3.76][L],_t=/睡|打盹/.test(O),bt=/跳|蹦/.test(O),tt=/跑|追/.test(O),at=t(i,Y,0,ut),Mt=t(at,0,1.07,.05),$=b(at,w);n(at,new ue(Qi(U.curve.map((Z,dt)=>[.24,.35,.37,.315,.24,.175][dt]*(.74+.42*Z)),.87,1,U.fold,.018),H),0,.06),e(at,s,q,0,.49,.256,.196,.314,.117),e(Mt,s,H,0,0,0,.468,.389,.394);for(const Z of[-1,1]){const dt=t(Mt,.305*Z,.235,0);dt.rotation.z=Z*(k?-2.78:-.26);const W=G?.75:k?.43:A?.405:.295;for(const J of[!1,!0]){const ft=Qi(k?[.65,1,.89,.03]:G?[.55,1,.79,.01]:[1,.81,.48,.01],W*(J?.7:1),J?.091:.15,6,.016),xt=n(dt,new ue(ft,J?C:H),0,.012,J?.082:0);xt.scale.z=.63}if(e(Mt,s,q,Z*.092,-.092,.344,.147,.104,.091),e(Mt,s,r,Z*.17,.019,.366,.068,.089,.04),e(Mt,s,o,Z*.154,.05,.402,.019),e(Mt,s,C,Z*.277,-.075,.313,.058,.026,.022),e(at,s,q,Z*.19,.12,.29,.145,.105,.164),!k&&!G)for(let J=0;J<3;J++)M(Mt,[[Z*.148,-.1,.424],[Z*.33,-.098+J*.026,.419],[Z*.54,-.141+J*.06,.394]],.004,o)}e(Mt,s,r,0,-.058,.446,.05,.035,.034);const st=t(at,.227,.16,-.16);M(st,[[0,0,0],[.31,.14,.01],[.49,.53,.01],[.37,.78,0]],A?.173:.083,H),e(st,s,q,.37,.78,0,A?.169:.086),S(at,.265,.743,m,.03),e(at,s,a,0,.67,.298,.064),c.push(Z=>{at.position.x=Y+(tt?Math.sin(Z*1.8)*1.2:0),at.position.z=ut+(tt?Math.cos(Z*1.8)*.66:0),at.position.y=(bt||tt?Math.abs(Math.sin(Z*4))*(bt?.54:.14):0)+(d?4.24+.14*Math.sin(Z):p(at.position.x,at.position.z))+$.energy*.4,Mt.rotation.z=.091*Math.sin(Z*1.44)+$.energy*.36;const dt=_t?1-$.energy:0;Mt.rotation.x=dt*.56+$.energy*.21,at.scale.y=1-dt*.41+Math.sin(Z*2)*.015,st.rotation.z=Math.sin(Z*(k?6:2)+$.energy*3)*(.24+.52*$.energy),at.rotation.y=.19*Math.sin(Z)})}function E(w,L,O,A){const G=t(i,w,p(w,L)-.24,L),k=_("建筑",A%4),U=.78+u()*.61,H=A%2?8:12,q=h(new ne(6574474).lerp(k.color,.2)),C=h(k.color.clone().multiplyScalar(.6)),Y=new De(U,U*1.1,O,H);n(G,new ue(Y,q),0,O/2);const ut=k.curve.map(($,st)=>$*[1,.95,.72,.6,.44,.2][st]+(A%4===1?Math.sin(st*.63)*.35:0)),_t=O+U*2.14;n(G,new ue(Qi(ut,U*2.14,U*1.26,H,.056,0,x),C),0,O),e(G,new _e(.12),a,0,_t,0,1,2.8,1);const bt=[],tt=[];for(let $=0;$<Math.floor(O);$++)for(let st=0;st<8;st++){const Z=ts*(st+.5)/8,dt=new ll(.105,.32,x?1:3,x?4:6);dt.translate(Math.sin(Z)*U*(1.075-$*.1/O),$+.6,Math.cos(Z)*U*(1.075-$*.1/O)),tt.push(dt)}for(const $ of[.36,O-.25,O,O+.12])bt.push(new Le(U*($<1?1.1:1.055),.041,x?4:6,x?18:32).rotateX(Math.PI/2).translate(0,$,0));for(const[$,st]of[[bt,m],[tt,a]])n(G,new ue(i_($),st)),$.forEach(Z=>Z.dispose());const at=b(G,"星塔"),Mt=l(G,16759648,2.9,_t,.46);c.push($=>Mt.material.opacity=.38+.14*Math.sin($+A)+at.energy)}function I(){const w=_("物件",/灯/.test(f)?0:/花瓶/.test(f)?1:3),L=t(i,1.66,d?5.12:1.43,-.32),O=b(L,/灯/.test(f)?"愿灯":"星瓶"),A=new od({color:w.color,emissive:w.color,emissiveIntensity:.42,roughness:.15,clearcoat:1,transparent:!0,opacity:.65,side:En});n(L,new ue(Qi(w.curve,.62,.31,w.fold,.145,2),A),0,-.31);for(const k of[-1,1])S(L,.31*w.curve[k<0?0:5],.31*k,m,.022);e(L,new _e(.119),a,0,0,0,1,1.65,1);const G=l(L,w.color,1.96,0,.65);M(L,[[-.14,.29,0],[-.17,.47,0],[0,.59,0],[.17,.47,0],[.14,.29,0]],.015,m);for(let k=0;k<6;k++){const U=ts*k/6,H=.3*w.curve[0];e(L,new _e(.04),m,H*Math.sin(U),-.38,H*Math.cos(U),1,2.5,1)}c.push(k=>{L.rotation.y=k*.63+O.energy*3,L.position.y=(d?5.1:1.42)+.095*Math.sin(k),G.material.opacity=.58+.21*Math.sin(k*2)+O.energy})}return{person:y,animal:g,tower:E,relic:I,register:b,targets:v}}const wi=Math.PI*2;function a_(i,t,e,n,s=!1){const r=new tr,o=$x(i.text+gf(i.text)),a=o.text,l=i.plan,c=xf(a,l),u=l?[...l.places,...l.objects,...l.events,l.mood,l.action,a].join(" "):a,f=V=>V.test(u),p=f(/樱花|桃花|秋天|枫叶|落叶/),d=f(/灯塔|海|鲸|船|潜水|游泳|沙滩|湖|水面|河流|水下|大水/),x=p||f(/鹿|神社|木屋|树|森|林|花|草|山|公园|猫|狗|兔|狐狸/),v=f(/雪|冰川|冬天/),m=f(/城|宫殿|塔楼|学校|街|楼|家|房|村|车站|小镇|教室/),h=c||f(/飞|云端|天空|宇宙|星空|太空/),_=f(/雨|风暴/),S=f(/落日|夕阳|晚霞|黄昏|日出|火焰/),M=f(/黑暗|害怕|逃|追赶|恐怖|噩梦|焦虑|紧张|恐惧|不安/),b=new ne(p?"#ff97c9":S?"#ff9969":v?"#a6e9ff":M?"#da5985":i.hue),y=new ne(p?"#ffaccb":S?"#ff9261":M?"#8e477e":x?"#81d8cb":d?"#68bfff":"#c28aff").lerp(b,.22),g=t()*30;r.fog=new gs(y,.032);const E=V=>new on({color:V,roughness:.62}),I=V=>new Re({color:V});function w(V,z,X=0,ot=0,gt=0){return z.position.set(X,ot,gt),V.add(z),z}const L=(...V)=>w(V[0],new Pe,...V.slice(1)),O=new Qe,A=new ke(1,s?14:24,s?10:16),G=new Qs(1),k=new xn(1,1,9);function U(V,z,X,ot,gt,D,nt,F=nt,Q=nt){const mt=w(V,new ue(z,X),ot,gt,D);return mt.scale.set(nt,F,Q),mt}const H=I(16770976),q=I(16775137),C=E(1381938),Y=E(4405873),ut=E(v?13171455:2583668);r.add(new nr(16772863,10060478,1.22));const _t=w(r,new hs(16768693,2.35),-8,14,6);_t.castShadow=!0,Object.assign(_t.shadow.camera,{left:-16,right:16,bottom:-16,top:16,near:.3,far:45}),_t.shadow.camera.updateProjectionMatrix(),_t.shadow.mapSize.set(1024,1024),_t.shadow.normalBias=.026,_t.shadow.bias=-35e-5,w(r,new hs(b,2.25),4,4,-7);const bt=w(r,new Uu(16759399,0,5),0,0,0),tt={value:0},at=new Pn({side:rn,depthWrite:!1,uniforms:{clock:tt,base:{value:y},light:{value:b},seed:{value:g}},vertexShader:`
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
 }`}),Mt=U(r,new ke(1,64,32),at,0,0,0,54),$=n(r,4800,42,32,16775935,.14,t),st=U(r,A,q,-5,8,-25,3.15);e(st,b,4.8,0,.85);const Z=(V,z)=>d?0:Math.sin(V*.33+g)*Math.cos(z*.41)*.53+.25*Math.sin(z*.68+V*.15),dt=new di(86,86,s?80:148,s?80:148);dt.rotateX(-Math.PI/2);const W=dt.attributes.position;for(let V=0;V<W.count;V++)W.setY(V,Z(W.getX(V),W.getZ(V)));dt.computeVertexNormals();const J=E(v?11131642:x?1393746:4206693),ft=new Pn({uniforms:{clock:tt,base:{value:y}},vertexShader:`
 varying vec3 v;uniform float clock;void main(){v=position;v.y=.06*sin(v.x*1.7+clock)+.07*cos(v.z*2.-clock);gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:`
 varying vec3 v;uniform float clock;uniform vec3 base;
 void main(){vec3 n=normalize(cameraPosition-v);float d=length(cameraPosition-v);
 float wave=sin(16.*v.z+clock+2.*sin(v.x*2.+clock+v.z)+sin(8.*v.x+v.z*9.)+sin(v.x*14.-v.z*17.+clock));
 float b=pow(max(dot(normalize(-n.xz),normalize(vec2(-5.,-25.)+vec2(wave*3.,0.))),0.),75.);
 vec3 col=mix(vec3(.006,.028,.115),base,.08+.042*wave+.56*exp(-.26*d)+smoothstep(4.,45.,d)*.9);
 col+=vec3(1.,.78,.55)*b*smoothstep(.25,1.,wave)*smoothstep(2.,12.,d);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});w(r,new ue(dt,d?ft:J)).receiveShadow=!0;const xt=new qe;function Lt(V,z,X,ot){const gt=w(r,new ls(V,z,s?Math.ceil(X*(X>800?.38:X>=120?.73:1)):X));for(let D=0;D<X;D++)ot(xt,D),xt.updateMatrix(),D<gt.count&&gt.setMatrixAt(D,xt.matrix);return gt}Lt(k,Y,64,(V,z)=>{const X=z*wi/64,ot=26+t()*10,gt=4+t()*12;V.position.set(Math.cos(X)*ot,-1,Math.sin(X)*ot),V.scale.set(4+t()*5,gt*2,6)});const ct=[];if(x||v||!d&&!m&&!h){for(let V=0;V<245;V++){const z=t()*46-23,X=t()*46-23;if(Math.abs(z)<3||Math.hypot(z,X-4)<5)continue;const ot=1+t()*4;p&&Math.abs(z)<3.2+.65*ot&&X>-12&&X<7||f(/木屋|风车|雪夜/)&&Math.hypot(z-2.5,X+6)<5||ct.push([z,Z(z,X)-.2,X,ot])}Lt(O,C,ct.length,(V,z)=>{const[X,ot,gt,D]=ct[z];V.position.set(X,ot+D*.26,gt),V.scale.set(.16,D*.9,.16)}),Lt(p?new Qs(1):k,p?E(f(/枫叶|秋天|落叶/)?15297323:16753103):v?E(13493758):ut,ct.length*3,(V,z)=>{const[X,ot,gt,D]=ct[Math.floor(z/3)],nt=z%3;V.position.set(X,ot+D*(.46+.22*nt),gt),V.scale.setScalar(D*(.28-nt*.045)),V.scale.y=D*.56,p&&(V.position.x+=Math.sin(z*3.7)*.38*D,V.position.y=ot+D*(.67+nt*.13),V.scale.set(.37*D,.26*D,.34*D))})}const Nt=[],Et=[];let Dt=0;const Rt=f(/快乐|开心|温馨|温暖|喜悦|幸福|兴奋|愉悦/),St=f(/平静|宁静|安详|思念|想念|怀念/);Rt&&y.lerp(new ne("#ffc584"),.42),St&&b.lerp(new ne("#9fdfff"),.36);const rt=[...o.people,...(l==null?void 0:l.people)||[]],wt=o_({scene:r,group:L,shape:U,put:w,ball:A,ink:C,white:q,gold:H,glow:e,moving:Nt,rng:t,text:a,heights:Z,flying:c,compact:s});f(/灯笼|提灯|灯盏|魔法瓶|花瓶|水晶瓶|愿灯|一盏|神灯/)&&wt.relic(),e_({scene:r,group:L,shape:U,ball:A,box:O,cone:k,ink:C,gold:H,white:q,heights:Z,material:E,lit:I,glow:e,moving:Nt,rng:t,text:a,art:wt,compact:s,batch:Lt,flying:c});for(const[V,z]of[...new Set(rt)].filter(X=>X&&!/^(无|自己|我|没有|未知)$/.test(X)).slice(0,4).entries()){const X=o.action(z),ot=/追逐|奔跑|跑步|追赶|逃跑/.test(X),gt=/跳舞|起舞|旋转/.test(X),D=/跳跃|蹦跳|跳起来/.test(X),nt=/低头|鞠躬|哭|点头/.test(X),F=L(r),{limbs:Q,state:mt}=wt.person(F,z);/小孩|孩子|小朋友/.test(z)&&F.scale.setScalar(.73);const Tt=(V%2?1:-1)*((s?1.14:1.65)+Math.floor(V/2)*1.4),Bt=-1-V*.8;Nt.push(ht=>{const Ot=Math.sin(ht*(ot?7:2)+V),Ut=Tt+(ot?1.5*Math.sin(ht):0);F.position.set(Ut,c?4.15+.32*Math.sin(ht+V):Z(Ut,Bt),Bt),(D||gt)&&(F.position.y+=Math.abs(Math.sin(ht*3.1))*(D?.46:.15)),F.rotation.x=nt?.27+.22*Math.sin(ht*2.5):0,F.rotation.z=gt?.12*Math.sin(ht*3):0,F.rotation.y=gt?ht*1.5:-Tt*.23;for(const{arm:Ft,leg:Jt,sign:ae}of Q)Ft.rotation.z=ae===1&&(/挥手|招手/.test(X)||mt.energy>.08)?2.54+.42*Math.sin(ht*5):ae*(c?1.42:gt?1.8+Ot*.55:.27),Ft.rotation.x=ae*Ot*(ot?.78:.1),Jt.rotation.x=-ae*Ot*(ot?.76:.09)}),e(F,16768407,1.3,1.25,.22)}if(c){for(let ot=0;ot<7;ot++){const gt=ot*wi/7,D=L(r,Math.sin(gt)*12,5+Math.sin(gt*.5)*6,-Math.cos(gt)*12);D.rotation.y=-gt,Et.push(D);for(const nt of[1.86,2.01])w(D,new ue(new Le(nt,.022,8,80),nt<2?H:q));for(let nt=0;nt<12;nt++){const F=wi*nt/12,Q=U(D,new _e(.08),q,Math.sin(F)*1.935,Math.cos(F)*1.935,0,1,nt%3?1:2.8,1);Q.rotation.z=-F,(!s||nt%3===0)&&e(Q,b,.93,0,.63)}Nt.push(nt=>D.rotation.z=nt*.16+ot)}const V=I(16772863);V.transparent=!0,V.opacity=.062,V.depthWrite=!1;const z=Array.from({length:24},()=>[t()*44-22,1+t()*10,t()*44-22]);Lt(new ke(1,9,6),V,120,(ot,gt)=>{const[D,nt,F]=z[Math.floor(gt/5)];ot.position.set(D+gt%5-2,nt+t()*.6,F+t()),ot.scale.set(1.3+t(),.5+t()*.48,1.2)});const X=L(r);for(let ot=0;ot<9;ot++){const gt=L(X,t()*11-5,6+t()*2,-7-t()*6);for(const D of[-1,1]){const nt=L(gt);U(nt,A,q,D*.21,0,0,.245,.025,.091),Nt.push(F=>nt.rotation.z=D*(.26+.7*Math.sin(F*4+ot)))}}Nt.push(ot=>{X.rotation.y=ot*.12,X.position.y=Math.sin(ot*.6)*1.4})}if(f(/灯|思念|心愿|愿望|怀念|庙|古镇|节日|烟火|烟花/))for(let V=0;V<24;V++){const z=L(r,t()*26-13,0,t()*26-13),X=t()*7+2;U(z,new De(.17,.11,.39,8),H,0,0,0,1),U(z,O,C,0,-.2,0,.21,.022,.21),e(z,16750402,2.4,0,.7),Nt.push(ot=>z.position.y=X+Math.sin(ot*.54+V)*.64)}if(f(/火车|列车|地铁|车厢|铁轨/)){const V=L(r);for(let z=0;z<5;z++){const X=L(V,(z-2)*3,0,0);U(X,O,E(8926030),0,.91,0,2.92,1.35,1.4),U(X,O,C,0,1.6,0,3.01,.14,1.53);for(const ot of[-.95,0,.95])U(X,O,H,ot,1.12,0,.57,.48,1.42);for(const ot of[-.91,.91])U(X,A,C,ot,.27,0,.29,.29,.77)}Nt.push(z=>V.position.set((z*2+25)%50-25,c?5:.4,-6))}function B(V,z,X,ot){if(c&&Math.hypot(V,X-4)<6)return;const gt=L(r,V,z,X);U(gt,k,Y,0,-ot*.54,0,ot,ot*1.3,ot).rotation.z=Math.PI,U(gt,G,ut,0,0,0,ot*1.06,ot*.23,ot*1.06),Nt.push(D=>gt.position.y=z+.25*Math.sin(D*.5+V))}if(h||!x&&!m&&!d)for(let V=0;V<14;V++)B((t()-.5)*38,4+t()*8,(t()-.5)*36,.65+t()*1.8);if(m)for(let V=0;V<15;V++)wt.tower((V%2?1:-1)*(4+t()*5),12-V*1.9,2+t()*6,V);if(f(/城堡|宫殿|古堡/)){wt.tower(0,-15,9,0);for(const V of[-1,1])wt.tower(V*2.1,-14,6,1)}if(f(/鲸|鱼|海豚/)){const V=L(r),z=wt.register(V,"星鲸"),X=new on({color:8709887,emissive:3579903,emissiveIntensity:.8});for(let F=0;F<54;F++){const Q=t()*3.45-1.75,mt=t()*2.4+.23,Tt=Math.sqrt(1-(Q/2.35)**2);U(V,A,X,Q,.89*Tt*Math.sin(mt),.939*Tt*Math.cos(mt),.012+t()*.021)}const ot=n(V,200,1.62,.84,10087167,.091,t);ot.position.y=.26;const gt=E(3701428),D=E(12774906);U(V,A,gt,0,0,0,2.35,.88,.93),U(V,A,D,-.25,-.31,0,1.94,.61,.84),U(V,A,gt,1.95,.14,0,1.54,.42,.44).rotation.z=.23;const nt=L(V,3.25,.49,0);for(const F of[-1,1])U(nt,A,gt,.15,0,F*.66,.55,.12,1).rotation.y=F*.5,U(V,A,gt,.1,-.37,F*.99,.53,.14,.94).rotation.z=-.37,U(V,A,C,-1.34,-.08,F*.764,.089),U(V,A,q,-1.37,-.06,F*.84,.024);for(let F=0;F<16;F++)U(V,A,q,t()*2-1,.87,t()*.13-.065,.023);Nt.push(F=>{V.position.set(Math.sin(F*.23)*5,(c?5.4:2.48)+z.energy+Math.sin(F*.65)*.68,-4+Math.cos(F*.23)),V.rotation.set(.27,F*.23+.35,.1*Math.cos(F)),nt.rotation.z=.36*Math.sin(2*F)})}if(o.animals.forEach((V,z)=>wt.animal(V,z,o.action(V))),f(/船|帆/)){const V=L(r,-3.5,0,-4);U(V,G,Y,0,.1,0,1.4,.42,.64),U(V,O,C,0,1.24,0,.07,2.5,.07),U(V,k,q,.35,1.48,0,.74,1.88,.1),Nt.push(z=>V.rotation.z=.09*Math.sin(z))}if(!d&&!v&&(x||f(/花|草|花园/))){let z=function(){return new on({color:16757983,emissive:7481687})};const V=Array.from({length:840},()=>{const X=t()*32-16,ot=t()*32-16;return[X,Z(X,ot),ot,.14+t()*.29]});Lt(new xn(.014,1,4),ut,V.length,(X,ot)=>{const[gt,D,nt,F]=V[ot];X.position.set(gt,D+F*.48,nt),X.scale.set(1,F,1)}),Lt(new gi(1),z(),V.length*5,(X,ot)=>{const[gt,D,nt,F]=V[Math.floor(ot/5)],Q=ot*wi/5;X.position.set(gt+Math.sin(Q)*.048,D+F,nt+Math.cos(Q)*.048),X.scale.set(.036,.038,.064),X.rotation.set(-.38,Q,0,"YXZ")}),Lt(G,H,V.length,(X,ot)=>{const[gt,D,nt,F]=V[ot];X.position.set(gt,D+F+.026,nt),X.rotation.set(0,0,0),X.scale.setScalar(.032)}),Lt(new xn(1,1,3),ut,6200,X=>{const ot=t()*32-16,gt=t()*32-16,D=.06+t()*.23;X.position.set(ot,Z(ot,gt)+D*.4,gt),X.rotation.set(0,t()*wi,.3),X.scale.set(.025,D,.024)})}const qt=n(r,1700,26,13,_?11787519:16770202,v?.17:.092,t);(_||v)&&Nt.push(V=>{const z=qt.geometry.attributes.position;for(let X=0;X<z.count;X++)z.setY(X,(X*1.618+13-V*(_?4:.67)%13)%13);z.needsUpdate=!0});const Ht=i.text.split(/[，。！？、；,!?\n]+/).map(V=>V.trim()).filter(Boolean).flatMap(V=>V.match(/.{1,26}/gu)||[]).slice(0,8);Ht.length||Ht.push(i.title);function Xt(V){const z=w(V,new ue(new Le(.25,.009,8,36),H));z.rotation.x=.56}let At=null;const jt=Ht.map((V,z)=>{const X=z*wi/Ht.length+.2,ot=6+z%3*2,gt=Math.sin(X)*ot,D=4-Math.cos(X)*ot,nt=c?5+z%4*2.3:Z(gt,D)+1.35,F=U(r,new _e(.14),H,gt,nt,D);return F.scale.set(1,1.75,1),e(F,16760160,1.25,0,1),Xt(F),Nt.push(Q=>{F.rotation.y=Q,F.position.y=nt+.15*Math.sin(Q+z)}),F});if(r.traverse(V=>{!s&&V.isMesh&&V.material.isMeshStandardMaterial&&(V.castShadow=!0,V.receiveShadow=!0)}),s&&!d&&!c){const V=new Pn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.015,.009,.065,.49*(1.-smoothstep(.0,.49,length(p))));}"}),z=new di(1.5,1.2);for(const X of wt.targets){if(/星鲸|夜枭|猫头鹰|星塔|灯塔|小屋|鸟居|星瓶|愿灯/.test(X.name))continue;const ot=w(r,new ue(z,V));ot.rotation.x=-Math.PI/2,Nt.push(()=>{const{x:gt,z:D}=X.p.position;ot.position.set(gt,Z(gt,D)+.045,D),ot.rotation.order="YXZ",ot.rotation.x=-Math.PI/2-Math.atan(Z(gt,D+.5)-Z(gt,D-.5)),ot.rotation.y=Math.atan(Z(gt+.5,D)-Z(gt-.5,D))})}}const Vt=n(r,172,1,1,16768135,.16,t);Vt.visible=!1;let Zt=-1/0,N=null;function T(V,z){Zt=z,Vt.position.copy(V),bt.position.copy(V),bt.position.y+=.44}const it=t_({d:i,story:o,art:wt,scene:r,group:L,put:w,shape:U,glow:e,sparks:n,heights:Z,flying:c,gold:H,white:q,burst:T}),Pt=new Set;let j="",lt=0;return{scene:r,flying:c,quest:it,touch(V,z,X){var D;const ot=V.intersectObjects(wt.targets.map(nt=>nt.p),!0).find(nt=>nt.object.isMesh);if(!ot)return;let gt=ot.object;for(;gt&&gt.parent!==r;)gt=gt.parent;if(N=wt.targets.find(nt=>nt.p===gt),!!N){if(it.nearby&&((D=it.step)==null?void 0:D.target)===N){it.act(X);return}!/塔|小屋|鸟居|灯|星瓶/.test(N.name)&&!it.locked&&it.talk.chat(N.name,it.step),j="✧ "+Se(N.name)+" · Spark activated",lt=z+1900,T(ot.point,z),X(920)}},get passed(){return Dt},get nearest(){return At},update(V,z,X,ot,gt=0){tt.value=V,Mt.position.copy(z),$.rotation.y=V*.009;const D=Math.max(0,(X-Zt)/1350),nt=Math.max(0,1-D);for(const ht of wt.targets)ht.energy=Math.max(ht===N?nt:0,Math.min(1,Math.max(0,((ht.reaction||0)-X)/1800)));Vt.visible=D<1,Vt.visible&&(Vt.scale.setScalar(.12+D*1.7),Vt.material.opacity=nt,Vt.rotation.y=D*2),bt.intensity=nt*3,!_&&!v&&(qt.rotation.y=V*.026,qt.position.y=.31*Math.sin(V*.64)),Nt.forEach(ht=>ht(V));const F=z.y;z.y=0,z.clampLength(0,20);const Q=Z(z.x,z.z)+1.6;z.y=c?as.clamp(F,Q,16):Q,it.update(V,z,X,gt);for(const ht of Et){if(!ht.visible)continue;const Ot=ht.worldToLocal(z.clone());if(Math.abs(Ot.z)<.46&&Math.hypot(Ot.x,Ot.y)<1.86){ht.visible=!1,T(ht.position,X),Dt++,ot(550+60*Dt),j=Dt===7?"All seven gates lit":"Star gates · "+Dt+" / 7";const Ut=Jo(i,"gate"+Et.indexOf(ht));Ut&&(j+=" · "+Ut),lt=X+1800}}let mt=1/0;At=null,jt.forEach((ht,Ot)=>{if(Pt.has(Ot))return;const Ut=z.distanceTo(ht.position);Ut<1.85?(T(ht.position,X),Pt.add(Ot),ht.visible=!1,j=[Ht[Ot],Jo(i,"piece"+Ot)].filter(Boolean).join(" · "),lt=X+5500,ot(680+Ot*50)):Ut<mt&&(mt=Ut,At=ht.position)});const Tt=At?Math.atan2(At.x-z.x,z.z-At.z)+gt:0,Bt="↑↗→↘↓↙←↖"[(Math.round(Tt*8/wi)%8+8)%8];return[X<lt?"「"+j+"」":Pt.size===Ht.length?"All fragments found":Bt+"  Find a spark · "+Math.ceil(mt)+" m",Pt.size+" / "+Ht.length]},dispose(){r.traverse(V=>{var z,X;(z=V.geometry)==null||z.dispose(),(X=V.material)==null||X.dispose(),V.isInstancedMesh&&V.dispose()}),_t.shadow.dispose(),J.dispose(),ft.dispose()}}}const l_=""+new URL("atlas-small-1HOPauSb.webp",import.meta.url).href,c_=""+new URL("atlas-CKfR4c88.webp",import.meta.url).href,Jn=Math.PI*2,Ue=i=>document.querySelector(i);function Zc(i){let t=17;for(const e of i)t=Math.imul(t,31)+e.charCodeAt(0)>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function f_(i,t,e,n,s,r,o){const a=new px({canvas:i,antialias:!0}),l=new tr,c=new nn(68,1,.04,65);l.background=new ne(1381440),l.fog=new gs(2170960,.055);const u=c.position;u.set(0,1.56,t.length?-1:2);let f=(e==null?void 0:e.yaw)||0,p=(e==null?void 0:e.pitch)??(t.length?0:.28),d=(e==null?void 0:e.idx)||0,x=null;e&&u.copy(e.pos);const v=new AbortController,m=(F,Q,mt)=>F.addEventListener(Q,mt,{signal:v.signal}),h=matchMedia("(pointer:coarse), (max-width:700px)").matches;let _=h?1.25:1.6;function S(){a.setPixelRatio(Math.min(devicePixelRatio,_)),a.setSize(innerWidth,innerHeight),c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix()}S(),m(window,"resize",S);function M(F,Q,mt,Tt=0,Bt=0,ht=0){const Ot=new ue(Q,mt);return F.add(Ot),Ot.position.set(Tt,Bt,ht),Ot}const b=F=>new Re(F),y=new on({color:16761964,metalness:.48,roughness:.25}),g=new on({color:2433086});l.add(new nr(16772607,11638271,1.6));const E=new hs(16768687,2.6);E.position.set(3,5,3),l.add(E);function I(F,Q,mt,Tt=.015,Bt=y){const ht=M(F,new Le(Q,Tt,8,80),Bt,0,mt);return ht.rotation.x=Math.PI/2,ht}const w=new dd().load(h?l_:c_,()=>{L[1].needsUpdate=!0}),L=[0,1].map(F=>{const Q=F?w.clone():w;return Q.colorSpace=fn,Q.repeat.x=.497,Q.offset.x=F*.5+.001,Q.anisotropy=4,Q}),O=new di(4.31,8.58),A=new De(.14,.19,8.6,12);for(let F=0;F<12;F++){const Q=new Pe;l.add(Q),Q.rotation.y=Jn*F/12;const mt=L[+(F%3===0)];M(Q,O,b({map:mt,color:13024746}),0,4.29,-8),M(Q,O,b({map:mt,color:8879817}),0,-4.29,-8).scale.y=-1,M(Q,A,g,2.14,4.3,-7.89);for(const Tt of[.22,7.98,8.4])M(Q,new De(.25,.26,.12,12),y,2.14,Tt,-7.89)}M(l,new us(8.5,100),b({color:593193,transparent:!0,opacity:.77}),0,0).rotation.x=-Math.PI/2;for(const F of[1.2,1.32,3.21,3.28,4.75,4.83,7.5])I(l,F,.012,.01);for(let F=0;F<48;F++){const Q=Jn*F/48,mt=M(l,new _e(.08),y,Math.sin(Q)*3.06,.018,Math.cos(Q)*3.06);mt.rotation.y=Q,mt.scale.set(.48,.12,F%4?1:3)}for(const F of[5.8,6.1,8.48])I(l,F===8.48?8:2.7,F,.045);const G=document.createElement("canvas");G.width=G.height=128;const k=G.getContext("2d"),U=k.createRadialGradient(64,64,0,64,64,64);U.addColorStop(0,"white"),U.addColorStop(.28,"#ffffff60"),U.addColorStop(1,"#ffffff00"),k.fillStyle=U,k.fillRect(0,0,128,128);const H=new kh(G);function q(F,Q,mt,Tt,Bt){const ht=new Fh(new yu({map:H,color:Q,transparent:!0,opacity:Bt,blending:Xs,depthWrite:!1}));return ht.scale.setScalar(mt),ht.position.y=Tt,F.add(ht),ht}function C(F,Q,mt,Tt,Bt,ht,Ot=Math.random){const Ut=[];for(let ae=0;ae<Q;ae++){const It=Ot()*Jn,Ct=Math.sqrt(Ot())*mt;Ut.push(Math.sin(It)*Ct,Ot()*Tt,Math.cos(It)*Ct)}const Ft=new Oe;Ft.setAttribute("position",new de(Ut,3));const Jt=new wu(Ft,new al({color:Bt,size:ht,map:H,transparent:!0,depthWrite:!1,blending:Xs}));return F.add(Jt),Jt}const Y=C(l,2600,8,11,16768415,.073);C(l,2600,14,3,11656703,.12).position.y=8.5;const ut=[];for(let F=0;F<3;F++)I(l,1.25+F*.28,4.8,.019).rotation.set(.55+F*.9,F*1.7,.4);const _t=M(l,new ke(.44,36,24),b({color:16772541}),0,4.8);q(_t,16759912,4,0,.83);for(let F=0;F<12;F++){const Q=F*Jn/12,mt=M(l,new _e(.1),b({color:16766090}),Math.sin(Q)*2.7,5.94,Math.cos(Q)*2.7);mt.scale.y=1.7}function bt(F,Q){const mt=Zc(F.id+F.text),Tt=Q*Jn/12,Bt=new Pe;l.add(Bt),Bt.position.set(Math.sin(Tt)*4,0,-Math.cos(Tt)*4);const ht=new ne(F.hue).offsetHSL((mt()-.5)*.12,0,-.09);for(const[Ie,Ye,In,pn,Wn]of[[.47,.56,.08,.16,g],[.22,.37,.48,.68,g],[.44,.22,.87,.17,y],[.46,.46,.98,.09,g]])M(Bt,new De(Ie,Ye,pn,32),Wn,0,In);for(const[Ie,Ye]of[[.55,.065],[.47,.16],[.32,.4],[.245,.74],[.46,1.025]])I(Bt,Ie,Ye);I(Bt,.34,1.03,.012,b({color:ht}));const Ot=new Pe;Bt.add(Ot),Ot.position.y=1.56;const Ut=.24+mt()*.105,Ft=.85+mt()*.42,Jt=mt()*.13,ae=[[0,-.31],[.16,-.3],[Ut,-.21],[Ut+.028,-Jt],[Ut,.08],[.12,.24],[.085,.29],[.09,.39]],It=new ul(ae.map(([Ie,Ye])=>new Gt(Ie,Ye*Ft))),Ct=new fl(It.getPoints(44),48),Wt=new Pn({transparent:!0,depthWrite:!1,uniforms:{tint:{value:ht}},vertexShader:`
 varying vec3 N,V;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`
 varying vec3 N,V;uniform vec3 tint;
 void main(){vec3 n=normalize(N),v=normalize(V);float f=pow(1.-abs(dot(n,v)),2.);
 float s=pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.6,.7,.3)))),28.);
 gl_FragColor=vec4(tint*(.52+f)+vec3(f*.85+s),.23+.73*f+.68*s);
 #include <colorspace_fragment>
 }`});M(Ot,Ct,Wt);const te=M(Ot,new gi(.084+mt()*.04,0),new ad({color:ht,emissive:ht,emissiveIntensity:.65,flatShading:!0})),ie=I(Ot,.177,0,.005);ie.rotation.z=mt()*3,ie.rotation.x=mt()*2,C(Ot,85,Ut*.74,.34,16777215,.026,mt).position.y=-.18,q(Ot,ht,1.6,0,.48),q(Ot,ht,.68,0,.95);const we=.39*Ft;for(const Ie of[we,we-.085])I(Ot,.104,Ie,.019);M(Ot,new De(.083,.07,.112,20),y,0,we+.052),M(Ot,new _e(.058),b({color:ht}),0,we+.15),I(Ot,.161,-.298*Ft,.014);const be=M(Ot,new ke(.43,12,8),b({visible:!1}));be.userData.i=Q,ut.push({base:Bt,body:Ot,core:te,hit:be,phase:mt()*Jn})}const tt=Math.floor(d/12)*12;t.slice(tt,tt+12).forEach(bt);const at=new Pe;l.add(at);for(let F=0;F<36;F++){const Q=Jn*F/36,mt=2.5+Math.sin(7*Q)*1.3,Tt=M(at,new _e(.06),b({color:F%2?16768161:10091263}),Math.sin(Q)*mt,3.4+Math.cos(Q*5)*.64,Math.cos(Q)*mt);Tt.scale.y=1.8,q(Tt,Tt.material.color,.78,0,.7)}const Mt=Ue("#help"),$=Ue("#focusDream"),st=Ue("#stick"),Z=new Set,dt=new Gt,W=new _l,J=getComputedStyle(st).display!=="none";function ft(F){if(d=(F+t.length)%t.length,Math.floor(d/12)*12!==tt){o({idx:d,pos:new K(0,1.56,0),yaw:-d%12*Jn/12,pitch:0});return}x=ut[d-tt].base.position.clone().multiplyScalar(.51),x.y=1.56,s(460+d%12*24)}let xt=!1,Lt,ct=null,Nt=null,Et,Dt=0;const Rt=Ue("#room"),St=Ue("#back");let rt=null;const wt=document.createElement("button");wt.id="gate",wt.textContent=Se("✧ 伙伴家园");const B=Ox(Rt,wt,t.length>0),qt=tf(Ue("#tourBar"),jt),Ht=Lx(Ue("#tourBar"),t,F=>{const Q=F%12*Jn/12;o({idx:F,yaw:-Q,pitch:0,pos:new K(Math.sin(Q)*2,1.56,-Math.cos(Q)*2),direct:!0})}),Xt=document.createElement("button");Xt.id="sail",Xt.textContent=P("✧ 每周探险","✧ Weekly quest"),Ue("#tourBar").append(Xt),Xt.onclick=()=>{rt||ct||Nt||(Pt(),B.close(),Rt.classList.add("visiting"),At(!1))};function At(F,Q=0){rt==null||rt.dispose(),Pt(),rt=(F?Rx:Ax)({reset:Pt,joy:dt,chart:()=>At(!F,Q),id:Q,swap:()=>At(!1,(Q+1)%4),room:Rt,renderer:a,glow:q,sparks:C,keys:Z,exit:Vt,still:n,ping:s})}function jt(F,Q){var Bt;if(["home","plant","wish","decor"].includes(F)&&B.invite()){rt&&Vt();return}if(F==="dream"){rt&&Vt(),B.close(),$.click();return}rt||wt.click();const mt=Ue("#haven");if(!mt)return;const Tt={expand:"expand",plant:"tab1",decor:"tab2",home:"tab0"}[F];Tt&&!(F==="home"&&mt.querySelector("#starterTask:not([hidden])"))&&((Bt=mt.querySelector('[data-action="'+Tt+'"]'))==null||Bt.click()),(F==="gather"||F==="wish")&&(mt.querySelector('[data-life="open"]').click(),F==="wish"&&Ue("#islandLife [data-life=tab4]").click()),mt.querySelector("section p").textContent=Q}function Vt(){try{qt(An()),Ht()}catch{}Pt(),rt==null||rt.dispose(),rt=null,Rt.classList.remove("visiting")}wt.onclick=()=>{ct||rt||Nt||(Pt(),B.close(),Rt.classList.add("visiting"),rt=Wx(Rt,a,q,C,n,s,Vt,Z,dt,Pt,jt))};function Zt(F){B.close();const Q=t[F],mt=ut[F-tt];Cx(Q),Et={idx:F,pos:u.clone(),yaw:f,pitch:p},x=null,Pt(),lt=null,a.shadowMap.enabled=!h,a.shadowMap.type=Os,ct=a_(Q,Zc(Q.id+Q.text),q,C,h),Lt=Xx(Rt,ct.quest,s,()=>xt=!1);const Tt=mt.body.getWorldPosition(new K),Bt=new nn(68,c.aspect,.04,80);if(Bt.position.set(0,ct.flying?5:1.6,c.aspect<.6?5.35:4),ct.flying){const Ft=document.createElement("div");Ft.id="flight",Ft.innerHTML='<button aria-label="Up">↑</button><button aria-label="Down">↓</button>',Rt.append(Ft);for(const[Jt,ae]of[...Ft.children].entries()){const It=Jt?"lower":"raise";ae.onpointerdown=Ct=>{ae.setPointerCapture(Ct.pointerId),Z.add(It)},ae.onlostpointercapture=()=>Z.delete(It)}}const ht=new Rn(h?384:640,h?384:640),Ot=M(l,new us(1,64),b({map:ht.texture,transparent:!0,depthTest:!1,fog:!1}));Ot.renderOrder=100,Ot.position.copy(Tt),Nt={begin:performance.now(),center:Tt,view:Bt,rt:ht,portal:Ot,from:c.quaternion.clone(),to:null};const Ut=c.clone();Ut.lookAt(Tt),Nt.to=Ut.quaternion,Rt.className="entering",St.textContent="‹ Museum",St.onclick=()=>o(Et),Ue("#add").textContent="Journal",Ue("#add").onclick=()=>r(Q,Et),Ue(".heading").firstChild.textContent="✧　"+Se(Q.title)+"　✧",Ue(".heading div").textContent="",$.textContent="Follow light",$.onclick=()=>{if(Q.id==="SKY"&&(ct.passed>=7||!ct.nearest))return o(Et);ct.quest.stop(),xt=!xt},i.setAttribute("aria-label","Dream world")}function N(){if(!Nt)return;const{rt:F,portal:Q}=Nt;l.remove(Q),Q.geometry.dispose(),Q.material.dispose(),F.dispose(),Nt=null}function T(F){const{begin:Q,center:mt,view:Tt,rt:Bt,portal:ht,from:Ot,to:Ut}=Nt,Ft=n?1:Math.min(1,Math.max(0,(F-Q)/2700)),Jt=Ft*Ft*(3-2*Ft);u.lerpVectors(Et.pos,mt,Jt*.982),c.quaternion.slerpQuaternions(Ot,Ut,Math.min(1,Jt*3)),ht.quaternion.copy(c.quaternion),ht.scale.setScalar(.105+.32*Jt),ht.material.opacity=Math.min(1,Ft*4);const ae=c.aspect;Tt.aspect=ae,Tt.updateProjectionMatrix();const It=2*u.distanceTo(mt)*Math.tan(c.fov*Math.PI/360),Ct=ht.scale.x*2/It;Bt.texture.repeat.set(Ct/ae,Ct),Bt.texture.offset.set(.5-Ct/ae/2,.5-Ct/2),ct.update(n?0:Ft,Tt.position,F,s),a.setRenderTarget(Bt),a.render(ct.scene,Tt),a.setRenderTarget(null),a.render(l,c),(Ct>Math.hypot(1,ae)||Ft===1)&&(N(),f=p=0,u.copy(Tt.position),Dt=n?0:Ft,Rt.className="dreaming",Pt(),s(1046))}function it(F){if(ct)return;const Q=ut[F-tt];if(Math.hypot(u.x-Q.base.position.x,u.z-Q.base.position.z)>2.65){ft(F);return}s(880),Zt(F)}Ue("#prev").onclick=()=>ft(d-1),Ue("#next").onclick=()=>ft(d+1),$.onclick=()=>t.length?it(d):Ue("#add").click();for(const F of["#prev","#next"])Ue(F).hidden=t.length<2;m(window,"keydown",F=>{if(!document.querySelector("#friends,#islandLife[open],#weekBook[open],#album[open]")){if(rt){F.code==="Escape"?Vt():Z.add(F.code);return}if(F.code==="KeyE"&&t.length&&!F.repeat){ct&&!Nt?Lt.activate():it(d);return}if(ct&&F.code==="Escape"){o(Et);return}ct!=null&&ct.flying&&F.code==="Space"&&F.preventDefault(),Z.add(F.code)}}),m(window,"keyup",F=>Z.delete(F.code));function Pt(){Z.clear(),dt.set(0,0),st.firstChild.style.transform=""}m(window,"blur",Pt);function j(F){const Q=st.getBoundingClientRect();dt.set(F.clientX-Q.left-48,F.clientY-Q.top-48).clampLength(0,34),st.firstChild.style.transform="translate("+dt.x+"px,"+dt.y+"px)",dt.divideScalar(34)}st.onpointerdown=F=>{st.setPointerCapture(F.pointerId),j(F)},st.onpointermove=F=>{st.hasPointerCapture(F.pointerId)&&j(F)},st.onlostpointercapture=()=>{dt.set(0,0),st.firstChild.style.transform=""};let lt;i.onpointerdown=F=>{lt||(i.setPointerCapture(F.pointerId),rt==null||rt.start(F),lt={x:F.clientX,y:F.clientY,id:F.pointerId,total:0})},i.onpointermove=F=>{if((lt==null?void 0:lt.id)!==F.pointerId)return;const Q=F.clientX-lt.x,mt=F.clientY-lt.y;if(lt.total+=Math.hypot(Q,mt),lt.x=F.clientX,lt.y=F.clientY,rt)return rt.move(F,Q,mt,lt.total);lt.total>5&&(x=null,f-=Q*.005,p=as.clamp(p-mt*.004,-1.18,1.4))},i.onpointercancel=F=>{F.pointerId===(lt==null?void 0:lt.id)&&(rt==null||rt.finish(!0),lt=null)},i.onpointerup=F=>{if((lt==null?void 0:lt.id)!==F.pointerId)return;const Q=lt.total<6;if(lt=null,rt==null||rt.finish(Q),!Q||Nt)return;if(rt)return rt.tap(F);if(W.setFromCamera(new Gt(2*F.clientX/innerWidth-1,1-2*F.clientY/innerHeight),c),ct){ct.touch(W,performance.now(),s);return}const mt=W.intersectObjects(ut.map(Tt=>Tt.hit),!1)[0];mt&&it(tt+mt.object.userData.i)};let V=performance.now();const z=new K,X=new K,ot=new K(0,1,0);let gt=0,D=0;function nt(F){var It;const Q=Math.min(.075,(F-V)/1e3);if(V=F,rt)return rt.frame(F);if(Nt){T(F);return}if(h&&!document.hidden&&(gt++,D+=Q,gt===60)){const Ct=D>2.25?Math.max(.85,_-.2):D<1.25?Math.min(1.25,_+.1):_;Ct!==_&&(_=Ct,S()),gt=D=0}const mt=n?0:F*.001;Y.rotation.y=mt*.018,at.rotation.y=mt*.038;const Tt=Ct=>Number(Z.has(Ct)),Bt=Tt("ArrowLeft")-Tt("ArrowRight");if(f+=Bt*Q*1.8,z.set(Tt("KeyD")-Tt("KeyA")+dt.x,0,Tt("KeyS")-Tt("KeyW")+Tt("ArrowDown")-Tt("ArrowUp")+dt.y).clampLength(0,1),ct!=null&&ct.quest.talk.current){xt=!1,Pt(),Lt.update();const Ct=u.clone(),Wt=c.quaternion.clone();ct.quest.frameSpeaker(c),a.render(ct.scene,c),u.copy(Ct),c.quaternion.copy(Wt);return}if(ct){const Ct=ct.flying?Math.sign(Tt("Space")+Tt("raise")-Tt("ShiftLeft")-Tt("ShiftRight")-Tt("lower")):0;(z.lengthSq()||Bt||lt||Ct)&&(xt=!1,ct.quest.stop());const Wt=ct.quest.destination||(xt?ct.nearest:null);if(Wt){z.subVectors(Wt,u),ct.flying||(z.y=0);const Ye=Math.atan2(-z.x,-z.z)-f;f+=Math.atan2(Math.sin(Ye),Math.cos(Ye))*(n?1:1-Math.exp(-Q*5)),p*=Math.exp(-Q*5);const In=z.length(),pn=ct.quest.destination?ct.quest.stopDistance:.6;u.addScaledVector(z.normalize(),n?Math.max(0,In-pn):Math.min(In,Q*4.4*ct.quest.boost))}else ct.flying&&(z.applyAxisAngle(new K(1,0,0),p),Ct&&(z.y=Ct)),u.addScaledVector(z.applyAxisAngle(ot,f),Q*(ct.flying?6.4:4.2));c.rotation.set(p,f,0,"YXZ"),Dt+=n?0:Q;const[te,ie]=ct.update(Dt,u,F,s,f);Lt.update(),(te.startsWith("「")||!ct.nearest)&&(xt=!1);const we=((It=t[d])==null?void 0:It.id)==="SKY"&&(ct.passed>=7||!ct.nearest);$.hidden=!we&&(!ct.nearest||te.startsWith("「"));const be=we?"✧ My museum":xt?"Stop":"Follow light";$.textContent!==be&&($.textContent=be),Mt.textContent!==te&&(Mt.textContent=te);const Ie=ct.flying?(J?"Hold ↑ ↓ to fly":"Space up · Shift down")+"　"+u.y.toFixed(1)+" m　✦ "+ie+"　◎ "+ct.passed+"/7":"Fragments　"+ie;Ue(".heading div").textContent!==Ie&&(Ue(".heading div").textContent=Ie),a.render(ct.scene,c);return}if((z.lengthSq()||Bt)&&(x=null),x){const Ct=n?1:1-Math.exp(-Q*5);u.lerp(x,Ct);const Wt=Math.atan2(-x.x,-x.z)-f;f+=Math.atan2(Math.sin(Wt),Math.cos(Wt))*Ct,p*=1-Ct,u.distanceTo(x)<.01&&Math.cos(Wt)>.999&&(x=null)}else u.addScaledVector(z.applyAxisAngle(ot,f),Q*2.9);u.y=0,u.clampLength(0,7.35);for(const Ct of ut)z.subVectors(u,Ct.base.position),z.length()<.83&&u.copy(Ct.base.position).add(z.setLength(.83));u.y=1.56,c.rotation.set(p,f,0,"YXZ"),c.getWorldDirection(X);let ht=.86;ut.forEach(({body:Ct,base:Wt,core:te,phase:ie},we)=>{Ct.position.y=1.56+.053*Math.sin(mt*1.45+ie),Ct.rotation.y=mt*.47+ie,te.rotation.x=mt+ie,z.subVectors(Wt.position,u),z.y=0;const be=z.normalize().dot(X);!x&&be>ht&&(ht=be,d=tt+we)});const Ot=ut[d-tt],Ut=Ot&&Math.hypot(u.x-Ot.base.position.x,u.z-Ot.base.position.z)<=2.65,Ft=Ot?(Ut?"Visit":"Approach")+" · "+Se(t[d].title):"Write a dream",Jt=t[d],ae=Jt?(t.length>12?"Room "+(tt/12+1)+" · ":"")+Jt.date+"　·　"+Jt.symbols.split(" · ")[0]+"　·　"+(d+1)+" / "+t.length:"Write a dream to light a bottle";Ue(".heading div").textContent!==ae&&(Ue(".heading div").textContent=ae),$.textContent!==Ft&&($.textContent=Ft,Mt.textContent=J?"Move with joystick · Drag to look · Tap a bottle":"WASD to move · Drag to look · Press E"),a.render(l,c)}return e!=null&&e.direct&&(c.rotation.set(p,f,0,"YXZ"),Zt(d)),e!=null&&e.direct||B.start(),a.setAnimationLoop(nt),()=>{N(),Vt(),ct==null||ct.dispose(),v.abort(),a.setAnimationLoop(null),l.traverse(F=>{var Q,mt;(Q=F.geometry)==null||Q.dispose(),(mt=F.material)==null||mt.dispose()}),L.forEach(F=>F.dispose()),H.dispose(),a.dispose(),a.forceContextLoss()}}export{f_ as explore};
