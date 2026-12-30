import{s as F,j as is,l as En,t as Qs,p as cn,a as xe,c as Bn,f as ci,i as Ps,b as Ko,d as Kc,e as Or,g as Yr,r as sf,h as fo,k as rf,m as Di,n as xi,o as of,q as af,u as Cl,v as lf,w as Br,x as cf,y as Zo,z as uf,A as ho,B as ff,C as Is,D as hf,E as Jo,F as df,G as pf}from"./index-BvCrvTzS.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xa="188",mf=0,Pl=1,gf=2,Ns=1,_f=2,Ls=3,wi=0,Qe=1,Sn=2,es=0,Us=1,Hs=2,Ll=3,Dl=4,xf=5,Qi=100,vf=101,Mf=102,Sf=103,yf=104,bf=200,Ef=201,wf=202,Tf=203,Zc=204,Jc=205,Af=206,Rf=207,Cf=208,Pf=209,Lf=210,Df=211,If=212,Nf=213,Uf=214,$o=0,Qo=1,jo=2,Vs=3,ta=4,ea=5,na=6,ia=7,qa=0,Ff=1,Of=2,$n=0,$c=1,Qc=2,jc=3,tu=4,eu=5,nu=6,iu=7,su=300,ui=301,Ti=302,zr=303,kr=304,sa=1e3,Zn=1001,ra=1002,Ce=1003,po=1004,Il=1005,en=1006,Bf=1007,ss=1008,an=1009,ru=1010,ou=1011,Ws=1012,Ya=1013,zn=1014,ln=1015,kn=1016,Ka=1017,Za=1018,rs=1020,au=35902,lu=35899,cu=1021,uu=1022,Fn=1023,jn=1026,Yn=1027,Ja=1028,$a=1029,Ai=1030,Qa=1031,ja=1033,Gr=33776,Hr=33777,Vr=33778,Wr=33779,oa=35840,aa=35841,la=35842,ca=35843,ua=36196,fa=37492,ha=37496,da=37488,pa=37489,Kr=37490,ma=37491,ga=37808,_a=37809,xa=37810,va=37811,Ma=37812,Sa=37813,ya=37814,ba=37815,Ea=37816,wa=37817,Ta=37818,Aa=37819,Ra=37820,Ca=37821,Pa=36492,La=36494,Da=36495,Ia=36283,Na=36284,Zr=36285,Ua=36286,zf=3200,Jr=0,kf=1,li="",on="srgb",$r="srgb-linear",Qr="linear",_e="srgb",mo=7680,Gf=519,Hf=512,Vf=513,Wf=514,fu=515,Xf=516,qf=517,hu=518,du=519,pu=35044,Nl="300 es",yn=2e3,Xs=2001;function Yf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kf(){const i=qs("canvas");return i.style.display="block",i}const Ul={};function jr(...i){const t="THREE."+i.shift();console.log(t,...i)}function mu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ne(...i){i=mu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function de(...i){i=mu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function bn(...i){const t=i.join(" ");t in Ul||(Ul[t]=!0,ne(...i))}function Zf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Jf={[$o]:$o,[jo]:na,[ta]:ta,[Vs]:ea,[Qo]:Qo,[na]:jo,[ia]:ia,[ea]:Vs};class Pi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Fl=1234567;const Fs=Math.PI/180,Ys=180/Math.PI;function di(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function tl(i,t){return(i%t+t)%t}function $f(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Qf(i,t,e){return i!==t?(e-i)/(t-i):0}function Os(i,t,e){return(1-e)*i+e*t}function jf(i,t,e,n){return Os(i,t,1-Math.exp(-e*n))}function th(i,t=1){return t-Math.abs(tl(i,t*2)-t)}function eh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function nh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ih(i,t){return i+Math.floor(Math.random()*(t-i+1))}function sh(i,t){return i+Math.random()*(t-i)}function rh(i){return i*(.5-Math.random())}function oh(i){i!==void 0&&(Fl=i);let t=Fl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ah(i){return i*Fs}function lh(i){return i*Ys}function ch(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function uh(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function to(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fh(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),p=o((t-n)/2),h=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*f,l*p,a*c);break;case"YZY":i.set(l*p,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*p,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*h,a*c);break;case"YXY":i.set(l*h,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*h,a*u,a*c);break;default:ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function el(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=oo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function nl(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=oo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const os={DEG2RAD:Fs,RAD2DEG:Ys,generateUUID:di,clamp:se,euclideanModulo:tl,mapLinear:$f,inverseLerp:Qf,lerp:Os,damp:jf,pingpong:th,smoothstep:eh,smootherstep:nh,randInt:ih,randFloat:sh,randFloatSpread:rh,seededRandom:oh,degToRad:ah,radToDeg:lh,isPowerOfTwo:ch,ceilPowerOfTwo:uh,floorPowerOfTwo:to,setQuaternionFromProperEuler:fh,normalize:nl,denormalize:el},Ml=class Ml{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ml.prototype.isVector2=!0;let kt=Ml;class hs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],p=r[o+0],h=r[o+1],g=r[o+2],v=r[o+3];if(f!==v||l!==p||c!==h||u!==g){let m=l*p+c*h+u*g+f*v;m<0&&(p=-p,h=-h,g=-g,v=-v,m=-m);let d=1-a;if(m<.9995){const x=Math.acos(m),y=Math.sin(x);d=Math.sin(d*x)/y,a=Math.sin(a*x)/y,l=l*d+p*a,c=c*d+h*a,u=u*d+g*a,f=f*d+v*a}else{l=l*d+p*a,c=c*d+h*a,u=u*d+g*a,f=f*d+v*a;const x=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=x,c*=x,u*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],p=r[o+1],h=r[o+2],g=r[o+3];return t[e]=a*g+u*f+l*h-c*p,t[e+1]=l*g+u*p+c*f-a*h,t[e+2]=c*g+u*h+a*p-l*f,t[e+3]=u*g-a*f-l*p-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),p=l(n/2),h=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*u*f+c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f-p*h*g;break;case"YXZ":this._x=p*u*f+c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f+p*h*g;break;case"ZXY":this._x=p*u*f-c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f-p*h*g;break;case"ZYX":this._x=p*u*f-c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f+p*h*g;break;case"YZX":this._x=p*u*f+c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f-p*h*g;break;case"XZY":this._x=p*u*f-c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f+p*h*g;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],p=n+a+f;if(p>0){const h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(n>a&&n>f){const h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>f){const h=2*Math.sqrt(1+a-n-f);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+f-n-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Sl=class Sl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ol.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ol.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return go.copy(this).projectOnVector(t),this.sub(go)}reflect(t){return this.sub(go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sl.prototype.isVector3=!0;let Z=Sl;const go=new Z,Ol=new hs,yl=class yl{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],p=n[2],h=n[5],g=n[8],v=s[0],m=s[3],d=s[6],x=s[1],y=s[4],M=s[7],E=s[2],S=s[5],_=s[8];return r[0]=o*v+a*x+l*E,r[3]=o*m+a*y+l*S,r[6]=o*d+a*M+l*_,r[1]=c*v+u*x+f*E,r[4]=c*m+u*y+f*S,r[7]=c*d+u*M+f*_,r[2]=p*v+h*x+g*E,r[5]=p*m+h*y+g*S,r[8]=p*d+h*M+g*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,p=a*l-u*r,h=c*r-o*l,g=e*f+n*p+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=f*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=p*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=h*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_o.makeScale(t,e)),this}rotate(t){return bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_o.makeRotation(-t)),this}translate(t,e){return bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yl.prototype.isMatrix3=!0;let ie=yl;const _o=new ie,Bl=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zl=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hh(){const i={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$r]:{primaries:t,whitePoint:n,transfer:Qr,toXYZ:Bl,fromXYZ:zl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Bl,fromXYZ:zl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}const fe=hh();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ii;class dh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ii===void 0&&(Ii=qs("canvas")),Ii.width=t.width,Ii.height=t.height;const s=Ii.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ii}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ph=0;class il{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xo(s[o].image)):r.push(xo(s[o]))}else r=xo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}let mh=0;const vo=new Z;class ze extends Pi{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=Zn,s=Zn,r=en,o=ss,a=Fn,l=an,c=ze.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=di(),this.name="",this.source=new il(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vo).x}get height(){return this.source.getSize(vo).y}get depth(){return this.source.getSize(vo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sa:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sa:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=su;ze.DEFAULT_ANISOTROPY=1;const bl=class bl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=se(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],f=l[8],p=l[1],h=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(h+1)/2,E=(d+1)/2,S=(u+p)/4,_=(f+v)/4,w=(g+m)/4;return y>M&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=_/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=w/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(p-u)*(p-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(f-v)/x,this.z=(p-u)/x,this.w=Math.acos((c+h+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bl.prototype.isVector4=!0;let ye=bl;class gh extends Pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){const a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new il(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wn extends gh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class gu extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _h extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const ro=class ro{constructor(t,e,n,s,r,o,a,l,c,u,f,p,h,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,p,h,g,v,m)}set(t,e,n,s,r,o,a,l,c,u,f,p,h,g,v,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=p,d[3]=h,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ro().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Ni.setFromMatrixColumn(t,0).length(),r=1/Ni.setFromMatrixColumn(t,1).length(),o=1/Ni.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const p=o*u,h=o*f,g=a*u,v=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+g*c,e[5]=p-v*c,e[9]=-a*l,e[2]=v-p*c,e[6]=g+h*c,e[10]=o*l}else if(t.order==="YXZ"){const p=l*u,h=l*f,g=c*u,v=c*f;e[0]=p+v*a,e[4]=g*a-h,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-g,e[6]=v+p*a,e[10]=o*l}else if(t.order==="ZXY"){const p=l*u,h=l*f,g=c*u,v=c*f;e[0]=p-v*a,e[4]=-o*f,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*u,e[9]=v-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const p=o*u,h=o*f,g=a*u,v=a*f;e[0]=l*u,e[4]=g*c-h,e[8]=p*c+v,e[1]=l*f,e[5]=v*c+p,e[9]=h*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const p=o*l,h=o*c,g=a*l,v=a*c;e[0]=l*u,e[4]=v-p*f,e[8]=g*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*f+g,e[10]=p-v*f}else if(t.order==="XZY"){const p=o*l,h=o*c,g=a*l,v=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=p*f+v,e[5]=o*u,e[9]=h*f-g,e[2]=g*f-h,e[6]=a*u,e[10]=v*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xh,t,vh)}lookAt(t,e,n){const s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),si.crossVectors(n,sn),si.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),si.crossVectors(n,sn)),si.normalize(),sr.crossVectors(sn,si),s[0]=si.x,s[4]=sr.x,s[8]=sn.x,s[1]=si.y,s[5]=sr.y,s[9]=sn.y,s[2]=si.z,s[6]=sr.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],p=n[9],h=n[13],g=n[2],v=n[6],m=n[10],d=n[14],x=n[3],y=n[7],M=n[11],E=n[15],S=s[0],_=s[4],w=s[8],D=s[12],b=s[1],P=s[5],O=s[9],R=s[13],q=s[2],G=s[6],z=s[10],U=s[14],W=s[3],I=s[7],j=s[11],pt=s[15];return r[0]=o*S+a*b+l*q+c*W,r[4]=o*_+a*P+l*G+c*I,r[8]=o*w+a*O+l*z+c*j,r[12]=o*D+a*R+l*U+c*pt,r[1]=u*S+f*b+p*q+h*W,r[5]=u*_+f*P+p*G+h*I,r[9]=u*w+f*O+p*z+h*j,r[13]=u*D+f*R+p*U+h*pt,r[2]=g*S+v*b+m*q+d*W,r[6]=g*_+v*P+m*G+d*I,r[10]=g*w+v*O+m*z+d*j,r[14]=g*D+v*R+m*U+d*pt,r[3]=x*S+y*b+M*q+E*W,r[7]=x*_+y*P+M*G+E*I,r[11]=x*w+y*O+M*z+E*j,r[15]=x*D+y*R+M*U+E*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],p=t[10],h=t[14],g=t[3],v=t[7],m=t[11],d=t[15],x=l*h-c*p,y=a*h-c*f,M=a*p-l*f,E=o*h-c*u,S=o*p-l*u,_=o*f-a*u;return e*(v*x-m*y+d*M)-n*(g*x-m*E+d*S)+s*(g*y-v*E+d*_)-r*(g*M-v*S+m*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],p=t[10],h=t[11],g=t[12],v=t[13],m=t[14],d=t[15],x=e*a-n*o,y=e*l-s*o,M=e*c-r*o,E=n*l-s*a,S=n*c-r*a,_=s*c-r*l,w=u*v-f*g,D=u*m-p*g,b=u*d-h*g,P=f*m-p*v,O=f*d-h*v,R=p*d-h*m,q=x*R-y*O+M*P+E*b-S*D+_*w;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/q;return t[0]=(a*R-l*O+c*P)*G,t[1]=(s*O-n*R-r*P)*G,t[2]=(v*_-m*S+d*E)*G,t[3]=(p*S-f*_-h*E)*G,t[4]=(l*b-o*R-c*D)*G,t[5]=(e*R-s*b+r*D)*G,t[6]=(m*M-g*_-d*y)*G,t[7]=(u*_-p*M+h*y)*G,t[8]=(o*O-a*b+c*w)*G,t[9]=(n*b-e*O-r*w)*G,t[10]=(g*S-v*M+d*x)*G,t[11]=(f*M-u*S-h*x)*G,t[12]=(a*D-o*P-l*w)*G,t[13]=(e*P-n*D+s*w)*G,t[14]=(v*y-g*E-m*x)*G,t[15]=(u*E-f*y+p*x)*G,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,p=r*c,h=r*u,g=r*f,v=o*u,m=o*f,d=a*f,x=l*c,y=l*u,M=l*f,E=n.x,S=n.y,_=n.z;return s[0]=(1-(v+d))*E,s[1]=(h+M)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(h-M)*S,s[5]=(1-(p+d))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(g+y)*_,s[9]=(m-x)*_,s[10]=(1-(p+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ni.set(s[0],s[1],s[2]).length();const a=Ni.set(s[4],s[5],s[6]).length(),l=Ni.set(s[8],s[9],s[10]).length();r<0&&(o=-o),gn.copy(this);const c=1/o,u=1/a,f=1/l;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=u,gn.elements[5]*=u,gn.elements[6]*=u,gn.elements[8]*=f,gn.elements[9]*=f,gn.elements[10]*=f,e.setFromRotationMatrix(gn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=yn,l=!1){const c=this.elements,u=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),h=(n+s)/(n-s);let g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===yn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Xs)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=yn,l=!1){const c=this.elements,u=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),h=-(n+s)/(n-s);let g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===yn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Xs)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ro.prototype.isMatrix4=!0;let me=ro;const Ni=new Z,gn=new me,xh=new Z(0,0,0),vh=new Z(1,1,1),si=new Z,sr=new Z,sn=new Z,kl=new me,Gl=new hs;class ti{constructor(t=0,e=0,n=0,s=ti.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],p=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gl.setFromEuler(this),this.setFromQuaternion(Gl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ti.DEFAULT_ORDER="XYZ";class sl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Mh=0;const Hl=new Z,Ui=new hs,Gn=new me,rr=new Z,xs=new Z,Sh=new Z,yh=new hs,Vl=new Z(1,0,0),Wl=new Z(0,1,0),Xl=new Z(0,0,1),ql={type:"added"},bh={type:"removed"},Fi={type:"childadded",child:null},Mo={type:"childremoved",child:null};let So=!0,yo=!0;class ke extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new Z,e=new ti,n=new hs,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new ie}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=So,this.matrixWorldAutoUpdate=yo,this.matrixWorldNeedsUpdate=!1,this.layers=new sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(Vl,t)}rotateY(t){return this.rotateOnAxis(Wl,t)}rotateZ(t){return this.rotateOnAxis(Xl,t)}translateOnAxis(t,e){return Hl.copy(t).applyQuaternion(this.quaternion),this.position.add(Hl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vl,t)}translateY(t){return this.translateOnAxis(Wl,t)}translateZ(t){return this.translateOnAxis(Xl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rr.copy(t):rr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(xs,rr,this.up):Gn.lookAt(rr,xs,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(Gn),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ql),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bh),Mo.child=t,this.dispatchEvent(Mo),Mo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ql),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,t,Sh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,yh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),p=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),So}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),So=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yo=t}}ke.DEFAULT_UP=new Z(0,1,0);class be extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Eh={type:"move"};class bo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&p>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Eh)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const _u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},vi={h:0,s:0,l:0};function Eo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=tl(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Eo(o,r,t+1/3),this.g=Eo(o,r,t),this.b=Eo(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){const n=_u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return fe.workingToColorSpace(qe.copy(this),t),Math.round(se(qe.r*255,0,255))*65536+Math.round(se(qe.g*255,0,255))*256+Math.round(se(qe.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(qe.copy(this),e);const n=qe.r,s=qe.g,r=qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=on){fe.workingToColorSpace(qe.copy(this),t);const e=qe.r,n=qe.g,s=qe.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+e,_n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_n),t.getHSL(vi),_n.s===0&&(_n.h=vi.h),vi.s===0&&(vi.h=_n.h);const n=Os(_n.h,vi.h,e),s=Os(_n.s,vi.s,e),r=Os(_n.l,vi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new Qt;Qt.NAMES=_u;class ds{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qt(t),this.density=e}clone(){return new ds(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class js extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const xn=new Z,Hn=new Z,wo=new Z,Vn=new Z,Oi=new Z,Bi=new Z,Yl=new Z,To=new Z,Ao=new Z,Ro=new Z,Co=new ye,Po=new ye,Lo=new ye;class Kn{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xn.subVectors(s,e),Hn.subVectors(n,e),wo.subVectors(t,e);const o=xn.dot(xn),a=xn.dot(Hn),l=xn.dot(wo),c=Hn.dot(Hn),u=Hn.dot(wo),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const p=1/f,h=(c*l-a*u)*p,g=(o*u-a*l)*p;return r.set(1-h-g,g,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(o,Vn.y),l.addScaledVector(a,Vn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Co.setScalar(0),Po.setScalar(0),Lo.setScalar(0),Co.fromBufferAttribute(t,e),Po.fromBufferAttribute(t,n),Lo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Co,r.x),o.addScaledVector(Po,r.y),o.addScaledVector(Lo,r.z),o}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),Hn.subVectors(t,e),xn.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),xn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Kn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Oi.subVectors(s,n),Bi.subVectors(r,n),To.subVectors(t,n);const l=Oi.dot(To),c=Bi.dot(To);if(l<=0&&c<=0)return e.copy(n);Ao.subVectors(t,s);const u=Oi.dot(Ao),f=Bi.dot(Ao);if(u>=0&&f<=u)return e.copy(s);const p=l*f-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Oi,o);Ro.subVectors(t,r);const h=Oi.dot(Ro),g=Bi.dot(Ro);if(g>=0&&h<=g)return e.copy(r);const v=h*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Bi,a);const m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return Yl.subVectors(r,s),a=(f-u)/(f-u+(h-g)),e.copy(s).addScaledVector(Yl,a);const d=1/(m+v+p);return o=v*d,a=p*d,e.copy(n).addScaledVector(Oi,o).addScaledVector(Bi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Li{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)),or.applyMatrix4(t.matrixWorld),this.union(or)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(vs),ar.subVectors(this.max,vs),zi.subVectors(t.a,vs),ki.subVectors(t.b,vs),Gi.subVectors(t.c,vs),!Do(wh,zi,ki,Gi,ar)))return!1;ri.subVectors(ki,zi),oi.subVectors(Gi,ki),Mi.subVectors(zi,Gi);let e=[0,-ri.z,ri.y,0,-oi.z,oi.y,0,-Mi.z,Mi.y,ri.z,0,-ri.x,oi.z,0,-oi.x,Mi.z,0,-Mi.x,-ri.y,ri.x,0,-oi.y,oi.x,0,-Mi.y,Mi.x,0];return Do(e,zi,ki,Gi,ar)?(lr.crossVectors(ri,oi),e=[lr.x,lr.y,lr.z],Do(e,zi,ki,Gi,ar)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Wn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],vn=new Z,or=new Li,zi=new Z,ki=new Z,Gi=new Z,ri=new Z,oi=new Z,Mi=new Z,vs=new Z,ar=new Z,lr=new Z,Si=new Z,wh=[1,0,0,0,1,0,0,0,1];function Do(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Si.fromArray(i,r);const a=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=t.dot(Si),c=e.dot(Si),u=n.dot(Si);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const De=new Z,cr=new kt;let Th=0;class Tn extends Pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Th++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pu,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=t!==void 0?oo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):el(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):nl(t,this.array)}}class xu extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class vu extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class le extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Ah=new Li,Ms=new Z,Io=new Z;class ps{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ah.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);const e=Ms.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ms,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(Io)),this.expandByPoint(Ms.copy(t.center).sub(Io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Rh=0;const hn=new me,No=new ke,Hi=new Z,rn=new Li,Ss=new Li,Ln=new Z,ur=new Z,fr=new Z;class Le extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yf(t)?vu:xu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return No.lookAt(t),No.updateMatrix(),this.applyMatrix4(No.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(ur.addVectors(this.boundingBox.min,rn.min),fr.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(ur),this.boundingBox.expandByPoint(fr)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(ur.addVectors(rn.min,Ss.min),fr.addVectors(rn.max,Ss.max),rn.expandByPoint(ur),rn.expandByPoint(fr)):(rn.expandByPoint(Ss.min),rn.expandByPoint(Ss.max))}rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ln));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ln.fromBufferAttribute(a,c),l&&(Hi.fromBufferAttribute(t,c),Ln.add(Hi)),s=Math.max(s,n.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new Z,l[D]=new Z;const u=new Z,f=new Z,p=new Z,h=new kt,g=new kt,v=new kt,m=new Z,d=new Z;function x(D,b,P){c[D]=c[b]=c[P]=1,u.fromBufferAttribute(n,D),f.fromBufferAttribute(n,b),p.fromBufferAttribute(n,P),h.fromBufferAttribute(r,D),g.fromBufferAttribute(r,b),v.fromBufferAttribute(r,P),f.sub(u),p.sub(u),g.sub(h),v.sub(h);const O=1/(g.x*v.y-v.x*g.y);isFinite(O)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(p,-g.y).multiplyScalar(O),d.copy(p).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(O),a[D].add(m),a[b].add(m),a[P].add(m),l[D].add(d),l[b].add(d),l[P].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,b=y.length;D<b;++D){const P=y[D],O=P.start,R=P.count;for(let q=O,G=Math.min(t.count,O+R);q<G;q+=3)x(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const M=new Z,E=new Z,S=new Z,_=new Z;function w(D){S.fromBufferAttribute(s,D),_.copy(S);const b=a[D];M.copy(b),M.sub(S.multiplyScalar(S.dot(b))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),E.crossVectors(_,b);const O=E.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,O)}for(let D=0,b=n.count;D<b;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);const s=new Z,r=new Z,o=new Z,a=new Z,l=new Z,c=new Z,u=new Z,f=new Z;if(t)for(let p=0,h=t.count;p<h;p+=3){const g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,h=e.count;p<h;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(l.length*u);let h=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*u;for(let d=0;d<u;d++)p[g++]=c[h++]}return new Tn(p,u,f)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){const p=c[u],h=t(p,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){const h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],f=r[c];for(let p=0,h=f.length;p<h;p++)u.push(f[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ch{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=pu,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Kl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Kl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Kl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Ze=new Z;class eo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?oo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new eo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):el(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):nl(t,this.data.array)}}const Uo=new Z,Ph=new Z,Lh=new ie;class Mn{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Uo.subVectors(n,e).cross(Ph.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Uo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Lh.getNormalMatrix(t),s=this.coplanarPoint(Uo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Dh=0;class pi extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=di(),this.name="",this.type="Material",this.blending=Us,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Mu extends pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Vi;const ys=new Z,Wi=new Z,Xi=new Z,qi=new kt,bs=new kt,Su=new me,hr=new Z,Es=new Z,dr=new Z,Zl=new kt,Fo=new kt,Jl=new kt;class Ih extends ke{constructor(t=new Mu){if(super(),this.isSprite=!0,this.type="Sprite",Vi===void 0){Vi=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ch(e,5);Vi.setIndex([0,1,2,0,2,3]),Vi.setAttribute("position",new eo(n,3,0,!1)),Vi.setAttribute("uv",new eo(n,2,3,!1))}this.geometry=Vi,this.material=t,this.center=new kt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&de('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wi.setFromMatrixScale(this.matrixWorld),Su.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wi.multiplyScalar(-Xi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;pr(hr.set(-.5,-.5,0),Xi,o,Wi,s,r),pr(Es.set(.5,-.5,0),Xi,o,Wi,s,r),pr(dr.set(.5,.5,0),Xi,o,Wi,s,r),Zl.set(0,0),Fo.set(1,0),Jl.set(1,1);let a=t.ray.intersectTriangle(hr,Es,dr,!1,ys);if(a===null&&(pr(Es.set(-.5,.5,0),Xi,o,Wi,s,r),Fo.set(0,1),a=t.ray.intersectTriangle(hr,dr,Es,!1,ys),a===null))return;const l=t.ray.origin.distanceTo(ys);l<t.near||l>t.far||e.push({distance:l,point:ys.clone(),uv:Kn.getInterpolation(ys,hr,Es,dr,Zl,Fo,Jl,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function pr(i,t,e,n,s,r){qi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(bs.x=r*qi.x-s*qi.y,bs.y=s*qi.x+r*qi.y):bs.copy(qi),i.copy(t),i.x+=bs.x,i.y+=bs.y,i.applyMatrix4(Su)}const Xn=new Z,Oo=new Z,mr=new Z,gr=new Z;class rl{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oo.copy(t).add(e).multiplyScalar(.5),mr.copy(e).sub(t).normalize(),gr.copy(this.origin).sub(Oo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(mr),a=gr.dot(this.direction),l=-gr.dot(mr),c=gr.lengthSq(),u=Math.abs(1-o*o);let f,p,h,g;if(u>0)if(f=o*l-a,p=o*a-l,g=r*u,f>=0)if(p>=-g)if(p<=g){const v=1/u;f*=v,p*=v,h=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),h=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Oo).addScaledVector(mr,p),h}intersectSphere(t,e){if(t.radius<0)return null;Xn.subVectors(t.center,this.origin);const n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=t.x-o.x,p=t.y-o.y,h=t.z-o.z,g=e.x-o.x,v=e.y-o.y,m=e.z-o.z,d=n.x-o.x,x=n.y-o.y,y=n.z-o.z,M=Math.abs(l),E=Math.abs(c),S=Math.abs(u);let _,w,D,b,P,O,R,q,G,z,U,W;if(M>=E&&M>=S?(D=l,O=f,G=g,W=d,l>=0?(_=c,w=u,b=p,P=h,R=v,q=m,z=x,U=y):(_=u,w=c,b=h,P=p,R=m,q=v,z=y,U=x)):E>=S?(D=c,O=p,G=v,W=x,c>=0?(_=u,w=l,b=h,P=f,R=m,q=g,z=y,U=d):(_=l,w=u,b=f,P=h,R=g,q=m,z=d,U=y)):(D=u,O=h,G=m,W=y,u>=0?(_=l,w=c,b=f,P=p,R=g,q=v,z=d,U=x):(_=c,w=l,b=p,P=f,R=v,q=g,z=x,U=d)),D===0)return null;const I=_/D,j=w/D,pt=1/D,ht=b-I*O,_t=P-j*O,et=R-I*G,lt=q-j*G,Ct=z-I*W,Q=U-j*W,it=Ct*lt-Q*et,J=ht*Q-_t*Ct,mt=et*_t-lt*ht;if(s){if(it<0||J<0||mt<0)return null}else if((it<0||J<0||mt<0)&&(it>0||J>0||mt>0))return null;const K=it+J+mt;if(K===0)return null;const $=pt*(it*O+J*G+mt*W);return(K>0?$<0:$>0)?null:this.at($/K,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class we extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const $l=new me,yi=new rl,_r=new ps,Ql=new Z,xr=new Z,vr=new Z,Mr=new Z,jl=new Z,tc=new Z,ec=new Z,Sr=new kt,yr=new kt,br=new kt,Bo=new ye,Er=new ye,nc=new Z,wr=new Z;class oe extends ke{constructor(t=new Le,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(o&&l){Er.setScalar(0);for(let c=0,u=o.length;c<u;c++){const f=l[c];f!==0&&(Bo.fromBufferAttribute(o[c],e),a?Er.addScaledVector(Bo,f):Er.addScaledVector(Bo.sub(n),f))}n.add(Er)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(r),yi.copy(t.ray).recast(t.near),!(_r.containsPoint(yi.origin)===!1&&(yi.intersectSphere(_r,Ql)===null||yi.origin.distanceToSquared(Ql)>(t.far-t.near)**2))&&($l.copy(r).invert(),yi.copy(t.ray).applyMatrix4($l),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){const m=p[g],d=o[m.materialIndex],x=Math.max(m.start,h.start),y=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let M=x,E=y;M<E;M+=3){const S=a.getX(M),_=a.getX(M+1),w=a.getX(M+2);s=Tr(this,d,t,n,c,u,f,S,_,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=g,d=v;m<d;m+=3){const x=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=Tr(this,o,t,n,c,u,f,x,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){const m=p[g],d=o[m.materialIndex],x=Math.max(m.start,h.start),y=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let M=x,E=y;M<E;M+=3){const S=M,_=M+1,w=M+2;s=Tr(this,d,t,n,c,u,f,S,_,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let m=g,d=v;m<d;m+=3){const x=m,y=m+1,M=m+2;s=Tr(this,o,t,n,c,u,f,x,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Nh(i,t,e,n,s,r,o,a){let l;if(t.side===Qe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===wi,a),l===null)return null;wr.copy(a),wr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(wr);return c<e.near||c>e.far?null:{distance:c,point:wr.clone(),object:i}}function Tr(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,xr),i.getVertexAttribute("position",l,vr),i.getVertexAttribute("position",c,Mr);const u=Nh(i,t,e,n,xr,vr,Mr,nc);if(u){const f=new Z;Kn.getBarycoord(nc,xr,vr,Mr,f),s&&(i.getVertexAttribute("uv",a,Sr),i.getVertexAttribute("uv",l,yr),i.getVertexAttribute("uv",c,br),u.uv=new kt().addScaledVector(Sr,f.x).addScaledVector(yr,f.y).addScaledVector(br,f.z)),r&&(i.getVertexAttribute("uv1",a,Sr),i.getVertexAttribute("uv1",l,yr),i.getVertexAttribute("uv1",c,br),u.uv1=new kt().addScaledVector(Sr,f.x).addScaledVector(yr,f.y).addScaledVector(br,f.z)),o&&(i.getVertexAttribute("normal",a,jl),i.getVertexAttribute("normal",l,tc),i.getVertexAttribute("normal",c,ec),u.normal=new Z().addScaledVector(jl,f.x).addScaledVector(tc,f.y).addScaledVector(ec,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new Z,materialIndex:0};Kn.getNormal(xr,vr,Mr,p.normal),u.face=p,u.barycoord=f}return u}class yu extends ze{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ce,u=Ce,f,p){super(null,o,a,l,c,u,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ic extends Tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Yi=new me,sc=new me,Ar=[],rc=new Li,Uh=new me,ws=new oe,Ts=new ps;class Ks extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ic(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Uh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),rc.copy(t.boundingBox).applyMatrix4(Yi),this.boundingBox.union(rc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),Ts.copy(t.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Ts)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(n),t.ray.intersectsSphere(Ts)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yi),sc.multiplyMatrices(n,Yi),ws.matrixWorld=sc,ws.raycast(t,Ar);for(let o=0,a=Ar.length;o<a;o++){const l=Ar[o];l.instanceId=r,l.object=this,e.push(l)}Ar.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yu(new Float32Array(s*this.count),s,this.count,Ja,ln));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const bi=new ps,Fh=new kt(.5,.5),Rr=new Z;class Zs{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,r=new Mn,o=new Mn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],p=r[6],h=r[7],g=r[8],v=r[9],m=r[10],d=r[11],x=r[12],y=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-o,h-u,d-g,E-x).normalize(),s[1].setComponents(c+o,h+u,d+g,E+x).normalize(),s[2].setComponents(c+a,h+f,d+v,E+y).normalize(),s[3].setComponents(c-a,h-f,d-v,E-y).normalize(),n)s[4].setComponents(l,p,m,M).normalize(),s[5].setComponents(c-l,h-p,d-m,E-M).normalize();else if(s[4].setComponents(c-l,h-p,d-m,E-M).normalize(),e===yn)s[5].setComponents(c+l,h+p,d+m,E+M).normalize();else if(e===Xs)s[5].setComponents(l,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){bi.center.set(0,0,0);const e=Fh.distanceTo(t.center);return bi.radius=.7071067811865476+e,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Rr.x=s.normal.x>0?t.max.x:t.min.x,Rr.y=s.normal.y>0?t.max.y:t.min.y,Rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const oc=new me;class ol{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];oc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zs),n[s].setFromProjectionMatrix(oc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new ol().copy(this)}}class al extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ac=new me,Fa=new rl,Cr=new ps,Pr=new Z;class bu extends ke{constructor(t=new Le,e=new al){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(s),Cr.radius+=r,t.ray.intersectsSphere(Cr)===!1)return;ac.copy(s).invert(),Fa.copy(t.ray).applyMatrix4(ac);const a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const p=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let g=p,v=h;g<v;g++){const m=c.getX(g);Pr.fromBufferAttribute(f,m),lc(Pr,m,l,s,t,e,this)}}else{const p=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let g=p,v=h;g<v;g++)Pr.fromBufferAttribute(f,g),lc(Pr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function lc(i,t,e,n,s,r,o){const a=Fa.distanceSqToPoint(i);if(a<e){const l=new Z;Fa.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Eu extends ze{constructor(t=[],e=ui,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Oh extends ze{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class as extends ze{constructor(t,e,n=zn,s,r,o,a=Ce,l=Ce,c,u=jn,f=1){if(u!==jn&&u!==Yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:f};super(p,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new il(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class wu extends as{constructor(t,e=zn,n=ui,s,r,o=Ce,a=Ce,l,c=jn){const u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Tu extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ye extends Le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],f=[];let p=0,h=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(f,2));function g(v,m,d,x,y,M,E,S,_,w,D){const b=M/_,P=E/w,O=M/2,R=E/2,q=S/2,G=_+1,z=w+1;let U=0,W=0;const I=new Z;for(let j=0;j<z;j++){const pt=j*P-R;for(let ht=0;ht<G;ht++){const _t=ht*b-O;I[v]=_t*x,I[m]=pt*y,I[d]=q,c.push(I.x,I.y,I.z),I[v]=0,I[m]=0,I[d]=S>0?1:-1,u.push(I.x,I.y,I.z),f.push(ht/_),f.push(1-j/w),U+=1}}for(let j=0;j<w;j++)for(let pt=0;pt<_;pt++){const ht=p+pt+G*j,_t=p+pt+G*(j+1),et=p+(pt+1)+G*(j+1),lt=p+(pt+1)+G*j;l.push(ht,_t,lt),l.push(_t,et,lt),W+=6}a.addGroup(h,W,D),h+=W,p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ll extends Le{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],u=e/2,f=Math.PI/2*t,p=e,h=2*f+p,g=n*2+r,v=s+1,m=new Z,d=new Z;for(let x=0;x<=g;x++){let y=0,M=0,E=0,S=0;if(x<=n){const D=x/n,b=D*Math.PI/2;M=-u-t*Math.cos(b),E=t*Math.sin(b),S=-t*Math.cos(b),y=D*f}else if(x<=n+r){const D=(x-n)/r;M=-u+D*e,E=t,S=0,y=f+D*p}else{const D=(x-n-r)/n,b=D*Math.PI/2;M=u+t*Math.sin(b),E=t*Math.cos(b),S=t*Math.sin(b),y=f+p+D*f}const _=Math.max(0,Math.min(1,y/h));let w=0;x===0?w=-.5/s:x===g&&(w=.5/s);for(let D=0;D<=s;D++){const b=D/s,P=b*Math.PI*2,O=Math.sin(P),R=Math.cos(P);d.x=-E*R,d.y=M,d.z=E*O,a.push(d.x,d.y,d.z),m.set(-E*R,S,E*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(b+w,_)}if(x>0){const D=(x-1)*v;for(let b=0;b<s;b++){const P=D+b,O=D+b+1,R=x*v+b,q=x*v+b+1;o.push(P,O,R),o.push(O,q,R)}}}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ll(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ls extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new Z,u=new kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){const h=n+f/e*s;c.x=t*Math.cos(h),c.y=t*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[p]/t+1)/2,u.y=(o[p+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ls(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Pe extends Le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],p=[],h=[];let g=0;const v=[],m=n/2;let d=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new le(f,3)),this.setAttribute("normal",new le(p,3)),this.setAttribute("uv",new le(h,2));function x(){const M=new Z,E=new Z;let S=0;const _=(e-t)/n;for(let w=0;w<=r;w++){const D=[],b=w/r,P=b*(e-t)+t;for(let O=0;O<=s;O++){const R=O/s,q=R*l+a,G=Math.sin(q),z=Math.cos(q);E.x=P*G,E.y=-b*n+m,E.z=P*z,f.push(E.x,E.y,E.z),M.set(G,_,z).normalize(),p.push(M.x,M.y,M.z),h.push(R,1-b),D.push(g++)}v.push(D)}for(let w=0;w<s;w++)for(let D=0;D<r;D++){const b=v[D][w],P=v[D+1][w],O=v[D+1][w+1],R=v[D][w+1];(t>0||D!==0)&&(u.push(b,P,R),S+=3),(e>0||D!==r-1)&&(u.push(P,O,R),S+=3)}c.addGroup(d,S,0),d+=S}function y(M){const E=g,S=new kt,_=new Z;let w=0;const D=M===!0?t:e,b=M===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*b,0),p.push(0,b,0),h.push(.5,.5),g++;const P=g;for(let O=0;O<=s;O++){const q=O/s*l+a,G=Math.cos(q),z=Math.sin(q);_.x=D*z,_.y=m*b,_.z=D*G,f.push(_.x,_.y,_.z),p.push(0,b,0),S.x=G*.5+.5,S.y=z*.5*b+.5,h.push(S.x,S.y),g++}for(let O=0;O<s;O++){const R=E+O,q=P+O;M===!0?u.push(q,q+1,R):u.push(q+1,q,R),w+=3}c.addGroup(d,w,M===!0?1:2),d+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class An extends Pe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new An(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tr extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new Z,M=new Z,E=new Z;for(let S=0;S<e.length;S+=3)h(e[S+0],y),h(e[S+1],M),h(e[S+2],E),l(y,M,E,x)}function l(x,y,M,E){const S=E+1,_=[];for(let w=0;w<=S;w++){_[w]=[];const D=x.clone().lerp(M,w/S),b=y.clone().lerp(M,w/S),P=S-w;for(let O=0;O<=P;O++)O===0&&w===S?_[w][O]=D:_[w][O]=D.clone().lerp(b,O/P)}for(let w=0;w<S;w++)for(let D=0;D<2*(S-w)-1;D++){const b=Math.floor(D/2);D%2===0?(p(_[w][b+1]),p(_[w+1][b]),p(_[w][b])):(p(_[w][b+1]),p(_[w+1][b+1]),p(_[w+1][b]))}}function c(x){const y=new Z;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){const x=new Z;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const M=m(x)/2/Math.PI+.5,E=d(x)/Math.PI+.5;o.push(M,1-E)}g(),f()}function f(){for(let x=0;x<o.length;x+=6){const y=o[x+0],M=o[x+2],E=o[x+4],S=Math.max(y,M,E),_=Math.min(y,M,E);S>.9&&_<.1&&(y<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function p(x){r.push(x.x,x.y,x.z)}function h(x,y){const M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){const x=new Z,y=new Z,M=new Z,E=new Z,S=new kt,_=new kt,w=new kt;for(let D=0,b=0;D<r.length;D+=9,b+=6){x.set(r[D+0],r[D+1],r[D+2]),y.set(r[D+3],r[D+4],r[D+5]),M.set(r[D+6],r[D+7],r[D+8]),S.set(o[b+0],o[b+1]),_.set(o[b+2],o[b+3]),w.set(o[b+4],o[b+5]),E.copy(x).add(y).add(M).divideScalar(3);const P=m(E);v(S,b+0,x,P),v(_,b+2,y,P),v(w,b+4,M,P)}}function v(x,y,M,E){E<0&&x.x===1&&(o[y]=x.x-1),M.x===0&&M.z===0&&(o[y]=E/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tr(t.vertices,t.indices,t.radius,t.detail)}}class Js extends tr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Js(t.radius,t.detail)}}class ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],p=n[s+1]-u,h=(o-u)/p;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new kt:new Z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new Z,s=[],r=[],o=[],a=new Z,l=new me;for(let h=0;h<=t;h++){const g=h/t;s[h]=this.getTangentAt(g,new Z)}r[0]=new Z,o[0]=new Z;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(se(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,g))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(se(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],h*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Au extends ei{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new kt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,h=c-this.aY;l=p*u-h*f+this.aX,c=p*f+h*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Bh extends Au{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function cl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let p=(o-r)/c-(a-r)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;p*=u,h*=u,s(o,a,p,h)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const cc=new Z,uc=new Z,zo=new cl,ko=new cl,Go=new cl;class Ru extends ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Z){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(uc.subVectors(s[0],s[1]).add(s[0]),c=uc);const f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(cc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=cc),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),h),v=Math.pow(f.distanceToSquared(p),h),m=Math.pow(p.distanceToSquared(u),h);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),zo.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,g,v,m),ko.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,g,v,m),Go.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(zo.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),ko.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),Go.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return n.set(zo.calc(l),ko.calc(l),Go.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function fc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function zh(i,t){const e=1-i;return e*e*t}function kh(i,t){return 2*(1-i)*i*t}function Gh(i,t){return i*i*t}function Bs(i,t,e,n){return zh(i,t)+kh(i,e)+Gh(i,n)}function Hh(i,t){const e=1-i;return e*e*e*t}function Vh(i,t){const e=1-i;return 3*e*e*i*t}function Wh(i,t){return 3*(1-i)*i*i*t}function Xh(i,t){return i*i*i*t}function zs(i,t,e,n,s){return Hh(i,t)+Vh(i,e)+Wh(i,n)+Xh(i,s)}class qh extends ei{constructor(t=new kt,e=new kt,n=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new kt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yh extends ei{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y),zs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Kh extends ei{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zh extends ei{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jh extends ei{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Bs(t,s.x,r.x,o.x),Bs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cu extends ei{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Bs(t,s.x,r.x,o.x),Bs(t,s.y,r.y,o.y),Bs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ul extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(fc(a,l.x,c.x,u.x,f.x),fc(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new kt().fromArray(s))}return this}}var $h=Object.freeze({__proto__:null,ArcCurve:Bh,CatmullRomCurve3:Ru,CubicBezierCurve:qh,CubicBezierCurve3:Yh,EllipseCurve:Au,LineCurve:Kh,LineCurve3:Zh,QuadraticBezierCurve:Jh,QuadraticBezierCurve3:Cu,SplineCurve:ul});class fi extends tr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fi(t.radius,t.detail)}}class fl extends Le{constructor(t=[new kt(0,-.5),new kt(.5,0),new kt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/e,f=new Z,p=new kt,h=new Z,g=new Z,v=new Z;let m=0,d=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,h.x=d*1,h.y=-m,h.z=d*0,v.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,h.x=d*1,h.y=-m,h.z=d*0,g.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),l.push(h.x,h.y,h.z),v.copy(g)}for(let x=0;x<=e;x++){const y=n+x*u*s,M=Math.sin(y),E=Math.cos(y);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*M,f.y=t[S].y,f.z=t[S].x*E,o.push(f.x,f.y,f.z),p.x=x/e,p.y=S/(t.length-1),a.push(p.x,p.y);const _=l[3*S+0]*M,w=l[3*S+1],D=l[3*S+0]*E;c.push(_,w,D)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const M=y+x*t.length,E=M,S=M+t.length,_=M+t.length+1,w=M+1;r.push(E,S,w),r.push(_,w,S)}this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("uv",new le(a,2)),this.setAttribute("normal",new le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fl(t.points,t.segments,t.phiStart,t.phiLength)}}class pe extends tr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new pe(t.radius,t.detail)}}class hi extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,p=e/l,h=[],g=[],v=[],m=[];for(let d=0;d<u;d++){const x=d*p-o;for(let y=0;y<c;y++){const M=y*f-r;g.push(M,-x,0),v.push(0,0,1),m.push(y/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){const y=x+c*d,M=x+c*(d+1),E=x+1+c*(d+1),S=x+1+c*d;h.push(y,M,S),h.push(M,E,S)}this.setIndex(h),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.width,t.height,t.widthSegments,t.heightSegments)}}class hl extends Le{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let f=t;const p=(e-t)/s,h=new Z,g=new kt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const d=r+m/n*o;h.x=f*Math.cos(d),h.y=f*Math.sin(d),l.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,u.push(g.x,g.y)}f+=p}for(let v=0;v<s;v++){const m=v*(n+1);for(let d=0;d<n;d++){const x=d+m,y=x,M=x+n+1,E=x+n+2,S=x+1;a.push(y,M,S),a.push(M,E,S)}}this.setIndex(a),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Oe extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new Z,p=new Z,h=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){const x=[],y=d/n,M=o+y*a,E=t*Math.cos(M),S=Math.sqrt(t*t-E*E);let _=0;d===0&&o===0?_=.5/e:d===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const D=w/e,b=s+D*r;f.x=-S*Math.cos(b),f.y=E,f.z=S*Math.sin(b),g.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),m.push(D+_,1-y),x.push(c++)}u.push(x)}for(let d=0;d<n;d++)for(let x=0;x<e;x++){const y=u[d][x+1],M=u[d][x],E=u[d+1][x],S=u[d+1][x+1];(d!==0||o>0)&&h.push(y,M,S),(d!==n-1||l<Math.PI)&&h.push(M,E,S)}this.setIndex(h),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Te extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],f=[],p=new Z,h=new Z,g=new Z;for(let v=0;v<=n;v++){const m=o+v/n*a;for(let d=0;d<=s;d++){const x=d/s*r;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),c.push(h.x,h.y,h.z),p.x=t*Math.cos(x),p.y=t*Math.sin(x),g.subVectors(h,p).normalize(),u.push(g.x,g.y,g.z),f.push(d/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const d=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,y=(s+1)*(v-1)+m,M=(s+1)*v+m;l.push(d,x,M),l.push(x,y,M)}this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class dl extends Le{constructor(t=new Cu(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new Z,l=new Z,c=new kt;let u=new Z;const f=[],p=[],h=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new le(f,3)),this.setAttribute("normal",new le(p,3)),this.setAttribute("uv",new le(h,2));function v(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),x(),d()}function m(y){u=t.getPointAt(y/e,u);const M=o.normals[y],E=o.binormals[y];for(let S=0;S<=s;S++){const _=S/s*Math.PI*2,w=Math.sin(_),D=-Math.cos(_);l.x=D*M.x+w*E.x,l.y=D*M.y+w*E.y,l.z=D*M.z+w*E.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){const E=(s+1)*(y-1)+(M-1),S=(s+1)*y+(M-1),_=(s+1)*y+M,w=(s+1)*(y-1)+M;g.push(E,S,w),g.push(S,_,w)}}function x(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new dl(new $h[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function cs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(hc(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(hc(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Je(i){const t={};for(let e=0;e<i.length;e++){const n=cs(i[e]);for(const s in n)t[s]=n[s]}return t}function hc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const jh={clone:cs,merge:Je};var td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=td,this.fragmentShader=ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Qh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class nd extends Rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class je extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class id extends je{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new kt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class sd extends pi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Qt(16777215),this.specular=new Qt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class rd extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class od extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ho={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(dc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!dc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function dc(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class ad{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){const h=c[f],g=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const ld=new ad;class pl{constructor(t){this.manager=t!==void 0?t:ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}pl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ki=new WeakMap;class cd extends pl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ho.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Ki.get(o);f===void 0&&(f=[],Ki.set(o,f)),f.push({onLoad:e,onError:s})}return o}const a=qs("img");function l(){u(),e&&e(this);const f=Ki.get(this)||[];for(let p=0;p<f.length;p++){const h=f[p];h.onLoad&&h.onLoad(this)}Ki.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),Ho.remove(`image:${t}`);const p=Ki.get(this)||[];for(let h=0;h<p.length;h++){const g=p[h];g.onError&&g.onError(f)}Ki.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ho.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class ud extends pl{constructor(t){super(t)}load(t,e,n,s){const r=new ze,o=new cd(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class ml extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class er extends ml{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Vo=new me,pc=new Z,mc=new Z;class Lu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(pc),mc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vo,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Xs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Vo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Lr=new Z,Dr=new hs,Dn=new Z;class Du extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lr,Dr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,Dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Lr,Dr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,Dn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ai=new Z,gc=new kt,_c=new kt;class $e extends Du{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,gc,_c),e.subVectors(_c,gc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Fs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class fd extends Lu{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0}}class Iu extends ml{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class gl extends Du{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class hd extends Lu{constructor(){super(new gl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class us extends ml{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new hd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Zi=-90,Ji=1;class _l extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $e(Zi,Ji,t,e);s.layers=this.layers,this.add(s);const r=new $e(Zi,Ji,t,e);r.layers=this.layers,this.add(r);const o=new $e(Zi,Ji,t,e);o.layers=this.layers,this.add(o);const a=new $e(Zi,Ji,t,e);a.layers=this.layers,this.add(a);const l=new $e(Zi,Ji,t,e);l.layers=this.layers,this.add(l);const c=new $e(Zi,Ji,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,p,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class dd extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const xc=new me;class xl{constructor(t,e,n=0,s=1/0){this.ray=new rl(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new sl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):de("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xc),this}intersectObject(t,e=!0,n=[]){return Oa(t,this,n,e),n.sort(vc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Oa(t[s],this,n,e);return n.sort(vc),n}}function vc(i,t){return i.distance-t.distance}function Oa(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Oa(r[o],t,e,!0)}}function Mc(i,t,e,n){const s=pd(n);switch(e){case cu:return i*t;case Ja:return i*t/s.components*s.byteLength;case $a:return i*t/s.components*s.byteLength;case Ai:return i*t*2/s.components*s.byteLength;case Qa:return i*t*2/s.components*s.byteLength;case uu:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case ja:return i*t*4/s.components*s.byteLength;case Gr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case aa:case ca:return Math.max(i,16)*Math.max(t,8)/4;case oa:case la:return Math.max(i,8)*Math.max(t,8)/2;case ua:case fa:case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case Kr:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _a:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ba:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pa:case La:case Da:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ia:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zr:case Ua:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pd(i){switch(i){case an:case ru:return{byteLength:1,components:1};case Ws:case ou:case kn:return{byteLength:2,components:1};case Ka:case Za:return{byteLength:2,components:4};case zn:case Ya:case ln:return{byteLength:4,components:1};case au:case lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xa}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xa);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function md(i){const t=new WeakMap;function e(l,c){const u=l.array,f=l.usage,p=u.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,u){const f=c.array,p=c.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,f);else{p.sort(s);let h=0;for(let g=1;g<p.length;g++){const v=p[h],m=p[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++h,p[h]=m)}p.length=h+1;for(let g=0,v=p.length;g<v;g++){const m=p[g];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_d=`#ifdef USE_ALPHAHASH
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
#endif`,xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Md=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yd=`#ifdef USE_AOMAP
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
#endif`,bd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ed=`#ifdef USE_BATCHING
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
#endif`,wd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ad=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cd=`#ifdef USE_IRIDESCENCE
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
#endif`,Pd=`#ifdef USE_BUMPMAP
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
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zd=`#define PI 3.141592653589793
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
} // validated`,kd=`vec3 transformedNormal = objectNormal;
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
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xd="gl_FragColor = linearToOutputTexel( gl_FragColor );",qd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,np=`#ifdef USE_GRADIENTMAP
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
}`,ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,op=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ap=`#ifdef USE_ANISOTROPY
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
#endif`,lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,dp=`uniform sampler2D dfgLUT;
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
}`,pp=`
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
#endif`,mp=`#if defined( RE_IndirectDiffuse )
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
#endif`,gp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_p=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wp=`#if defined( USE_POINTS_UV )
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
#endif`,Tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`#ifdef USE_MORPHTARGETS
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
#endif`,Dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Np=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bp=`#ifdef USE_NORMALMAP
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
#endif`,zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t0=`float getShadowMask() {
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
}`,e0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const m0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g0=`uniform sampler2D t2D;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`uniform float backgroundBlurriness;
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,y0=`#if DEPTH_PACKING == 3200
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
}`,b0=`#define DISTANCE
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
}`,E0=`#define DISTANCE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`uniform float scale;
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
}`,R0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,P0=`uniform vec3 diffuse;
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define LAMBERT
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
}`,I0=`#define MATCAP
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
}`,N0=`#define MATCAP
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
}`,U0=`#define NORMAL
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
}`,F0=`#define NORMAL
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
}`,O0=`#define PHONG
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
}`,B0=`#define PHONG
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
}`,z0=`#define STANDARD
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
}`,k0=`#define STANDARD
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
}`,G0=`#define TOON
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
}`,H0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 color;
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
}`,Y0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:gd,alphahash_pars_fragment:_d,alphamap_fragment:xd,alphamap_pars_fragment:vd,alphatest_fragment:Md,alphatest_pars_fragment:Sd,aomap_fragment:yd,aomap_pars_fragment:bd,batching_pars_vertex:Ed,batching_vertex:wd,begin_vertex:Td,beginnormal_vertex:Ad,bsdfs:Rd,iridescence_fragment:Cd,bumpmap_pars_fragment:Pd,clipping_planes_fragment:Ld,clipping_planes_pars_fragment:Dd,clipping_planes_pars_vertex:Id,clipping_planes_vertex:Nd,color_fragment:Ud,color_pars_fragment:Fd,color_pars_vertex:Od,color_vertex:Bd,common:zd,defaultnormal_vertex:kd,displacementmap_pars_vertex:Gd,displacementmap_vertex:Hd,emissivemap_fragment:Vd,emissivemap_pars_fragment:Wd,colorspace_fragment:Xd,colorspace_pars_fragment:qd,envmap_fragment:Yd,envmap_common_pars_fragment:Kd,envmap_pars_fragment:Zd,envmap_pars_vertex:Jd,envmap_physical_pars_fragment:ap,envmap_vertex:$d,fog_vertex:Qd,fog_pars_vertex:jd,fog_fragment:tp,fog_pars_fragment:ep,gradientmap_pars_fragment:np,lightmap_pars_fragment:ip,lights_lambert_fragment:sp,lights_lambert_pars_fragment:rp,lights_pars_begin:op,lights_toon_fragment:lp,lights_toon_pars_fragment:cp,lights_phong_fragment:up,lights_phong_pars_fragment:fp,lights_physical_fragment:hp,lights_physical_pars_fragment:dp,lights_fragment_begin:pp,lights_fragment_maps:mp,lights_fragment_end:gp,lightprobes_pars_fragment:_p,logdepthbuf_fragment:xp,logdepthbuf_pars_fragment:vp,logdepthbuf_pars_vertex:Mp,logdepthbuf_vertex:Sp,map_fragment:yp,map_pars_fragment:bp,map_particle_fragment:Ep,map_particle_pars_fragment:wp,metalnessmap_fragment:Tp,metalnessmap_pars_fragment:Ap,morphinstance_vertex:Rp,morphcolor_vertex:Cp,morphnormal_vertex:Pp,morphtarget_pars_vertex:Lp,morphtarget_vertex:Dp,normal_fragment_begin:Ip,normal_fragment_maps:Np,normal_pars_fragment:Up,normal_pars_vertex:Fp,normal_vertex:Op,normalmap_pars_fragment:Bp,clearcoat_normal_fragment_begin:zp,clearcoat_normal_fragment_maps:kp,clearcoat_pars_fragment:Gp,iridescence_pars_fragment:Hp,opaque_fragment:Vp,packing:Wp,premultiplied_alpha_fragment:Xp,project_vertex:qp,dithering_fragment:Yp,dithering_pars_fragment:Kp,roughnessmap_fragment:Zp,roughnessmap_pars_fragment:Jp,shadowmap_pars_fragment:$p,shadowmap_pars_vertex:Qp,shadowmap_vertex:jp,shadowmask_pars_fragment:t0,skinbase_vertex:e0,skinning_pars_vertex:n0,skinning_vertex:i0,skinnormal_vertex:s0,specularmap_fragment:r0,specularmap_pars_fragment:o0,tonemapping_fragment:a0,tonemapping_pars_fragment:l0,transmission_fragment:c0,transmission_pars_fragment:u0,uv_pars_fragment:f0,uv_pars_vertex:h0,uv_vertex:d0,worldpos_vertex:p0,background_vert:m0,background_frag:g0,backgroundCube_vert:_0,backgroundCube_frag:x0,cube_vert:v0,cube_frag:M0,depth_vert:S0,depth_frag:y0,distance_vert:b0,distance_frag:E0,equirect_vert:w0,equirect_frag:T0,linedashed_vert:A0,linedashed_frag:R0,meshbasic_vert:C0,meshbasic_frag:P0,meshlambert_vert:L0,meshlambert_frag:D0,meshmatcap_vert:I0,meshmatcap_frag:N0,meshnormal_vert:U0,meshnormal_frag:F0,meshphong_vert:O0,meshphong_frag:B0,meshphysical_vert:z0,meshphysical_frag:k0,meshtoon_vert:G0,meshtoon_frag:H0,points_vert:V0,points_frag:W0,shadow_vert:X0,shadow_frag:q0,sprite_vert:Y0,sprite_frag:K0};class vl extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Eu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ye(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:es});r.uniforms.tEquirect.value=e;const o=new oe(s,r),a=e.minFilter;return e.minFilter===ss&&(e.minFilter=en),new _l(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Uu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new _l(1,10,null),this._boxMesh=new oe(new Ye(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ui||t.mapping===Ti?(this._cubemapMaterial===null&&(this._cubemapMaterial=yc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function no(i,t,e){return new vl(i,{minFilter:ss,generateMipmaps:t,type:kn,colorSpace:$r,depthBuffer:e})}function ms(i,t,e){return new Rn({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:Qe,blending:es,depthTest:!1,depthWrite:!1})}function Sc(i){return ms(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yc(i){return ms(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Z0=256,bc=256,J0=512;class $0{constructor(t){this._cubeMapGenerator=new Uu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(to(6/r),16),Z0),a=Math.min(2*o,bc),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=no(o,!1,!1),n.texture.minFilter=en);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Q0());const p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(f.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===ui||t.mapping===Ti?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(to(s),bc),J0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=no(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Q0(){return ms("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Xt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Un={basic:{uniforms:Je([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Je([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Je([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Je([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Je([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Je([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Je([Xt.points,Xt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Je([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Je([Xt.common,Xt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Je([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Je([Xt.sprite,Xt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:Je([Xt.common,Xt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:Je([Xt.lights,Xt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Un.physical={uniforms:Je([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const Ir={r:0,b:0,g:0},j0=new me,Fu=new ie;Fu.set(-1,0,0,0,1,0,0,0,1);function tm(i,t,e,n,s,r){const o=new Qt(0);let a=s===!0?0:1,l,c,u=null,f=0,p=null,h=new WeakMap,g=null;function v(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){const _=S.mapping;(_===ui||_===Ti||_===zr||_===kr)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(E):S=t.get(S)}return S}function m(E){const S=E.background;let _=h.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},h.set(E,_));const w=E.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==w){const D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new $0(i)),_.renderTarget=g.fromTexture(S,w,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function d(E){let S=!1;const _=v(E);_===null?y(o,a):_&&_.isColor&&(y(_,1),S=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,S){const _=v(S);_&&_.isCubeTexture?(c===void 0&&(c=new oe(new Ye(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:cs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,D,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fu),c.material.toneMapped=fe.getTransfer(_.colorSpace)!==_e,(u!==_||f!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new oe(new hi(2,2),new Rn({name:"BackgroundMaterial",uniforms:cs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=fe.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,p=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function y(E,S){E.getRGB(Ir,Pu(i)),e.buffers.color.setClear(Ir.r,Ir.g,Ir.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),a=S,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,y(o,a)},render:d,addToRenderList:x,dispose:M}}function em(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,o=!1;function a(P,O,R,q,G){let z=!1;const U=f(P,q,R,O);r!==U&&(r=U,c(r.object)),z=h(P,q,R,G),z&&g(P,q,R,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(P,O,R,q),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function f(P,O,R,q){const G=q.wireframe===!0;let z=n[O.id];z===void 0&&(z={},n[O.id]=z);const U=P.isInstancedMesh===!0?P.id:0;let W=z[U];W===void 0&&(W={},z[U]=W);let I=W[R.id];I===void 0&&(I={},W[R.id]=I);let j=I[G];return j===void 0&&(j=p(l()),I[G]=j),j}function p(P){const O=[],R=[],q=[];for(let G=0;G<e;G++)O[G]=0,R[G]=0,q[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:R,attributeDivisors:q,object:P,attributes:{},index:null}}function h(P,O,R,q){const G=r.attributes,z=O.attributes;let U=0;const W=R.getAttributes();for(const I in W)if(W[I].location>=0){const pt=G[I];let ht=z[I];if(ht===void 0&&(I==="instanceMatrix"&&P.instanceMatrix&&(ht=P.instanceMatrix),I==="instanceColor"&&P.instanceColor&&(ht=P.instanceColor)),pt===void 0||pt.attribute!==ht||ht&&pt.data!==ht.data)return!0;U++}return r.attributesNum!==U||r.index!==q}function g(P,O,R,q){const G={},z=O.attributes;let U=0;const W=R.getAttributes();for(const I in W)if(W[I].location>=0){let pt=z[I];pt===void 0&&(I==="instanceMatrix"&&P.instanceMatrix&&(pt=P.instanceMatrix),I==="instanceColor"&&P.instanceColor&&(pt=P.instanceColor));const ht={};ht.attribute=pt,pt&&pt.data&&(ht.data=pt.data),G[I]=ht,U++}r.attributes=G,r.attributesNum=U,r.index=q}function v(){const P=r.newAttributes;for(let O=0,R=P.length;O<R;O++)P[O]=0}function m(P){d(P,0)}function d(P,O){const R=r.newAttributes,q=r.enabledAttributes,G=r.attributeDivisors;R[P]=1,q[P]===0&&(i.enableVertexAttribArray(P),q[P]=1),G[P]!==O&&(i.vertexAttribDivisor(P,O),G[P]=O)}function x(){const P=r.newAttributes,O=r.enabledAttributes;for(let R=0,q=O.length;R<q;R++)O[R]!==P[R]&&(i.disableVertexAttribArray(R),O[R]=0)}function y(P,O,R,q,G,z,U){U===!0?i.vertexAttribIPointer(P,O,R,G,z):i.vertexAttribPointer(P,O,R,q,G,z)}function M(P,O,R,q){v();const G=q.attributes,z=R.getAttributes(),U=O.defaultAttributeValues;for(const W in z){const I=z[W];if(I.location>=0){let j=G[W];if(j===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){const pt=j.normalized,ht=j.itemSize,_t=t.get(j);if(_t===void 0)continue;const et=_t.buffer,lt=_t.type,Ct=_t.bytesPerElement,Q=lt===i.INT||lt===i.UNSIGNED_INT||j.gpuType===Ya;if(j.isInterleavedBufferAttribute){const it=j.data,J=it.isInterleavedBuffer===!0?it.stride:it.itemSize,mt=j.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let K=0;K<I.locationSize;K++)d(I.location+K,it.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let K=0;K<I.locationSize;K++)m(I.location+K);i.bindBuffer(i.ARRAY_BUFFER,et);for(let K=0;K<I.locationSize;K++)y(I.location+K,ht/I.locationSize,lt,pt,J*Ct,(mt+ht/I.locationSize*K)*Ct,Q)}else{if(j.isInstancedBufferAttribute){for(let it=0;it<I.locationSize;it++)d(I.location+it,j.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let it=0;it<I.locationSize;it++)m(I.location+it);i.bindBuffer(i.ARRAY_BUFFER,et);for(let it=0;it<I.locationSize;it++)y(I.location+it,ht/I.locationSize,lt,pt,ht*Ct,ht/I.locationSize*it*Ct,Q)}}else if(U!==void 0){const pt=U[W];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(I.location,pt);break;case 3:i.vertexAttrib3fv(I.location,pt);break;case 4:i.vertexAttrib4fv(I.location,pt);break;default:i.vertexAttrib1fv(I.location,pt)}}}}x()}function E(){D();for(const P in n){const O=n[P];for(const R in O){const q=O[R];for(const G in q){const z=q[G];for(const U in z)u(z[U].object),delete z[U];delete q[G]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;const O=n[P.id];for(const R in O){const q=O[R];for(const G in q){const z=q[G];for(const U in z)u(z[U].object),delete z[U];delete q[G]}}delete n[P.id]}function _(P){for(const O in n){const R=n[O];for(const q in R){const G=R[q];if(G[P.id]===void 0)continue;const z=G[P.id];for(const U in z)u(z[U].object),delete z[U];delete G[P.id]}}}function w(P){for(const O in n){const R=n[O],q=P.isInstancedMesh===!0?P.id:0,G=R[q];if(G!==void 0){for(const z in G){const U=G[z];for(const W in U)u(U[W].object),delete U[W];delete G[z]}delete R[q],Object.keys(R).length===0&&delete n[O]}}}function D(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function nm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let p=0;for(let h=0;h<u;h++)p+=c[h];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function im(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Fn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const w=_===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==an&&_!==ln&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:E,samples:S}}function sm(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Mn,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const h=f.length!==0||p||n!==0||s;return s=p,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,h){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const x=r?0:n,y=x*4;let M=d.clippingState||null;l.value=M,M=u(g,p,y,h);for(let E=0;E!==y;++E)M[E]=e[E];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,h,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const d=h+v*4,x=p.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,M=h;y!==v;++y,M+=4)o.copy(f[y]).applyMatrix4(x,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}const Ec=256,rm=3,om=20,Ou=256,Bu=16,am=3,lm=new Z,cm=new Qt;class io{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=lm}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,p=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(cm));const m=new _l(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=h,l.autoClearStencil=g,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ec,to(t))}_fromTexture(t,e){t.mapping===ui||t.mapping===Ti?this._setSize(t.image.length===0?Ec:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=no(t,!1,!1),n=Math.log2(t)-rm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=no(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=um(),this._integrationMaterial=fm());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bu);for(let o=0;o<=n;o++){const a=io.lodToRoughness(o,n);if(o>n-am)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(Ou*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hm());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function um(){return ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ou}u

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
	`)}function fm(){return ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bu}},`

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
	`)}function hm(){return ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${om}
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
	`)}function dm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,h=!1){return p==null?null:h?o(p):r(p)}function r(p){if(p&&p.isTexture){const h=p.mapping;if(h===zr||h===kr)if(t.has(p)){const g=t.get(p).texture;return a(g,p.mapping)}else{const g=p.image;if(g&&g.height>0){const v=new vl(g.height);return v.fromEquirectangularTexture(i,p),t.set(p,v),p.addEventListener("dispose",c),a(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){const h=p.mapping,g=h===zr||h===kr,v=h===ui||h===Ti;if(g||v){let m=e.get(p);const d=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==d)return n===null&&(n=new io(i)),m=g?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{const x=p.image;return g&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new io(i)),m=g?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",u),m.texture):null}}}return p}function a(p,h){return h===zr?p.mapping=ui:h===kr&&(p.mapping=Ti),p}function l(p){let h=0;const g=6;for(let v=0;v<g;v++)p[v]!==void 0&&h++;return h===g}function c(p){const h=p.target;h.removeEventListener("dispose",c);const g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function u(p){const h=p.target;h.removeEventListener("dispose",u);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function pm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&bn("WebGLRenderer: "+n+" extension not supported."),s}}}function mm(i,t,e,n){const s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(const m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);const v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function u(g){const v=g.attributes;for(const m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(g){const v=g.index,m=g.attributes.position;let d=0;if(m===void 0)return;const x=v!==null?v.count:m.count-1,y=m.count>=65535?vu:xu,M=new y(Math.ceil(x/3)*6,1),E=M.array;if(v!==null){const _=v.array;d=v.version;for(let w=0,D=0;w<x;w+=3){const b=_[w+0],P=_[w+1],O=_[w+2];E[D++]=b,E[D++]=P,E[D++]=P,E[D++]=O,E[D++]=O,E[D++]=b}}else{d=m.version;for(let _=0,w=0;_<x;_+=3){const D=_+0,b=_+1,P=_+2;E[w++]=D,E[w++]=b,E[w++]=b,E[w++]=P,E[w++]=P,E[w++]=D}}M.version=d;const S=r.get(g);S&&t.remove(S),r.set(g,M)}function p(g){const v=r.get(g);if(v){const m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return r.get(g)}function h(){for(const g in s){const v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:p,dispose:h}}function gm(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,h){h!==0&&(i.drawElementsInstanced(n,p,r,f*o,h),e.update(p,n,h))}function u(f,p,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,h);let v=0;for(let m=0;m<h;m++)v+=p[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function _m(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:de("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xm(i,t,e){const n=new WeakMap,s=new ye;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let p=n.get(a);if(p===void 0||p.count!==f){let D=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();const h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;h===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const S=new Float32Array(M*E*4*f),_=new gu(S,M,E,f);_.type=ln,_.needsUpdate=!0;const w=y*4;for(let b=0;b<f;b++){const P=m[b],O=d[b],R=x[b],q=M*E*4*b;for(let G=0;G<P.count;G++){const z=G*w;h===!0&&(s.fromBufferAttribute(P,G),S[q+z+0]=s.x,S[q+z+1]=s.y,S[q+z+2]=s.z,S[q+z+3]=0),g===!0&&(s.fromBufferAttribute(O,G),S[q+z+4]=s.x,S[q+z+5]=s.y,S[q+z+6]=s.z,S[q+z+7]=0),v===!0&&(s.fromBufferAttribute(R,G),S[q+z+8]=s.x,S[q+z+9]=s.y,S[q+z+10]=s.z,S[q+z+11]=R.itemSize===4?s.w:1)}}p={count:f,texture:_,size:new kt(M,E)},n.set(a,p),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];const g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function vm(i,t,e,n,s){let r=new WeakMap;function o(c){const u=s.render.frame,f=c.geometry,p=t.get(c,f);if(r.get(p)!==u&&(t.update(p),r.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return p}function a(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}const Mm={[$c]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[tu]:"ACES_FILMIC_TONE_MAPPING",[nu]:"AGX_TONE_MAPPING",[iu]:"NEUTRAL_TONE_MAPPING",[eu]:"CUSTOM_TONE_MAPPING"};function Sm(i,t,e,n,s,r){const o=new wn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Le;u.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new le([0,2,0,0,2,0],2));const f=new nd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new oe(u,f),h=new gl(-1,1,1,-1,0,1);let g=null,v=null,m=!1,d,x=null,y=[],M=!1,E=performance.now();this.setSize=function(S,_){o.setSize(S,_),a!==null&&a.setSize(S,_),l!==null&&l.setSize(S,_);for(let w=0;w<y.length;w++){const D=y[w];D.setSize&&D.setSize(S,_)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;const _=o.width,w=o.height;y.length>0&&a===null&&(a=new wn(_,w,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(_,w,{type:kn,depthBuffer:!1,stencilBuffer:!1}));const D=s===!0&&y.some(b=>b.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new as(_,w),r===!0&&(c.format=Yn,c.type=rs)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let b=0;b<y.length;b++){const P=y[b];P.setSize&&P.setSize(_,w),D&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,_){if(m||S.toneMapping===$n&&y.length===0)return!1;if(x=_,_!==null){const w=_.width,D=_.height;(o.width!==w||o.height!==D)&&this.setSize(w,D)}return M===!1&&S.setRenderTarget(o),d=S.toneMapping,S.toneMapping=$n,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=d,m=!0;const _=performance.now(),w=(_-E)/1e3;E=_;let D=o,b=a;for(let P=0;P<y.length;P++){const O=y[P];O.enabled!==!1&&(O.render(S,b,D,w),O.needsSwap!==!1&&(D=b,b=b===a?l:a))}if(g!==S.outputColorSpace||v!==S.toneMapping){g=S.outputColorSpace,v=S.toneMapping,f.defines={},fe.getTransfer(g)===_e&&(f.defines.SRGB_TRANSFER="");const P=Mm[v];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(x),S.render(p,h),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}const zu=new ze,ku=new as(1,1),Gu=new wu(1),Hu=new gu,Vu=new _h,Wu=new Eu,wc=[],Tc=[],Ac=new Float32Array(16),Rc=new Float32Array(9),Cc=new Float32Array(4);function gs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=wc[s];if(r===void 0&&(r=new Float32Array(s),wc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ao(i,t){let e=Tc[t];e===void 0&&(e=new Int32Array(t),Tc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ym(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function Em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function Tm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Cc.set(n),i.uniformMatrix2fv(this.addr,!1,Cc),Ue(e,n)}}function Am(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Rc.set(n),i.uniformMatrix3fv(this.addr,!1,Rc),Ue(e,n)}}function Rm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Ac.set(n),i.uniformMatrix4fv(this.addr,!1,Ac),Ue(e,n)}}function Cm(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function Lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function Dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function Im(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function Um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function Fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function lo(i){return i.version===0&&(i.compareFunction=du,i.needsUpdate=!0),i}function Om(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lo(ku):r=zu,e.setTexture2D(t||r,s)}function Bm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vu,s)}function zm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lo(Gu):r=Wu,e.setTextureCube(t||r,s)}function km(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hu,s)}function Gm(i){switch(i){case 5126:return ym;case 35664:return bm;case 35665:return Em;case 35666:return wm;case 35674:return Tm;case 35675:return Am;case 35676:return Rm;case 5124:case 35670:return Cm;case 35667:case 35671:return Pm;case 35668:case 35672:return Lm;case 35669:case 35673:return Dm;case 5125:return Im;case 36294:return Nm;case 36295:return Um;case 36296:return Fm;case 35678:case 36198:case 36298:case 36306:case 35682:return Om;case 35679:case 36299:case 36307:return Bm;case 35680:case 36300:case 36308:case 36293:return zm;case 36289:case 36303:case 36311:case 36292:return km}}function Hm(i,t){i.uniform1fv(this.addr,t)}function Vm(i,t){const e=gs(t,this.size,2);i.uniform2fv(this.addr,e)}function Wm(i,t){const e=gs(t,this.size,3);i.uniform3fv(this.addr,e)}function Xm(i,t){const e=gs(t,this.size,4);i.uniform4fv(this.addr,e)}function qm(i,t){const e=gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ym(i,t){const e=gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Km(i,t){const e=gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zm(i,t){i.uniform1iv(this.addr,t)}function Jm(i,t){i.uniform2iv(this.addr,t)}function $m(i,t){i.uniform3iv(this.addr,t)}function Qm(i,t){i.uniform4iv(this.addr,t)}function jm(i,t){i.uniform1uiv(this.addr,t)}function tg(i,t){i.uniform2uiv(this.addr,t)}function eg(i,t){i.uniform3uiv(this.addr,t)}function ng(i,t){i.uniform4uiv(this.addr,t)}function ig(i,t,e){const n=this.cache,s=t.length,r=ao(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=lo(ku):o=zu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function sg(i,t,e){const n=this.cache,s=t.length,r=ao(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vu,r[o])}function rg(i,t,e){const n=this.cache,s=t.length,r=ao(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=lo(Gu):o=Wu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function og(i,t,e){const n=this.cache,s=t.length,r=ao(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hu,r[o])}function ag(i){switch(i){case 5126:return Hm;case 35664:return Vm;case 35665:return Wm;case 35666:return Xm;case 35674:return qm;case 35675:return Ym;case 35676:return Km;case 5124:case 35670:return Zm;case 35667:case 35671:return Jm;case 35668:case 35672:return $m;case 35669:case 35673:return Qm;case 5125:return jm;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return og}}class lg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gm(e.type)}}class cg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ag(e.type)}}class ug{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Wo=/(\w+)(\])?(\[|\.)?/g;function Pc(i,t){i.seq.push(t),i.map[t.id]=t}function fg(i,t,e){const n=i.name,s=n.length;for(Wo.lastIndex=0;;){const r=Wo.exec(n),o=Wo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pc(e,c===void 0?new lg(a,i,t):new cg(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new ug(a),Pc(e,f)),e=f}}}class Xr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);fg(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Lc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const hg=37297;let dg=0;function pg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Dc=new ie;function mg(i){fe._getMatrix(Dc,fe.workingColorSpace,i);const t=`mat3( ${Dc.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Qr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ic(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+pg(i.getShaderSource(t),a)}else return r}function gg(i,t){const e=mg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const _g={[$c]:"Linear",[Qc]:"Reinhard",[jc]:"Cineon",[tu]:"ACESFilmic",[nu]:"AgX",[iu]:"Neutral",[eu]:"Custom"};function xg(i,t){const e=_g[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Nr=new Z;function vg(){fe.getLuminanceCoefficients(Nr);const i=Nr.x.toFixed(4),t=Nr.y.toFixed(4),e=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function Sg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ds(i){return i!==""}function Nc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Uc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ba(i){return i.replace(bg,Eg)}function Eg(i,t){const e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ba(e)}const wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fc(i){return i.replace(wg,Tg)}function Tg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const Ag={[Ns]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function Rg(i){return Ag[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Cg={[Ti]:"ENVMAP_MODE_REFRACTION"};function Pg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Lg={[qa]:"ENVMAP_BLENDING_MULTIPLY",[Ff]:"ENVMAP_BLENDING_MIX",[Of]:"ENVMAP_BLENDING_ADD"};function Dg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Lg[i.combine]||"ENVMAP_BLENDING_NONE"}function Ig(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Rg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Pg(e),f=Dg(e),p=Mg(e),h=Sg(r),g=s.createProgram();let v,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ds).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ds).join(`
`),m.length>0&&(m+=`
`)):(v=[Oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),m=[Oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?re.tonemapping_pars_fragment:"",e.toneMapping!==$n?xg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,gg("linearToOutputTexel",e.outputColorSpace),vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),o=Ba(o),o=Nc(o,e),o=Uc(o,e),a=Ba(a),a=Nc(a,e),a=Uc(a,e),o=Fc(o),a=Fc(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=d+v+o,y=d+m+a,M=Lc(s,s.VERTEX_SHADER,x),E=Lc(s,s.FRAGMENT_SHADER,y);s.attachShader(g,M),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(b){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(M)||"",R=s.getShaderInfoLog(E)||"",q=P.trim(),G=O.trim(),z=R.trim();let U=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,E);else{const I=Ic(s,M,"vertex"),j=Ic(s,E,"fragment");de("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+q+`
`+I+`
`+j)}else q!==""?ne("WebGLProgram: Program Info Log:",q):(G===""||z==="")&&(W=!1);W&&(b.diagnostics={runnable:U,programLog:q,vertexShader:{log:G,prefix:v},fragmentShader:{log:z,prefix:m}})}s.deleteShader(M),s.deleteShader(E),_=new Xr(s,g),w=yg(s,g)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,hg)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=E,this}let Ng=0;class Ug{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Fg(t),e.set(t,n)),n}}class Fg{constructor(t){this.id=Ng++,this.code=t,this.usedTimes=0}}function Og(i){return i===Ai||i===Kr||i===Zr}function Bg(i,t,e,n,s,r){const o=new sl,a=new Ug,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,w,D,b,P,O){const R=b.fog,q=P.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=t.get(_.envMap||G,z),W=p[_.type];let I=n.precision;_.precision!==null&&(I=n.getMaxPrecision(_.precision),I!==_.precision&&ne("WebGLProgram.getParameters:",_.precision,"not supported, using",I,"instead."));const j=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,pt=j!==void 0?j.length:0;let ht=0;q.morphAttributes.position!==void 0&&(ht=1),q.morphAttributes.normal!==void 0&&(ht=2),q.morphAttributes.color!==void 0&&(ht=3);let _t,et,lt,Ct;if(W){const It=Un[W];_t=It.vertexShader,et=It.fragmentShader}else{_t=_.vertexShader,et=_.fragmentShader;const It=a.getVertexShaderStage(_),Jt=a.getFragmentShaderStage(_);a.update(_,It,Jt),lt=It.id,Ct=Jt.id}const Q=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),J=P.isInstancedMesh===!0,mt=P.isBatchedMesh===!0,K=!!_.map,$=!!_.matcap,St=!!U,Mt=St&&U.isPMREMTexture===!0,Tt=!!_.aoMap,ct=!!_.lightMap,Pt=!!_.bumpMap&&_.wireframe===!1,wt=!!_.normalMap,Lt=!!_.displacementMap,Dt=!!_.emissiveMap,bt=!!_.metalnessMap,ot=!!_.roughnessMap,Et=_.anisotropy>0,B=_.clearcoat>0,Ot=_.diffuseRoughness>0,Gt=_.dispersion>0,Ht=_.retroreflectivity>0,At=_.iridescence>0,Vt=_.sheen>0,Wt=_.transmission>0,Yt=Et&&!!_.anisotropyMap,N=B&&!!_.clearcoatMap,T=B&&!!_.clearcoatNormalMap,rt=B&&!!_.clearcoatRoughnessMap,Rt=Ot&&!!_.diffuseRoughnessMap,tt=At&&!!_.iridescenceMap,ft=At&&!!_.iridescenceThicknessMap,X=Vt&&!!_.sheenColorMap,Y=Vt&&!!_.sheenRoughnessMap,V=!!_.specularMap,at=!!_.specularColorMap,vt=!!_.specularIntensityMap,L=Wt&&!!_.transmissionMap,k=Wt&&!!_.thicknessMap,A=!!_.gradientMap,H=!!_.alphaMap,st=_.alphaTest>0,ut=!!_.alphaHash,Nt=!!_.extensions;let dt=$n;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(dt=i.toneMapping);const Ut=Mt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ft={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:_t,fragmentShader:et,defines:_.defines,customVertexShaderID:lt,customFragmentShaderID:Ct,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:I,batching:mt,batchingColor:mt&&P._colorsTexture!==null,instancing:J,instancingColor:J&&P.instanceColor!==null,instancingMorph:J&&P.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:K,matcap:$,envMap:St,envMapMode:St&&U.mapping,envMapPMREM:Mt,envMapMaxLod:Mt?Ut.length-1:null,envMapSize:Mt?Ut[0].width:null,aoMap:Tt,lightMap:ct,bumpMap:Pt,normalMap:wt,displacementMap:Lt,emissiveMap:Dt,normalMapObjectSpace:wt&&_.normalMapType===kf,normalMapTangentSpace:wt&&_.normalMapType===Jr,packedNormalMap:wt&&_.normalMapType===Jr&&Og(_.normalMap.format),metalnessMap:bt,roughnessMap:ot,anisotropy:Et,anisotropyMap:Yt,clearcoat:B,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:rt,diffuseRoughness:Ot,diffuseRoughnessMap:Rt,dispersion:Gt,retroreflection:Ht,iridescence:At,iridescenceMap:tt,iridescenceThicknessMap:ft,sheen:Vt,sheenColorMap:X,sheenRoughnessMap:Y,specularMap:V,specularColorMap:at,specularIntensityMap:vt,transmission:Wt,transmissionMap:L,thicknessMap:k,gradientMap:A,opaque:_.transparent===!1&&_.blending===Us&&_.alphaToCoverage===!1,alphaMap:H,alphaTest:st,alphaHash:ut,combine:_.combine,mapUv:K&&h(_.map.channel),aoMapUv:Tt&&h(_.aoMap.channel),lightMapUv:ct&&h(_.lightMap.channel),bumpMapUv:Pt&&h(_.bumpMap.channel),normalMapUv:wt&&h(_.normalMap.channel),displacementMapUv:Lt&&h(_.displacementMap.channel),emissiveMapUv:Dt&&h(_.emissiveMap.channel),metalnessMapUv:bt&&h(_.metalnessMap.channel),roughnessMapUv:ot&&h(_.roughnessMap.channel),anisotropyMapUv:Yt&&h(_.anisotropyMap.channel),clearcoatMapUv:N&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Rt&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:X&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:Y&&h(_.sheenRoughnessMap.channel),specularMapUv:V&&h(_.specularMap.channel),specularColorMapUv:at&&h(_.specularColorMap.channel),specularIntensityMapUv:vt&&h(_.specularIntensityMap.channel),transmissionMapUv:L&&h(_.transmissionMap.channel),thicknessMapUv:k&&h(_.thicknessMap.channel),alphaMapUv:H&&h(_.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(wt||Et),vertexNormals:!!q.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!q.attributes.uv&&(K||H),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||q.attributes.normal===void 0&&wt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:it,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:ht,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:K&&_.map.isVideoTexture===!0&&fe.getTransfer(_.map.colorSpace)===_e,decodeVideoTextureEmissive:Dt&&_.emissiveMap.isVideoTexture===!0&&fe.getTransfer(_.emissiveMap.colorSpace)===_e,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Sn,flipSided:_.side===Qe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Nt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&_.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function v(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const D in _.defines)w.push(D),w.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(m(w,_),d(w,_)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function d(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){const w=p[_.type];let D;if(w){const b=Un[w];D=jh.clone(b.uniforms)}else D=_.uniforms;return D}function y(_,w){let D=u.get(w);return D!==void 0?++D.usedTimes:(D=new Ig(i,w,_,s),c.push(D),u.set(w,D)),D}function M(_){if(--_.usedTimes===0){const w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:S}}function zg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function kg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Bc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let h=0;return p.isInstancedMesh&&(h+=2),p.isSkinnedMesh&&(h+=1),h}function a(p,h,g,v,m,d){let x=i[t];return x===void 0?(x={id:p.id,object:p,geometry:h,material:g,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:m,group:d},i[t]=x):(x.id=p.id,x.object=p,x.geometry=h,x.material=g,x.materialVariant=o(p),x.groupOrder=v,x.renderOrder=p.renderOrder,x.z=m,x.group=d),t++,x}function l(p,h,g,v,m,d,x){x.reversedDepth===!0&&(m=-m);const y=a(p,h,g,v,m,d);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):e.push(y)}function c(p,h,g,v,m,d){const x=a(p,h,g,v,m,d);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function u(p,h){e.length>1&&e.sort(p||kg),n.length>1&&n.sort(h||Bc),s.length>1&&s.sort(h||Bc)}function f(){for(let p=t,h=i.length;p<h;p++){const g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Gg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new zc,i.set(n,[o])):s>=r.length?(o=new zc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Hg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new Qt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function Vg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Wg=0;function Xg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function qg(i){const t=new Hg,e=Vg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new me,o=new me;function a(c){let u=0,f=0,p=0,h=0,g=0,v=0,m=0,d=0,x=0,y=0,M=0,E=0,S=0,_=0,w=0,D=0;c.sort(Xg);for(let P=0,O=c.length;P<O;P++){const R=c[P],q=R.color,G=R.intensity,z=R.distance;let U=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ai?U=R.shadow.map.texture:U=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=q.r*G,f+=q.g*G,p+=q.b*G;else if(R.isSunLight){const W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const I=R.shadow,j=e.get(R);j.shadowIntensity=I.intensity,j.shadowBias=I.bias,j.shadowNormalBias=I.normalBias,j.shadowRadius=I.radius,j.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[g]=j,n.sunShadowMap[g]=U;const pt=I.getViewportCount();for(let ht=0;ht<pt;ht++)n.sunShadowMatrix[v+ht]=I.getMatrix(ht),n.sunShadowCascade[v+ht]=I._cascadeData[ht];v+=pt,g++}n.sun[h]=W,h++}else if(R.isDirectionalLight){const W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const I=R.shadow,j=e.get(R);j.shadowIntensity=I.intensity,j.shadowBias=I.bias,j.shadowNormalBias=I.normalBias,j.shadowRadius=I.radius,j.shadowMapSize=I.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=R.shadow.matrix,E++}n.directional[m]=W,m++}else if(R.isSpotLight){const W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(q).multiplyScalar(G),W.distance=z,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[x]=W;const I=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,I.updateMatrices(R),R.castShadow&&D++),n.spotLightMatrix[x]=I.matrix,R.castShadow){const j=e.get(R);j.shadowIntensity=I.intensity,j.shadowBias=I.bias,j.shadowNormalBias=I.normalBias,j.shadowRadius=I.radius,j.shadowMapSize=I.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=U,_++}x++}else if(R.isRectAreaLight){const W=t.get(R);W.color.copy(q).multiplyScalar(G),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[y]=W,y++}else if(R.isPointLight){const W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){const I=R.shadow,j=e.get(R);j.shadowIntensity=I.intensity,j.shadowBias=I.bias,j.shadowNormalBias=I.normalBias,j.shadowRadius=I.radius,j.shadowMapSize=I.mapSize,j.shadowCameraNear=I.camera.near,j.shadowCameraFar=I.camera.far,n.pointShadow[d]=j,n.pointShadowMap[d]=U,n.pointShadowMatrix[d]=R.shadow.matrix,S++}n.point[d]=W,d++}else if(R.isHemisphereLight){const W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(G),W.groundColor.copy(R.groundColor).multiplyScalar(G),n.hemi[M]=W,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xt.LTC_FLOAT_1,n.rectAreaLTC2=Xt.LTC_FLOAT_2):(n.rectAreaLTC1=Xt.LTC_HALF_1,n.rectAreaLTC2=Xt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;const b=n.hash;(b.sunLength!==h||b.directionalLength!==m||b.pointLength!==d||b.spotLength!==x||b.rectAreaLength!==y||b.hemiLength!==M||b.numSunShadows!==g||b.numDirectionalShadows!==E||b.numPointShadows!==S||b.numSpotShadows!==_||b.numSpotMaps!==w)&&(n.sun.length=h,n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=d,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,b.sunLength=h,b.directionalLength=m,b.pointLength=d,b.spotLength=x,b.rectAreaLength=y,b.hemiLength=M,b.numSunShadows=g,b.numDirectionalShadows=E,b.numPointShadows=S,b.numSpotShadows=_,b.numSpotMaps=w,n.version=Wg++)}function l(c,u){let f=0,p=0,h=0,g=0,v=0,m=0;const d=u.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const M=c[x];if(M.isSunLight){const E=n.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),f++}else if(M.isDirectionalLight){const E=n.directional[p];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),p++}else if(M.isSpotLight){const E=n.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),g++}else if(M.isRectAreaLight){const E=n.rectArea[v];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),o.identity(),r.copy(M.matrixWorld),r.premultiply(d),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){const E=n.point[h];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),h++}else if(M.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),m++}}}return{setup:a,setupView:l,state:n}}function kc(i){const t=new qg(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Yg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new kc(i),t.set(s,[a])):r>=o.length?(a=new kc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zg=`uniform sampler2D shadow_pass;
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
}`,Jg=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],$g=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Gc=new me,As=new Z,Xo=new Z;function Qg(i,t,e){let n=new Zs;const s=new kt,r=new kt,o=new ye,a=new rd,l=new od,c={},u=e.maxTextureSize,f={[wi]:Qe,[Qe]:wi,[Sn]:Sn},p=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:Kg,fragmentShader:Zg}),h=p.clone();h.defines.HORIZONTAL_PASS=1;const g=new Le;g.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new oe(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let d=this.type;this.render=function(S,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===_f&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);const D=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(es),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const R=d!==this.type;R&&_.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(G=>G.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,G=S.length;q<G;q++){const z=S[q],U=z.shadow;if(U===void 0){ne("WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const W=U.getFrameExtents();s.multiply(W),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,U.mapSize.y=r.y));const I=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=I,U.map===null||R===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Ls){if(z.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new wn(s.x,s.y,{format:Ai,type:kn,minFilter:en,magFilter:en,generateMipmaps:!1}),U.map.texture.name=z.name+".shadowMap",U.map.depthTexture=new as(s.x,s.y,ln),U.map.depthTexture.name=z.name+".shadowMapDepth",U.map.depthTexture.format=jn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ce,U.map.depthTexture.magFilter=Ce}else z.isPointLight?(U.map=new vl(s.x),U.map.depthTexture=new wu(s.x,zn)):(U.map=new wn(s.x,s.y),U.map.depthTexture=new as(s.x,s.y,zn)),U.map.depthTexture.name=z.name+".shadowMap",U.map.depthTexture.format=jn,this.type===Ns?(U.map.depthTexture.compareFunction=I?hu:fu,U.map.depthTexture.minFilter=en,U.map.depthTexture.magFilter=en):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ce,U.map.depthTexture.magFilter=Ce);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);const j=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();z.isPointLight!==!0&&U.updateMatrices(z,w);const pt=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:w.layers;for(let ht=0;ht<j;ht++){const _t=U.getCamera(ht);if(z.isPointLight){const et=U.camera,lt=U.matrix,Ct=z.distance||et.far;Ct!==et.far&&(et.far=Ct,et.updateProjectionMatrix()),As.setFromMatrixPosition(z.matrixWorld),et.position.copy(As),Xo.copy(et.position),Xo.add(Jg[ht]),et.up.copy($g[ht]),et.lookAt(Xo),et.updateMatrixWorld(),lt.makeTranslation(-As.x,-As.y,-As.z),Gc.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Gc,et.coordinateSystem,et.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(U.map),i.clear());const et=U.getViewport(ht);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),O.viewport(o)}n=U.getFrustum(ht),M(_,w,_t,z,pt,this.type)}U.isPointLightShadow!==!0&&this.type===Ls&&x(U,w),U.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(D,b,P)};function x(S,_){const w=t.update(v);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new wn(s.x,s.y,{format:Ai,type:kn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,w,p,v,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,w,h,v,null)}function y(S,_,w,D){let b=null;const P=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)b=P;else if(b=w.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const O=b.uuid,R=_.uuid;let q=c[O];q===void 0&&(q={},c[O]=q);let G=q[R];G===void 0&&(G=b.clone(),q[R]=G,_.addEventListener("dispose",E)),b=G}if(b.visible=_.visible,b.wireframe=_.wireframe,D===Ls?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:f[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=i.properties.get(b);O.light=w}return b}function M(S,_,w,D,b,P){if(S.visible===!1)return;if(S.layers.test(b)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Ls)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);const q=t.update(S),G=S.material;if(Array.isArray(G)){const z=q.groups;for(let U=0,W=z.length;U<W;U++){const I=z[U],j=G[I.materialIndex];if(j&&j.visible){const pt=y(S,j,D,P);S.onBeforeShadow(i,S,_,w,q,pt,I),i.renderBufferDirect(w,null,q,pt,S,I),S.onAfterShadow(i,S,_,w,q,pt,I)}}}else if(G.visible){const z=y(S,G,D,P);S.onBeforeShadow(i,S,_,w,q,z,null),i.renderBufferDirect(w,null,q,z,S,null),S.onAfterShadow(i,S,_,w,q,z,null)}}const R=S.children;for(let q=0,G=R.length;q<G;q++)M(R[q],_,w,D,b,P)}function E(S){S.target.removeEventListener("dispose",E);for(const w in c){const D=c[w],b=S.target.uuid;b in D&&(D[b].dispose(),delete D[b])}}}function jg(i,t){function e(){let L=!1;const k=new ye;let A=null;const H=new ye(0,0,0,0);return{setMask:function(st){A!==st&&!L&&(i.colorMask(st,st,st,st),A=st)},setLocked:function(st){L=st},setClear:function(st,ut,Nt,dt,Ut){Ut===!0&&(st*=dt,ut*=dt,Nt*=dt),k.set(st,ut,Nt,dt),H.equals(k)===!1&&(i.clearColor(st,ut,Nt,dt),H.copy(k))},reset:function(){L=!1,A=null,H.set(-1,0,0,0)}}}function n(){let L=!1,k=!1,A=null,H=null,st=null;return{setReversed:function(ut){if(k!==ut){const Nt=t.get("EXT_clip_control");ut?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),k=ut;const dt=st;st=null,this.setClear(dt)}},getReversed:function(){return k},setTest:function(ut){ut?it(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(ut){A!==ut&&!L&&(i.depthMask(ut),A=ut)},setFunc:function(ut){if(k&&(ut=Jf[ut]),H!==ut){switch(ut){case $o:i.depthFunc(i.NEVER);break;case Qo:i.depthFunc(i.ALWAYS);break;case jo:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case ta:i.depthFunc(i.EQUAL);break;case ea:i.depthFunc(i.GEQUAL);break;case na:i.depthFunc(i.GREATER);break;case ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}H=ut}},setLocked:function(ut){L=ut},setClear:function(ut){st!==ut&&(st=ut,k&&(ut=1-ut),i.clearDepth(ut))},reset:function(){L=!1,A=null,H=null,st=null,k=!1}}}function s(){let L=!1,k=null,A=null,H=null,st=null,ut=null,Nt=null,dt=null,Ut=null;return{setTest:function(Ft){L||(Ft?it(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(Ft){k!==Ft&&!L&&(i.stencilMask(Ft),k=Ft)},setFunc:function(Ft,It,Jt){(A!==Ft||H!==It||st!==Jt)&&(i.stencilFunc(Ft,It,Jt),A=Ft,H=It,st=Jt)},setOp:function(Ft,It,Jt){(ut!==Ft||Nt!==It||dt!==Jt)&&(i.stencilOp(Ft,It,Jt),ut=Ft,Nt=It,dt=Jt)},setLocked:function(Ft){L=Ft},setClear:function(Ft){Ut!==Ft&&(i.clearStencil(Ft),Ut=Ft)},reset:function(){L=!1,k=null,A=null,H=null,st=null,ut=null,Nt=null,dt=null,Ut=null}}}const r=new e,o=new n,a=new s;let l={};const c=new WeakMap;let u={},f={},p={},h=new WeakMap,g=[],v=null,m=!1,d=null,x=null,y=null,M=null,E=null,S=null,_=null,w=new Qt(0,0,0),D=0,b=!1,P=null,O=null,R=null,q=null,G=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,W=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(I)[1]),U=W>=1):I.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),U=W>=2);let j=null,pt={};const ht=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),et=new ye().fromArray(ht),lt=new ye().fromArray(_t);function Ct(L,k,A,H){const st=new Uint8Array(4),ut=i.createTexture();i.bindTexture(L,ut),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<A;Nt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(k,0,i.RGBA,1,1,H,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(k+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return ut}const Q={};Q[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(i.DEPTH_TEST),o.setFunc(Vs),wt(!1),Lt(Pl),it(i.CULL_FACE),ct(es);function it(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function J(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function mt(L,k){return L===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===k&&p[i.READ_FRAMEBUFFER]===k?!1:(i.bindFramebuffer(i.FRAMEBUFFER,k),p[i.DRAW_FRAMEBUFFER]=k,p[i.READ_FRAMEBUFFER]=k,!0):p[L]===k?!1:(i.bindFramebuffer(L,k),p[L]=k,!0)}function K(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),p[L]||null}function $(L,k){let A=g,H=!1;if(L){A=h.get(k),A===void 0&&(A=[],h.set(k,A));const st=L.textures;if(A.length!==st.length||A[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Nt=st.length;ut<Nt;ut++)A[ut]=i.COLOR_ATTACHMENT0+ut;A.length=st.length,H=!0}}else A[0]!==i.BACK&&(A[0]=i.BACK,H=!0);H&&i.drawBuffers(A)}function St(L){return v!==L?(i.useProgram(L),v=L,!0):!1}const Mt={[Qi]:i.FUNC_ADD,[vf]:i.FUNC_SUBTRACT,[Mf]:i.FUNC_REVERSE_SUBTRACT};Mt[Sf]=i.MIN,Mt[yf]=i.MAX;const Tt={[bf]:i.ZERO,[Ef]:i.ONE,[wf]:i.SRC_COLOR,[Zc]:i.SRC_ALPHA,[Lf]:i.SRC_ALPHA_SATURATE,[Cf]:i.DST_COLOR,[Af]:i.DST_ALPHA,[Tf]:i.ONE_MINUS_SRC_COLOR,[Jc]:i.ONE_MINUS_SRC_ALPHA,[Pf]:i.ONE_MINUS_DST_COLOR,[Rf]:i.ONE_MINUS_DST_ALPHA,[Df]:i.CONSTANT_COLOR,[If]:i.ONE_MINUS_CONSTANT_COLOR,[Nf]:i.CONSTANT_ALPHA,[Uf]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(L,k,A,H,st,ut,Nt,dt,Ut,Ft){if(L===es){m===!0&&(J(i.BLEND),m=!1);return}if(m===!1&&(it(i.BLEND),m=!0),L!==xf){if(L!==d||Ft!==b){if((x!==Qi||E!==Qi)&&(i.blendEquation(i.FUNC_ADD),x=Qi,E=Qi),Ft)switch(L){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:de("WebGLState: Invalid blending: ",L);break}else switch(L){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ll:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",L);break}y=null,M=null,S=null,_=null,w.set(0,0,0),D=0,d=L,b=Ft}return}st=st||k,ut=ut||A,Nt=Nt||H,(k!==x||st!==E)&&(i.blendEquationSeparate(Mt[k],Mt[st]),x=k,E=st),(A!==y||H!==M||ut!==S||Nt!==_)&&(i.blendFuncSeparate(Tt[A],Tt[H],Tt[ut],Tt[Nt]),y=A,M=H,S=ut,_=Nt),(dt.equals(w)===!1||Ut!==D)&&(i.blendColor(dt.r,dt.g,dt.b,Ut),w.copy(dt),D=Ut),d=L,b=!1}function Pt(L,k){L.side===Sn?J(i.CULL_FACE):it(i.CULL_FACE);let A=L.side===Qe;k&&(A=!A),wt(A),L.blending===Us&&L.transparent===!1?ct(es):ct(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);const H=L.stencilWrite;a.setTest(H),H&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),bt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(L){P!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),P=L)}function Lt(L){L!==mf?(it(i.CULL_FACE),L!==O&&(L===Pl?i.cullFace(i.BACK):L===gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),O=L}function Dt(L){L!==R&&(U&&i.lineWidth(L),R=L)}function bt(L,k,A){L?(it(i.POLYGON_OFFSET_FILL),(q!==k||G!==A)&&(q=k,G=A,o.getReversed()&&(k=-k,A=-A),i.polygonOffset(k,A))):J(i.POLYGON_OFFSET_FILL)}function ot(L){L?it(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function Et(L){L===void 0&&(L=i.TEXTURE0+z-1),j!==L&&(i.activeTexture(L),j=L)}function B(L,k,A){A===void 0&&(j===null?A=i.TEXTURE0+z-1:A=j);let H=pt[A];H===void 0&&(H={type:void 0,texture:void 0},pt[A]=H),(H.type!==L||H.texture!==k)&&(j!==A&&(i.activeTexture(A),j=A),i.bindTexture(L,k||Q[L]),H.type=L,H.texture=k)}function Ot(){const L=pt[j];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Gt(){try{i.compressedTexImage2D(...arguments)}catch(L){de("WebGLState:",L)}}function Ht(){try{i.compressedTexImage3D(...arguments)}catch(L){de("WebGLState:",L)}}function At(){try{i.texSubImage2D(...arguments)}catch(L){de("WebGLState:",L)}}function Vt(){try{i.texSubImage3D(...arguments)}catch(L){de("WebGLState:",L)}}function Wt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){de("WebGLState:",L)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){de("WebGLState:",L)}}function N(){try{i.texStorage2D(...arguments)}catch(L){de("WebGLState:",L)}}function T(){try{i.texStorage3D(...arguments)}catch(L){de("WebGLState:",L)}}function rt(){try{i.texImage2D(...arguments)}catch(L){de("WebGLState:",L)}}function Rt(){try{i.texImage3D(...arguments)}catch(L){de("WebGLState:",L)}}function tt(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function ft(L,k){f[L]!==k&&(i.pixelStorei(L,k),f[L]=k)}function X(L){et.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),et.copy(L))}function Y(L){lt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),lt.copy(L))}function V(L,k){let A=c.get(k);A===void 0&&(A=new WeakMap,c.set(k,A));let H=A.get(L);H===void 0&&(H=i.getUniformBlockIndex(k,L.name),i.uniformBlockBinding(k,H,H),A.set(L,H))}function at(L,k,A){const st=c.get(k).get(L);l[st]!==A&&(i.bindBufferBase(i.UNIFORM_BUFFER,st,A),l[st]=A)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},j=null,pt={},p={},l={},h=new WeakMap,g=[],v=null,m=!1,d=null,x=null,y=null,M=null,E=null,S=null,_=null,w=new Qt(0,0,0),D=0,b=!1,P=null,O=null,R=null,q=null,G=null,et.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:J,bindFramebuffer:mt,getBoundFramebuffer:K,drawBuffers:$,useProgram:St,setBlending:ct,setMaterial:Pt,setFlipSided:wt,setCullFace:Lt,setLineWidth:Dt,setPolygonOffset:bt,setScissorTest:ot,activeTexture:Et,bindTexture:B,unbindTexture:Ot,compressedTexImage2D:Gt,compressedTexImage3D:Ht,texImage2D:rt,texImage3D:Rt,pixelStorei:ft,getParameter:tt,updateUBOMapping:V,uniformBlockBinding:at,texStorage2D:N,texStorage3D:T,texSubImage2D:At,texSubImage3D:Vt,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Yt,scissor:X,viewport:Y,reset:vt}}function t_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,u=new WeakMap,f=new Set;let p;const h=new WeakMap,g=new Set,v=new FinalizationRegistry(N=>g.delete(N));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(N,T){return m?new OffscreenCanvas(N,T):qs("canvas")}function x(N,T,rt){let Rt=1;const tt=Yt(N);if((tt.width>rt||tt.height>rt)&&(Rt=rt/Math.max(tt.width,tt.height)),Rt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ft=Math.floor(Rt*tt.width),X=Math.floor(Rt*tt.height);p===void 0&&(p=d(ft,X));const Y=T?d(ft,X):p;return Y.width=ft,Y.height=X,Y.getContext("2d").drawImage(N,0,0,ft,X),ne("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ft+"x"+X+")."),Y}else return"data"in N&&ne("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),N;return N}function y(N){return N.type===ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function M(N){i.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(N,T,rt,Rt,tt,ft=!1){if(N!==null){if(i[N]!==void 0)return i[N];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let X;Rt&&(X=t.get("EXT_texture_norm16"),X||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=T;if(T===i.RED&&(rt===i.FLOAT&&(Y=i.R32F),rt===i.HALF_FLOAT&&(Y=i.R16F),rt===i.UNSIGNED_BYTE&&(Y=i.R8),rt===i.UNSIGNED_SHORT&&X&&(Y=X.R16_EXT),rt===i.SHORT&&X&&(Y=X.R16_SNORM_EXT)),T===i.RED_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Y=i.R8UI),rt===i.UNSIGNED_SHORT&&(Y=i.R16UI),rt===i.UNSIGNED_INT&&(Y=i.R32UI),rt===i.BYTE&&(Y=i.R8I),rt===i.SHORT&&(Y=i.R16I),rt===i.INT&&(Y=i.R32I)),T===i.RG&&(rt===i.FLOAT&&(Y=i.RG32F),rt===i.HALF_FLOAT&&(Y=i.RG16F),rt===i.UNSIGNED_BYTE&&(Y=i.RG8),rt===i.UNSIGNED_SHORT&&X&&(Y=X.RG16_EXT),rt===i.SHORT&&X&&(Y=X.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Y=i.RG8UI),rt===i.UNSIGNED_SHORT&&(Y=i.RG16UI),rt===i.UNSIGNED_INT&&(Y=i.RG32UI),rt===i.BYTE&&(Y=i.RG8I),rt===i.SHORT&&(Y=i.RG16I),rt===i.INT&&(Y=i.RG32I)),T===i.RGB_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),rt===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),rt===i.UNSIGNED_INT&&(Y=i.RGB32UI),rt===i.BYTE&&(Y=i.RGB8I),rt===i.SHORT&&(Y=i.RGB16I),rt===i.INT&&(Y=i.RGB32I)),T===i.RGBA_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),rt===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),rt===i.UNSIGNED_INT&&(Y=i.RGBA32UI),rt===i.BYTE&&(Y=i.RGBA8I),rt===i.SHORT&&(Y=i.RGBA16I),rt===i.INT&&(Y=i.RGBA32I)),T===i.RGB&&(rt===i.UNSIGNED_SHORT&&X&&(Y=X.RGB16_EXT),rt===i.SHORT&&X&&(Y=X.RGB16_SNORM_EXT),rt===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),rt===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),T===i.RGBA){const V=ft?Qr:fe.getTransfer(tt);rt===i.FLOAT&&(Y=i.RGBA32F),rt===i.HALF_FLOAT&&(Y=i.RGBA16F),rt===i.UNSIGNED_BYTE&&(Y=V===_e?i.SRGB8_ALPHA8:i.RGBA8),rt===i.UNSIGNED_SHORT&&X&&(Y=X.RGBA16_EXT),rt===i.SHORT&&X&&(Y=X.RGBA16_SNORM_EXT),rt===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),rt===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(N,T){let rt;return N?T===null||T===zn||T===rs?rt=i.DEPTH24_STENCIL8:T===ln?rt=i.DEPTH32F_STENCIL8:T===Ws&&(rt=i.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===zn||T===rs?rt=i.DEPTH_COMPONENT24:T===ln?rt=i.DEPTH_COMPONENT32F:T===Ws&&(rt=i.DEPTH_COMPONENT16),rt}function w(N,T){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ce&&N.minFilter!==en?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function D(N){const T=new WeakRef(N);n.get(N).__ref=T,g.add(T),v.register(N,T,T)}function b(N){const T=n.get(N).__ref;T!==void 0&&(g.delete(T),v.unregister(T))}function P(N){R(N.target)}function O(N){q(N.target)}function R(N){N.removeEventListener("dispose",P),b(N),z(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&f.delete(N)}function q(N){N.removeEventListener("dispose",O),b(N),W(N)}function G(){for(const N of g){const T=N.deref();T!==void 0&&(T.isRenderTarget===!0?q(T):R(T))}g.clear(),f.clear()}function z(N){const T=n.get(N);if(T.__webglInit===void 0)return;const rt=N.source,Rt=h.get(rt);if(Rt){const tt=Rt[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&U(N),Object.keys(Rt).length===0&&h.delete(rt)}n.remove(N)}function U(N){const T=n.get(N);i.deleteTexture(T.__webglTexture);const rt=N.source,Rt=h.get(rt);delete Rt[T.__cacheKey],o.memory.textures--}function W(N){const T=n.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();const rt=N.depthTexture;if(rt&&rt.renderTarget===N&&R(rt),N.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(T.__webglFramebuffer[tt]))for(let ft=0;ft<T.__webglFramebuffer[tt].length;ft++)i.deleteFramebuffer(T.__webglFramebuffer[tt][ft]);else i.deleteFramebuffer(T.__webglFramebuffer[tt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[tt])}else{if(Array.isArray(T.__webglFramebuffer))for(let tt=0;tt<T.__webglFramebuffer.length;tt++)i.deleteFramebuffer(T.__webglFramebuffer[tt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let tt=0;tt<T.__webglColorRenderbuffer.length;tt++)T.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[tt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Rt=N.textures;for(let tt=0,ft=Rt.length;tt<ft;tt++){const X=n.get(Rt[tt]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(Rt[tt])}n.remove(N)}let I=0;function j(){I=0}function pt(){return I}function ht(N){I=N}function _t(){const N=I;return N>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,N}function et(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function lt(N,T){const rt=n.get(N);if(N.isVideoTexture&&Vt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&rt.__version!==N.version){const Rt=N.image;if(Rt===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(Rt.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(rt,N,T);return}}else N.isExternalTexture&&(rt.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture,i.TEXTURE0+T)}function Ct(N,T){const rt=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&rt.__version!==N.version){ct(rt,N,T);return}else N.isExternalTexture&&(rt.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,rt.__webglTexture,i.TEXTURE0+T)}function Q(N,T){const rt=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&rt.__version!==N.version){ct(rt,N,T);return}e.bindTexture(i.TEXTURE_3D,rt.__webglTexture,i.TEXTURE0+T)}function it(N,T){const rt=n.get(N);if(N.version>0&&rt.__version!==N.version){Pt(rt,N,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture,i.TEXTURE0+T)}const J={[sa]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[ra]:i.MIRRORED_REPEAT},mt={[Ce]:i.NEAREST,[po]:i.NEAREST_MIPMAP_NEAREST,[Il]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Bf]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},K={[Hf]:i.NEVER,[du]:i.ALWAYS,[Vf]:i.LESS,[fu]:i.LEQUAL,[Wf]:i.EQUAL,[hu]:i.GEQUAL,[Xf]:i.GREATER,[qf]:i.NOTEQUAL};function $(N,T){let rt=T.magFilter,Rt=T.minFilter;if(T.type===ln&&T.format!==jn&&T.format!==Yn&&t.has("OES_texture_float_linear")===!1&&((rt!==Ce||Rt!==Ce&&Rt!==po)&&bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),rt=Ce,Rt=Rt!==Ce&&Rt!==en&&T.mipmaps.length>0?po:Ce),i.texParameteri(N,i.TEXTURE_WRAP_S,J[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,J[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,J[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,mt[rt]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,mt[Rt]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,K[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ce||T.minFilter!==Il&&T.minFilter!==ss||T.type===ln&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function St(N,T){let rt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",P),D(T));const Rt=T.source;let tt=h.get(Rt);tt===void 0&&(tt={},h.set(Rt,tt));const ft=et(T);if(ft!==N.__cacheKey){tt[ft]===void 0&&(tt[ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,rt=!0),tt[ft].usedTimes++;const X=tt[N.__cacheKey];X!==void 0&&(tt[N.__cacheKey].usedTimes--,X.usedTimes===0&&U(T)),N.__cacheKey=ft,N.__webglTexture=tt[ft].texture}return rt}function Mt(N,T,rt){return Math.floor(Math.floor(N/rt)/T)}function Tt(N,T,rt,Rt){const ft=N.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,rt,Rt,T.data);else{ft.sort((vt,L)=>vt.start-L.start);let X=0;for(let vt=1;vt<ft.length;vt++){const L=ft[X],k=ft[vt],A=L.start+L.count,H=Mt(k.start,T.width,4),st=Mt(L.start,T.width,4);k.start<=A+1&&H===st&&Mt(k.start+k.count-1,T.width,4)===H?L.count=Math.max(L.count,k.start+k.count-L.start):(++X,ft[X]=k)}ft.length=X+1;const Y=e.getParameter(i.UNPACK_ROW_LENGTH),V=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let vt=0,L=ft.length;vt<L;vt++){const k=ft[vt],A=Math.floor(k.start/4),H=Math.ceil(k.count/4),st=A%T.width,ut=Math.floor(A/T.width),Nt=H,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut),e.texSubImage2D(i.TEXTURE_2D,0,st,ut,Nt,dt,rt,Rt,T.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,V),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function ct(N,T,rt){let Rt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Rt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Rt=i.TEXTURE_3D);const tt=St(N,T),ft=T.source;e.bindTexture(Rt,N.__webglTexture,i.TEXTURE0+rt);const X=n.get(ft);if(ft.version!==X.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+rt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const dt=fe.getPrimaries(fe.workingColorSpace),Ut=T.colorSpace===li?null:fe.getPrimaries(T.colorSpace),Ft=T.colorSpace===li||dt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let V=x(T.image,!1,s.maxTextureSize);V=Wt(T,V);const at=r.convert(T.format,T.colorSpace),vt=r.convert(T.type);let L=S(T.internalFormat,at,vt,T.normalized,T.colorSpace,T.isVideoTexture);$(Rt,T);let k;const A=T.mipmaps,H=T.isVideoTexture!==!0,st=X.__version===void 0||tt===!0,ut=ft.dataReady,Nt=w(T,V);if(T.isDepthTexture)L=_(T.format===Yn,T.type),st&&(H?e.texStorage2D(i.TEXTURE_2D,1,L,V.width,V.height):e.texImage2D(i.TEXTURE_2D,0,L,V.width,V.height,0,at,vt,null));else if(T.isDataTexture)if(A.length>0){H&&st&&e.texStorage2D(i.TEXTURE_2D,Nt,L,A[0].width,A[0].height);for(let dt=0,Ut=A.length;dt<Ut;dt++)k=A[dt],H?ut&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,k.width,k.height,at,vt,k.data):e.texImage2D(i.TEXTURE_2D,dt,L,k.width,k.height,0,at,vt,k.data);T.generateMipmaps=!1}else H?(st&&e.texStorage2D(i.TEXTURE_2D,Nt,L,V.width,V.height),ut&&Tt(T,V,at,vt)):e.texImage2D(i.TEXTURE_2D,0,L,V.width,V.height,0,at,vt,V.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){H&&st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,L,A[0].width,A[0].height,V.depth);for(let dt=0,Ut=A.length;dt<Ut;dt++)if(k=A[dt],T.format!==Fn)if(at!==null)if(H){if(ut)if(T.layerUpdates.size>0){const Ft=Mc(k.width,k.height,T.format,T.type);for(const It of T.layerUpdates){const Jt=k.data.subarray(It*Ft/k.data.BYTES_PER_ELEMENT,(It+1)*Ft/k.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,It,k.width,k.height,1,at,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,k.width,k.height,V.depth,at,k.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,L,k.width,k.height,V.depth,0,k.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,k.width,k.height,V.depth,at,vt,k.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,L,k.width,k.height,V.depth,0,at,vt,k.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{H&&st&&e.texStorage2D(i.TEXTURE_2D,Nt,L,A[0].width,A[0].height);for(let dt=0,Ut=A.length;dt<Ut;dt++)k=A[dt],T.format!==Fn?at!==null?H?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,k.width,k.height,at,k.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,L,k.width,k.height,0,k.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?ut&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,k.width,k.height,at,vt,k.data):e.texImage2D(i.TEXTURE_2D,dt,L,k.width,k.height,0,at,vt,k.data)}else if(T.isDataArrayTexture)if(H){if(st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,L,V.width,V.height,V.depth),ut)if(T.layerUpdates.size>0){const dt=Mc(V.width,V.height,T.format,T.type);for(const Ut of T.layerUpdates){const Ft=V.data.subarray(Ut*dt/V.data.BYTES_PER_ELEMENT,(Ut+1)*dt/V.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,V.width,V.height,1,at,vt,Ft)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,at,vt,V.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,V.width,V.height,V.depth,0,at,vt,V.data);else if(T.isData3DTexture)H?(st&&e.texStorage3D(i.TEXTURE_3D,Nt,L,V.width,V.height,V.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,at,vt,V.data)):e.texImage3D(i.TEXTURE_3D,0,L,V.width,V.height,V.depth,0,at,vt,V.data);else if(T.isFramebufferTexture){if(st)if(H)e.texStorage2D(i.TEXTURE_2D,Nt,L,V.width,V.height);else{let dt=V.width,Ut=V.height;for(let Ft=0;Ft<Nt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,L,dt,Ut,0,at,vt,null),dt>>=1,Ut>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const dt=i.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),V.hasAttribute("drawable")||V.setAttribute("drawable",""),V.parentNode!==dt){dt.appendChild(V),f.add(T),dt.onpaint=Jt=>{const ee=Jt.changedElements;for(const Ee of f)ee.includes(Ee.image)&&(Ee.needsUpdate=!0)},dt.requestPaint();return}let Ut;try{Ut=dt.getElementImageDefaultSize(V)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;dt.requestPaint();return}const Ft=Math.ceil(Ut.width),It=Math.ceil(Ut.height);if(Ft===0||It===0)return;(st||N.__width!==Ft||N.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,It,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Ft,N.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,V,{width:Ft,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(A.length>0){if(H&&st){const dt=Yt(A[0]);e.texStorage2D(i.TEXTURE_2D,Nt,L,dt.width,dt.height)}for(let dt=0,Ut=A.length;dt<Ut;dt++)k=A[dt],H?ut&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,at,vt,k):e.texImage2D(i.TEXTURE_2D,dt,L,at,vt,k);T.generateMipmaps=!1}else if(H){if(st){const dt=Yt(V);e.texStorage2D(i.TEXTURE_2D,Nt,L,dt.width,dt.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,vt,V)}else e.texImage2D(i.TEXTURE_2D,0,L,at,vt,V);y(T)&&T.mipmapsAutoUpdate===!0&&M(Rt),X.__version=ft.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Pt(N,T,rt){if(T.image.length!==6)return;const Rt=St(N,T),tt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+rt);const ft=n.get(tt);if(tt.version!==ft.__version||Rt===!0){e.activeTexture(i.TEXTURE0+rt);const X=fe.getPrimaries(fe.workingColorSpace),Y=T.colorSpace===li?null:fe.getPrimaries(T.colorSpace),V=T.colorSpace===li||X===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);const at=T.isCompressedTexture||T.image[0].isCompressedTexture,vt=T.image[0]&&T.image[0].isDataTexture,L=[];for(let It=0;It<6;It++)!at&&!vt?L[It]=x(T.image[It],!0,s.maxCubemapSize):L[It]=vt?T.image[It].image:T.image[It],L[It]=Wt(T,L[It]);const k=L[0],A=r.convert(T.format,T.colorSpace),H=r.convert(T.type);let st=S(T.internalFormat,A,H,T.normalized,T.colorSpace);const ut=T.isVideoTexture!==!0,Nt=ft.__version===void 0||Rt===!0,dt=tt.dataReady;let Ut=w(T,k);$(i.TEXTURE_CUBE_MAP,T);let Ft;if(T.isDepthTexture){if(st=_(T.format===Yn,T.type),Nt)if(ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,st,k.width,k.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,st,k.width,k.height,0,A,H,null)}else if(at){ut&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,st,k.width,k.height);for(let It=0;It<6;It++){Ft=L[It].mipmaps;for(let Jt=0;Jt<Ft.length;Jt++){const ee=Ft[Jt];T.format!==Fn?A!==null?ut?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Jt,0,0,ee.width,ee.height,A,ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Jt,st,ee.width,ee.height,0,ee.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Jt,0,0,ee.width,ee.height,A,H,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Jt,st,ee.width,ee.height,0,A,H,ee.data)}}}else{if(Ft=T.mipmaps,ut&&Nt){Ft.length>0&&Ut++;const It=Yt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,st,It.width,It.height)}for(let It=0;It<6;It++)if(vt){ut?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,L[It].width,L[It].height,A,H,L[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,st,L[It].width,L[It].height,0,A,H,L[It].data);for(let Jt=0;Jt<Ft.length;Jt++){const Ee=Ft[Jt].image[It].image;ut?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Jt+1,0,0,Ee.width,Ee.height,A,H,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Jt+1,st,Ee.width,Ee.height,0,A,H,Ee.data)}}else{ut?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,A,H,L[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,st,A,H,L[It]);for(let Jt=0;Jt<Ft.length;Jt++){const ee=Ft[Jt];ut?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Jt+1,0,0,A,H,ee.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Jt+1,st,A,H,ee.image[It])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ft.__version=tt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function wt(N,T,rt,Rt,tt,ft){const X=r.convert(rt.format,rt.colorSpace),Y=r.convert(rt.type),V=S(rt.internalFormat,X,Y,rt.normalized,rt.colorSpace),at=n.get(T),vt=n.get(rt);if(vt.__renderTarget=T,!at.__hasExternalTextures){const L=Math.max(1,T.width>>ft),k=Math.max(1,T.height>>ft);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,ft,V,L,k,T.depth,0,X,Y,null):e.texImage2D(tt,ft,V,L,k,0,X,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),At(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,tt,vt.__webglTexture,0,Ht(T)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Rt,tt,vt.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(N,T,rt){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){const Rt=T.depthTexture,tt=Rt&&Rt.isDepthTexture?Rt.type:null,ft=_(T.stencilBuffer,tt),X=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(T),ft,T.width,T.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(T),ft,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ft,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,N)}else{const Rt=T.textures;for(let tt=0;tt<Rt.length;tt++){const ft=Rt[tt],X=r.convert(ft.format,ft.colorSpace),Y=r.convert(ft.type),V=S(ft.internalFormat,X,Y,ft.normalized,ft.colorSpace);At(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(T),V,T.width,T.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(T),V,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,V,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(N,T,rt){const Rt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const tt=n.get(T.depthTexture);tt.__renderTarget=T;const ft=Rt?T.depthTexture.image[0]:T.depthTexture.image;(!tt.__webglTexture||ft.width!==T.width||ft.height!==T.height)&&(ft.width=T.width,ft.height=T.height,T.depthTexture.needsUpdate=!0),Rt?it(T.depthTexture,0):lt(T.depthTexture,0);const X=tt.__webglTexture,Y=Ht(T),V=Rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+rt:i.TEXTURE_2D,at=T.depthTexture.format===Yn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===jn)At(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,V,X,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,at,V,X,0);else if(T.depthTexture.format===Yn)At(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,V,X,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,at,V,X,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(N){const T=n.get(N),rt=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const Rt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Rt){const tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Rt.removeEventListener("dispose",tt)};Rt.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=Rt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(rt)for(let Rt=0;Rt<6;Rt++)Dt(T.__webglFramebuffer[Rt],N,Rt);else N.texture.mipmaps.length>0?Dt(T.__webglFramebuffer[0],N,0):Dt(T.__webglFramebuffer,N,0);else if(rt){T.__webglDepthbuffer=[];for(let Rt=0;Rt<6;Rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Rt]),T.__webglDepthbuffer[Rt]===void 0)T.__webglDepthbuffer[Rt]=i.createRenderbuffer(),Lt(T.__webglDepthbuffer[Rt],N,!1);else{const tt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[Rt];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ft)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Lt(T.__webglDepthbuffer,N,!1);else{const tt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(N,T,rt){const Rt=n.get(N);T!==void 0&&wt(Rt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),rt!==void 0&&bt(N)}function Et(N){const T=N.texture,rt=n.get(N),Rt=n.get(T);N.addEventListener("dispose",O),D(N);const tt=N.textures,ft=N.isWebGLCubeRenderTarget===!0,X=tt.length>1;if(X||(Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture()),Rt.__version=T.version,o.memory.textures++),ft){rt.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0){rt.__webglFramebuffer[Y]=[];for(let V=0;V<T.mipmaps.length;V++)rt.__webglFramebuffer[Y][V]=i.createFramebuffer()}else rt.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(T.mipmaps.length>0){rt.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)rt.__webglFramebuffer[Y]=i.createFramebuffer()}else rt.__webglFramebuffer=i.createFramebuffer();if(X)for(let Y=0,V=tt.length;Y<V;Y++){const at=n.get(tt[Y]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&At(N)===!1){rt.__webglMultisampledFramebuffer=i.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let Y=0;Y<tt.length;Y++){const V=tt[Y];rt.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,rt.__webglColorRenderbuffer[Y]);const at=r.convert(V.format,V.colorSpace),vt=r.convert(V.type),L=S(V.internalFormat,at,vt,V.normalized,V.colorSpace,N.isXRRenderTarget===!0),k=Ht(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,k,L,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,rt.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(rt.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(rt.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,Rt.__webglTexture),$(i.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0)for(let V=0;V<T.mipmaps.length;V++)wt(rt.__webglFramebuffer[Y][V],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,V);else wt(rt.__webglFramebuffer[Y],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(X){for(let Y=0,V=tt.length;Y<V;Y++){const at=tt[Y],vt=n.get(at);let L=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(L=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,vt.__webglTexture),$(L,at),wt(rt.__webglFramebuffer,N,at,i.COLOR_ATTACHMENT0+Y,L,0),y(at)&&M(L)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Y=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,Rt.__webglTexture),$(Y,T),T.mipmaps.length>0)for(let V=0;V<T.mipmaps.length;V++)wt(rt.__webglFramebuffer[V],N,T,i.COLOR_ATTACHMENT0,Y,V);else wt(rt.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,Y,0);y(T)?M(Y):T.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&bt(N)}function B(N){const T=N.textures;for(let rt=0,Rt=T.length;rt<Rt;rt++){const tt=T[rt];if(y(tt)&&tt.mipmapsAutoUpdate===!0){const ft=E(N),X=n.get(tt).__webglTexture;e.bindTexture(ft,X),M(ft),e.unbindTexture()}}}const Ot=[];function Gt(N){if(N.samples>0){if(At(N)===!1){const T=N.textures,rt=N.width,Rt=N.height;let tt=i.COLOR_BUFFER_BIT;const ft=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=n.get(N),Y=T.length>1;if(Y)for(let at=0;at<T.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let at=0;at<T.length;at++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,X.__webglColorRenderbuffer[at]);const vt=n.get(T[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,rt,Rt,0,0,rt,Rt,tt,i.NEAREST),l===!0&&(Ot.length=0,Ot.push(i.COLOR_ATTACHMENT0+at),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Ot.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let at=0;at<T.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,X.__webglColorRenderbuffer[at]);const vt=n.get(T[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ht(N){return Math.min(s.maxSamples,N.samples)}function At(N){const T=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Vt(N){const T=o.render.frame;u.get(N)!==T&&(u.set(N,T),N.update())}function Wt(N,T){const rt=N.colorSpace,Rt=N.format,tt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||rt!==$r&&rt!==li&&(fe.getTransfer(rt)===_e?(Rt!==Fn||tt!==an)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",rt)),T}function Yt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=_t,this.resetTextureUnits=j,this.getTextureUnits=pt,this.setTextureUnits=ht,this.setTexture2D=lt,this.setTexture2DArray=Ct,this.setTexture3D=Q,this.setTextureCube=it,this.rebindTextures=ot,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=At,this.dispose=G}function e_(i,t){function e(n,s=li){let r;const o=fe.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ru)return i.BYTE;if(n===ou)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===Ya)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===cu)return i.ALPHA;if(n===uu)return i.RGB;if(n===Fn)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===Yn)return i.DEPTH_STENCIL;if(n===Ja)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===Ai)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===Gr||n===Hr||n===Vr||n===Wr)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oa||n===aa||n===la||n===ca)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ua||n===fa||n===ha||n===da||n===pa||n===Kr||n===ma)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ua||n===fa)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ha)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===da)return r.COMPRESSED_R11_EAC;if(n===pa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Kr)return r.COMPRESSED_RG11_EAC;if(n===ma)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ga||n===_a||n===xa||n===va||n===Ma||n===Sa||n===ya||n===ba||n===Ea||n===wa||n===Ta||n===Aa||n===Ra||n===Ca)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ga)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_a)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===va)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ma)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ya)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ba)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ea)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ta)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Aa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ra)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ca)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pa||n===La||n===Da)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pa)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===La)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ia||n===Na||n===Zr||n===Ua)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ia)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const n_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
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

}`;class s_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Tu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Rn({vertexShader:n_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class r_ extends Pi{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,p=null,h=null,g=null;const v=typeof XRWebGLBinding<"u",m=new s_,d={},x=e.getContextAttributes();let y=null,M=null;const E=[],S=[],_=new kt;let w=null,D=null;const b=new $e;b.viewport=new ye;const P=new $e;P.viewport=new ye;const O=[b,P],R=new dd;let q=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let lt=E[et];return lt===void 0&&(lt=new bo,E[et]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(et){let lt=E[et];return lt===void 0&&(lt=new bo,E[et]=lt),lt.getGripSpace()},this.getHand=function(et){let lt=E[et];return lt===void 0&&(lt=new bo,E[et]=lt),lt.getHandSpace()};function z(et){const lt=S.indexOf(et.inputSource);if(lt===-1)return;const Ct=E[lt];Ct!==void 0&&(Ct.update(et.inputSource,et.frame,c||o),Ct.dispatchEvent({type:et.type,data:et.inputSource}))}function U(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",W);for(let et=0;et<E.length;et++){const lt=S[et];lt!==null&&(S[et]=null,E[et].disconnect(lt))}q=null,G=null,m.reset();for(const et in d)delete d[et];if(t.setRenderTarget(y),h=null,p=null,f=null,s=null,M=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),D!==null){const et=D.camera;et.fov=D.fov,et.zoom=D.zoom,et.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",U),s.addEventListener("inputsourceschange",W),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Q=null,it=null;x.depth&&(it=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=x.stencil?Yn:jn,Q=x.stencil?rs:zn);const J={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(J),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new wn(p.textureWidth,p.textureHeight,{format:Fn,type:an,depthTexture:new as(p.textureWidth,p.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{const Ct={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new wn(h.framebufferWidth,h.framebufferHeight,{format:Fn,type:an,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(et){for(let lt=0;lt<et.removed.length;lt++){const Ct=et.removed[lt],Q=S.indexOf(Ct);Q>=0&&(S[Q]=null,E[Q].disconnect(Ct))}for(let lt=0;lt<et.added.length;lt++){const Ct=et.added[lt];let Q=S.indexOf(Ct);if(Q===-1){for(let J=0;J<E.length;J++)if(J>=S.length){S.push(Ct),Q=J;break}else if(S[J]===null){S[J]=Ct,Q=J;break}if(Q===-1)break}const it=E[Q];it&&it.connect(Ct)}}function I(et,lt){lt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(lt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let lt=et.near,Ct=et.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(Ct=m.depthFar)),R.near=P.near=b.near=lt,R.far=P.far=b.far=Ct,(q!==R.near||G!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),q=R.near,G=R.far),R.layers.mask=et.layers.mask|6,b.layers.mask=R.layers.mask&-5,P.layers.mask=R.layers.mask&-3;const Q=et.parent,it=R.cameras;I(R,Q);for(let J=0;J<it.length;J++)I(it[J],Q);R.projectionMatrix.copy(b.projectionMatrix),R.projectionMatrixInverse.copy(b.projectionMatrixInverse),D===null&&et.isPerspectiveCamera&&(D={camera:et,fov:et.fov,zoom:et.zoom}),j(et,R,Q)};function j(et,lt,Ct){Ct===null?et.matrix.copy(lt.matrixWorld):(et.matrix.copy(Ct.matrixWorld),et.matrix.invert(),et.matrix.multiply(lt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(lt.projectionMatrix),et.projectionMatrixInverse.copy(lt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Ys*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(p===null&&h===null))return l},this.setFoveation=function(et){l=et,p!==null&&(p.fixedFoveation=et),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(et){return d[et]};let pt=null;function ht(et,lt){if(u=lt.getViewerPose(c||o),g=lt,u!==null){const Ct=u.views;h!==null&&(t.setRenderTargetFramebuffer(M,h.framebuffer),t.setRenderTarget(M));let Q=!1;Ct.length!==R.cameras.length&&(R.cameras.length=0,Q=!0);for(let K=0;K<Ct.length;K++){const $=Ct[K];let St=null;if(h!==null)St=h.getViewport($);else{const Tt=f.getViewSubImage(p,$);St=Tt.viewport,K===0&&(t.setRenderTargetTextures(M,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(M))}let Mt=O[K];Mt===void 0&&(Mt=new $e,Mt.layers.enable(K),Mt.viewport=new ye,O[K]=Mt),Mt.matrix.fromArray($.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray($.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(St.x,St.y,St.width,St.height),K===0&&(R.matrix.copy(Mt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Q===!0&&R.cameras.push(Mt)}const it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const K=f.getDepthInformation(Ct[0]);K&&K.isValid&&K.texture&&m.init(K,s.renderState)}if(it&&it.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let K=0;K<Ct.length;K++){const $=Ct[K].camera;if($){let St=d[$];St||(St=new Tu,d[$]=St);const Mt=f.getCameraImage($);St.sourceTexture=Mt}}}}for(let Ct=0;Ct<E.length;Ct++){const Q=S[Ct],it=E[Ct];Q!==null&&it!==void 0&&it.update(Q,lt,c||o)}pt&&pt(et,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}const _t=new Nu;_t.setAnimationLoop(ht),this.setAnimationLoop=function(et){pt=et},this.dispose=function(){}}}const o_=new me,Xu=new ie;Xu.set(-1,0,0,0,1,0,0,0,1);function a_(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Pu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,x,y,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&h(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,x,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Qe&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Qe&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const x=t.get(d),y=x.envMap,M=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(o_.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xu),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,x,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*x,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function h(m,d,x){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Qe&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const x=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l_(i,t,e,n){let s={},r={};function o(x,y){const M=y.program;n.uniformBlockBinding(x,M,s[x.id])}function a(x,y){let M=s[x.id];M===void 0&&(g(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",m));const E=y.program;n.updateUBOMapping(x,E);const S=t.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){const y=i.createBuffer(),M=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(x){const y=s[x.id],M=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,_=M.length;S<_;S++){const w=M[S];if(Array.isArray(w))for(let D=0,b=w.length;D<b;D++)u(w[D],S,D,E);else u(w,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,y,M,E){if(p(x,y,M,E)===!0){const S=x.__offset,_=x.value;if(Array.isArray(_)){let w=0;for(let D=0;D<_.length;D++){const b=_[D],P=v(b,!0);f(b,x.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function f(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function p(x,y,M,E){const S=x.value,_=y+"_"+M;if(Array.isArray(S)){E[_]===void 0&&(E[_]=[]);const w=E[_];let D=!1;for(let b=0;b<S.length;b++)h(S[b],w,b)===!0&&(D=!0);return D}return h(S,E,_)}function h(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{const E=y[M];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function g(x){const y=x.uniforms;let M=0;const E=16;for(let _=0,w=y.length;_<w;_++){const D=Array.isArray(y[_])?y[_]:[y[_]];for(let b=0,P=D.length;b<P;b++){const O=D[b],R=Array.isArray(O.value)?O.value:[O.value],q=Array.isArray(y[_])||Array.isArray(O.value);let G=M;for(let U=0,W=R.length;U<W;U++){const I=R[U],j=v(I,q),pt=M%E,ht=pt%j.boundary,_t=pt+ht;M+=ht,_t!==0&&E-_t<j.storage&&(M+=E-_t),U===0&&(G=M),M+=j.storage}const z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new z((M-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}const S=M%E;return S>0&&(M+=E-S),x.__size=M,x.__cache={},this}function v(x,y){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(x){const y=x.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:d}}const c_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let In=null;function u_(){return In===null&&(In=new yu(c_,16,16,Ai,kn),In.name="DFG_LUT",In.minFilter=en,In.magFilter=en,In.wrapS=Zn,In.wrapT=Zn,In.generateMipmaps=!1,In.needsUpdate=!0),In}class f_{constructor(t={}){const{canvas:e=Kf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=an}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const v=h,m=new Set([ja,Qa,$a]),d=new Set([an,zn,Ws,rs,Ka,Za]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let E=null,S=null;const _=[],w=[];let D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let P=!1,O=null,R=null,q=null,G=null;this._outputColorSpace=on;let z=0,U=0,W=null,I=-1,j=null;const pt=new ye,ht=new ye;let _t=null;const et=new Qt(0);let lt=0,Ct=e.width,Q=e.height,it=1,J=null,mt=null;const K=new ye(0,0,Ct,Q),$=new ye(0,0,Ct,Q);let St=!1;const Mt=new Zs,Tt=new ol;let ct=!1,Pt=!1;const wt=new me,Lt=new Z,Dt=new ye,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function Et(){return W===null?it:1}let B=n;function Ot(C,nt){return e.getContext(C,nt)}let Gt,Ht,At,Vt,Wt,Yt,N,T,rt,Rt,tt,ft,X,Y,V,at,vt,L,k,A,H,st,ut;try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Xa}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",It,!1),B===null){const nt="webgl2";if(B=Ot(nt,C),B===null)throw Ot(nt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(C){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",It,!1),de("WebGLRenderer: "+C.message),C}function Nt(){Gt=new pm(B),Gt.init(),H=new e_(B,Gt),Ht=new im(B,Gt,t,H),At=new jg(B,Gt),Ht.reversedDepthBuffer&&p&&At.buffers.depth.setReversed(!0),R=B.createFramebuffer(),q=B.createFramebuffer(),G=B.createFramebuffer(),Vt=new _m(B),Wt=new zg,Yt=new t_(B,Gt,At,Wt,Ht,H,Vt),N=new dm(b),T=new md(B),st=new em(B,T),rt=new mm(B,T,Vt,st),Rt=new vm(B,rt,T,st,Vt),L=new xm(B,Ht,Yt),V=new sm(Wt),tt=new Bg(b,N,Gt,Ht,st,V),ft=new a_(b,Wt),X=new Gg,Y=new Yg(Gt),vt=new tm(b,N,At,Rt,g,l),at=new Qg(b,Rt,Ht),ut=new l_(B,Vt,Ht,At),k=new nm(B,Gt,Vt),A=new gm(B,Gt,Vt),Vt.programs=tt.programs,b.capabilities=Ht,b.extensions=Gt,b.properties=Wt,b.renderLists=X,b.shadowMap=at,b.state=At,b.info=Vt}v!==an&&(D=new Sm(v,e.width,e.height,a,s,r));const dt=new r_(b,B);this.xr=dt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const C=Gt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Gt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(C){C===void 0||C===it||(it=C,this.setSize(Ct,Q,!1))},this.getSize=function(C){return C.set(Ct,Q)},this.setSize=function(C,nt,yt=!0){if(dt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=C,Q=nt,e.width=Math.floor(C*it),e.height=Math.floor(nt*it),yt===!0&&(e.style.width=C+"px",e.style.height=nt+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,C,nt)},this.getDrawingBufferSize=function(C){return C.set(Ct*it,Q*it).floor()},this.setDrawingBufferSize=function(C,nt,yt){Ct=C,Q=nt,it=yt,e.width=Math.floor(C*yt),e.height=Math.floor(nt*yt),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,C,nt)},this.setEffects=function(C){if(v===an){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let nt=0;nt<C.length;nt++)if(C[nt].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(pt)},this.getViewport=function(C){return C.copy(K)},this.setViewport=function(C,nt,yt,gt){C.isVector4?K.set(C.x,C.y,C.z,C.w):K.set(C,nt,yt,gt),At.viewport(pt.copy(K).multiplyScalar(Et()).round())},this.getScissor=function(C){return C.copy($)},this.setScissor=function(C,nt,yt,gt){C.isVector4?$.set(C.x,C.y,C.z,C.w):$.set(C,nt,yt,gt),At.scissor(ht.copy($).multiplyScalar(Et()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(C){At.setScissorTest(St=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){mt=C},this.getClearColor=function(C){return C.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(C=!0,nt=!0,yt=!0){let gt=0;if(C){let xt=!1;if(W!==null){const Bt=W.texture.format;xt=m.has(Bt)}if(xt){const Bt=W.texture.type,Kt=d.has(Bt),zt=vt.getClearColor(),qt=vt.getClearAlpha(),jt=zt.r,te=zt.g,ue=zt.b;Kt?(x[0]=jt,x[1]=te,x[2]=ue,x[3]=qt,B.clearBufferuiv(B.COLOR,0,x)):(y[0]=jt,y[1]=te,y[2]=ue,y[3]=qt,B.clearBufferiv(B.COLOR,0,y))}else gt|=B.COLOR_BUFFER_BIT}nt&&(gt|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),yt&&(gt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),gt!==0&&B.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),O=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",It,!1),D!==null&&D.dispose(),vt.dispose(),X.dispose(),Y.dispose(),Yt.dispose(),Wt.dispose(),N.dispose(),Rt.dispose(),rt.dispose(),st.dispose(),ut.dispose(),tt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",un),dt.removeEventListener("sessionend",fn),He.stop()};function Ut(C){C.preventDefault(),jr("WebGLRenderer: Context Lost."),P=!0}function Ft(){jr("WebGLRenderer: Context Restored."),P=!1;const C=Vt.autoReset,nt=at.enabled,yt=at.autoUpdate,gt=at.needsUpdate,xt=at.type;Nt(),Vt.autoReset=C,at.enabled=nt,at.autoUpdate=yt,at.needsUpdate=gt,at.type=xt}function It(C){de("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Jt(C){const nt=C.target;nt.removeEventListener("dispose",Jt),ee(nt)}function ee(C){Ee(C),Wt.remove(C)}function Ee(C){const nt=Wt.get(C).programs;nt!==void 0&&(nt.forEach(function(yt){tt.releaseProgram(yt)}),(C.isShaderMaterial||C.isNodeMaterial)&&tt.releaseShaderCache(C))}this.renderBufferDirect=function(C,nt,yt,gt,xt,Bt){nt===null&&(nt=bt);const Kt=xt.isMesh&&xt.matrixWorld.determinantAffine()<0,zt=tf(C,nt,yt,gt,xt);At.setMaterial(gt,Kt);let qt=yt.index,jt=1;if(gt.wireframe===!0){if(qt=rt.getWireframeAttribute(yt),qt===void 0)return;jt=2}const te=yt.drawRange,ue=yt.attributes.position;let $t=te.start*jt,ae=(te.start+te.count)*jt;Bt!==null&&($t=Math.max($t,Bt.start*jt),ae=Math.min(ae,(Bt.start+Bt.count)*jt)),qt!==null?($t=Math.max($t,0),ae=Math.min(ae,qt.count)):ue!=null&&($t=Math.max($t,0),ae=Math.min(ae,ue.count));const Ae=ae-$t;if(Ae<0||Ae===1/0)return;st.setup(xt,gt,zt,yt,qt);let Me,ve=k;if(qt!==null&&(Me=T.get(qt),ve=A,ve.setIndex(Me)),xt.isMesh)gt.wireframe===!0?(At.setLineWidth(gt.wireframeLinewidth*Et()),ve.setMode(B.LINES)):ve.setMode(B.TRIANGLES);else if(xt.isLine){let Ve=gt.linewidth;Ve===void 0&&(Ve=1),At.setLineWidth(Ve*Et()),xt.isLineSegments?ve.setMode(B.LINES):xt.isLineLoop?ve.setMode(B.LINE_LOOP):ve.setMode(B.LINE_STRIP)}else xt.isPoints?ve.setMode(B.POINTS):xt.isSprite&&ve.setMode(B.TRIANGLES);if(xt.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))ve.renderMultiDraw(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount);else{const Ve=xt._multiDrawStarts,Zt=xt._multiDrawCounts,Ke=xt._multiDrawCount,ge=qt?T.get(qt).bytesPerElement:1,gi=Wt.get(gt).currentProgram.getUniforms();for(let We=0;We<Ke;We++)gi.setValue(B,"_gl_DrawID",We),ve.render(Ve[We]/ge,Zt[We])}else if(xt.isInstancedMesh)ve.renderInstances($t,Ae,xt.count);else if(yt.isInstancedBufferGeometry){const Ve=yt._maxInstanceCount!==void 0?yt._maxInstanceCount:1/0,Zt=Math.min(yt.instanceCount,Ve);ve.renderInstances($t,Ae,Zt)}else ve.render($t,Ae)};function ce(C,nt,yt,gt){O!==null&&C.isNodeMaterial&&O.setObject(gt,C),ct===!0&&V.setState(C,yt,!1),C.transparent===!0&&C.side===Sn&&C.forceSinglePass===!1?(C.side=Qe,C.needsUpdate=!0,_s(C,nt,gt),C.side=wi,C.needsUpdate=!0,_s(C,nt,gt),C.side=Sn):_s(C,nt,gt)}this.compile=function(C,nt,yt=null){yt===null&&(yt=C),O!==null&&O.renderStart(C,nt,yt),S=Y.get(yt),S.init(nt),w.push(S),yt.traverseVisible(function(xt){xt.isLight&&xt.layers.test(nt.layers)&&(S.pushLight(xt),xt.castShadow&&S.pushShadow(xt))}),C!==yt&&C.traverseVisible(function(xt){xt.isLight&&xt.layers.test(nt.layers)&&(S.pushLight(xt),xt.castShadow&&S.pushShadow(xt))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Pt=this.localClippingEnabled,ct=V.init(this.clippingPlanes,Pt),ct===!0&&V.setGlobalState(this.clippingPlanes,nt),O!==null&&at.render(S.state.shadowsArray,yt,nt);const gt=new Set;return C.traverse(function(xt){if(!(xt.isMesh||xt.isPoints||xt.isLine||xt.isSprite))return;const Bt=xt.material;if(Bt)if(Array.isArray(Bt))for(let Kt=0;Kt<Bt.length;Kt++){const zt=Bt[Kt];ce(zt,yt,nt,xt),gt.add(zt)}else ce(Bt,yt,nt,xt),gt.add(Bt)}),S=w.pop(),O!==null&&O.renderEnd(),gt},this.compileAsync=function(C,nt,yt=null){const gt=this.compile(C,nt,yt);return new Promise(xt=>{function Bt(){if(gt.forEach(function(Kt){const qt=Wt.get(Kt).currentProgram;(qt===void 0||qt.isReady())&&gt.delete(Kt)}),gt.size===0){xt(C);return}setTimeout(Bt,10)}Gt.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let Ge=null;function Cn(C){Ge&&Ge(C)}function un(){He.stop()}function fn(){He.start()}const He=new Nu;He.setAnimationLoop(Cn),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(C){Ge=C,dt.setAnimationLoop(C),C===null?He.stop():He.start()},dt.addEventListener("sessionstart",un),dt.addEventListener("sessionend",fn),this.render=function(C,nt){if(nt!==void 0&&nt.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(C,nt);const yt=dt.enabled===!0&&dt.isPresenting===!0,gt=D!==null&&(W===null||yt)&&D.begin(b,W);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(nt),nt=dt.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,nt,W),S=Y.get(C,w.length),S.init(nt),S.state.textureUnits=Yt.getTextureUnits(),w.push(S),wt.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),nt.isArrayCamera?Tt.setFromArrayCamera(nt):Mt.setFromProjectionMatrix(wt,yn,nt.reversedDepth),Pt=this.localClippingEnabled,ct=V.init(this.clippingPlanes,Pt),E=X.get(C,_.length),E.init(),_.push(E),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){const Kt=b.xr.getDepthSensingMesh();Kt!==null&&tn(Kt,nt,-1/0,b.sortObjects)}tn(C,nt,0,b.sortObjects),E.finish(),O!==null&&O.updateLights(S.state.lightsArray),b.sortObjects===!0&&E.sort(J,mt),ot=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,ot&&vt.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),ct===!0&&V.beginShadows();const xt=S.state.shadowsArray;if(at.render(xt,C,nt),ct===!0&&V.endShadows(),(gt&&D.hasRenderPass())===!1){const Kt=E.opaque,zt=E.transmissive;if(S.setupLights(),nt.isArrayCamera){const qt=nt.cameras;if(zt.length>0)for(let jt=0,te=qt.length;jt<te;jt++){const ue=qt[jt];mi(Kt,zt,C,ue)}ot&&vt.render(C);for(let jt=0,te=qt.length;jt<te;jt++){const ue=qt[jt];pn(E,C,ue,ue.viewport)}}else zt.length>0&&mi(Kt,zt,C,nt),ot&&vt.render(C),pn(E,C,nt)}W!==null&&U===0&&(Yt.updateMultisampleRenderTarget(W),Yt.updateRenderTargetMipmap(W)),gt&&D.end(b),C.isScene===!0&&C.onAfterRender(b,C,nt),st.resetDefaultState(),I=-1,j=null,w.pop(),w.length>0?(S=w[w.length-1],Yt.setTextureUnits(S.state.textureUnits),ct===!0&&V.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,O!==null&&O.renderEnd()};function tn(C,nt,yt,gt){if(C.visible===!1)return;if(C.layers.test(nt.layers)){if(C.isGroup)yt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(nt);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){const Kt=nt.isArrayCamera?Tt:Mt;if(!C.frustumCulled||C.intersectsFrustum(Kt)){gt&&Dt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(wt);const zt=Rt.update(C),qt=C.material;qt.visible&&E.push(C,zt,qt,yt,Dt.z,null,nt)}}else if(C.isMesh||C.isLine||C.isPoints){const Kt=nt.isArrayCamera?Tt:Mt;if(!C.frustumCulled||C.intersectsFrustum(Kt)){const zt=Rt.update(C),qt=C.material;if(gt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Dt.copy(C.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Dt.copy(zt.boundingSphere.center)),Dt.applyMatrix4(C.matrixWorld).applyMatrix4(wt)),Array.isArray(qt)){const jt=zt.groups;for(let te=0,ue=jt.length;te<ue;te++){const $t=jt[te],ae=qt[$t.materialIndex];ae&&ae.visible&&E.push(C,zt,ae,yt,Dt.z,$t,nt)}}else qt.visible&&E.push(C,zt,qt,yt,Dt.z,null,nt)}}}const Bt=C.children;for(let Kt=0,zt=Bt.length;Kt<zt;Kt++)tn(Bt[Kt],nt,yt,gt)}function pn(C,nt,yt,gt){const{opaque:xt,transmissive:Bt,transparent:Kt}=C;S.setupLightsView(yt),ct===!0&&V.setGlobalState(b.clippingPlanes,yt),gt&&At.viewport(pt.copy(gt)),xt.length>0&&ni(xt,nt,yt),Bt.length>0&&ni(Bt,nt,yt),Kt.length>0&&ni(Kt,nt,yt),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function mi(C,nt,yt,gt){if((yt.isScene===!0?yt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[gt.id]===void 0){const $t=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[gt.id]=new wn(1,1,{generateMipmaps:!0,type:$t?kn:an,minFilter:ss,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}const Bt=S.state.transmissionRenderTarget[gt.id],Kt=gt.viewport||pt;Bt.setSize(Kt.z*b.transmissionResolutionScale,Kt.w*b.transmissionResolutionScale);const zt=b.getRenderTarget(),qt=b.getActiveCubeFace(),jt=b.getActiveMipmapLevel();b.setRenderTarget(Bt),b.getClearColor(et),lt=b.getClearAlpha(),lt<1&&b.setClearColor(16777215,.5),b.clear(),ot&&vt.render(yt);const te=b.toneMapping;b.toneMapping=$n;const ue=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),S.setupLightsView(gt),ct===!0&&V.setGlobalState(b.clippingPlanes,gt),ni(C,yt,gt),Yt.updateMultisampleRenderTarget(Bt),Yt.updateRenderTargetMipmap(Bt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let ae=0,Ae=nt.length;ae<Ae;ae++){const Me=nt[ae],{object:ve,geometry:Ve,material:Zt,group:Ke}=Me;if(Zt.side===Sn&&ve.layers.test(gt.layers)){const ge=Zt.side;Zt.side=Qe,Zt.needsUpdate=!0,nr(ve,yt,gt,Ve,Zt,Ke),Zt.side=ge,Zt.needsUpdate=!0,$t=!0}}$t===!0&&(Yt.updateMultisampleRenderTarget(Bt),Yt.updateRenderTargetMipmap(Bt))}b.setRenderTarget(zt,qt,jt),b.setClearColor(et,lt),ue!==void 0&&(gt.viewport=ue),b.toneMapping=te}function ni(C,nt,yt){const gt=nt.isScene===!0?nt.overrideMaterial:null;for(let xt=0,Bt=C.length;xt<Bt;xt++){const Kt=C[xt],{object:zt,geometry:qt,group:jt}=Kt;let te=Kt.material;te.allowOverride===!0&&gt!==null&&(te=gt),zt.layers.test(yt.layers)&&nr(zt,nt,yt,qt,te,jt)}}function nr(C,nt,yt,gt,xt,Bt){O!==null&&xt.isNodeMaterial&&O.setObject(C,xt),C.onBeforeRender(b,nt,yt,gt,xt,Bt),C.modelViewMatrix.multiplyMatrices(yt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),xt.onBeforeRender(b,nt,yt,gt,C,Bt),xt.transparent===!0&&xt.side===Sn&&xt.forceSinglePass===!1?(xt.side=Qe,xt.needsUpdate=!0,b.renderBufferDirect(yt,nt,gt,xt,C,Bt),xt.side=wi,xt.needsUpdate=!0,b.renderBufferDirect(yt,nt,gt,xt,C,Bt),xt.side=Sn):b.renderBufferDirect(yt,nt,gt,xt,C,Bt),C.onAfterRender(b,nt,yt,gt,xt,Bt)}function El(C){let nt=0;for(const yt of C)yt.texture!==null&&nt++;return nt}function _s(C,nt,yt){nt.isScene!==!0&&(nt=bt);const gt=Wt.get(C),xt=S.state.lights,Bt=S.state.shadowsArray,Kt=xt.state.version,zt=tt.getParameters(C,xt.state,Bt,nt,yt,S.state.lightProbeGridArray),qt=tt.getProgramCacheKey(zt);let jt=gt.programs;gt.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?nt.environment:null,gt.fog=nt.fog;const te=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;gt.envMap=N.get(C.envMap||gt.environment,te),gt.envMapRotation=gt.environment!==null&&C.envMap===null?nt.environmentRotation:C.envMapRotation,jt===void 0&&(C.addEventListener("dispose",Jt),jt=new Map,gt.programs=jt,gt.programVariants=new Map);let ue=jt.get(qt);if(ue!==void 0){if(gt.currentProgram===ue&&gt.lightsStateVersion===Kt)return Tl(C,zt),ue}else zt.uniforms=tt.getUniforms(C),O!==null&&C.isNodeMaterial&&O.build(C,yt,zt),C.onBeforeCompile(zt,b),ue=tt.acquireProgram(zt,qt),jt.set(qt,ue),gt.uniforms=zt.uniforms;const $t=gt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&($t.clippingPlanes=V.uniform),Tl(C,zt),gt.needsLights=nf(C),gt.lightsStateVersion=Kt,gt.needsLights&&($t.ambientLightColor.value=xt.state.ambient,$t.sunLights.value=xt.state.sun,$t.sunLightShadows.value=xt.state.sunShadow,$t.directionalLights.value=xt.state.directional,$t.directionalLightShadows.value=xt.state.directionalShadow,$t.spotLights.value=xt.state.spot,$t.spotLightShadows.value=xt.state.spotShadow,$t.rectAreaLights.value=xt.state.rectArea,$t.ltc_1.value=xt.state.rectAreaLTC1,$t.ltc_2.value=xt.state.rectAreaLTC2,$t.pointLights.value=xt.state.point,$t.pointLightShadows.value=xt.state.pointShadow,$t.hemisphereLights.value=xt.state.hemi,$t.sunShadowMatrix.value=xt.state.sunShadowMatrix,$t.sunShadowCascade.value=xt.state.sunShadowCascade,$t.directionalShadowMatrix.value=xt.state.directionalShadowMatrix,$t.spotLightMatrix.value=xt.state.spotLightMatrix,$t.spotLightMap.value=xt.state.spotLightMap,$t.pointShadowMatrix.value=xt.state.pointShadowMatrix),gt.numLightProbeGrids=El(S.state.lightProbeGridArray),gt.currentProgram=ue,gt.uniformsList=null,ue}function ju(C,nt,yt,gt,xt){const Bt=Wt.get(C),Kt=Bt.currentProgram.id+","+gt+","+xt;let zt=Bt.programVariants.get(Kt);return zt===void 0?(zt=_s(C,nt,yt),Bt.programVariants.set(Kt,zt)):(Bt.currentProgram=zt,Bt.uniformsList=null,Bt.outputColorSpace=gt,Bt.toneMapping=xt),zt}function wl(C){if(C.uniformsList===null){const nt=C.currentProgram.getUniforms();C.uniformsList=Xr.seqWithValue(nt.seq,C.uniforms)}return C.uniformsList}function Tl(C,nt){const yt=Wt.get(C);yt.outputColorSpace=nt.outputColorSpace,yt.batching=nt.batching,yt.batchingColor=nt.batchingColor,yt.instancing=nt.instancing,yt.instancingColor=nt.instancingColor,yt.instancingMorph=nt.instancingMorph,yt.skinning=nt.skinning,yt.morphTargets=nt.morphTargets,yt.morphNormals=nt.morphNormals,yt.morphColors=nt.morphColors,yt.morphTargetsCount=nt.morphTargetsCount,yt.numClippingPlanes=nt.numClippingPlanes,yt.numIntersection=nt.numClipIntersection,yt.vertexAlphas=nt.vertexAlphas,yt.vertexTangents=nt.vertexTangents,yt.toneMapping=nt.toneMapping}function tf(C,nt,yt,gt,xt){nt.isScene!==!0&&(nt=bt),Yt.resetTextureUnits();const Bt=nt.fog,Kt=gt.isMeshStandardMaterial||gt.isMeshLambertMaterial||gt.isMeshPhongMaterial?nt.environment:null,zt=W===null?b.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:fe.workingColorSpace,qt=gt.isMeshStandardMaterial||gt.isMeshLambertMaterial&&!gt.envMap||gt.isMeshPhongMaterial&&!gt.envMap,jt=N.get(gt.envMap||Kt,qt),te=gt.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,ue=!!yt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),$t=!!yt.morphAttributes.position,ae=!!yt.morphAttributes.normal,Ae=!!yt.morphAttributes.color;let Me=$n;gt.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Me=b.toneMapping);const ve=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,Ve=ve!==void 0?ve.length:0,Zt=Wt.get(gt),Ke=S.state.lights;if(ct===!0&&(Pt===!0||C!==j)){const Se=C===j&&gt.id===I;V.setState(gt,C,Se)}let ge=!1,gi=!1;gt.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==Ke.state.version||xt.isBatchedMesh&&Zt.batching===!1||!xt.isBatchedMesh&&Zt.batching===!0||xt.isBatchedMesh&&Zt.batchingColor===!0&&xt._colorsTexture===null||xt.isBatchedMesh&&Zt.batchingColor===!1&&xt._colorsTexture!==null||xt.isInstancedMesh&&Zt.instancing===!1||!xt.isInstancedMesh&&Zt.instancing===!0||xt.isSkinnedMesh&&Zt.skinning===!1||!xt.isSkinnedMesh&&Zt.skinning===!0||xt.isInstancedMesh&&Zt.instancingColor===!0&&xt.instanceColor===null||xt.isInstancedMesh&&Zt.instancingColor===!1&&xt.instanceColor!==null||xt.isInstancedMesh&&Zt.instancingMorph===!0&&xt.morphTexture===null||xt.isInstancedMesh&&Zt.instancingMorph===!1&&xt.morphTexture!==null||Zt.envMap!==jt||gt.fog===!0&&Zt.fog!==Bt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==V.numPlanes||Zt.numIntersection!==V.numIntersection)||Zt.vertexAlphas!==te||Zt.vertexTangents!==ue||Zt.morphTargets!==$t||Zt.morphNormals!==ae||Zt.morphColors!==Ae||Zt.morphTargetsCount!==Ve||Zt.numLightProbeGrids!==El(S.state.lightProbeGridArray)?ge=!0:(Zt.outputColorSpace!==zt||Zt.toneMapping!==Me)&&(gi=!0):(ge=!0,Zt.__version=gt.version);let We=Zt.currentProgram;(ge===!0||gi===!0)&&(We=gi===!0?ju(gt,nt,xt,zt,Me):_s(gt,nt,xt),O&&gt.isNodeMaterial&&O.onUpdateProgram(gt,We,Zt));let ir=!1,ii=!1,_i=!1;const he=We.getUniforms(),Fe=Zt.uniforms;if(At.useProgram(We.program)&&(ir=!0,ii=!0,_i=!0),gt.id!==I&&(I=gt.id,ii=!0),ir||j!==C){At.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),he.setValue(B,"projectionMatrix",C.projectionMatrix),he.setValue(B,"viewMatrix",C.matrixWorldInverse);const Ie=he.map.cameraPosition;Ie!==void 0&&Ie.setValue(B,Lt.setFromMatrixPosition(C.matrixWorld)),Ht.logarithmicDepthBuffer&&he.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&he.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),j!==C&&(j=C,ii=!0,_i=!0)}if(Zt.needsLights&&(Ke.state.sunShadowMap.length>0&&he.setValue(B,"sunShadowMap",Ke.state.sunShadowMap,Yt),Ke.state.directionalShadowMap.length>0&&he.setValue(B,"directionalShadowMap",Ke.state.directionalShadowMap,Yt),Ke.state.spotShadowMap.length>0&&he.setValue(B,"spotShadowMap",Ke.state.spotShadowMap,Yt),Ke.state.pointShadowMap.length>0&&he.setValue(B,"pointShadowMap",Ke.state.pointShadowMap,Yt)),xt.isSkinnedMesh){he.setOptional(B,xt,"bindMatrix"),he.setOptional(B,xt,"bindMatrixInverse");const Se=xt.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),he.setValue(B,"boneTexture",Se.boneTexture,Yt))}xt.isBatchedMesh&&(he.setOptional(B,xt,"batchingTexture"),he.setValue(B,"batchingTexture",xt._matricesTexture,Yt),he.setOptional(B,xt,"batchingIdTexture"),he.setValue(B,"batchingIdTexture",xt._indirectTexture,Yt),he.setOptional(B,xt,"batchingColorTexture"),xt._colorsTexture!==null&&he.setValue(B,"batchingColorTexture",xt._colorsTexture,Yt));const mn=yt.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&L.update(xt,yt,We),(ii||Zt.receiveShadow!==xt.receiveShadow)&&(Zt.receiveShadow=xt.receiveShadow,he.setValue(B,"receiveShadow",xt.receiveShadow)),(gt.isMeshStandardMaterial||gt.isMeshLambertMaterial||gt.isMeshPhongMaterial)&&gt.envMap===null&&nt.environment!==null&&(Fe.envMapIntensity.value=nt.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=u_()),ii){if(he.setValue(B,"toneMappingExposure",b.toneMappingExposure),Zt.needsLights&&ef(Fe,_i),Bt&&gt.fog===!0&&ft.refreshFogUniforms(Fe,Bt),ft.refreshMaterialUniforms(Fe,gt,it,Q,S.state.transmissionRenderTarget[C.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){const Se=M;let Ie=0;for(const Pn of S.state.lightProbeGridArray)Pn.texture!==null&&(Se.textures[Ie]=Pn.texture,Se.min[Ie]=Pn.boundingBox.min,Se.max[Ie]=Pn.boundingBox.max,Se.resolution[Ie]=Pn.resolution,Se.intensity[Ie]=Pn.intensity,Ie++);for(const Pn in Se)Se[Pn].length=Ie;Fe.probesSH.value=Se.textures,Fe.probesMin.value=Se.min,Fe.probesMax.value=Se.max,Fe.probesResolution.value=Se.resolution,Fe.probesIntensity.value=Se.intensity}Xr.upload(B,wl(Zt),Fe,Yt)}if(gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(Xr.upload(B,wl(Zt),Fe,Yt),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&he.setValue(B,"center",xt.center),he.setValue(B,"modelViewMatrix",xt.modelViewMatrix),he.setValue(B,"normalMatrix",xt.normalMatrix),he.setValue(B,"modelMatrix",xt.matrixWorld),gt.uniformsGroups!==void 0){const Se=gt.uniformsGroups;for(let Ie=0,Pn=Se.length;Ie<Pn;Ie++){const Rl=Se[Ie];ut.update(Rl,We),ut.bind(Rl,We)}}return We}function ef(C,nt){C.ambientLightColor.needsUpdate=nt,C.sunLights.needsUpdate=nt,C.sunLightShadows.needsUpdate=nt,C.directionalLights.needsUpdate=nt,C.directionalLightShadows.needsUpdate=nt,C.pointLights.needsUpdate=nt,C.pointLightShadows.needsUpdate=nt,C.spotLights.needsUpdate=nt,C.spotLightShadows.needsUpdate=nt,C.rectAreaLights.needsUpdate=nt,C.hemisphereLights.needsUpdate=nt}function nf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(C,nt,yt){const gt=Wt.get(C);gt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,gt.__autoAllocateDepthBuffer===!1&&(gt.__useRenderToTexture=!1),Wt.get(C.texture).__webglTexture=nt,Wt.get(C.depthTexture).__webglTexture=gt.__autoAllocateDepthBuffer?void 0:yt,gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,nt){const yt=Wt.get(C);yt.__webglFramebuffer=nt,yt.__useDefaultFramebuffer=nt===void 0},this.setRenderTarget=function(C,nt=0,yt=0){W=C,z=nt,U=yt;let gt=null,xt=!1,Bt=!1;if(C){const zt=Wt.get(C);if(zt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(B.FRAMEBUFFER,zt.__webglFramebuffer),pt.copy(C.viewport),ht.copy(C.scissor),_t=C.scissorTest,At.viewport(pt),At.scissor(ht),At.setScissorTest(_t),I=-1;return}else if(zt.__webglFramebuffer===void 0)Yt.setupRenderTarget(C);else if(zt.__hasExternalTextures)Yt.rebindTextures(C,Wt.get(C.texture).__webglTexture,Wt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const te=C.depthTexture;if(zt.__boundDepthTexture!==te){if(te!==null&&Wt.has(te)&&(C.width!==te.image.width||C.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(C)}}const qt=C.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Bt=!0);const jt=Wt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(jt[nt])?gt=jt[nt][yt]:gt=jt[nt],xt=!0):C.samples>0&&Yt.useMultisampledRTT(C)===!1?gt=Wt.get(C).__webglMultisampledFramebuffer:Array.isArray(jt)?gt=jt[yt]:gt=jt,pt.copy(C.viewport),ht.copy(C.scissor),_t=C.scissorTest}else pt.copy(K).multiplyScalar(it).round(),ht.copy($).multiplyScalar(it).round(),_t=St;if(yt!==0&&(gt=R),At.bindFramebuffer(B.FRAMEBUFFER,gt)&&At.drawBuffers(C,gt),At.viewport(pt),At.scissor(ht),At.setScissorTest(_t),xt){const zt=Wt.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+nt,zt.__webglTexture,yt)}else if(Bt){const zt=nt;for(let qt=0;qt<C.textures.length;qt++){const jt=Wt.get(C.textures[qt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+qt,jt.__webglTexture,yt,zt)}}else if(C!==null&&yt!==0){const zt=Wt.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,zt.__webglTexture,yt)}I=-1};function Al(C){const nt=Wt.get(C);return(nt.__readFormat!==C.format||nt.__readType!==C.type)&&(nt.__readFormat=C.format,nt.__readType=C.type,nt.__formatReadable=Ht.textureFormatReadable(C.format),nt.__typeReadable=Ht.textureTypeReadable(C.type)),nt}this.readRenderTargetPixels=function(C,nt,yt,gt,xt,Bt,Kt,zt=0){if(!(C&&C.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=Wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Kt!==void 0&&(qt=qt[Kt]),Array.isArray(qt)&&(qt=qt[0]),qt){const jt=At.getBoundFramebuffer(B.READ_FRAMEBUFFER);At.bindFramebuffer(B.READ_FRAMEBUFFER,qt);try{const te=C.textures[zt],ue=te.format,$t=te.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+zt);const ae=Al(te);if(ae.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=C.width-gt&&yt>=0&&yt<=C.height-xt&&B.readPixels(nt,yt,gt,xt,H.convert(ue),H.convert($t),Bt)}finally{At.bindFramebuffer(B.READ_FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(C,nt,yt,gt,xt,Bt,Kt,zt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=Wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Kt!==void 0&&(qt=qt[Kt]),Array.isArray(qt)&&(qt=qt[0]),qt)if(nt>=0&&nt<=C.width-gt&&yt>=0&&yt<=C.height-xt){const jt=At.getBoundFramebuffer(B.READ_FRAMEBUFFER);At.bindFramebuffer(B.READ_FRAMEBUFFER,qt);const te=C.textures[zt],ue=te.format,$t=te.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+zt);const ae=Al(te);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ae=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ae),B.bufferData(B.PIXEL_PACK_BUFFER,Bt.byteLength,B.STREAM_READ),B.readPixels(nt,yt,gt,xt,H.convert(ue),H.convert($t),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(B.READ_FRAMEBUFFER,jt);const Me=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Zf(B,Me,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ae),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Bt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ae),B.deleteSync(Me),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,nt=null,yt=0){const gt=Math.pow(2,-yt),xt=Math.floor(C.image.width*gt),Bt=Math.floor(C.image.height*gt),Kt=nt!==null?nt.x:0,zt=nt!==null?nt.y:0;Yt.setTexture2D(C,0),At.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,yt,0,0,Kt,zt,xt,Bt),At.unbindTexture()},this.copyTextureToTexture=function(C,nt,yt=null,gt=null,xt=0,Bt=0){let Kt,zt,qt,jt,te,ue,$t,ae,Ae;const Me=C.isCompressedTexture?C.mipmaps[Bt]:C.image;if(yt!==null)Kt=yt.max.x-yt.min.x,zt=yt.max.y-yt.min.y,qt=yt.isBox3?yt.max.z-yt.min.z:1,jt=yt.min.x,te=yt.min.y,ue=yt.isBox3?yt.min.z:0;else{const he=Math.pow(2,-xt);Kt=Math.floor(C.width*he),zt=Math.floor(C.height*he),C.isDataArrayTexture?qt=Me.depth:C.isData3DTexture?qt=Math.floor(Me.depth*he):qt=1,jt=0,te=0,ue=0}gt!==null?($t=gt.x,ae=gt.y,Ae=gt.z):($t=0,ae=0,Ae=0);const ve=H.convert(nt.format),Ve=H.convert(nt.type);let Zt;nt.isData3DTexture?(Yt.setTexture3D(nt,0),Zt=B.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(Yt.setTexture2DArray(nt,0),Zt=B.TEXTURE_2D_ARRAY):(Yt.setTexture2D(nt,0),Zt=B.TEXTURE_2D),At.activeTexture(B.TEXTURE0),At.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,nt.flipY),At.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),At.pixelStorei(B.UNPACK_ALIGNMENT,nt.unpackAlignment);const Ke=At.getParameter(B.UNPACK_ROW_LENGTH),ge=At.getParameter(B.UNPACK_IMAGE_HEIGHT),gi=At.getParameter(B.UNPACK_SKIP_PIXELS),We=At.getParameter(B.UNPACK_SKIP_ROWS),ir=At.getParameter(B.UNPACK_SKIP_IMAGES);At.pixelStorei(B.UNPACK_ROW_LENGTH,Me.width),At.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Me.height),At.pixelStorei(B.UNPACK_SKIP_PIXELS,jt),At.pixelStorei(B.UNPACK_SKIP_ROWS,te),At.pixelStorei(B.UNPACK_SKIP_IMAGES,ue);const ii=C.isDataArrayTexture||C.isData3DTexture,_i=nt.isDataArrayTexture||nt.isData3DTexture;if(C.isDepthTexture){const he=Wt.get(C),Fe=Wt.get(nt),mn=Wt.get(he.__renderTarget),Se=Wt.get(Fe.__renderTarget);At.bindFramebuffer(B.READ_FRAMEBUFFER,mn.__webglFramebuffer),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ie=0;Ie<qt;Ie++)ii&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Wt.get(C).__webglTexture,xt,ue+Ie),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Wt.get(nt).__webglTexture,Bt,Ae+Ie)),B.blitFramebuffer(jt,te,jt+Kt,te+zt,$t,ae,$t+Kt,ae+zt,B.DEPTH_BUFFER_BIT,B.NEAREST);At.bindFramebuffer(B.READ_FRAMEBUFFER,null),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(xt!==0||C.isRenderTargetTexture||Wt.has(C)){const he=Wt.get(C),Fe=Wt.get(nt);At.bindFramebuffer(B.READ_FRAMEBUFFER,q),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let mn=0;mn<qt;mn++)ii?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,he.__webglTexture,xt,ue+mn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,he.__webglTexture,xt),_i?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.__webglTexture,Bt,Ae+mn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Fe.__webglTexture,Bt),xt!==0?B.blitFramebuffer(jt,te,jt+Kt,te+zt,$t,ae,$t+Kt,ae+zt,B.COLOR_BUFFER_BIT,B.NEAREST):_i?B.copyTexSubImage3D(Zt,Bt,$t,ae,Ae+mn,jt,te,Kt,zt):B.copyTexSubImage2D(Zt,Bt,$t,ae,jt,te,Kt,zt);At.bindFramebuffer(B.READ_FRAMEBUFFER,null),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else _i?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(Zt,Bt,$t,ae,Ae,Kt,zt,qt,ve,Ve,Me.data):nt.isCompressedArrayTexture?B.compressedTexSubImage3D(Zt,Bt,$t,ae,Ae,Me.width,Me.height,qt,ve,Me.data):B.texSubImage3D(Zt,Bt,$t,ae,Ae,Kt,zt,qt,ve,Ve,Me):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Bt,$t,ae,Kt,zt,ve,Ve,Me.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Bt,$t,ae,Me.width,Me.height,ve,Me.data):B.texSubImage2D(B.TEXTURE_2D,Bt,$t,ae,Kt,zt,ve,Ve,Me);At.pixelStorei(B.UNPACK_ROW_LENGTH,Ke),At.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ge),At.pixelStorei(B.UNPACK_SKIP_PIXELS,gi),At.pixelStorei(B.UNPACK_SKIP_ROWS,We),At.pixelStorei(B.UNPACK_SKIP_IMAGES,ir),Bt===0&&nt.generateMipmaps===!0&&nt.mipmapsAutoUpdate===!0&&B.generateMipmap(Zt),At.unbindTexture()},this.initRenderTarget=function(C){Wt.get(C).__webglFramebuffer===void 0&&Yt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Yt.setTextureCube(C,0):C.isData3DTexture?Yt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Yt.setTexture2DArray(C,0):Yt.setTexture2D(C,0),At.unbindTexture()},this.resetState=function(){z=0,U=0,W=null,At.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const Jn={fish:["银鳞鱼","Silverscale",4,2],ore:["星矿","Star ore",5,3],wood:["星木","Wood",4,2],dew:["月露","Dew",3,1],dust:["星砂","Dust",6,3],stew:["月露鱼汤","Moon soup",0,8],grill:["星火烤鱼","Star roast",0,12],tank:["星海鱼缸","Star aquarium",0,17],clock:["潮汐钟","Tide clock",0,21],spring:["樱花灯","Bloom lantern"],summer:["珊瑚灯","Coral lantern"],fall:["枫叶灯","Maple lantern"],winter:["冰晶灯","Frost lantern"],coin:["月币","Coins"]},za={stew:{fish:1,dew:1},grill:{fish:2,dust:1},tank:{fish:1,ore:2,wood:1},clock:{ore:3,wood:2,dust:1}},h_=[["winter","冰湖星祭","Frozen Lake Festival",{ore:3,stew:1}],["spring","花朝集会","Blossom Fair",{wood:2,fish:2}],["summer","潮汐夜市","Summer Tides",{fish:3,dew:1}],["fall","丰收晚宴","Harvest Feast",{grill:1,wood:2}]],dn=i=>F(...Jn[i]),Ri=(i,t)=>{var n;const e=["wood","dew","dust"].indexOf(t);return e>=0?i.bag[e]:((n=i.life)==null?void 0:n.stock[t])||0},ka=(i,t)=>Object.entries(t).every(([e,n])=>Ri(i,e)>=n);function nn(i,t,e){if(["tank","clock","spring","summer","fall","winter"].includes(t)&&(e>0||Ri(i,t)>0)){const s=i.keepsakes??(i.keepsakes=[]);s.includes(t)||s.push(t)}const n=["wood","dew","dust"].indexOf(t);n>=0?i.bag[n]+=e:i.life.stock[t]=Ri(i,t)+e}function Ci(i){const t=new Date(i),e=t.getMonth(),n=t.getFullYear(),s=Math.floor(Date.UTC(n,e,t.getDate())/864e5),r=h_[Math.floor((e+1)%12/3)];return{serial:s,season:r,festival:r[0]+(n+(e===11?1:0)),tasks:["fish","ore",["cook","sell","craft"][s%3]]}}function On(i,t){const e=i.life??(i.life={stock:{coin:10},jobs:{},festivals:[],thanks:{},boost:0}),{serial:n}=Ci(t);return(!e.day||e.day.serial!==n)&&(e.day={serial:n,progress:{},claimed:[],wishes:[]}),e}function qu(i){return Array.from(i).reduce((t,e)=>t+e.codePointAt(0),0)}const Yu=(i,t)=>["fish","ore","stew","grill"][(qu(i)+t)%4],ks=(i,t)=>["fish","ore","wood"][(qu(i)+t)%3];function d_(i,t,e){var r;const n=On(i,e),s=[];for(const o of t){const a=(r=n.jobs)[o]??(r[o]={since:e}),l=Math.max(0,Math.floor((e-a.since)/9e4));if(!l)continue;const c=ks(o,Ci(a.since).serial),u=Math.min(l,6)*(1+Math.min(2,Math.floor((n.thanks[o]||0)/3)));nn(i,c,u),s.push({who:o,id:c,n:u}),a.since+=l*9e4}return s}function p_(i,t,e,n=[],s=Date.now()){var h,g;const r=On(i,s),o=r.day,{festival:a,season:l,tasks:c}=Ci(s);let u={},f={},p=t;if(t==="catch"&&["fish","ore"].includes(e)){i.gathers=Math.min(2,(i.gathers||0)+1);const v=n.some(m=>ks(m,o.serial)===e);f[e]=1+Number(v)+ +(r.boost>0),r.boost&&r.boost--,p=e}else if(t==="make"&&Object.hasOwn(za,e))u=za[e],f[e]=1,p=["stew","grill"].includes(e)?"cook":"craft";else if(t==="eat"&&["stew","grill"].includes(e)){if(r.boost||!Ri(i,e))return;u[e]=1,r.boost=e==="stew"?3:5}else if(t==="buy"&&((h=Jn[e])!=null&&h[2]))u.coin=Jn[e][2],f[e]=1;else if(t==="sell"&&((g=Jn[e])!=null&&g[3]))u[e]=1,f.coin=Jn[e][3];else if(t==="wish"&&n.includes(e)){if(o.wishes.includes(e))return;u[Yu(e,o.serial)]=1,f={coin:12,dust:1}}else if(t==="daily"&&c.includes(e)){if(o.claimed.includes(e)||!o.progress[e])return;f={coin:6,wood:1}}else if(t==="season"&&e===a){if(r.festivals.includes(a))return;u=l[3],f={[l[0]]:1,coin:15}}else return;if(ka(i,u)){t==="wish"&&(o.wishes.push(e),r.thanks[e]=(r.thanks[e]||0)+1),t==="daily"&&o.claimed.push(e),t==="season"&&r.festivals.push(a),o.progress[p]=(o.progress[p]||0)+1;for(const[v,m]of Object.entries(u))nn(i,v,-m);for(const[v,m]of Object.entries(f))nn(i,v,m);return f}}const co=[["霜晶湾","Frost Bay","霜铃兔","Frost Hare","霜羽","Frost plume",10481663,4678030,"❄"],["樱雾岛","Bloom Isle","樱羽雀","Bloom Finch","花羽","Bloom plume",16755928,5600377,"✿"],["珊瑚礁","Coral Reef","潮汐鲸","Tide Whale","海羽","Tide plume",5832676,2124160,"≈"],["琥珀林","Amber Grove","枫灯狐","Maple Fox","枫羽","Maple plume",16759396,8409690,"❖"]];function fs(i=Date.now()){const{serial:t}=Ci(i),e=Math.floor((t+3)/7),n=e*7-3,s=Math.floor((new Date(n*864e5).getUTCMonth()+1)%12/3);let r=e;function o(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}function a(p){for(let h=p.length-1;h>0;h--){const g=Math.floor(o()*(h+1));[p[h],p[g]]=[p[g],p[h]]}return p}const l=a([0,1,2,3]),c=a([0,1,2,3]),u=a([0,1,2,3]).concat(e%4),f=new Date((n+7)*864e5);return{week:e,season:s,order:l,layout:c,echo:u,pattern:e%4,end:f.getUTCMonth()+1+"/"+f.getUTCDate(),angle:(o()-.5)*.55}}const uo=(i,t)=>{var e;return((e=i.voyage)==null?void 0:e.week)===t?i.voyage:{week:t,lit:0,petals:[],chest:!1,echo:0}};function m_(i,t,e,n=Date.now()){var o,a;const s=fs(n);if(t!==s.week||((o=i.voyage)==null?void 0:o.week)>t)return!1;const r=uo(i,t);if(e==="chest"){if(r.chest||r.lit!==4)return!1;r.chest=!0;const l=i.beacons??(i.beacons=[]);l.includes(s.season)||l.push(s.season),On(i,n),nn(i,"beacon"+s.season,1),nn(i,"coin",20)}else if(Number.isInteger(e)&&e>=4&&e<=6){if(r.petals.includes(e))return!1;if(r.petals.push(e),r.petals.length===3){const l=i.visitors??(i.visitors=[]),c=co[s.season][2];l.includes(c)||l.push(c),On(i,n),nn(i,"dust",3)}}else if(Number.isInteger(e)&&e>=0&&e<4)if(r.chest){if(r.echo>=5)return!1;if(r.echo=s.echo[r.echo]===e?r.echo+1:0,r.echo===5){const l=(a=i.album??(i.album={})).plumes??(a.plumes=[]);l.includes(s.season)||l.push(s.season),On(i,n),nn(i,"coin",35)}}else{if(r.lit===4)return!1;r.lit=s.order[r.lit]===e?r.lit+1:0}else return!1;return i.voyage=r,!0}const Be=6,ts=32,g_=[3,7,14,12],__=i=>/鹿|鲸|狗/.test(i)?"ward":/狐|猫(?!头鹰)/.test(i)?"track":/鸟|雀|猫头鹰/.test(i)?"insight":"swift";function x_(i){let t=i*1987;const e=h=>(t=Math.imul(t,1664525)+1013904223>>>0,Math.floor(t/4294967296*h)),n=Array.from({length:Be*Be},()=>[]),s=[ts],r=new Set(s);for(;s.length;){const h=s.at(-1),g=[h-1,h+1,h-Be,h+Be].filter(m=>m>=0&&m<Be*Be&&!r.has(m)&&(Math.abs(h-m)===Be||Math.floor(h/Be)===Math.floor(m/Be)));if(!g.length){s.pop();continue}const v=g[e(g.length)];n[h].push(v),n[v].push(h),r.add(v),s.push(v)}function o(h,g){const v=[h],m=new Map([[h,null]]);for(const x of v)for(const y of n[x])m.has(y)||(m.set(y,x),v.push(y));const d=[];for(let x=g;x!=null&&x!==h;x=m.get(x))d.unshift(x);return d}const a=n.map((h,g)=>g).sort((h,g)=>o(ts,h).length-o(ts,g).length),l=a.at(-1),c=[a[9+e(5)],a[21+e(6)]],u=a.filter(h=>h!==l&&h!==ts&&!c.includes(h)&&n[h].length===1).at(-1)??a[18],f=c.map(()=>1+e(13)),p=[e(3),e(3),e(3),e(3)];return{links:n,guardian:l,locks:c,secret:u,path:o,lamps:f,strikes:p}}function Ga(i,t){return uo(i,t).ruins||{lit:[],chest:!1,won:!1}}function v_(i,t,e,n=Date.now()){var o;if(fs(n).week!==t||((o=i.voyage)==null?void 0:o.week)>t)return!1;const s=uo(i,t),r=Ga(i,t);if(e===0||e===1){if(r.lit.includes(e))return!1;r.lit.push(e)}else if(e==="chest"){if(r.chest)return!1;r.chest=!0,On(i,n),nn(i,"relic",1),nn(i,"dust",5)}else if(e==="won"){if(r.won||r.lit.length!==2)return!1;r.won=!0,On(i,n),nn(i,"coin",60),(i.album??(i.album={})).aegis=!0}else return!1;return r.chest&&r.won&&((i.album??(i.album={})).lore=!0),s.ruins=r,i.voyage=s,!0}function $s(i,t,e,n,s){let r=7;for(const x of i)r=r*31+x.charCodeAt(0)>>>0;const o=new be;t.add(o);const a=new Qt().setHSL(r%360/360,.83,.73),l=s.form;l&&a.lerp(new Qt(l.color),.72);const c=s.skin;c&&a.setHex({aegis:16760180,plume0:10481663,plume1:16755928,plume2:5832676,plume3:16759396,rose:16749254,aqua:6220543,star:11901439}[c]);const u=new je({color:a,emissive:a,emissiveIntensity:.47,roughness:.18}),f=new we({color:16770471}),p=new we({color:1188675}),h=new Oe(1,14,10);function g(x,y,M,E,S,_,w,D=h){const b=new oe(D,x);return b.position.set(y,M,E),b.scale.set(S,_,w),o.add(b),b}g(u,0,0,0,.155,.142,.14);const v=[];for(const x of[-1,1])g(p,x*.054,0,.13,.013,.023,.012),v.push(g(f,x*.182,.035,-.022,.111,.035,.046)),/狐|猫|兔|狗|鹿/.test(i)&&(g(u,x*.095,.128,0,.062,/兔/.test(i)?.225:.124,.055,new An(1,1,6)).rotation.z=-x*.24);g(f,0,.238,0,1,1,1,new Te(.12,.009,6,26)).rotation.x=1.3;const m=new be;if(o.add(m),l){const x=new pe(1);for(let y=0;y<6;y++){const M=y*Math.PI/3;if(l.id==="wind"){const E=y%2?1:-1,S=Math.floor(y/2);g(u,E*(.26-S*.025),.1-S*.06,-.04,.165-S*.02,.028,.03,x).rotation.z=E*(.65-S*.32)}else{const E=l.id==="bloom",S=g(y%2?f:u,Math.cos(M)*.19,E?.22:Math.sin(M)*.24,E?Math.sin(M)*.19:-.08,.04,E?.074:.038,.035,x);m.add(S)}}l.id==="moon"&&m.add(g(f,0,0,-.08,1,1,1,new Te(.24,.007,5,32))),s.master&&g(f,0,.36,0,.05,.085,.05,x)}if(c!=null&&c.startsWith("plume")||/霜铃兔|樱羽雀|潮汐鲸|枫灯狐/.test(i))for(const x of[-1,1])for(let y=0;y<4;y++){const M=g(y===3?f:u,x*(.16+y*.034),.13-y*.042,-.09,.034,.15-y*.014,.035,new pe(1));M.rotation.z=-x*(.55+y*.24)}if(c==="aqua")for(const x of[-1,1])for(let y=0;y<3;y++){const M=g(u,x*(.21+y*.017),.105-y*.065,-.06,.165,.036,.02);M.rotation.z=x*(.6-y*.33)}if(c==="rose")for(let x=0;x<8;x++){const y=x*Math.PI/4;g(x%2?f:u,Math.cos(y)*.15,.155,Math.sin(y)*.15,.048,.06,.038,new pe(1))}if(c==="star"){const x=g(u,0,-.09,0,1,1,1,new Te(.235,.012,6,32));x.rotation.x=1.2;for(let y=-2;y<=2;y++)g(f,.075*y,-.18-.03*(2-Math.abs(y)),-.07,.025,.06,.025,new pe(1))}if(c==="aegis"){for(let x=-2;x<=2;x++)g(f,x*.067,.22+.024*(2-Math.abs(x)),.09,.044,.085,.035,new pe(1));g(u,0,.31,.11,.035,.07,.035,new pe(1))}if(n(o,a,1.24,0,.67),!e)return o;const d=e.register(o,i);return d.spirit=!0,(x,y,M,E,S,_=1)=>{const w=_*(innerWidth<620?.48:1.28);o.position.set(x.x+w*Math.cos(y)-2.15*Math.sin(y),x.y+.36+.09*Math.sin(M*2),x.z-w*Math.sin(y)-2.15*Math.cos(y)),E&&o.position.lerp(S,.22),u.emissiveIntensity=E?1.2+.4*Math.sin(M*7):.47,m.rotation[(l==null?void 0:l.id)==="moon"?"z":"y"]=M*.7,o.rotation.y=y-_*.22,v.forEach((D,b)=>D.rotation.z=(b?1:-1)*(.45+.53*Math.sin(M*6)))}}function M_({room:i,renderer:t,glow:e,sparks:n,keys:s,joy:r,reset:o,exit:a,chart:l,still:c,ping:u}){const f=fs(),p=co[f.season],h=x_(f.week),g=is();let v=Ga(En(),f.week);const m=[...new Set([...Qs(g),...Object.keys(g.friends).filter(k=>cn(k,g).unlocked)])],d=new js,x=new $e(62,innerWidth/innerHeight,.04,125);d.background=new Qt(1055042),d.fog=new ds(3421020,.029),d.add(new er(16772351,9924257,1.8));const y=new us(16770732,2.3);y.position.set(-8,14,6),d.add(y);const M=p[6],E=n(d,980,44,20,M,.18),S=k=>new Z((k%Be-2.5)*4,0,(Math.floor(k/Be)-2.5)*4),_=k=>Math.floor((k.z+12)/4)*Be+Math.floor((k.x+12)/4),w=new Ye(1,1,1),D=new pe(1),b=new Map;function P(k,A,H,st,ut,Nt,dt,Ut,Ft=w,It=!1){const Jt=Ut+":"+It;b.has(Jt)||b.set(Jt,It?new we({color:Ut}):new je({color:Ut,flatShading:!0}));const ee=new oe(Ft,b.get(Jt));return k.add(ee),ee.position.set(A,H,st),ee.scale.set(ut,Nt,dt),ee}P(d,0,-1,0,19,1.9,19,3289173,new Pe(1,.77,1,18)),P(d,0,-.23,0,18,.3,18,p[7],new Pe(1,1,1,18)),P(d,0,-2.5,0,120,.1,120,1656427);const O=P(d,-10,11,-27,3,3,3,16770988,new Oe(1,24,16),!0);e(O,16767634,4,0,.6);const R=[],q=new fi(1,0);for(let k=0;k<42;k++){const A=k*2.4,H=17+k%4*1.35,st=Math.cos(A)*H,ut=Math.sin(A)*H,Nt=new be;Nt.position.set(st,0,ut),R.push(Nt),d.add(Nt),P(Nt,0,1,0,.35,3,.35,5257546),P(Nt,0,2.3+k%3*.44,0,1.5,1+k%4*.5,1.5,k%3?M:7762347,q)}const G=P(d,0,-2.42,0,22,22,22,M,new Te(1,.001,4,64),!0);G.rotation.x=Math.PI/2;const z=[],U=[];function W(k,A,H){const st=H?4.22:.28,ut=H?.28:4.22;z.push([k,A,st/2+.235,ut/2+.235]),U.push(P(d,k,.61,A,st,1.22,ut,3753330),P(d,k,1.25,A,st+.04,.09,ut+.04,9866676),P(d,k,.96,A,st+.02,.038,ut+.02,10271469,w,!0))}for(let k=0;k<Be*Be;k++){const{x:A,z:H}=S(k);U.push(P(d,A,-.09,H,3.98,.18,3.98,k%2?4679042:4544889));for(const st of h.links[k]){const ut=S(st).sub(S(k)).normalize();for(let Nt=0;Nt<3;Nt++){const dt=.7+Nt*.48;U.push(P(d,A+ut.x*dt,.012,H+ut.z*dt,.13,.018,.13,9156794))}}if(k%3===1){const st=P(d,A-1.6,.45,H-1.6,.08,.36,.08,16768902,D,!0);e(st,16756050,7,0,.52)}h.links[k].includes(k+1)||W(A+2,H,!1),h.links[k].includes(k+Be)||W(A,H+2,!0),k%Be===0&&W(A-2,H,!1),k<Be&&W(A,H-2,!0),U.push(P(d,A-2,.8,H-2,.48,1.65,.48,3748703),P(d,A-2,1.84,H-2,.16,.29,.16,M,D,!0))}for(const k of b.values()){const A=U.filter(st=>st.material===k);if(!A.length)continue;const H=new Ks(A[0].geometry,k,A.length);A.forEach((st,ut)=>{st.updateMatrix(),H.setMatrixAt(ut,st.matrix),d.remove(st)}),d.add(H)}const I=k=>{const A=new be;return A.position.copy(S(k)),d.add(A),A},j=h.locks.map(k=>{const A=I(k);P(A,0,.22,0,.72,.44,.72,4338519,new Pe(1,1,1,8));const H=P(A,0,1.1,0,.44,.65,.44,16759410,D,!0);return e(A,16760420,3,1,.85),H}),pt=I(h.secret);P(pt,0,.36,0,1.36,.72,.87,11687235);for(const k of[-.48,.48])P(pt,k,.4,0,.12,.86,.99,16762717);P(pt,0,.85,0,1.45,.18,.96,16702322),e(pt,16761960,3,1,.8);const ht=I(h.guardian);P(ht,0,1.52,0,.83,1.12,.7,5387127,new fi(1,1));for(const k of[-1,1]){P(ht,k*.31,1.7,.65,.11,.17,.08,16772788,D,!0),P(ht,k*.72,2.4,0,.25,.8,.25,15575915,D).rotation.z=-k*.42;for(let A=0;A<3;A++)P(ht,k*(.93+A*.23),1.54-A*.2,0,.24,.88-A*.14,.19,M,D,!0).rotation.z=-k*.55}P(ht,0,2.92,0,.27,.42,.27,16771478,D,!0),e(ht,M,5,1.5,.6);const _t=S(ts),et=new be;d.add(et),P(et,0,.45,0,.24,.39,.24,16772004,D,!0),e(et,16762209,1.5,.47,.94);const lt=new Iu(16763522,5,6);lt.position.y=1.55,et.add(lt);const Ct=n(d,400,17,3,16768392,.14),Q=new Map;let it,J,mt,K=0,$=.79,St=performance.now(),Mt=[],Tt=-1,ct=-1,Pt="",wt=0,Lt=!1,Dt=!1,bt=!1,ot=0;const Et=[...h.lamps],B=document.createElement("div");B.id="ruins",i.append(B),i.classList.add("islandWalk","inRuins");const Ot=(k,A,H,st)=>{const ut=document.createElement(A);return ut.textContent=H,st&&(ut.onclick=st),k.append(ut),ut},Gt=Ot(B,"div","");Gt.className="rBar",Ot(Gt,"button",F("回馆","Exit"),a),Ot(Gt,"button",F("海图","Chart"),l);const Ht=Ot(Gt,"button","",()=>Rt((m.indexOf(it)+1)%m.length)),At=Ot(B,"canvas","");At.width=At.height=264,At.id="rMap";const Vt=At.getContext("2d"),Wt=Ot(B,"div","");Wt.className="rPanel";const Yt=Ot(Wt,"strong",""),N=Ot(Wt,"div",""),T=Ot(Wt,"div","");N.setAttribute("aria-live","polite");function rt(k,A,H){const st=Ot(T,"button",A,H);return st.dataset.ruin=k,st}function Rt(k){if(it=m[k],mt=__(it||""),J&&(J.visible=!1),!Q.has(it)){const A=it?$s(it,d,null,e,cn(it,g)):new be;it||(d.add(A),e(A,M,1,0,1)),A.scale.setScalar(2),Q.set(it,A)}J=Q.get(it),J.visible=!0,Ht.textContent=(it?xe(it):F("萤火","Firefly"))+" · "+{ward:F("守护","Shield"),track:F("寻宝","Scout"),insight:F("解锁","Insight"),swift:F("疾行","Dash")}[mt]+(m.length>1?" ↻":""),Ht.disabled=m.length<2,mt==="track"&&(Dt=!0),Pt==="boss"&&mt!=="ward"&&(Lt=!1),tt(),V()}function tt(){Vt.fillStyle="#071533e6",Vt.fillRect(0,0,264,264),Vt.strokeStyle="#a1bde2",Vt.lineWidth=4;for(const[A,H,st,ut]of z)Vt.beginPath(),Vt.moveTo(132+10*(A-(st>ut?2:0)),132+10*(H-(st<ut?2:0))),Vt.lineTo(132+10*(A+(st>ut?2:0)),132+10*(H+(st<ut?2:0))),Vt.stroke();Vt.lineWidth=3,Vt.strokeStyle="#91ffe7",Vt.beginPath(),Vt.moveTo(132+_t.x*10,132+_t.z*10);for(const A of Mt)Vt.lineTo(132+A.x*10,132+A.z*10);Vt.stroke();function k(A,H,st){const ut=S(A);Vt.fillStyle=st,Vt.font="bold 28px system-ui",Vt.textAlign="center",Vt.fillText(H,132+ut.x*10,142+ut.z*10)}h.locks.forEach((A,H)=>k(A,v.lit.includes(H)?"✓":String(H+1),"#ffdd87")),k(h.guardian,"♛","#ff97ca"),(Dt||v.chest)&&k(h.secret,"◆","#9bfdea"),Vt.save(),Vt.translate(132+_t.x*10,132+_t.z*10),Vt.rotate(-K),Vt.fillStyle="white",Vt.beginPath(),Vt.moveTo(0,-12),Vt.lineTo(-9,10),Vt.lineTo(9,10),Vt.fill(),Vt.restore()}const ft=k=>{Pt||bt||(Mt=[S(_(_t)),...h.path(_(_t),k).map(S)],V(),tt())};At.onclick=k=>{const A=At.getBoundingClientRect(),H=st=>Math.max(0,Math.min(5,Math.floor((st*26.4-1.2)/4)));ft(H((k.clientX-A.left)/A.width)+6*H((k.clientY-A.top)/A.height))};function X(k){const A=Bn(H=>v_(H,f.week,k));return A?(v=Ga(A,f.week),u(880),tt(),!0):(V(F("请重新进岛，检查存档或活动时间。","Re-enter and check storage or the week.")),!1)}const Y=["☀","☾","✦"];function V(k=""){if(T.replaceChildren(),pt.visible=!v.chest&&(Dt||ct===h.secret),ht.visible=!v.won,j.forEach((A,H)=>{A.visible=!v.lit.includes(H)}),Ht.disabled=m.length<2||Pt==="boss",Wt.classList.toggle("expanded",!!Pt),bt){Yt.textContent=F("新一周已开启","A new week begins"),N.textContent=F("回馆后重新登岛。","Exit and re-enter.");return}if(Pt==="lock")Yt.textContent=F("共鸣机关 · ","Resonance · ")+Et[Tt].toString(2).padStart(4,"0").split("").reverse().map(A=>A==="1"?"●":"○").join(" "),N.textContent=F("点击会翻转自身和相邻灯。让四盏灯全亮。","Flip a lamp and its neighbors. Light all four."),g_.forEach((A,H)=>rt("lamp"+H,String(H+1),()=>{Et[Tt]^=A,u(430+H*85),Et[Tt]===15&&X(Tt)?(Pt="",V(F("机关解开了！","Seal released!"))):V()})),mt==="insight"&&rt("solve",F("星灵解锁","Unlock"),()=>{X(Tt)&&(Pt="",V())});else if(Pt==="boss")Yt.textContent=F("守护者 · ","Guardian · ")+(wt+1)+"/4　"+Y[h.strikes[wt]]+(Lt?" ♡":""),N.textContent=k||F("用克制它的符号回应。☀ 克 ☾，☾ 克 ✦，✦ 克 ☀","Counter its sign. ☀ beats ☾, ☾ beats ✦, ✦ beats ☀."),Y.forEach((A,H)=>rt("counter"+H,A,()=>{if((H+1)%3===h.strikes[wt]){if(wt===3){X("won")&&(Pt="story",V());return}wt++,u(650),V()}else Lt?(Lt=!1,V(F("伙伴替你挡住了反击！","Your friend blocked the strike!"))):(wt=0,V(F("重新挑战。☀ → ☾ → ✦ → ☀","Retry. ☀ → ☾ → ✦ → ☀")))}));else if(Pt==="story")Yt.textContent=F("守护者的誓言","The keeper’s oath"),N.textContent=(v.chest?F("箱中的钥匙与它的角严丝合缝。它曾是第一只迷路的伙伴，留下来为后来者点灯。","The key fits its horn. The first lost companion stayed behind to light the way for others."):F("「我在等一把钥匙。」去迷宫尽头的岔路找隐藏宝箱。","“I await a key.” Search a dead end for a hidden chest."))+F(" 已获守望星冠和 60 月币。"," Keeper crown and 60 coins earned.");else{const A=h.locks.indexOf(ct),H=h.locks.find((st,ut)=>!v.lit.includes(ut))??h.guardian;Yt.textContent=F(p[0],p[1])+" · "+F("机关 ","Seals ")+v.lit.length+"/2",N.textContent=k||(Mt.length?F("正在寻路，移动可中断","Following trail. Move to stop."):F("拖动环顾，点地图行走。","Drag to look. Tap map to walk.")),ct===h.secret&&!v.chest?rt("cache",F("开启暗箱","Open cache"),()=>{X("chest")&&(Pt=v.won?"story":"",V(F("古钥匙、星砂 ×5 和秘钥座！","Key, 5 dust and a key shrine!")))}):A>=0&&!v.lit.includes(A)?rt("lock",F("解机关","Puzzle"),()=>{Tt=A,Pt="lock",o(),Mt=[],V()}):ct===h.guardian&&v.lit.length===2&&!v.won?rt("duel",F("挑战守护者","Challenge"),()=>{Pt="boss",wt=0,Lt=mt==="ward",o(),Mt=[],V()}):v.won?rt("story",F("重读誓言","Story"),()=>{Pt="story",V()}):rt("guide",H===h.guardian?F("去守护者","Guardian"):F("去机关","Find seal"),()=>ft(H)),!v.chest&&ct!==h.secret&&rt("seek",F("寻宝","Treasure"),()=>{if(mt==="track")ft(h.secret);else{const st=S(h.secret),ut=(st.z<0?F("北","north"):F("南","south"))+(st.x<0?F("西","west"):F("东","east"));N.textContent=F("暗箱藏在"+(st.x<0?"西":"东")+(st.z<0?"北":"南")+"方的岔路尽头。","Search the "+ut+" dead ends.")}})}Pt&&rt("close","×",()=>{Pt="",V()})}ct=ts,Rt(0);const at=(k,A)=>!z.some(([H,st,ut,Nt])=>Math.abs(k-H)<ut&&Math.abs(A-st)<Nt),vt=new Z;let L=0;return{start(){},finish(){},tap(){},move(k,A,H){Pt||(K-=A*.006,$=os.clamp($+H*.005,.25,1.18))},frame(k){const A=Math.max(0,Math.min(.075,(k-St)/1e3));if(St=k,k>ot&&(ot=k+1500,!bt&&fs().week!==f.week&&(bt=!0,Pt="",Mt=[],V())),!Pt&&!bt){const ut=r.x+Number(s.has("KeyD"))-Number(s.has("KeyA")),Nt=r.y+Number(s.has("KeyS"))-Number(s.has("KeyW"));K+=A*2*(Number(s.has("ArrowLeft"))-Number(s.has("ArrowRight")));const dt=mt==="swift"?7:4.6;if(ut||Nt)Mt=[],vt.set(ut*Math.cos(K)+Nt*Math.sin(K),0,Nt*Math.cos(K)-ut*Math.sin(K)).clampLength(0,1).multiplyScalar(A*dt),at(_t.x+vt.x,_t.z)&&(_t.x+=vt.x),at(_t.x,_t.z+vt.z)&&(_t.z+=vt.z);else if(Mt.length){const Ut=Mt[0],Ft=_t.distanceTo(Ut);_t.lerp(Ut,c||Ft<.04?1:Math.min(1,A*dt/Ft)),_t.distanceTo(Ut)<.03&&(Mt.shift(),Mt.length||V())}_(_t)!==ct&&(ct=_(_t),V())}et.position.copy(_t),J.position.set(_t.x+.52*Math.cos(K),.94+(c?0:.13*Math.sin(k*.003)),_t.z-.52*Math.sin(K)),J.rotation.y=K;const H=innerHeight>innerWidth?9.8:7.5,st=Math.cos($)*H;x.aspect=innerWidth/innerHeight,x.updateProjectionMatrix(),x.position.set(_t.x+st*Math.sin(K),1.15+Math.sin($)*H,_t.z+st*Math.cos(K)),x.lookAt(_t.x,.62,_t.z);for(const ut of R)ut.visible=Math.hypot(x.position.x-ut.position.x,x.position.z-ut.position.z)>5;c||(Ct.rotation.y=k*7e-5),c||(E.rotation.y=k*25e-6,ht.position.y=.2*Math.sin(k*.002),j.forEach(ut=>ut.rotation.y=k*.001)),k-L>75&&(tt(),L=k),t.render(d,x)},dispose(){i.classList.remove("islandWalk","inRuins"),B.remove(),d.traverse(k=>{var A,H;k.isInstancedMesh&&k.dispose(),(A=k.geometry)==null||A.dispose(),(H=k.material)==null||H.dispose()})}}}function S_({room:i,chart:t,renderer:e,glow:n,sparks:s,keys:r,exit:o,still:a,ping:l}){const c=fs(),u=co[c.season],f=u[6],p=["☾","✦","◇","☀"];let h=uo(En(),c.week);const g=is(),v=Qs(g)[0]||Object.keys(g.friends).find(bt=>cn(bt,g).unlocked),m=v?xe(v):F("引路萤火","Firefly"),d=new js,x=new gl(-7,7,7,-7,.1,80);x.position.set(0,15,13),x.lookAt(0,0,0);const y=new be;d.add(y,new er(16772863,5461126,2.1));const M=new us(16772305,2.2);M.position.set(-6,10,4),d.add(M);const E=s(d,360,10,6,f,.18),S=[F("从左往右 ","Left to right "),F("从右往左 ","Right to left "),F("先两端后中间 ","Outer pair first "),F("先中间后两端 ","Inner pair first ")],_=[[0,1,2,3],[3,2,1,0],[0,3,1,2],[1,2,0,3]][c.pattern],w=[];_.forEach((bt,ot)=>w[bt]=c.order[ot]);function D(bt,ot,Et,B,Ot,Gt=!1){const Ht=new oe(bt,Gt?new we({color:ot}):new je({color:ot,flatShading:!0}));return y.add(Ht),Ht.position.set(Et,B,Ot),Ht}const b=(bt,ot,Et,B,Ot,Gt)=>D(new Pe(bt,bt*.91,ot,12),Gt,Et,B,Ot);b(5.35,1.4,0,-.96,0,3421273);const P=b(5.2,.36,0,-.33,0,u[7]);b(5.12,.04,0,-.54,0,f);for(let bt=0;bt<3;bt++){const ot=D(new Te(5.6+bt*.55,.016,4,72),bt===0?f:5462158,0,-1.15,0,!0);ot.rotation.x=Math.PI/2}for(let bt=0;bt<26;bt++){const ot=bt*2.4+c.angle,Et=4.7+bt%4*.12,B=Et*Math.sin(ot),Ot=Et*Math.cos(ot);bt%4===0?(b(.08,.7,B,.18,Ot,5519705),D(c.season===0?new An(.5,1.35,6):new fi(.49,0),f,B,.83,Ot)):D(new pe(.16+bt%3*.06),bt%3?u[7]:f,B,.04,Ot).scale.y=1+bt%4*.5}const O=v?$s(v,d,null,n,cn(v,g)):new be;v||(d.add(O),n(O,16768902,1,0,1)),O.scale.setScalar(2.3),O.position.set(0,.8,1.35);const R=new be;d.add(R);const q=new oe(new Oe(.19,14,10),new we({color:16772546}));R.add(q),n(R,16760156,1.4,0,.94),R.position.set(0,.34,1.5);const G=document.createElement("div");G.id="voyage",i.append(G);const z=(bt,ot,Et,B)=>{const Ot=document.createElement(ot);return Ot.textContent=Et,B&&(Ot.onclick=B),bt.append(Ot),Ot},U=z(G,"div","");U.className="vTop",z(U,"strong",F(u[0],u[1])+" · "+F("至 ","Until ")+c.end),z(U,"button",F("迷宫","Maze"),t),z(U,"button",F("回馆","Exit"),o);const W=z(G,"div","");W.className="vInfo";const I=z(W,"strong",""),j=z(W,"div","");j.setAttribute("aria-live","polite");const pt=z(W,"div",""),ht=z(pt,"button",m+" · "+F("引路","Guide"),Tt),_t=z(pt,"button","",()=>{const bt=[4,5,6].find(ot=>!h.petals.includes(ot));bt&&Mt(bt)}),et=new Map;D(new Ye(1.25,.67,.85),12086321,0,.2,0);const lt=D(new Ye(1.32,.18,.93),16767618,0,.61,0,!0);for(const bt of[-.46,.46])D(new Ye(.11,.86,.98),16761187,bt,.28,0);D(new Ye(.28,.31,.15),16765569,0,.35,.44,!0),D(new pe(.113),f,0,.35,.55,!0);for(let bt=0;bt<2;bt++){const ot=D(new Te(1.16+bt*.22,.022,4,48),f,0,-.11,0,!0);ot.rotation.x=Math.PI/2}const Ct=[];let Q=null,it=null,J=0,mt=performance.now(),K=0,$=!1;function St(bt,ot,Et,B){const Ot=new Z(ot,.34,Et),Gt=z(G,"button",B,()=>Mt(bt));Gt.className="vMark",Gt.dataset.rune=bt;const Ht=D(new pe(bt<4?.43:.24),bt<4?16768420:f,ot,.52,Et,!0);n(Ht,f,1.5,0,.65),et.set(bt,{pos:Ot,b:Gt,stone:Ht})}for(let bt=0;bt<4;bt++){const ot=bt*Math.PI/2+c.angle,Et=3.4*Math.cos(ot),B=3.4*Math.sin(ot);b(.76,.4,Et,.02,B,4340325),b(.64,.07,Et,.25,B,f),St(c.layout[bt],Et,B,p[c.layout[bt]]);const Ot=D(new Ye(1.65,.04,.085),f,Et*.58,-.085,B*.58,!0);Ot.rotation.y=-ot,Ct[c.layout[bt]]=Ot;for(const Gt of[-.32,.32]){const Ht=D(new Ye(.32,.055,.28),9999799,Et*.58+Gt*Math.cos(ot),-.09,B*.58+Gt*Math.sin(ot));Ht.rotation.y=-ot}}for(let bt=0;bt<3;bt++){const ot=(bt+c.week%4+.5)*Math.PI/2+c.angle;St(bt+4,3.35*Math.cos(ot),3.35*Math.sin(ot),u[8])}St("chest",0,0,"✧");function Mt(bt){$||(h.chest&&bt<4&&J&&(J=0,ct()),it=bt,Q=et.get(bt).pos.clone())}function Tt(){if(!$){if(h.chest&&h.echo<5){J=performance.now()+4e3,ct();return}h.chest||Mt(h.lit===4?"chest":c.order[h.lit])}}function ct(bt=""){const ot=h.chest&&h.echo<5;P.material.color.setHex(ot?5320819:u[7]),E.material.color.setHex(ot?16761087:f),d.background=new Qt(ot?2298946:664647);for(const[B,{b:Ot,stone:Gt}]of et){Ot.hidden=B==="chest"?h.lit!==4||h.chest:B>=4?h.petals.includes(B):h.echo===5,Gt.visible=!Ot.hidden&&B!=="chest";const Ht=typeof B=="number"&&B<4&&!h.chest&&c.order.slice(0,h.lit).includes(B);B<4&&Ct[B].material.color.setHex((ot?c.echo.slice(0,h.echo).includes(B):Ht||h.chest)?16771729:3222614),Ot.classList.toggle("lit",Ht),Ot.disabled=Ht||$}lt.rotation.x=h.chest?-1:0,lt.position.y=h.chest?.93:.61,ht.hidden=h.echo===5,ht.textContent=ot?F("重看星序","Reveal code"):m+" · "+F("引路","Guide"),_t.textContent=u[8]+" "+h.petals.length+"/3 · "+xe(u[2]),_t.disabled=h.petals.length===3;const Et=ot?c.echo:w;I.textContent=h.echo===5?F("秘境通过 · ","Vault cleared · ")+F(u[4],u[5]):ot?F("回声秘境 ","Echo vault ")+h.echo+"/5　"+Et.map((B,Ot)=>J>performance.now()||Ot<h.echo?p[B]:"·").join(" "):h.lit===4?F("✧ 打开中央宝箱","✧ Open the chest"):S[c.pattern]+Et.map(B=>p[B]).join(" "),j.textContent=bt||(ot?F("记住星序后依次点亮，解锁限定外观。","Repeat the code to unlock a look."):h.echo===5?F("在伙伴收藏册换装。","Equip in Collections → Friends."):F("按线索点石碑，收集三枚季节印记。","Tap runes in order. Gather 3 seasonal seals."))}function Pt(bt){const ot=Bn(B=>m_(B,c.week,bt));if(!ot){ct(F("进度已变化，请返回重进或检查存储。","Reopen the island or check storage."));return}h=ot.voyage;let Et="";bt==="chest"?(J=performance.now()+4800,Et="✦ "+F(...ci["beacon"+c.season])+F(" +20 月币 · 记住星序！"," +20 coins · Memorize!")):bt>=4?Et=h.petals.length===3?xe(u[2])+F(" 已入住！ +3 星砂"," joined! +3 dust"):F("季节印记 +1","Seasonal seal +1"):h.echo===5?Et=F("外观已解锁 · 35 月币","Look unlocked · 35 coins"):(h.chest?h.echo:h.lit)===0&&(Et=F("顺序不对，重新开始。","Wrong rune. Start again.")),l(Et?520:760),ct(Et)}function wt(){const bt=innerWidth>innerHeight*1.4,ot=Math.min(innerWidth*(bt?.6:.96),innerHeight-(bt?40:212)),Et=Math.max(7,ot/10.7),B=bt?innerWidth*.32:innerWidth*.5,Ot=bt?innerHeight*.52:(innerHeight-60)*.5;x.left=-B/Et,x.right=(innerWidth-B)/Et,x.top=Ot/Et,x.bottom=-(innerHeight-Ot)/Et,x.updateProjectionMatrix(),x.updateMatrixWorld();for(const{pos:Gt,b:Ht}of et.values()){const At=Gt.clone().project(x);Ht.style.left=(At.x+1)*50+"%",Ht.style.top=(1-At.y)*50+"%"}}wt(),h.chest&&h.echo<5&&(J=performance.now()+4e3),ct(),window.addEventListener("resize",wt);const Lt=new xl,Dt=new Mn(new Z(0,1,0),-.34);return{start(){},move(){},finish(){},tap(bt){Lt.setFromCamera(new kt(bt.clientX/innerWidth*2-1,1-bt.clientY/innerHeight*2),x);const ot=Lt.ray.intersectPlane(Dt,new Z);ot&&Math.hypot(ot.x,ot.z)<5&&(it=null,Q=ot)},frame(bt){const ot=Math.max(0,Math.min(.08,(bt-mt)/1e3));mt=bt,bt>K&&(K=bt+1500,!$&&fs().week!==c.week&&($=!0,J=0,Q=null,ct(F("新岛已开放，请回馆重新出发。","A new island awaits. Exit and re-enter.")),ht.disabled=_t.disabled=!0)),J&&bt>=J&&(J=0,h.echo<5&&ct());const Et=Number(r.has("KeyD"))-Number(r.has("KeyA")),B=Number(r.has("KeyS"))-Number(r.has("KeyW"));if((Et||B)&&(Q=null,R.position.x+=Et*ot*4,R.position.z+=B*ot*4,R.position.clampLength(0,5),R.position.y=.34),Q){const Ot=R.position.distanceTo(Q);R.position.lerp(Q,a||Ot<.04?1:Math.min(1,ot*7/Ot)),R.position.distanceTo(Q)<.04&&(Q=null,it!==null&&Pt(it),it=null)}if(O.position.lerp(R.position.clone().add(new Z(.58,.53+Math.sin(a?0:bt*.003)*.11,.3)),a?1:.13),!a){E.rotation.y+=ot*.03;for(const{stone:Ot}of et.values())Ot.rotation.y+=ot}e.render(d,x)},dispose(){window.removeEventListener("resize",wt),G.remove(),d.traverse(bt=>{var ot,Et;(ot=bt.geometry)==null||ot.dispose(),(Et=bt.material)==null||Et.dispose()})}}}const Ku=[["#48dbff","潮汐来信","海浪","Waves"],["#63f6bc","林间秘语","森林","Forest"],["#c4a1ff","失重漫游","飞翔","Flight"],["#909cff","午夜迷宫","迷路","Getting lost"],["#ff9dbb","旧日放映厅","家人","Family"],["#ffcc72","奇遇手记","沙漠","Desert"],["#ffa7d0","樱雨回廊","樱花","Cherry blossoms"],["#a3eaff","雪灯夜话","雪村","Snow village"],["#64dcff","守灯人的海","灯塔","Lighthouse"],["#ff995f","风的信笺","风车","Windmill"]],so=["tank","clock","spring","summer","fall","winter"],Rs={aegis:["守望星冠","Keeper crown"],plume0:["霜羽","Frost plume"],plume1:["花羽","Bloom plume"],plume2:["海羽","Tide plume"],plume3:["枫羽","Maple plume"],aqua:["潮光羽","Tide wings"],rose:["绯樱冠","Petal crown"],star:["星环斗篷","Orbit mantle"]};function y_(i){!i.id||i.id==="SKY"||Bn(t=>{const e=t.album??(t.album={}),n=e.seen??(e.seen=[]);return n.includes(i.id)?!1:(n.push(i.id),!0)})}function Ha(i,t,e){var h,g;const n=i.album||{},s=Object.keys(e.friends).map(v=>cn(v,e)),r=new Set([...n.seen||[],...Object.keys(i.claims||{}).map(v=>v.split(".")[0]),...s.flatMap(v=>v.memories.map(m=>m.id)),...t.filter(v=>v.adventure).map(v=>v.id)]),o=i.plots[0].flatMap(v=>(v==null?void 0:v.room)||[]).filter(Boolean),a=so.filter(v=>{var m,d,x,y,M;return((m=i.life)==null?void 0:m.stock[v])>0||o.some(E=>E.id===v)||((d=i.keepsakes)==null?void 0:d.includes(v))||((y=(x=i.life)==null?void 0:x.festivals)==null?void 0:y.some(E=>E.startsWith(v)))||v==="clock"&&((M=i.week)==null?void 0:M.paid.includes(6))}),l=t.filter(v=>r.has(v.id)),c=new Set(l.map(v=>v.hue)),u=Ku.filter(([v])=>c.has(v)).length,f=s.reduce((v,m)=>v+m.score,0),p=[["first","点灯人","Lamplighter","探索梦境","Explore dreams",l.length,1],["sea","逐浪者","Wave rider","探索不同主题","Explore themes",u,3,"aqua"],["week","月湾居民","Bay resident","领取七日成长奖励","Claim journey rewards",((h=i.week)==null?void 0:h.paid.length)||0,7,"orrery"],["friends","知心旅伴","Kindred soul","累计伙伴好感","Earn hearts",f,15,"rose"],["tales","藏星人","Star keeper","解锁小岛奇遇","Discover island tales",i.events.length,3,"tree"],["rare","寻宝家","Treasure hunter","集齐不同珍藏","Collect rare items",a.length,3,"star"],["worlds","梦境绘图师","Dream cartographer","探索不同主题","Explore themes",u,10],["evolve","星契导师","Spirit mentor","进化伙伴","Evolve spirits",s.filter(v=>v.form).length,3],["library","百梦馆长","Grand archivist","探索不同梦瓶","Explore bottles",l.length,100],["master","星灵守护者","Spirit guardian","培养大师伙伴","Master spirits",s.filter(v=>v.master).length,3],["seasons","四季拾光者","Season collector","集齐四季灯","Collect seasonal lamps",a.filter(v=>so.indexOf(v)>1).length,4],["month","守夜人","Night watch","累计签到","Check in",((g=i.week)==null?void 0:g.count)||0,30]];return{a:n,friends:s,visited:r,found:a,tasks:p,n:u}}function b_(i,t,e,n){const s=Ha(i,t,e).tasks.find(a=>a[0]===n);if(!s||s[5]<s[6])return!1;const r=i.album??(i.album={}),o=r.paid??(r.paid=[]);return o.includes(n)?!1:(o.push(n),r.title=n,ci[s[7]]&&(On(i,Date.now()),nn(i,s[7],1)),!0)}function E_(i,t,e){const n=(a,l,c,u)=>{const f=document.createElement(l);return f.textContent=c,u&&(f.onclick=u),a.append(f),f},s=n(i,"button","",o);s.id="albumOpen";function r(){try{const{a,tasks:l}=Ha(En(),t,is()),c=l.find(f=>f[0]===a.title),u=l.filter(f=>{var p;return f[5]>=f[6]&&!((p=a.paid)!=null&&p.includes(f[0]))}).length;s.textContent=(c?"✧ "+F(c[1],c[2])+" · ":"")+F("成就与图鉴","Collections")+(u?"  ✦ "+u:"")}catch{s.hidden=!0}}r();function o(){const a=n(document.body,"dialog","");a.id="album",a.ariaLabel=F("成就与图鉴","Collections");const l=n(a,"div","");l.className="albumTop";const c=n(l,"strong","");n(l,"button","×",()=>a.close()).ariaLabel=F("关闭","Close");const u=n(a,"div","");u.className="albumTabs";const f=n(a,"small","");f.setAttribute("role","status");const p=n(a,"div","");p.className="albumGrid";let h=0;const g=[F("成就","Awards"),F("梦境","Dreams"),F("伙伴","Friends"),F("珍藏","Rare")].map((m,d)=>n(u,"button",m,()=>{h=d,v(),p.scrollTop=0}));function v(m=""){var R,q,G,z;const d=p.scrollTop,x=is(),y=En(),{tasks:M,visited:E,found:S,friends:_,a:w,n:D}=Ha(y,t,x),b=w.paid||[],P=(U,W)=>{const I=n(p,"div","");return n(I,"strong",U),n(I,"small",W),I};function O(U,W){const I=Bn(U);r(),v(I?W:F("未保存，请重试","Could not save. Try again."))}if(g.forEach((U,W)=>U.setAttribute("aria-pressed",String(h===W))),p.replaceChildren(),c.textContent=[F("终身成就","Lifetime awards")+" · "+b.length+"/"+M.length,F("梦境图鉴","Dream atlas")+" · "+D+"/10",F("伙伴收藏册","Companions")+" · "+_.length,F("珍藏","Rare finds")+" · "+(S.length+(((R=y.beacons)==null?void 0:R.length)||0)+(((q=w.plumes)==null?void 0:q.length)||0)+(((G=y.visitors)==null?void 0:G.length)||0))+"/18"][h],f.textContent=m||[F("领奖后自动佩戴称号，可随时更换。","Claim a title to wear it. Switch anytime."),F("进入梦瓶点亮主题，试飞不计入。","Visit a personal dream to light its theme."),F("在梦里交谈结识伙伴。外观会随伙伴登岛、入梦。","Meet friends in dreams. Looks travel with them."),F("已获得的物品放置或出售后仍会留在图鉴。","Placed or sold items stay in your collection.")][h],h===0){const U=W=>b.includes(W[0])?2:W[5]>=W[6]?0:1;for(const[W,I,j,pt,ht,_t,et,lt]of M.sort((Ct,Q)=>U(Ct)-U(Q))){const Ct=Rs[lt]?F("外观 · ","Look · ")+F(...Rs[lt]):lt?F("家具 · ","Decor · ")+F(...ci[lt]):"",Q=P("✧ "+F(I,j),F(pt,ht)+"  "+Math.min(_t,et)+"/"+et),it=n(Q,"progress","");it.max=et,it.value=_t,Ct&&n(Q,"small",Ct);const J=b.includes(W);if(J||_t>=et){const mt=n(Q,"button",w.title===W?F("佩戴中","Wearing"):J?F("佩戴","Wear"):F("领取","Claim"),()=>O(K=>{var $;return J?($=K.album)!=null&&$.paid.includes(W)?(K.album.title=W,!0):!1:b_(K,t,x,W)},F("已佩戴 · ","Wearing · ")+F(I,j)+(lt&&!J?Rs[lt]?F(" · 在伙伴页换装"," · Dress up in Friends"):F(" · 进屋摆放家具"," · Place inside a house"):"")));mt.disabled=w.title===W,mt.dataset.award=W}}}else if(h===1){const U=new Map;t.forEach((W,I)=>{U.has(W.hue)||U.set(W.hue,[]),U.get(W.hue).push(I)});for(const[W,I,j,pt]of Ku){const ht=U.get(W)||[],_t=ht.filter(lt=>E.has(t[lt].id)).length,et=P((_t?"✦ ":"◇ ")+xe(I),ht.length?F("已探索 ","Visited ")+_t+"/"+ht.length:F("线索 · ","Hint · ")+F(j,pt));if(et.style.borderLeftColor=W,ht.length){let lt=ht.find(it=>!E.has(t[it].id))??ht[0];const Ct=()=>E.has(t[lt].id)?F("重温","Replay"):F("探索","Explore");if(ht.length>1){const it=n(et,"select","");it.ariaLabel=xe(I);for(const J of ht){const mt=t[J];n(it,"option",(E.has(mt.id)?"✦ ":"◇ ")+mt.date+" · "+mt.symbols).value=J}it.value=lt,it.onchange=()=>{lt=Number(it.value),Q.textContent=Ct()}}else n(et,"small",t[lt].date+" · "+t[lt].symbols);const Q=n(et,"button",Ct(),()=>{a.close(),e(lt)})}}}else if(h===2){const U=M.filter(W=>b.includes(W[0])&&Rs[W[7]]).map(W=>W[7]);w.aegis&&U.push("aegis"),U.push(...(w.plumes||[]).map(W=>"plume"+W));for(const W of _){const I=P(xe(W.id)+(Qs(x).includes(W.id)?F(" · 在队"," · Team"):""),"♥ "+W.score+" · "+W.memories.length+F(" 场梦"," dreams")+" · "+xe(W.nature));if(n(I,"small",W.form?xe(W.form.name):W.unlocked?F("已结契","Bonded"):F("2 场梦和 5 ♥ 后可组队","Team up at 2 dreams and 5 ♥")),U.length)for(const j of["",...U]){const pt=n(I,"button",j?F(...Rs[j]):F("原貌","Original"),()=>O(ht=>{var et;const _t=(et=ht.album).skins??(et.skins={});return _t[W.id]=j,!0},F("换装成功，下次见面生效","Equipped for your next meeting")));pt.disabled=(((z=w.skins)==null?void 0:z[W.id])||"")===j,pt.dataset.skin=j}}for(const W of["白狐狸","白鹿","猫头鹰","鲸鱼","兔子"])x.friends[W]||P("◇ "+xe(W),F("试着梦见它，再和它说说话。","Dream of this friend and say hello."))}else{w.lore&&P(F("✦ 守护者的誓言","✦ The keeper’s oath"),F("第一只迷路的伙伴把钥匙藏在岔路尽头，自己留下来为后来者点灯。","The first lost companion hid the key in a dead end and stayed to light the way.")),co.forEach((U,W)=>{var ht,_t,et;const I=[(ht=y.visitors)==null?void 0:ht.includes(U[2]),(_t=y.beacons)==null?void 0:_t.includes(W),(et=w.plumes)==null?void 0:et.includes(W)],j=[xe(U[2]),F(...ci["beacon"+W]),F(U[4],U[5])],pt=P(U[8]+" "+F(U[0],U[1])+" · "+I.filter(Boolean).length+"/3",F("每周探险 · 印记 / 宝箱 / 秘境","Weekly · Seals / Chest / Vault"));j.forEach((lt,Ct)=>n(pt,"small",(I[Ct]?"✦ ":"◇ ")+lt))});for(const U of so)P((S.includes(U)?"✦ ":"◇ ")+dn(U),S.includes(U)?F("已收藏","Collected"):so.indexOf(U)<2?F("在小岛「生活」制作","Craft in Island Life"):F("在对应季节的活动中兑换","Redeem at the seasonal festival"))}p.scrollTop=d}v(),a.onclose=()=>a.remove(),a.showModal()}return r}const Va=[{wood:2},{dew:2},{dust:2},{wood:3,dew:2},{fish:2},{ore:3},{coin:30}],Zu=[{coin:8},{wood:3},{dust:3},{dew:4},{coin:15},{wood:4,dust:2},{clock:1,coin:50}],Nn=[["窗边的信","Window Letter","用建房礼包建一间小屋，再邀我入住吧。","Build a lodge with your kit and invite me in.","home"],["瓶中寻星","Starlight","点梦瓶进入自己的梦，跟着光收集一枚碎片。没有梦瓶就先记梦吧。","Enter your own bottle and follow the light to a fragment. Write a dream first if needed.","dream"],["月湾采集","Gather","在「生活」钓鱼或采矿，成功两次就好。","Catch fish or mine twice in Life.","gather"],["新岸线","New shores","攒齐 4 星木、2 月露、2 星砂，和我扩建小岛。","Gather 4 wood, 2 dew and 2 dust to grow our island.","expand"],["花间访客","Garden Visitor","种花浇水，花开后别急着收，留在岛上等我带来萤火虫。","Water a flower. Leave it in bloom and stay on the island until I visit.","plant"],["小小心愿","Make a wish","去「生活」看看伙伴的心愿，送出一份礼物。","Visit Wishes in Life and give a friend a gift.","wish"],["月湾合奏","Moon Bay Duet","在两场梦中与另一位伙伴攒够 5 ♥。放一件装饰，留在岛上等两位居民相聚。","Earn 5 ♥ with another friend across two dreams. Place decor and stay for two residents to meet.","decor"]];function Gs(i,t=Date.now()){var l;const e=i.week||{count:0,paid:[]},n=[0,1,2].map(c=>i.events.some(u=>u.which===c)),s=i.gathers||0,r=[n[0],Object.keys(i.claims||{}).some(c=>c.includes(".piece")),s>=2,!!i.level,n[1],Object.values(((l=i.life)==null?void 0:l.thanks)||{}).some(Boolean),n[2]],o=r.map((c,u)=>u<e.count&&c&&!e.paid.includes(u)),a=Ci(t).serial;return{w:e,today:a,can:e.last==null||a>e.last,done:r,ready:o,n:s}}function w_(i,t,e=Date.now()){const{w:n,today:s,can:r,ready:o}=Gs(i,e);let a;if(t===-1){if(!r)return;a=Va[n.count%7],n.count++,n.last=s}else{if(!Number.isInteger(t)||!o[t])return;n.paid.push(t),a=Zu[t]}i.week=n,On(i,e);for(const[l,c]of Object.entries(a))nn(i,l,c);return a}const Ur=i=>Object.entries(i).map(([t,e])=>dn(t)+" ×"+e).join(" · ");function Ju(i,t){return!i.starter&&[0,4,5,6].includes(t)?F("先领一位伙伴，带它登岛吧。","Adopt a companion and visit the island together."):F(Nn[t][2],Nn[t][3])}function T_(i){var a;if(!((a=i.starter)!=null&&a.paid))return"";const{w:t,ready:e,can:n,done:s}=Gs(i),r=Nn.findIndex((l,c)=>c<t.count&&!s[c]),o=e.some(Boolean)?F("礼物准备好啦，点领奖吧！","Your gift is ready. Tap Claim!"):r>=0?Ju(i,r):n?F("今天的签到礼物还在等你！","Your check-in gift is waiting!"):"";return o?xe(i.starter.name)+" · "+o:""}function $u(i,t,e=()=>{}){const n=document.createElement("button");n.className="weekBtn",i.prepend(n);function s(r){var a;const o=Gs(r);if(n.textContent=o.can?F("✦ 签到","✦ Check in"):o.ready.some(Boolean)?F("✦ 领奖","✦ Claim"):F("七日成长","Journey"),i.tagName==="SECTION"&&((a=r.starter)!=null&&a.name)){const l=Nn.findIndex((c,u)=>u<o.w.count&&!o.done[u]);n.textContent=xe(r.starter.name)+" · "+(!o.can&&!o.ready.some(Boolean)&&l>=0?F(Nn[l][0],Nn[l][1])+" ›":n.textContent)}}try{s(En())}catch{n.hidden=!0}return n.onclick=()=>{const r=document.createElement("dialog");r.id="weekBook",r.setAttribute("aria-label",F("七日成长","Seven-day journey")),document.body.append(r);const o=setInterval(()=>{var c;r.open&&Gs(En()).can&&((c=r.querySelector("#dailyCheck"))!=null&&c.disabled)&&l()},3e4);r.onclose=()=>{clearInterval(o),r.remove()};const a=(c,u,f,p)=>{const h=document.createElement(u);return h.textContent=f,c.append(h),p&&(h.onclick=p),h};function l(c=""){var _,w;const u=En(),{w:f,can:p,done:h,ready:g,n:v}=Gs(u);s(u),r.replaceChildren(),r.scrollTop=0;const m=a(r,"header","");a(m,"strong",F("七日成长","Seven-day journey")+" · "+Math.min(7,f.count)+"/7"),a(m,"button","×",()=>r.close()).ariaLabel=F("关闭","Close"),a(r,"small",c||F("每天签到解锁一项，漏签不重置。每签到七次循环发奖。","Check in to unlock a step. Missed days won’t reset progress. Gifts repeat every 7 visits.")).setAttribute("role","status");function x(D){let b;const P=Bn(O=>!!(b=w_(O,D)));P&&e(P),l(P?"✦ +"+Ur(b):P===!1?F("存储空间不足","Check storage"):F("进度已更新","Progress updated"))}const y=a(r,"button",p?F("今日签到 · ","Check in · ")+Ur(Va[f.count%7]):F("✓ 已签到 · 明日 ","✓ Checked in · Next ")+Ur(Va[f.count%7]),()=>x(-1));y.disabled=!p,y.id="dailyCheck";const M=g.indexOf(!0)>=0?g.indexOf(!0):Nn.findIndex((D,b)=>!f.paid.includes(b)&&!h[b]&&b<f.count),E=((_=u.starter)==null?void 0:_.name)||Object.keys(((w=u.life)==null?void 0:w.jobs)||{})[0],S=a(r,"p",(E?xe(E):F("守梦人","Dream keeper"))+" · "+(M<0?f.paid.length===7?F("七段旅程都完成了！明天再一起看海吧。","All seven complete! Meet me by the sea tomorrow."):F("明天再来找我吧。","See you tomorrow."):g[M]?F("做到了！快收下礼物吧。","You did it! Claim your gift."):Ju(u,M)));p&&M<0&&f.count<7&&(S.textContent=(E?xe(E):F("守梦人","Dream keeper"))+" · "+F("签到后和我一起出发吧！","Check in and join me!")),Nn.forEach(([D,b,,,P],O)=>{const R=a(r,"div",""),q=a(R,"div",O+1+" · "+F(D,b)+(O===2?" "+Math.min(v,2)+"/2":""));a(q,"small",Ur(Zu[O]));const G=f.paid.includes(O),z=O>=f.count,U=a(R,"button",G?"✓":z?F("未解锁","Locked"):g[O]?F("领取","Claim"):F("前往","Go"),()=>{if(g[O])return x(O);r.close(),t(P,F(Nn[O][2],Nn[O][3]))});U.disabled=G||z,U.dataset.day=O+1,O===M&&(R.className="current")})}l(),r.showModal()},s}const Qu=["白狐狸","白鹿","猫头鹰"];function Hc(){var i;try{return(i=En().starter)==null?void 0:i.name}catch{return null}}function A_(i,t){return i.starter||!Qu.includes(t)?!1:(i.starter={name:t},i.bag[1]+=2,!0)}function qr(i){return!i.starter||i.starter.paid?-1:i.events.some(t=>t.which===0)?2:i.plots[0].some(Boolean)?1:0}function R_(i,t){return qr(i)!==t?!1:t===0?(i.starter.kitUsed||(Ps.cottage[3].forEach((e,n)=>i.bag[n]+=e),i.starter.kitUsed=!0),Ko(i,0,0,"cottage")):t===1?Kc(i,0,[i.starter.name]):t!==2?!1:(i.starter.paid=!0,On(i,Date.now()).stock.coin+=20,i.bag[2]+=3,!0)}function C_(i,t){var e;return[(e=t.starter)!=null&&e.kitUsed?F("重新放置松果屋","Restore lodge"):F("✦ 1/3  用礼包建松果屋","✦ 1/3  Build free lodge"),F("✦ 2/3  邀伙伴入住，找彩蛋","✦ 2/3  Welcome your friend"),F("✦ 3/3  拆信领 20 月币和 3 星砂","✦ 3/3  Read letter · +20 coins +3 dust")][i]}const Vc="bublaxy:museum-tour:v1";function P_(i,t,e){const n=document.createElement("div");n.id="tourBar";const s=document.createElement("button");s.id="tourOpen",s.textContent=F("✧ 导览","✧ Guide");const r=document.createElement("div");r.id="tourCard",r.hidden=!0,r.innerHTML='<strong></strong><p aria-live="polite"></p><div><button id="tourSkip"></button><button id="tourGo"></button><button id="tourNext"></button></div>',n.append(t,s,r),i.append(n);const o=[[F("瓶中的梦","Dreams in bottles"),e?F("拖动环顾，轻点发光的梦瓶走近它，再点一次重温梦境。","Drag to look around. Tap a glowing bottle to approach, then tap again to enter."):F("记下一场梦，它就会变成发光的梦瓶。点梦瓶可以回到梦里。","Write a dream to light your first bottle. Tap it to return to that world."),e?F("找梦瓶","Find bottle"):F("记梦","Write"),()=>i.querySelector("#focusDream").click()],[F("伙伴家园 · 梦境小岛","Companion island"),F("从「伙伴家园」登岛，在「生活」里钓鱼、做饭。在两场梦里结识同一位伙伴，攒够 5 ♥ 就能邀它入住。","Open Spirit haven to visit your island. Tap Life to fish or cook. Meet a friend in two dreams and earn 5 ♥ to have them move in."),F("去小岛","Visit"),()=>t.click()],[F("隐藏彩蛋 · 窗边的信","Secret · Window Letter"),F("在岛上建一间小屋，等伙伴回来休息。打开「奇遇」还能找到另外两条线索。","Build a cottage and wait for a resident to rest. Open Tales for two more clues."),F("看奇遇","Tales"),()=>{var M;t.click(),(M=i.querySelector('[data-action="tab3"]'))==null||M.click()}]],a=is(),l=Qu.filter(M=>!cn(M,a).unlocked),c=document.createElement("div");c.id="starterChoices",r.querySelector("p").after(c);let u=l[0];function f(M){u=M,Array.from(c.children).forEach((E,S)=>E.setAttribute("aria-pressed",String(l[S]===M)))}for(const M of l){const E=document.createElement("button");E.textContent=xe(M),E.onclick=()=>f(M),c.append(E)}f(u);const p=()=>u&&!Hc();function h(){s.textContent=p()&&r.hidden?F("✦ 领伙伴","✦ Adopt"):F("✧ 导览","✧ Guide")}h();let g=0;const v=r.querySelector("#tourSkip"),m=r.querySelector("#tourNext"),d=r.querySelector("#tourGo");function x(){if(!r.hidden){r.hidden=!0,h(),s.setAttribute("aria-expanded","false");try{localStorage.setItem(Vc,"1")}catch{}}}function y(M){g=M;const[E,S,_]=o[M];r.hidden=!1,h(),s.setAttribute("aria-expanded","true"),r.querySelector("strong").textContent="✦ "+(M+1)+" / 3　"+E,r.querySelector("p").textContent=S,v.textContent=M?F("上一步","Back"):F("跳过","Skip"),d.textContent=_,m.textContent=M===2?F("完成","Done"):F("下一步","Next"),c.hidden=!!M||!p(),c.hidden||(r.querySelector("strong").textContent=F("✦ 选择你的第一位伙伴","✦ Choose a companion"),r.querySelector("p").textContent=F("限选一只，陪你登岛。赠松果屋礼包和 2 月露。","Pick one for your island. Includes a free lodge kit and 2 dew."),d.textContent=F("领取并登岛","Adopt & visit")),r.scrollTop=0}return s.onclick=()=>r.hidden?y(0):x(),v.onclick=()=>g?y(g-1):x(),m.onclick=()=>g===2?x():y(g+1),d.onclick=()=>{if(!c.hidden){if(!Bn(S=>A_(S,u))&&!Hc()){r.querySelector("p").textContent=F("无法保存，请检查浏览器存储空间。","Check storage and try again.");return}x(),t.click();return}const M=o[g][3];x(),M()},{close:x,invite(){return p()?(y(0),!0):!1},start(){try{if(localStorage.getItem(Vc))return}catch{}y(0)}}}const Fr=i=>Object.entries(i).map(([t,e])=>dn(t)+" ×"+e).join(" · "),Wc=i=>i==="fish"?F("渔夫","Fisher"):i==="ore"?F("矿工","Miner"):F("伐木工","Woodcutter"),L_=[["采集","Gather"],["厨房","Cook"],["制作","Craft"],["商店","Shop"],["心愿","Wishes"],["日历","Events"]],D_={fish:["钓到鱼","Catch a fish"],ore:["开采星矿","Mine ore"],cook:["烹饪一次","Cook a meal"],craft:["制作家具","Craft furniture"],sell:["卖出物品","Sell an item"]};function I_({ui:i,garden:t,world:e,names:n,ping:s,reset:r,still:o,note:a}){const l=document.createElement("dialog");l.id="islandLife",document.body.append(l);function c(Q,it,J,mt){const K=document.createElement(it);return mt&&(K.className=mt),K.textContent=J,Q.append(K),K}function u(Q,it,J,mt,K=!1){const $=c(Q,"button",J);return $.dataset.life=it,$.disabled=K,$.onclick=mt,$}const f=u(i.querySelector("#islandTools"),"open",F("生活","Life"),()=>q(0)),p=c(l,"div","","lifeHead");c(p,"strong",F("月湾 · 岛上生活","Moon Bay · Island Life")),u(p,"close","×",()=>l.close()).ariaLabel=F("关闭","Close");const h=c(l,"div","","wallet"),g=c(l,"nav",""),v=L_.map((Q,it)=>u(g,"tab"+it,F(...Q),()=>q(it))),m=c(l,"div","","lifeContent"),d=c(l,"div","","lifeStatus");d.setAttribute("role","status");let x,y=0,M,E,S="",_=0,w,D=0;const b=performance.now(),P=F("保存失败，请检查浏览器存储空间","Check browser storage to save"),O=Q=>Ri(x,Q);function R(Q){let it=[];const J=Bn(mt=>(it=d_(mt,n,Q),!0));if(!J){f.disabled=!0,a.textContent=P;return}x=J,w=x.life.day,E=w.serial,_=Math.min(...n.map(mt=>x.life.jobs[mt].since+9e4)),it.length&&(S=it.map(mt=>xe(mt.who)+" +"+Fr({[mt.id]:mt.n})).join(" · "),l.open||(a.textContent=S))}R(Date.now());function q(Q){x&&(r(),clearTimeout(M),y=Q,l.open||(R(Date.now()),l.showModal()),j(),d.textContent=S||F("所有物品自动保存在此浏览器","Items are saved in this browser."),S="",m.scrollTop=0)}l.onclose=()=>{var Q;clearTimeout(M),x&&((Q=t.refresh)==null||Q.call(t,En())),r()};function G(Q,it){clearTimeout(M);let J;const mt=Bn($=>(J=p_($,Q,it,n),!!J));if(!mt){d.textContent=mt===!1?P:F("材料不足或奖励已领取","Missing supplies or already claimed");return}x=mt,w=x.life.day,E=w.serial,s(830);const K=m.scrollTop;j(),m.scrollTop=K,d.textContent=Q==="eat"?F("下一轮采集加成 ×","Extra yield for ")+x.life.boost+F(" 次"," gathers"):(Q==="wish"?xe(it)+F("很开心！ "," is delighted! "):"")+"✦ +"+Fr(J)}const z=Q=>c(m,"p",Q);function U(Q,it){const J=c(m,"div","","lifeRow"),mt=c(J,"div","");return c(mt,"strong",Q),c(mt,"small",it),J}function W(){const Q=c(m,"div","","activityScene");Q.innerHTML='<svg viewBox="0 0 340 124" aria-hidden="true"><circle cx="84" cy="38" r="21" fill="#ffe6b5"/><path d="M0 75L54 42L104 72L193 19L248 59L309 25L340 57V124H0Z" fill="#475982"/><path d="M0 71Q93 59 195 71T340 74V124H0Z" fill="#206888"/><path d="M0 101L39 68L71 65L130 87L76 89L66 124H0Z" fill="#3e928e"/><path d="M204 124L260 46L280 72L310 48L340 91V124Z" fill="#332d5a"/><path d="M258 95L247 67L254 56L269 83L281 61L287 81L273 98Z" fill="#8fe7fa"/><path d="M88 83H159M114 84V100M146 84V98" stroke="#e5a76d" stroke-width="6"/><path d="M35 110H55M126 117H185M175 90H213M66 78H98" stroke="#9ee9eb" stroke-width="2"/><g class="bobber"><path d="M128 78L171 44L189 96" fill="none" stroke="#ffdaa1" stroke-width="2"/><circle cx="189" cy="96" r="5" fill="#ff9868"/></g></svg>';const it=c(m,"div","","lifeActions"),J=u(it,"fish",F("抛竿","Cast line"),()=>{mt.disabled=!0,J.disabled=!0,Q.classList.add("cast"),d.textContent=F("等待浮漂下沉…","Wait for the float to dip…"),M=setTimeout(()=>{s(670),J.disabled=!1,Q.classList.add("bite"),J.textContent=F("收竿！","Reel in!"),d.textContent=F("上钩了，快收竿！","A bite! Reel it in."),J.onclick=()=>G("catch","fish"),M=setTimeout(()=>{j(),d.textContent=F("鱼游走了，再试一次吧","It got away. Try again.")},o?12e3:4600)},900+Math.random()*1500)}),mt=u(it,"mine",F("采矿","Mine"),()=>{it.replaceChildren(),Q.remove();const K=c(m,"div","","oreGrid");m.prepend(K);let $=0,St=-1;function Mt(){let Tt=(St+1+Math.floor(Math.random()*8))%9;St<0&&(Tt=Math.floor(Math.random()*9)),St=Tt,K.replaceChildren(),d.textContent=F("点击发光的晶簇","Tap the glowing crystal")+" · "+$+"/3";for(let ct=0;ct<9;ct++){const Pt=u(K,ct===Tt?"vein":"rock",ct===Tt?"✦":"◆",()=>{if(ct!==Tt){d.textContent=F("这是岩石，找亮起的星星","Look for the bright star.");return}s(430+$*118),++$===3?G("catch","ore"):Mt()});Pt.ariaLabel=ct===Tt?F("晶簇","Crystal"):F("岩石","Rock")}}Mt()});z(F("钓鱼等浮漂下沉再收竿。采矿连续点亮三颗星。","Reel in when the float dips. Strike three glowing crystals to mine.")),n.length&&z(n.map(K=>xe(K)+" · "+Wc(ks(K,E))).join(" / ")),x.life.boost&&z(F("料理加成剩余 ","Meal bonus left: ")+x.life.boost)}function I(){h.replaceChildren();for(const Q of["coin","fish","ore","wood","dew","dust"])c(h,"span",dn(Q)+" "+O(Q))}function j(){if(clearTimeout(M),m.replaceChildren(),I(),v.forEach((Q,it)=>Q.setAttribute("aria-pressed",String(it===y))),y===0)return W();if(y===1||y===2){z(y===1?F("吃下料理可让每次采集多得一份，效果不能叠加。","Eat for +1 per gather. Finish one meal bonus before the next."):F("进屋选择空位摆放。收起时家具会退回背包。","Choose an empty spot inside a home. Removed pieces return to your bag."));for(const[Q,it]of Object.entries(za)){if(y===1!==["stew","grill"].includes(Q))continue;const J=U(dn(Q)+" ×"+O(Q),Fr(it));u(J,Q,F("制作","Make"),()=>G("make",Q),!ka(x,it)),y===1&&u(J,"eat"+Q,F("吃","Eat")+" ×"+(Q==="stew"?3:5),()=>G("eat",Q),!O(Q)||!!x.life.boost)}if(y===1&&x.life.boost&&z(F("加成剩余 ","Boost left: ")+x.life.boost),y===2)for(const[Q]of Object.entries(Jn))!Jn[Q][2]&&!Jn[Q][3]&&Q!=="coin"&&O(Q)&&z(dn(Q)+" ×"+O(Q))}else if(y===3){z(F("价格单位为月币，每次交易一件。","Prices in coins. Trade one item at a time."));for(const[Q,[,,it,J]]of Object.entries(Jn)){if(!J)continue;const mt=U(dn(Q)+" ×"+O(Q),"");it&&u(mt,"buy"+Q,F("买 ","Buy ")+it,()=>G("buy",Q),O("coin")<it),u(mt,"sell"+Q,F("卖 ","Sell ")+J,()=>G("sell",Q),!O(Q))}}else if(y===4){n.length?z(F("每 90 秒工作一次，离线最多积累 6 轮。渔夫和矿工帮你额外采集一份。每实现 3 个心愿，产量 +1，最高 3。","Residents work every 90 s, up to 6 rounds away. Fishers and miners add one to matching gathers. Each 3 wishes raise work yield by one, up to 3.")):z(F("与同一伙伴相遇两场梦并达到 5 ♥，即可入住。","Reach 5 ♥ with a friend in two dreams to welcome them home."));for(const Q of n){const it=Yu(Q,E),J=w.wishes.includes(Q),mt=U(xe(Q)+" · "+Wc(ks(Q,E))+"　♡ "+(x.life.thanks[Q]||0),J?F("谢谢你的礼物！","Thanks for the gift!"):F("今天我想要","Today I’d love ")+dn(it)+" ×1");u(mt,"wish-"+Q,J?"✓":F("赠送","Give"),()=>G("wish",Q),J||!O(it))}}else{const{tasks:Q,season:it,festival:J}=Ci(Date.now()),[mt,K,$,St]=it,Mt=x.life.festivals.includes(J),Tt=U("✧ "+F(K,$),Fr(St)+" → "+dn(mt)+" +15 "+dn("coin"));u(Tt,"festival",Mt?"✓":F("兑换","Redeem"),()=>G("season",J),Mt||!ka(x,St)),z(F("每年 3、6、9、12 月换季，限定灯可在室内摆放。每日任务于本地午夜刷新。","Seasons change in March, June, September and December. Place the special lamp indoors. Daily tasks reset at local midnight."));for(const ct of Q){const Pt=w.claimed.includes(ct),wt=U(F(...D_[ct]),"+6 "+dn("coin")+" · +1 "+dn("wood"));u(wt,"claim"+ct,Pt?"✓":F("领取","Claim"),()=>G("daily",ct),Pt||!w.progress[ct])}}}const pt=new be;e.add(pt);const ht=new be,_t=new be;pt.add(ht,_t);function et(Q,it,J,mt,K,$,St=!1){const Mt=new oe(it,St?new we({color:J}):new je({color:J}));return Mt.position.set(mt,K,$),Q.add(Mt),Mt}for(let Q=0;Q<6;Q++)et(ht,new Ye(1,.12,.3),Q%2?12028526:8477012,0,.04,Q*.32-.4);for(const Q of[-.41,.41])et(ht,new Pe(.06,.07,1.4,8),8409159,Q,.06,.92),et(ht,new Oe(.105,9,7),16768904,Q,.78,.92,!0);for(let Q=0;Q<7;Q++){const it=Q*2.39,J=et(_t,new pe(.22+Q*.024),Q%2?7859967:6576263,.41*Math.cos(it),.31,.4*Math.sin(it),Q%2);J.scale.y=1.7,J.rotation.z=Math.cos(it)*.34}function lt(){var J,mt;const Q=Date.now();if(x&&!f.disabled&&Q>=D&&(D=Q+1e3,Q>=_||Ci(Q).serial!==E)&&!((J=t.drag)!=null&&J.active)){const K=E;R(Q),l.open&&K!==E?q(y):l.open?(I(),y!==0&&j(),d.textContent=S):x&&((mt=t.refresh)==null||mt.call(t,x))}pt.visible=t.inside<0;const it=t.radius;ht.position.set(-it*.69,0,it*.67),ht.rotation.y=-.78,_t.position.set(it*.78,0,it*.56)}function Ct(Q,it){if(!x||t.inside>=0||Math.floor((it-b)/1e3)%18<13)return;const J=ks(Q,E),mt=J==="fish"?ht.position:_t.position;return J==="wood"?[0,1,-t.radius*.84]:[mt.x*.9,1.18,mt.z*.9]}return{tap(Q){if(!pt.visible||f.disabled)return!1;const it=Q.intersectObjects(pt.children,!0)[0];return it?(q(0),l.querySelector(it.object.parent===ht?"[data-life=fish]":"[data-life=mine]").click(),!0):!1},get active(){return l.open},show:q,update:lt,target:Ct,dispose(){clearTimeout(M),l.onclose=null,l.remove()}}}function N_({world:i,cam:t,ui:e,room:n,keys:s,joy:r,reset:o,garden:a,sun:l,stars:c,still:u,terrain:f,rim:p,woods:h,moon:g,make:v,note:m}){const d=document.createElement("div");d.id="islandTools",e.querySelector("output").after(d);const x=["walk","sky","weather"].map($=>{const St=document.createElement("button");return St.dataset.action=$,d.append(St),St}),[y,M,E]=x;M.title=F("切换时段，↻ 表示自动","Change time · ↻ means automatic"),E.title=F("切换天气，↻ 表示自动","Change weather · ↻ means automatic"),y.disabled=!a.walk;const S=new Z(0,1.37,3.55),_=new Z,w=new Z(0,1,0);let D=0,b=-.15,P=performance.now(),O=-1,R=-1,q="",G=0,z=0;const U=()=>Math.floor(Date.now()/6e4)%4,W=[F("晨曦","Dawn"),F("白昼","Day"),F("黄昏","Dusk"),F("夜晚","Night")],I=[15645074,8441582,10971810,1381440].map($=>new Qt($)),j=[F("晴","Clear"),F("雨","Rain"),F("雪","Snow")],pt=v(new ls(36,64),2251143,0,-.56,0);pt.rotation.x=-Math.PI/2;const ht=[];for(let $=0;$<4;$++){const St=v(new hl(1,1.008,96),8781814,0,-.535,0,!0);St.rotation.x=-Math.PI/2,St.material.transparent=!0,ht.push(St)}const _t=new Float32Array(540);for(let $=0;$<_t.length;$++)_t[$]=Math.random()*18-9;const et=new Le;et.setAttribute("position",new Tn(_t,3));const lt=new bu(et,new al({color:15137279,size:.056,transparent:!0,opacity:.78}));i.add(lt);const Ct=new Ks(new Oe(1,10,7),new we({color:16772572,transparent:!0,opacity:.52,depthWrite:!1}),48),Q=new me;for(let $=0;$<48;$++){const St=Math.floor($/4),Mt=St*2.4,Tt=15+St%3*2,ct=$%4;Ct.setMatrixAt($,Q.makeScale(1.9,.36+ct%3*.32,1.1).setPosition(Math.sin(Mt)*Tt+ct*.97,2+St%5*.82,Math.cos(Mt)*Tt))}const it=new Ks(new hi(1,1),new we({color:11335167,transparent:!0,opacity:.49}),380);for(let $=0;$<380;$++){const St=4.55+$*17%83/5;it.setMatrixAt($,Q.makeRotationX(-Math.PI/2).scale(new Z(.08+$%8*.08,.028,1)).setPosition(Math.sin($*2.4)*St,-.51,Math.cos($*2.4)*St))}i.add(Ct,it);const J=[pt,...ht,lt,Ct,it],mt=i.children.find($=>$.isHemisphereLight);y.onclick=()=>{o(),a.walk(),a.walking&&(D=0,b=-.12,S.set(0,1.35,a.radius-.41),a.blocked(S.x,S.z)&&S.set(0,1.35,0)),m.textContent=a.walking?F("摇杆或 WASD 移动 · 拖动环顾 · 点房屋进入","Stick or WASD to move · Drag to look · Tap a home"):F("直接拖动物件 · 点选旋转","Drag items to move · Tap to rotate")},M.onclick=()=>{O=O===-1?(G+1)%4:O===U()?-1:(O+1)%4},E.onclick=()=>{R=R===-1?(z+1)%3:R===Math.floor(Date.now()/9e4)%3?-1:(R+1)%3};function K($){const St=Math.min(.08,($-P)/1e3);P=$;const Mt=a.inside>=0,Tt=a.walking;G=O<0?U():O,z=R<0?Math.floor(Date.now()/9e4)%3:R;const ct=[Mt,Tt,G,z,O,R,a.radius].join("/");if(ct!==q){q=ct,n.classList.toggle("islandWalk",Tt),e.classList.toggle("roaming",Tt),y.textContent=Tt?F("俯视","Overview"):F("漫游","Walk"),M.textContent=(O<0?"↻ ":"")+W[G],E.textContent=(R<0?"↻ ":"")+j[z],d.hidden=Mt,e.querySelector("h2").textContent="✧ "+(Mt?a.cabin.id==="cottage"?F("松果屋","Pine Lodge"):F("观星塔","Star Tower"):F("月湾小岛","Moon Bay Island"))+" ✧",pt.material.color.set([5020602,3515050,5925023,1520745][G]),Ct.material.color.set([16769206,16775152,16162230,5722765][G]);for(const Lt of[...f,...J])Lt.visible=!Mt;lt.visible=!Mt&&z>0,lt.material.size=z===1?.042:.091,c.visible=!Mt&&G!==1;const wt=a.radius/4.3;p.forEach(Lt=>Lt.scale.set(wt,Lt.geometry.type==="TorusGeometry"?wt:1,wt)),h.forEach(Lt=>{var Dt;(Dt=Lt.userData).original??(Dt.original=Lt.position.clone()),Lt.position.x=Lt.userData.original.x*wt*1.09,Lt.position.z=Lt.userData.original.z*wt*1.09}),l.intensity=Mt?2.6:[1.9,2.45,1.7,1.32][G],l.color.set(Mt?16770748:[16766362,16775135,16755846,10466815][G]),mt.intensity=Mt?2:z?1.48:1.9,g.material.color.set(G===1?16772511:16770762),i.fog.density=Mt?.007:(z===1?.033:.016)*(Tt?1:1/wt);for(const Lt of f)(Lt===g||Lt.userData.celestial)&&(Lt.position.z=-a.radius-2.2)}i.background.lerp(Mt?I[3]:I[G],u?1:1-Math.exp(-St*2.5)),i.fog.color.copy(i.background);const Pt=u?0:$/1e3;if(!Tt&&!Mt&&!a.editing){const wt=u?0:Math.sin($/9500)*.085;g.rotation.y=wt}if(Ct.rotation.y=Pt*.009,it.rotation.y=Pt*.012,it.material.opacity=.33+.15*Math.sin(Pt*1.93),ht.forEach((wt,Lt)=>{const Dt=(Pt*.17+Lt*.25)%1;wt.scale.setScalar(a.radius+.2+Dt*3),wt.material.opacity=.5*(1-Dt)}),lt.visible&&!u){for(let wt=1;wt<_t.length;wt+=3)_t[wt]-=St*(z===1?7:1.2),_t[wt]<-.5&&(_t[wt]+=9);et.attributes.position.needsUpdate=!0,lt.rotation.y=Pt*(z===1?.04:.12)}if(t.aspect=innerWidth/innerHeight,t.clearViewOffset(),t.fov=Tt?71:42,Tt){const wt=Lt=>Number(s.has(Lt));D+=St*1.85*(wt("ArrowLeft")-wt("ArrowRight")),_.set(r.x+wt("KeyD")-wt("KeyA"),0,r.y+wt("KeyS")-wt("KeyW")+wt("ArrowDown")-wt("ArrowUp")).clampLength(0,1).applyAxisAngle(w,D).multiplyScalar(St*2.7);for(const Lt of["x","z"])S[Lt]+=_[Lt],(Math.hypot(S.x,S.z)>a.radius-.16||a.blocked(S.x,S.z))&&(S[Lt]-=_[Lt]);t.position.copy(S),t.rotation.set(b,D,0,"YXZ")}else{const wt=Mt||a.editing,Lt=Mt?3.6:a.radius+.23,Dt=wt?Math.max(2*Lt/(.66*t.aspect),Lt*5.5):Math.max(10,8.65/t.aspect)*a.radius/4.3,bt=wt?1.045:.39;t.position.set(0,(wt?.55:1)+Dt*Math.sin(bt),Dt*Math.cos(bt)),t.lookAt(0,wt?.55:1,0),innerHeight<=550&&t.aspect>1?t.setViewOffset(innerWidth,innerHeight,innerWidth*.21,0,innerWidth,innerHeight):wt&&t.setViewOffset(innerWidth,innerHeight,0,innerHeight*.055,innerWidth,innerHeight)}t.updateProjectionMatrix(),t.updateMatrixWorld()}return{frame:K,look($,St){D-=$*.005,b=os.clamp(b-St*.005,-1.1,1.15)},activity($,St){var Mt;return a.inside>=0?((Mt=a.cabin.room)==null?void 0:Mt.find(ct=>(ct==null?void 0:ct.id)===(G===3?"bed":G===1?"desk":"seat")))?G===3?F("在云朵床上打盹","is napping on the cloud bed"):G===1?F("正在绘制星图","is charting the stars"):F("在贝壳椅上休息","is resting in the shell chair"):F("正在房间里探险","is exploring the room"):z===1?F("在听雨声","is listening to the rain"):z===2?F("在追逐小雪花","is chasing snowflakes"):G===3?F("在数星星","is counting stars"):$%2?F("正在海边散步","is strolling by the sea"):F("在寻找今天的第一束花","is looking for flowers")},routine($,St){var Mt;if(a.inside>=0){const Tt=((Mt=a.cabin.room)==null?void 0:Mt.filter(Boolean))||[],ct=Tt.find(Pt=>Pt.id===(G===3?"bed":G===1?"desk":"seat"))||Tt[$%Tt.length];return ct?[ct.pos[0]+($%2?.34:-.34)+Math.sin((ct.angle||0)*Math.PI/4)*.43,G===3?.82:1.14,ct.pos[1]+Math.cos((ct.angle||0)*Math.PI/4)*.43+$%3*.39]:[Math.sin($*2.4)*1.67,.92,Math.cos($*2.4)*1.5]}if(z===2&&Math.floor(St/6e3)%4===3){const Tt=$*2.4+(u?0:St/1800);return[Math.sin(Tt)*a.radius*.65,1.3+.24*Math.sin(Tt*3),Math.cos(Tt)*a.radius*.65]}if(a.plots&&(G===3||z===1)&&Math.floor((St+$*750)/6e3)%4!==1){const Tt=a.plots[0].flatMap((ct,Pt)=>ct?[Pt]:[]);if(Tt.length){const[ct,Pt]=Or({plots:a.plots},0,Tt[$%Tt.length]),Lt=(a.plots[0][Tt[$%Tt.length]].angle||0)*Math.PI/4;return[ct+Math.sin(Lt)*.96+($%2?.42:-.42),.54,Pt+Math.cos(Lt)*.96]}}},dispose(){n.classList.remove("islandWalk"),o()}}}function Xc(i,t){const e=(o,a,l,c,u,f,p,h=!1)=>{const g=new oe(new Ye(c,u,f),h?new we({color:p}):new je({color:p,roughness:.6}));return i.add(g),g.position.set(o,a,l),g};if(t==="room"||t==="tower"){for(let a=0;a<12;a++)e(0,-.09,a*.5-2.75,6,.18,.49,a%2?9791323:8937812);const o=t==="tower"?3557748:7030879;for(const a of[-2,2])e(a,1.42,-3,2,2.84,.12,o);for(const a of[.4,2.62])e(0,a,-3,2,a<1?.8:.42,.1,o);e(0,1.6,-3.08,2,1.64,.05,t==="tower"?7912959:16760455,!0);for(const a of[-1,1]){const l=t==="tower"?4343428:12341871;for(let c=0;c<3;c++)e(a*(1.01+c*.112),1.54,-2.85,.145,1.95-c*.08,.11,l).rotation.z=a*.065;e(a*1.13,1.22,-2.75,.41,.08,.09,16435324),e(a*2,1.72,-2.85,.24,.47,.19,16766064,!0);for(const c of[1.47,1.98])e(a*2,c,-2.85,.33,.08,.28,16435324);e(a*2,2.36,-2.84,.032,.72,.035,16435324);for(let c=0;c<5;c++)e(1.4*a,.038,-.45+c*.43,.18,.03,.055,15052704)}e(0,.81,-2.87,2.65,.11,.35,8867659);for(const a of[-1,0,1])e(a,1.62,-2.99,.07,1.7,.12,16435324);e(0,1.6,-3,2,.06,.13,16435324);for(const a of[-3,3])e(a,.32,0,.1,.64,6,o),e(a,.68,0,.16,.07,6,16435324),e(a,1.42,-3,.17,2.86,.19,8867659);e(0,2.87,-3,6.2,.13,.2,16435324),e(0,.012,.4,2.75,.022,2.3,4279684);for(const a of[-1,1])e(a*1.28,.03,.4,.035,.01,2.2,16435324)}else if(t==="relic"){e(0,.12,0,.7,.24,.7,4337745),e(0,.29,0,.55,.1,.55,16435324),e(0,.84,0,.09,.95,.09,16435324,!0);for(const a of[.51,.7])e(.1,a,0,.25,.09,.09,16435324,!0);const o=new oe(new Te(.24,.055,8,22),new we({color:16768895}));o.position.y=1.49,i.add(o),e(0,1.49,0,.14,.14,.14,8387327,!0).rotation.z=.785}else if(t==="orrery"||t==="tree"){e(0,.08,0,.55,.16,.55,4337745),e(0,.19,0,.45,.08,.45,16435324),e(0,.57,0,.09,.76,.09,16435324);const o=(a,l,c,u,f)=>{const p=new oe(a,new we({color:l}));return p.position.set(c,u,f),i.add(p),p};if(t==="orrery"){o(new Oe(.15,16,10),16771764,0,.95,0);for(let a=0;a<3;a++){const l=.26+a*.09,c=o(new Te(l,.014,6,36),16435324,0,.95,0);c.rotation.set(.45+a*.52,a*.84,a*.3);const u=o(new Oe(.052,10,8),[16751055,8253183,10983935][a],0,0,0);c.add(u),u.position.set(l*Math.cos(a*2),l*Math.sin(a*2),0)}}else for(let a=0;a<14;a++){const l=a*2.4,c=.4-a*.023,u=.68+a*.061,f=e(0,u-.1,0,.034,.034,.034,16435324),p=new Z(Math.cos(l)*c,u-.65,Math.sin(l)*c);f.position.copy(p).multiplyScalar(.5),f.position.y+=.65,f.scale.y=p.length()/.034,f.quaternion.setFromUnitVectors(new Z(0,1,0),p.clone().normalize()),o(new pe(.12),[8388590,13020415,16763114][a%3],p.x,u,p.z).scale.y=1.65}}else if(t.startsWith("beacon")){const o=[10481663,16755928,5832676,16759396][Number(t.slice(-1))];for(let l=0;l<5;l++){const c=.66-l*.07;e(0,.13+.23*l,0,c,.23,c,l%2?4337745:15325103)}e(0,1.17,0,.68,.1,.68,16435324),e(0,1.42,0,.38,.4,.38,o,!0);for(const l of[-.23,.23])for(const c of[-.23,.23])e(l,1.42,c,.055,.4,.055,16435324);const a=new oe(new An(.49,.42,6),new je({color:4337745}));a.position.y=1.82,i.add(a),e(0,2.08,0,.1,.15,.1,o,!0)}else if(t==="tank"){e(0,.27,0,1.12,.54,.59,4337745),e(0,.84,0,1.08,.61,.52,1674665,!0);for(const o of[.54,1.16])e(0,o,0,1.14,.06,.61,16435324);for(const o of[-.52,.52])e(o,.84,.27,.045,.61,.045,16435324);for(let o=0;o<3;o++){const a=o*.29-.26,l=.78+.13*Math.sin(o*3.8);e(a,l,.278,.18,.09,.025,16767879,!0),e(a-.11,l,.28,.062,.062,.026,16748169,!0).rotation.z=.78}}else if(t==="clock"){e(0,.7,0,.61,1.4,.47,8867659),e(0,.4,.24,.26,.52,.04,4337745),e(0,.46,.28,.022,.43,.02,16435324),e(0,.29,.28,.13,.13,.03,16435324).rotation.z=.78,e(0,1.43,0,.71,.11,.52,16435324);const o=new oe(new ls(.246,24),new we({color:16770493}));o.position.set(0,1.04,.25),i.add(o),e(0,1.11,.27,.033,.16,.02,4337745),e(.06,1.04,.27,.145,.033,.02,4337745)}else if(t==="bed")e(0,.22,0,1.04,.4,1.35,8867659),e(0,.49,0,1.08,.2,1.36,16773338),e(0,.64,.19,1.1,.15,.9,8094669),e(0,.65,-.46,.77,.18,.32,16767715),e(0,.52,-.68,1.12,.92,.09,16435324);else if(t==="desk"){e(0,.69,0,1.09,.12,.77,8867659);for(const o of[-.44,.44])for(const a of[-.3,.3])e(o,.35,a,.09,.7,.09,16435324);e(0,.76,0,.73,.025,.45,16768409),e(.17,.78,0,.27,.018,.28,5204372).rotation.y=.55}else if(t==="shelf"){e(0,.88,-.17,1.19,1.76,.13,4337745);for(const o of[-.61,.61])e(o,.88,0,.08,1.76,.41,8867659);for(let o=0;o<4;o++)if(e(0,.1+o*.53,0,1.32,.09,.42,16435324),o<3)for(let a=0;a<6;a++)e(-.47+.18*a,.34+o*.53,.05,.157,.33+a%3*.05,.28,[10016712,13260656,4351896][(o+a)%3])}else if(t==="seat"){e(0,.24,0,.69,.46,.62,4337745),e(0,.51,0,.7,.14,.62,16030632);for(let o=-2;o<=2;o++)e(.14*o,.77,-.29,.145,.66-.06*Math.abs(o),.16,16760753).rotation.z=-o*.095}else{e(0,.07,0,.42,.14,.42,8867659),e(0,.59,0,.08,1.16,.08,16435324);const o=new oe(new Oe(.29,18,12),new we({color:16770469}));if(t!=="light"){const l={winter:10678271,spring:16752076,summer:4386748,fall:16745545}[t];o.material.color.setHex(l);for(let c=0;c<6;c++)e(.27*Math.cos(c*1.047),1.22+.27*Math.sin(c*1.047),0,.124,.124,.11,l,!0).rotation.z=.78}o.position.y=1.22,i.add(o);const a=new oe(new Te(.36,.025,6,24),new we({color:16435324}));a.position.y=1.22,a.rotation.x=1.1,i.add(a)}}function U_(i,t,e,n){let s;function r(l,c){const u=l.intersectObjects(i.children,!0).find(g=>{var v;return(v=g.object.parent)==null?void 0:v.userData.handle});if(!u)return;const f=u.object.parent,[p,h]=f.userData.handle;s={group:f,row:p,i:h,inside:c,plane:new Mn(new Z(0,1,0),-u.point.y),offset:f.position.clone().sub(u.point),origin:f.position.clone()}}function o(l,c){if(!s)return;const u=l.ray.intersectPlane(s.plane,new Z);if(!u)return;u.add(s.offset);const f=[u.x,u.z].map(p=>Math.round(p*100)/100);s.valid=Yr(c,s.row,s.i,f,s.inside),s.group.position.set(f[0],s.valid?0:.24,f[1]),s.to=f,t(s.valid?F("松开放置","Release to place"):F("此处放不下，松开撤回","No space here. Release to undo."))}function a(l){if(!s)return!1;const{row:c,i:u,group:f,inside:p,to:h,origin:g,valid:v}=s;return f.position.copy(g),s=null,!l&&v?(n(c,u),e(m=>{if(!Yr(m,c,u,h,p))return!1;const d=p<0?m.plots[c][u]:m.plots[0][p].room[u];return d?(d.pos=h,!0):!1},F("已移动","Moved"))):l||t(F("已放回原位","Returned to the original spot")),!0}return{start:r,move:o,finish:a,get active(){return!!s}}}function F_({ui:i,note:t,world:e,make:n,orb:s,glow:r,dispose:o,ping:a,pets:l,routeWeek:c}){const u=i.querySelector("section"),f=document.createElement("output");f.id="supplies",i.querySelector("div").after(f);const p=document.createElement("div"),h=document.createElement("div");p.id="projects",h.id="workbench",u.prepend(p,h);const g=[F("建屋","Build"),F("花圃","Plant"),F("装饰","Decor"),F("奇遇","Tales")];let v=-1,m=0,d,x=!1,y=-1,M=-1,E=-1,S=!1;const _=()=>v>=0&&v<3||E>=0,w=new be;e.add(w);const D=F("收集梦境碎片、穿越星门或完成剧情，带回更多材料。","Collect fragments, cross gates or finish a dream for supplies."),b=F("无法保存，请检查浏览器存储空间。","Check your browser storage to save."),P=K=>t.textContent=K;try{d=En()}catch{x=!0,P(b)}const O=(K,$,St,Mt)=>{const Tt=document.createElement("button");return Tt.textContent=$,Tt.onclick=St,Mt&&(Tt.dataset.action=Mt),K.append(Tt),Tt},R=g.map((K,$)=>O(p,K,()=>{v=v===$?-1:$,m=0,v>=0&&v<3&&(m=Math.max(0,d.plots[v].findIndex(St=>!St))),et(),lt()},"tab"+$));if(x)return p.hidden=!0,d={level:0},{update(){},target(){},tap(){},feast(){},inside:-1,radius:4.3};const q=document.createElement("button");q.id="starterTask",u.prepend(q);const G=$u(u,c,K=>{d=K,et()}),z=u.querySelector(".weekBtn"),U=T_(d);U&&P(U),q.onclick=()=>{const K=qr(d);K<0||(K===2&&(v=3,m=0),_t($=>R_($,K),[F("松果屋建好了！","Your lodge is ready!"),F("窗台上多了一封信。","A letter appeared on the sill."),F("已领取 20 月币和 3 星砂！","Received 20 coins and 3 dust!")][K]))};const W=U_(w,P,_t,(K,$)=>{v=K,m=$}),I=O(p,"",()=>{v=v===4?-1:4,et(),lt()},"expand"),j=K=>{E=K,v=0,m=0,S=!1,et(),lt(),P(F("拖动家具摆放，点击选中","Drag furniture to place it. Tap to select."))};function pt(){E=-1,v=-1,S=!1,et(),lt(),P(F("返回小岛","Back on the island"))}const ht=K=>F(Ps[K][1],Ps[K][2]);function _t(K,$){const St=Bn(K);if(!St){P(St===!1?b:D);return}d=St,a(784),P($),et(),lt()}function et(){var Dt,bt;W.finish(!0);const K=qr(d);if(z.hidden=K>=0||E>=0||v>=0,z.hidden||G(d),q.hidden=E>=0||v>=0||K<0,K>=0&&(q.textContent=C_(K,d)),p.hidden=E>=0,i.classList.toggle("interior",E>=0),I.textContent=F("扩建","Grow"),f.textContent=sf.map((ot,Et)=>["♧","◊","✧"][Et]+" "+F(...ot)+" "+d.bag[Et]).join("　"),R.forEach((ot,Et)=>ot.setAttribute("aria-pressed",String(Et===v))),R[3].textContent=g[3]+" "+d.events.length+"/3",h.replaceChildren(),h.hidden=v<0,u.classList.toggle("working",v>=0),v<0)return;const $=document.createElement("div");h.append($);function St(ot){m=(m+ot+Mt)%Mt,et(),lt()}const Mt=E>=0?Cl.length:v===4?1:v===3?fo.length:d.plots[v].length;O($,"‹",()=>St(-1),"prev").ariaLabel=F("上一个","Previous");const Tt=document.createElement("strong");$.append(Tt),Tt.textContent=v===4?F("岛屿","Island")+" Lv."+(1+(d.level||0)):(E>=0?F("家具","Furniture"):g[v])+"　"+(m+1)+" / "+Mt,O($,"›",()=>St(1),"next").ariaLabel=F("下一个","Next"),O($,"×",()=>{if(E>=0)return pt();v=-1,et(),lt()},"close").ariaLabel=F("关闭","Close");const ct=document.createElement("small");if(h.append(ct),v===4){$.querySelectorAll("button").forEach((Et,B)=>Et.hidden=B<2);const ot=rf[d.level||0];ct.textContent=ot?F("增加一栋房屋、一块花圃和一件装饰的空间","Adds space for a home, a garden bed and a decoration."):F("已扩建到最大面积","Your island is fully expanded."),ot&&(O(h,F("扩建 · ","Expand · ")+Di(ot),()=>_t(af,F("新岸线升起了！","A new shoreline rises!")),"grow").disabled=ot.some((Et,B)=>Et>d.bag[B]));return}const Pt=()=>O(h,F("↻ 旋转","↻ Rotate"),()=>_t(ot=>{const Et=E>=0?ot.plots[0][E].room[m]:ot.plots[v][m];return Et?(Et.angle=((Et.angle||0)+1)%8,!0):!1},F("已旋转 45°","Rotated 45°")),"rotate");if(E>=0){const ot=d.plots[0][E],Et=(Dt=ot.room)==null?void 0:Dt[m];if(ct.textContent=ht(ot.id)+" · "+(Et?F(...ci[Et.id]):F("选择家具后拖动摆放","Choose a piece, then drag to place.")),Et)Pt(),O(h,F("收起","Remove"),()=>_t(B=>{const Ot=B.plots[0][E].room[m];return Ot?(ci[Ot.id][3]&&nn(B,Ot.id,1),B.plots[0][E].room[m]=null,!0):!1},F("已收起","Removed")),"remove");else for(const[B,Ot]of Object.entries(ci))Ot[3]&&!Ri(d,B)||O(h,F(...Ot),()=>_t(Gt=>{var Vt;const Ht=(Vt=Gt.plots[0][E]).room??(Vt.room=Array(Cl.length).fill(null)),At=lf(Gt,0,m,E,B);if(Ht[m]||!At)return!1;if(Ot[3]){if(!Ri(Gt,B))return!1;nn(Gt,B,-1)}return Ht[m]={id:B,pos:At},!0},F("已摆放","Placed")),B);O(h,F("出门","Outside"),pt,"outside");return}if(v===3){const ot=d.events.find(Ot=>Ot.which===m),Et=fo[m],B=[F("建好房屋，等伙伴回家休息。","Build a home and wait for a resident to rest."),F("留一朵盛开的花，等伙伴来访。","Leave a flower in bloom for a visitor."),F("摆放装饰，等两位伙伴相聚。","Place a decoration and let two friends meet.")];ct.textContent=ot?ot.actors.map(xe).join(" × ")+" · "+F(Et[0],Et[1])+" — "+F(Et[2],Et[3])+" +"+Di(Et[4]):"◇ "+B[m];return}const wt=d.plots[v][m];function Lt(ot,Et,B){return O(h,Et,()=>_t(Ot=>Ko(Ot,v,m,ot),B),ot)}if(wt)if(v===1){ct.id="growing";const ot=xi(wt);ct.textContent=ht(wt.id)+" · "+(ot?F("盛开","In bloom"):Math.ceil((wt.due-Date.now())/1e3)+" s")+(wt.tended?F(" · 伙伴照料 −15 秒"," · Tended −15 s"):"");const Et="+"+Di(wt.id==="lily"?[0,3,1]:[2,1,1]);ot?Lt("harvest",F("收获 ","Harvest ")+Et,Et):Lt("water",wt.water?F("已浇水","Watered"):F("浇水 −30 秒","Water −30 s"),F("嫩芽舒展开了。","The leaves unfurl.")).disabled=!!wt.water}else{const ot=Di(Ps[wt.id][3]);if(ct.textContent=ht(wt.id)+" · "+F("拖动或点空地移动","Drag or tap empty ground"),Pt(),v===0&&O(h,F("进屋","Enter"),()=>j(m),"enter"),(bt=wt.room)!=null&&bt.some(Boolean)){ct.textContent+=F(" · 拆除前请收起家具"," · Remove furniture before reclaiming");return}Lt("store",F("拆回材料 ","Reclaim ")+ot,"+"+ot)}else{ct.textContent=D;for(const[ot,[Et,,,B]]of Object.entries(Ps)){if(Et!==v)continue;const Ot=Lt(ot,ht(ot)+" · "+Di(B),ht(ot)+" ✧ "+F("已放置","Placed"));Ot.disabled=B.some((Gt,Ht)=>d.bag[Ht]<Gt)}}}function lt(){var Pt;if(o(w),w.clear(),E>=0){const wt=d.plots[0][E],Lt=new be;w.add(Lt),Xc(Lt,wt.id==="cottage"?"room":"tower");for(const Dt of[-2,2])r(Lt,16758384,1.7,1.68,.74).position.set(Dt,1.68,-2.72);(Pt=wt.room)==null||Pt.forEach((Dt,bt)=>{if(!Dt)return;const ot=new be;if(w.add(ot),ot.position.set(Dt.pos[0],0,Dt.pos[1]),ot.rotation.y=(Dt.angle||0)*Math.PI/4,ot.userData.handle=[0,bt],Xc(ot,Dt.id),Dt.id==="light"&&r(ot,16764800,1.6,1.2,.76),bt===m){const Et=new oe(new Te(ci[Dt.id][2],.025,6,32),new we({color:7929855}));Et.rotation.x=Math.PI/2,Et.position.y=.065,ot.add(Et)}});return}let K,$=null;const St=wt=>(wt.userData.plot=$,K?(wt.position.sub(K.position),K.add(wt)):w.add(wt),wt),Mt=(...wt)=>St(s(...wt)),Tt=(wt,Lt,Dt,bt,ot,Et)=>St(n(new Pe(bt,bt*1.15,ot,10),Et,wt,Lt,Dt)),ct=16763765;d.plots.forEach((wt,Lt)=>wt.forEach((Dt,bt)=>{const[ot,Et]=Or(d,Lt,bt);K=new be,w.add(K),K.position.set(ot,0,Et),K.rotation.y=((Dt==null?void 0:Dt.angle)||0)*Math.PI/4,Dt&&(K.userData.handle=[Lt,bt]),$=[Lt,bt];const B=d.plots[Lt][bt],Ot=Lt===v&&bt===m;if((Ot||!B&&v===Lt)&&(St(n(new Te([.87,.53,.52][Lt],Ot?.045:.015,5,32),Ot?8454143:ct,ot,.09,Et,!0)).rotation.x=Math.PI/2),!!B)if(Lt===0){const Gt=B.id==="observatory",Ht=Gt?1.82:1.16;Tt(ot,Ht/2,Et,.64,Ht,Gt?5334686:11693157);for(const Vt of[.1,Ht])Tt(ot,Vt,Et,.71,.085,ct);if(Gt)Mt(.71,3575219,ot,Ht,Et).scale.y=1.03,St(n(new Te(.53,.035,6,28),ct,ot,Ht+.69,Et,!0)).rotation.z=.5;else for(let Vt=0;Vt<3;Vt++)St(n(new An(1-.2*Vt,.86,10),[4732788,8474777,13137308][Vt],ot,Ht+.39+Vt*.33,Et));Mt(.095,ct,ot,Ht+1.51,Et,!0);const At=Mt(.3,ct,ot,.38,Et+.62,!0);At.scale.set(.8,1.55,.4),r(At,ct,1.9,0,.8);for(const Vt of[-.46,.46])Mt(.11,ct,ot+Vt,Ht-.29,Et+.46,!0)}else if(Lt===1){Tt(ot,.08,Et,.44,.17,9918068);const Gt=xi(B),Ht=B.id==="lily",At=Gt?.77:B.water?.52:.33;Tt(ot,At/2,Et,.04,At,6344864);for(const Yt of[-1,1])Mt(.19,5952660,ot+Yt*.15,.28,Et).scale.set(1,.4,.52);const Vt=Ht?16756191:8584683;if(Gt)for(let Yt=0;Yt<6;Yt++){const N=Yt*Math.PI/3,T=Mt(.138,Vt,ot+Math.cos(N)*.21,At+Math.sin(N)*.19,Et,!0);T.scale.set(Ht?1.45:1,Ht?.72:1.55,.8),T.rotation.z=N}const Wt=Mt(.14,Gt?ct:Vt,ot,At,Et+.06,!0);Gt&&r(Wt,Vt,1.7,0,.8)}else{const Gt=B.id==="crystal";if(Tt(ot,.54,Et,.045,1.08,ct),Mt(.08,16764531,ot,.64,Et+.16,!0).scale.set(.6,1.25,1.65),B.id==="chime"){Tt(ot,1.16,Et,.39,.09,ct);for(let At=-1;At<=1;At++)Tt(ot+At*.23,.85,Et,.034,.65-.17*Math.abs(At),8519679)}else{const At=Gt?7728895:ct,Vt=St(n(Gt?new pe(.37):new Oe(.253,12,8),At,ot,1.13,Et,!0));Vt.scale.y=1.37,r(Vt,At,2.25,0,.94)}}})),K=null,$=null;for(const wt of d.events)if(wt.which===2&&(St(n(new Te(.72,.032,6,40),ct,0,1.19,0,!0)).rotation.x=1.2),wt.which===1)for(let Lt=0;Lt<9;Lt++)Mt(.044,16449400,Math.sin(Lt*2.4)*1.94,.6+.54*Math.sin(Lt),1.6+.5*Math.cos(Lt),!0);M=d.plots[1].map(wt=>+xi(wt)).join("")}et(),lt();const Ct=performance.now();function Q(K){var Tt;const $=K.intersectObjects(w.children,!0).find(ct=>{var Pt;return((Pt=ct.object.parent)==null?void 0:Pt.userData.handle)||ct.object.userData.plot});if(!$){if(!_()||!(E>=0?(Tt=d.plots[0][E].room)==null?void 0:Tt[m]:d.plots[v][m]))return;const Pt=K.ray.intersectPlane(new Mn(new Z(0,1,0),0),new Z);if(!Pt)return;const wt=[Pt.x,Pt.z];if(!Yr(d,v,m,wt,E)){P(F("这里没有足够的空间","Not enough space here"));return}_t(Lt=>{var bt;const Dt=E>=0?(bt=Lt.plots[0][E].room)==null?void 0:bt[m]:Lt.plots[v][m];return!Dt||!Yr(Lt,v,m,wt,E)?!1:(Dt.pos=wt,!0)},F("已移动","Moved"));return}const[St,Mt]=$.object.parent.userData.handle||$.object.userData.plot;if(S&&St===0)return j(Mt);S=!1,v=St,m=Mt,et(),lt()}function it(){const K=new Date().toDateString();if(!d.plots[0].some(Boolean)||d.daily===K||!l().length)return;const $=l()[0].name,St=Bn(Mt=>Mt.daily===K||!Mt.plots[0].some(Boolean)?!1:(Mt.daily=K,Mt.bag[1]++,Mt.bag[2]++,!0));St?(d=St,et(),P(xe($)+F("分享星果，送来今日礼物 · 月露 +1 · 星砂 +1"," shared star fruit. Daily gift · Dew +1 · Dust +1"))):St===!1&&P(b)}function J(K,$){const St=Math.floor(Math.max(0,K-Ct)/6e3)%4;if(St===3)return;const Mt=d.plots[St],Tt=Mt.flatMap((Dt,bt)=>Dt?[bt]:[]);if(!Tt.length)return;const ct=Tt[(St===2?Math.floor($/2):$)%Tt.length],[Pt,wt]=Or(d,St,ct),Lt=(Mt[ct].angle||0)*Math.PI/4;return St===0?[Pt+Math.sin(Lt)*1.1+($%2?1:-1)*.42,.6,wt+Math.cos(Lt)*1.1]:[Pt+($%2?1:-1)*(.47+.2*Math.floor($/2)),St===0?.62:1.3,wt+(St===0?1.03:.35)]}function mt(K,$){if(W.active||E>=0)return;const St=Math.floor(K/1e3);if(St===y)return;y=St;const Mt=Math.max(0,K-Ct),Tt=l().map(Lt=>Lt.name),ct=Math.floor(Mt/6e3)%4;if(!$&&Tt.length&&Mt%6e3>1900&&ct<3){const Lt=d.plots[1].findIndex(Dt=>Dt&&!Dt.tended&&!xi(Dt));if(ct===1&&Lt>=0&&_t(Dt=>Ko(Dt,1,Lt,"tend"),xe(Tt[0])+F("帮花圃浇了水。"," watered the garden.")),!(ct===0&&Mt<24e3&&qr(d)===1)&&!d.events.some(Dt=>Dt.which===ct)&&d.plots[ct].some(Dt=>Dt&&(ct!==1||xi(Dt)))&&(ct!==2||Tt.length>=2)){const Dt=fo[ct];_t(bt=>Kc(bt,ct,Tt),"✧ "+F(Dt[0],Dt[1])+" · "+F(Dt[2],Dt[3])+" +"+Di(Dt[4]))}}M!==d.plots[1].map(Lt=>+xi(Lt)).join("")&&(lt(),et());const Pt=h.querySelector("#growing"),wt=d.plots[1][m];Pt&&wt&&!xi(wt)&&(Pt.textContent=Pt.textContent.replace(/\d+ s/,Math.ceil((wt.due-Date.now())/1e3)+" s"))}return{target:J,update:mt,tap:Q,feast:it,drag:W,move(K){W.move(K,d)},refresh(K){d=K,et()},get editing(){return _()},get inside(){return E},get walking(){return S},get radius(){return of(d)},get plots(){return d.plots},get cabin(){return d.plots[0][E]},walk(){S=!S,v=-1,et(),lt()},blocked(K,$){return d.plots[0].some((St,Mt)=>{if(!St)return!1;const[Tt,ct]=Or(d,0,Mt);return Math.hypot(K-Tt,$-ct)<.88})}}}function O_(i,t,e,n,s,r,o,a,l,c,u){const f=new js,p=new $e(42,1,.1,80);f.background=new Qt(1381440),f.fog=new ds(3154003,.036),f.add(new er(16772863,8939770,2));const h=new us(16772016,2.3);h.position.set(-4,7,4),f.add(h);const g=(J,mt,K,$,St,Mt=!1)=>{const Tt=new oe(J,Mt?new we({color:mt}):new je({color:mt}));return Tt.position.set(K,$,St),f.add(Tt),Tt},v=(J,mt,K)=>g(new Pe(J,J*.92,.22,64),K,0,mt,0),m=(J,mt,K,$,St,Mt)=>g(new Oe(J,20,12),mt,K,$,St,Mt),d=16766615;v(4.4,-.32,5720451),v(4.3,-.15,3372407);for(const J of[1.05,4.29])g(new Te(J,.035,6,80),d,0,.01,0,!0).rotation.x=Math.PI/2;const x=[f.children[2],f.children[3],f.children[5]];v(1,.01,3775424);const y=m(1.12,16770748,0,3,-5,!0);e(y,d,7,0,.88);for(const J of[1.45,1.58])g(new Te(J,.014,6,80),d,0,3,-5,!0);for(const J of f.children.slice(f.children.indexOf(y)))J.userData.celestial=!0;const M=n(f,950,9,8,16769195,.08);for(let J=0;J<13;J++){const mt=J*.31-.3,K=Math.cos(mt)*3.82,$=-Math.sin(mt)*3.82,St=.6+J*7%5*.19;g(new Pe(.045,.11,St),7753847,K,St/2,$),m(.55,J%2?9788065:3438978,K,St,$).scale.y=1.3,m(.34,14323112,K-.28,St+.32,$+.15)}const E=f.children.slice(f.children.indexOf(M)+1),S=m(.15,16756067,0,.65,0,!0);e(S,d,1.7,0,.95);for(let J=0;J<8;J++){const mt=J*Math.PI/4,K=m(.15,16754887,.38*Math.sin(mt),.29,.38*Math.cos(mt));K.scale.set(.85,.45,1.85),K.rotation.order="YXZ",K.rotation.y=mt,K.rotation.x=-.28}const _=new Ks(new pe(.065),new we,160);f.add(_);for(let J=0;J<_.count;J++){const mt=3.15+.88*Math.abs(Math.sin(J*7));_.setMatrixAt(J,new me().makeTranslation(mt*Math.cos(J*2.4),.1+.09*Math.sin(J),mt*Math.sin(J*2.4))),_.setColorAt(J,new Qt([16756703,16769689,9108462][J%3]))}const w=f.children.slice(2);x.push(_);const D=document.createElement("div");D.id="haven",D.innerHTML='<h2>✧　月湾家园　✧</h2><div></div><section style="position:static;transform:none"><p aria-live="polite"></p><button>召集</button><button>星契组队</button><button>下一组</button><button>回馆</button></section>',i.append(D);const[b,P,O,R]=D.querySelectorAll("button"),q=D.querySelector("p"),G=is(),z=Qs(G),U=[...new Set([...z,...Object.keys(G.friends).filter(J=>cn(J,G).unlocked)])];let W=0,I=[],j=0;const pt=J=>J.traverse(mt=>{var K,$;mt.isInstancedMesh&&mt.dispose(),(K=mt.geometry)==null||K.dispose(),($=mt.material)==null||$.dispose()});function ht(){for(const mt of I)f.remove(mt),pt(mt);I=U.slice(W,W+6).map(mt=>{const K=$s(mt,f,null,e,cn(mt,G));return K.name=mt,K.scale.setScalar(2.3),K});const J=Zo(z,G);D.querySelector("div").textContent=U.length+" 位居民　"+(J?z.join(" × ")+" · "+J.rank:"轻触星灵，听听它的心事"),q.textContent=I.length?I.map(mt=>mt.name).join("　"):"在两场梦里结识同一位伙伴，积累 5 ♥ 后入住",O.hidden=U.length<=6,b.hidden=!I.length,Br(D)}ht();const _t=F_({ui:D,note:q,world:f,make:g,orb:m,glow:e,dispose:pt,ping:r,pets:()=>I,routeWeek:u}),et=N_({world:f,cam:p,ui:D,room:i,keys:a,joy:l,reset:c,garden:_t,sun:h,stars:M,still:s,terrain:w,rim:x,woods:E,moon:y,make:g,note:q}),lt=I_({ui:D,garden:_t,world:f,names:U,ping:r,reset:c,still:s,note:q});O.onclick=()=>{W=W+6>=U.length?0:W+6,ht()},b.onclick=()=>{j=performance.now()+6500,r(784),q.textContent=I.map(J=>J.name).join("、")+"围在月泉边分享星果。",Br(q),_t.feast()},P.onclick=()=>{o(),cf()},R.onclick=o;const Ct=new xl,Q=new Z;function it(J){return Ct.setFromCamera(new kt(J.clientX/innerWidth*2-1,1-J.clientY/innerHeight*2),p),Ct}return{start(J){var mt;_t.walking||(mt=_t.drag)==null||mt.start(it(J),_t.inside)},move(J,mt,K,$){var St;_t.walking?et.look(mt,K):$>=6&&((St=_t.move)==null||St.call(_t,it(J)))},finish(J){var mt;(mt=_t.drag)==null||mt.finish(J)},tap(J){if(Ct.setFromCamera(new kt(J.clientX/innerWidth*2-1,1-J.clientY/innerHeight*2),p),_t.editing&&_t.inside<0)return _t.tap(Ct);const mt=Ct.intersectObjects(I,!0)[0];if(!mt)return lt.tap(Ct)||_t.tap(Ct);let K=mt.object;for(;K.parent!==f;)K=K.parent;K.userData.happy=performance.now()+2e3,r(660);const $=I.find(Mt=>Mt!==K),St=$&&Zo([K.name,$.name],G);q.textContent=St!=null&&St.count?K.name+"「和"+$.name+"一起走过 "+St.count+" 场梦了。下次去"+St.site+"吧！」":K.name+"「"+cn(K.name,G).voice+"」",Br(q),(_t.inside>=0||_t.walking)&&(q.textContent=xe(K.name)+" · "+et.activity(I.indexOf(K),performance.now())),$&&($.userData.happy=performance.now()+1500)},frame(J){lt.update(),lt.active||_t.update(J,J<j),et.frame(J);const mt=s?0:J*.001;S.position.y=.64+.08*Math.sin(mt*2),S.scale.setScalar(J<j?1.8:1),M.rotation.y=mt*.035,I.forEach((K,$)=>{const St=J<j&&_t.inside<0,Mt=J<K.userData.happy,Tt=$*6.283/I.length+1.57+mt*.36,ct=(mt+$*.28)%24,Pt=ct>18&&!St,wt=ct>11&&!Pt&&!St,Lt=Pt?($%2?2:-2)+(Math.floor($/2)-1)*.55:wt?$%2?.57:-.57:Math.sin(Tt)*(St?1.28:2.32),Dt=Pt?-.72+Math.floor($/2)*.44:wt?1.7-Math.floor($/2)*1.48:Math.cos(Tt)*(St?1.28:2),bt=(Pt?.42:1.02)+(Mt?.65:0)+Math.sin(mt*(wt?6:2)+$)*.12,ot=!St&&(lt.target(K.name,J)||et.routine($,J)||_t.target(J,$));K.scale.setScalar(_t.inside>=0?1.57:2.3),ot&&_t.inside>=0&&(ot[0]=os.clamp(ot[0],-2.6,2.6),ot[2]=os.clamp(ot[2],-2.6,2.6)),K.position.lerp(ot?Q.set(ot[0],ot[1]+(Mt?.65:0)+Math.sin(mt*2)*.08,ot[2]):Q.set(Lt,bt,Dt),s||!K.userData.ready?1:.055),K.userData.ready=!0,K.rotation.y=wt||St?-Math.sign(Lt)*1.12:Math.sin(Tt)*.36,ot&&(K.rotation.y=$%2?-1:1),K.rotation.z=(ot?ot[1]<1:Pt)?1.02:Math.sin(mt*3+$)*.13}),t.render(f,p)},dispose(){lt.dispose(),et.dispose(),pt(f),D.remove()}}}function B_(i,t,e,n){const s=document.createElement("div");s.id="quest",s.innerHTML='<div class="chapter"></div><button id="journey"></button><div id="choice" hidden><button>Keep</button><button>Release</button></div><div id="reply" role="status"></div>',i.append(s);const[r,o,a,l]=s.children,c=document.createElement("div");c.id="seal";const u=document.createElement("div");c.append(u);for(const m of t.symbols){const d=document.createElement("button");d.textContent=m,d.onclick=()=>{t.rune(m,e),v()},c.append(d)}const f=document.createElement("button");f.id="cast",f.onclick=()=>{n(),t.cast(e),v()},l.before(c,f);const p=(m,d)=>{d=xe(d),m.textContent!==d&&(m.textContent=d)},h=document.createElement("div");h.id="conversation",h.setAttribute("role","dialog"),i.append(h),h.hidden=!0;let g=null;const v=()=>{var y,M,E;const m=t.talk.current;if(m!==g&&(g=m,h.hidden=!m,i.classList.toggle("talking",!!m),h.replaceChildren(),m)){n(),t.stop();const S=document.createElement("strong"),_=document.createElement("p");S.textContent="✧　"+m.name+(m.rank?"　"+m.rank:""),_.textContent=m.line,h.append(S,_),m.options.forEach(([w],D)=>{const b=document.createElement("button");b.textContent=w,b.onclick=()=>{t.talk.current===m&&(e(620+D*100),t.talk.choose(D),v())},h.append(b)}),Br(h),h.scrollTop=0,h.querySelector("button").focus({preventScroll:!0})}if(m)return;const d=t.step;p(r,"✧ "+t.title+"　"+Math.min(t.index+1,t.steps.length)+" / "+t.steps.length);const x=t.talk.partner;if(f.hidden=!x||!d||t.nearby&&!t.locked||!t.locked&&t.guide,f.hidden||p(f,t.talk.pair?"♢ "+t.talk.pair.names.join(" × ")+" · "+(t.talk.pair.count>=3?"三术合一":t.talk.pair.name):"✧ "+t.talk.visitor+" · "+(t.locked?((y=x.form)==null?void 0:y.id)==="moon"?"月读解印":"点亮一纹":((M=x.form)==null?void 0:M.id)==="wind"?"乘风追踪":((E=x.form)==null?void 0:E.id)==="bloom"?"花域寻踪":"星术引路")),c.hidden=!t.locked,t.locked&&p(u,"Tap in order　"+t.code.map((S,_)=>_<t.progress?"✓":S).join("  ")),o.hidden=!d||t.locked,a.hidden=!!d||!!t.answer,d){const S=d.prompt;p(o,t.nearby?"✦ "+S+" · Act":t.guide?"Stop · "+S:"Go to "+d.label+"　"+t.distance),o.classList.toggle("ready",t.nearby)}p(l,t.message||(!d&&!t.answer?"Where should the starlight go?":"")),s.hidden=!!t.answer&&!t.message};return o.onclick=()=>{n(),t.act(e),v()},a.children[0].onclick=()=>{t.finish("keep",e),v()},a.children[1].onclick=()=>{t.finish("release",e),v()},{update:v,activate:()=>{o.hidden||o.click()}}}const z_=/小魔女|魔法师|巫师|女巫|星术师|王子|公主|女王|国王|小精灵|精灵|旅人|探险家|水手|妈妈|爸爸|奶奶|爷爷|朋友|同学|姐姐|妹妹|哥哥|弟弟|陌生人|小女孩|小男孩|老师|外婆|外公|伙伴|小孩|孩子/g,k_=/[黑白橙橘金灰]?(?:色的?|小)?(?:狐狸|猫咪|猫(?!头鹰)|狗狗|狗|兔子|兔)/g,G_=/猫头鹰|夜枭|白鹿|小鹿|梅花鹿|鹿|鲸鱼|鲸|海豚/g,H_=/跳舞|起舞|旋转|挥手|招手|奔跑|跑步|追赶|追逐|逃跑|跳跃|蹦跳|跳起来|鞠躬|低头|哭泣|哭了|睡着|睡觉|打盹|躲藏|带路|跟随|点头|唱歌|飞翔|飞舞|飞行|飞起来/g,V_=/(?:没有|并没有|并未|并不|不会|没|别|不再|从未|不是|不想|不敢|无法|不能|不)(?:一只|一个|在|再|任何|看到|看见|正在|了|地)*$/,Wa=i=>{var t;return((t=i.match(/猫头鹰|狐狸|猫|狗|兔|鹿|鲸|海豚/))==null?void 0:t[0])||i};function W_(i){var v,m;const t=i.replace(/(?:没有|没|并无|不存在|未曾)(?:看见|看到|遇到|遇见|出现)?(?:一只|一个|任何|了)?(?:猫头鹰|白鹿|小鹿|鹿|白狐狸|狐狸|小猫|猫|狗|兔子|鲸鱼|灯塔|城堡|木屋|神社|下雨|下雪|妈妈|爸爸|妹妹|哥哥)/g,""),e=[...new Set(t.match(z_)||[])].slice(0,4),n=[...new Set(t.match(k_)||[])].slice(0,3),s=[...e,...n,...t.match(G_)||[]].sort((d,x)=>x.length-d.length),r=new RegExp([...s,"我们","我","她","他","它"].join("|"),"g"),o=new Map;let a=[],l,c;for(const d of t.split(/[，。！？、；,!?\n]|然后|接着|后来|最后|随后/)){const x=[...d.matchAll(r),...d.matchAll(H_)].sort((M,E)=>M.index-E.index);let y=-1;for(const M of x){const E=M[0],S=d.slice(0,M.index);if(!V_.test(S))if(s.includes(E)||/^(我|我们|他|她|它)$/.test(E)){let _=E;if(E==="它"&&(_=c),(E==="他"||E==="她")&&(_=l),e.includes(_)?l=_:s.includes(_)&&(c=_),E==="我们"){a=e;continue}if(!_)continue;a=y>=0&&/^(和|与|跟|还有)$/.test(d.slice(y,M.index))?[...a,_]:[_],y=M.index+E.length}else for(const _ of a){if(_==="我")continue;const w=Wa(_);o.has(w)||o.set(w,[]),o.get(w).push(E)}}}const u=/丢失|遗失|弄丢|丢了|找不到|寻找|找回|搜寻|藏着|藏起/.test(t),f=/迷路|受伤|走散|被困|害怕|哭泣|救出|救了|救下/.test(t),p=(v=t.match(/钥匙|项链|花束|戒指|贝壳|羽毛|信封|[一封]信(?!号)|宝石|星星|月亮|灯笼|提灯|愿灯|水晶|铃铛|蝴蝶|花瓣/))==null?void 0:v[0],h=p!=null&&p.endsWith("信")?"信笺":p||(f?"暖光":"星砂"),g=(m=t.match(/(?:交给|还给|送给|递给|送到|给了)(?:了)?([^，。！？]{1,12})/))==null?void 0:m[1];return{text:t,people:e,animals:n,actions:o,action:d=>{var x;return((x=o.get(Wa(d)))==null?void 0:x.join(" "))||""},lost:u,rescue:f,item:h,gift:p,recipient:g}}const qo={星角鹿:/白鹿|小鹿|鹿/,月光猫头鹰:/猫头鹰|夜枭/,星鲸:/鲸鱼|鲸|海豚|鱼/,朱砂鸟居:/神社|鸟居|古寺|寺庙|樱花/,引航灯塔:/灯塔|海岸|海边|海岛|航海/,松林小屋:/木屋|雪夜|雪村|小屋|山村|风车/,星塔:/城堡|宫殿|塔楼|城市|小镇/,愿灯:/提灯|灯笼|愿灯|一盏/,星瓶:/星瓶|花瓶|魔法瓶/};function X_(i,t,e){var v,m;const{text:n,item:s,lost:r,rescue:o,recipient:a}=i,l=[],c=[],u=new Set;for(const d of t){const{name:x}=d;if(u.has(x))continue;u.add(x);const y=n.search(qo[x]||x);if(y<0)continue;const M=/鸟居|灯塔|小屋|星塔|愿灯|星瓶/.test(x),E=x==="松林小屋"?((v=n.match(/小屋|木屋|风车/))==null?void 0:v[0])||"木屋":x==="引航灯塔"?"灯塔":x==="朱砂鸟居"?n.includes("神社")?"神社":"鸟居":qo[x]?n.match(qo[x])[0]:x,S=i.action(x),_=M?/灯|塔/.test(x)?"点亮":E==="风车"?"转动":/小屋/.test(x)?"敲门":"唤醒":o?"安抚":/睡/.test(S)?"轻唤":/跳舞|起舞/.test(S)?"共舞":/挥手|招手/.test(S)?"挥手":"结伴",w={at:y,target:d,label:E,verb:_,kind:M?"place":"meet"};(M?c:l).push(w)}l.sort((d,x)=>d.at-x.at),c.sort((d,x)=>d.at-x.at);const f=a&&l.find(d=>a.includes(d.label)||a.includes(Wa(d.label))),p=l.filter(d=>d!==f).slice(0,2),h={kind:"collect",label:s,verb:r?"找回":"拾取",at:i.gift?n.indexOf(i.gift):1/0};if(p.push(h),c.length&&p.push(...c.slice(0,2)),p.sort((d,x)=>d.at-x.at),o&&c.length&&l.length&&!f){const d=c[c.length-1],x=p.indexOf(d);x>=0&&p.splice(x,1),p.push({...d,verb:"护送至"})}f?p.push({...f,kind:"give",verb:"交给"}):r&&l.length&&!o&&p.push({...l[0],kind:"give",verb:"归还"}),(p.length===1||s==="钥匙"||e||/穿过|追逐|带路|跟着|逃离/.test(n))&&p.splice(p.at(-1).kind==="give"?p.length-1:p.length,0,{kind:"cross",label:e?"云上星环":"回声之门",verb:s==="钥匙"?"解锁":"穿过"});const g=f?s+"的归途":o?"迷途相遇":r?"失落的"+s:e?"逐风之旅":c.length?c[0].label+"之约":l.length?l[0].label+"的邀请":"拾光之旅";for(const d of p){const{verb:x,label:y}=d;d.prompt={归还:"把"+s+"还给"+y,共舞:"与"+y+"共舞",结伴:"邀请"+y+"同行",挥手:"向"+y+"挥手",敲门:"敲响"+y+"的门",护送至:"护送"+((m=l[0])==null?void 0:m.label)+"到"+y}[x]||x+y}return{title:g,steps:p}}function q_(i,t,e){var U,W;const{text:n,item:s}=t,o=((U=e.find(I=>I.kind==="place"))==null?void 0:U.label)||(/海|鲸/.test(n)?"潮汐深处":/森林|树/.test(n)?"林间":"夜空"),[a,l,c]=/雪|冬/.test(n)?["雪中火种","积雪下面，有一团火一直没有熄灭。","❄"]:/海|船|鲸/.test(n)?["潮汐贝壳","退潮的时候，有只贝壳叫了你的名字。","≈"]:/花|神社|鹿/.test(n)?["月下花种","有一颗种子只在月光下发芽。","❀"]:["迷途星核","有颗星星一直找不到回家的路。","✦"],u=((W=e.find(I=>I.kind==="meet"||I.kind==="give"))==null?void 0:W.label)||"守梦人";function f(I){return/狐/.test(I)?"嘘，听听我尾巴上的铃声。":/鹿/.test(I)?"我角上的光，能照见藏起来的路。":/猫头鹰/.test(I)?"咕，我在树梢看见了另一条路。":/猫/.test(I)?"喵，月亮把秘密藏在了爪印里。":/狗/.test(I)?"汪！我闻到一条熟悉的小路。":/兔/.test(I)?"我的耳朵听见了地下的回声。":/鲸/.test(I)?"跟着我的歌声，别怕深水。":/奶奶|外婆|妈妈/.test(I)?"慢些走，我还记得你小时候的愿望。":/妹妹|弟弟/.test(I)?"你终于来了！我想给你看个秘密。":"我在"+o+"等你很久了。"}const p=t.rescue?"我一路走到这里，却找不到回去的路。":t.lost?"我知道"+s+"掉在哪里了。":/伤心|难过|孤独|哭/.test(n)?"你不用一个人走完这段路。":"你也听见那阵回声了吗？",h=e.find(I=>["meet","give"].includes(I.kind))||e[0],g=[],v=new Set,m=uf(i),d=m?Zo(Qs()):null,x=e.filter(I=>I.kind==="meet"||I.kind==="give").map(I=>I.label).find(I=>{var j;return(j=ho(i,I))==null?void 0:j.memories.some(pt=>pt.id!==i.id)}),y=m||x,M=y&&ho(i,y),E=M==null?void 0:M.memories.find(I=>I.id!==i.id),S=m?M??cn(m):null,_=S==null?void 0:S.form,w=m&&E;function D(I,j){const pt=ho(i,I);return pt?pt.line+" "+j:j}let b="direct",P=null;function O(I,j,pt){const ht=cn(I);P={name:I,line:j,options:pt,rank:i.id==="SKY"||I==="守梦人"?"":ht.rank+" ♥ "+ht.score}}function R(I,j){const pt=I.label;if(I===h)O(u,D(u,f(u)+p),[["一起继续走",j],["问起另一条路",()=>{O(u,l+" 如果绕道去找它，你愿意吗？",[["去找"+a,()=>{b="detour",e.splice(e.indexOf(I)+1,0,{kind:"secret",label:a,verb:"探查",prompt:"探查"+a}),j()}],["先完成约定",j]])}]]),E&&P.options.push([w?"✦ 与"+y+"缔结星契":"✧ 追寻"+y+"的旧梦",()=>{O(y,M.line+" 那场梦留下了一盏灯。我们把它带来吧。",[["接起两场梦",()=>{b=w?"pact":"memory",e.splice(e.indexOf(I)+1,0,{kind:"beacon",label:"旧梦之灯",prompt:"唤回《"+E.title+"》",memory:!0}),j()}],["留在此刻",j]])}]),_&&P.options.push(["✦ "+y+" · "+_.site,()=>{e.splice(e.indexOf(I)+1,0,{kind:"beacon",trial:!0,label:_.site,prompt:"与"+y+"探查"+_.site}),j()}]),d!=null&&d.count&&P.options.push(["♢ 双人秘境 · "+d.site,()=>{e.splice(e.indexOf(I)+1,0,{kind:"beacon",duo:!0,label:d.site,prompt:d.action}),j()}]);else if(I.duo)O(m,d.line,[["听听"+d.names[1]+"的想法",()=>O(d.names[1],d.reply,[[d.action,()=>{b="duet",j()}],["留待下次",j]])]]);else if(I.trial){const ht=()=>O(y,S.voice+" 《"+E.title+"》的光落在这里。"+_.story,[[_.answers[0],()=>{b="trial",j()}],[_.answers[1],()=>O(y,"光慢慢暗了下去。要不要再试一次？",[["再试一次",ht],["让它安睡",j]])]]);ht()}else if(I.memory)O(y,(E.gift?"你送的"+E.gift:"那束星光")+"还在。要把它带到下一场梦吗？",[["一起守护它",j],["把光送回过去",()=>{b=w?"homecoming":"echo",j()}]]);else if(I.kind==="secret")O(u,"它在你手心里发亮。你想把这点光留给谁？",[["送给"+u,()=>{b="bond",Is(i,u,"gift",a),j()}],["让它照亮"+o,()=>{b="beacon",e.splice(e.indexOf(I)+1,0,{kind:"beacon",label:"许愿台",prompt:"在许愿台点灯"}),j()}]]);else if(I.kind==="meet"||I.kind==="give"){const ht=I.kind==="give";O(pt,ht?"这是给我的"+s+"吗？我还以为再也见不到它了。":f(pt)+"要我陪你走一段吗？",[[ht?"把它交给你":"请跟我来",j],["说起"+u,()=>O(pt,(b==="bond"?"我认得那束光。":"原来你们遇见了。")+"我会在这里留一盏灯。",[["点亮约定之灯",()=>{e.splice(e.indexOf(I)+1,0,{kind:"beacon",label:"约定之灯",prompt:"点亮约定之灯"}),j()}]])]])}else j()}function q(I,j){P||O(I,D(I,f(I)),[["下一步去哪儿？",()=>O(I,j?"去找"+j.label+"吧。青色星芒会指路。":"你的故事已经走到尽头，下次也许会不同。",[["谢谢你",()=>{}]])],["晚点见",()=>{}]])}function G(I){const j=P==null?void 0:P.options[I];if(!j)return;const pt=hf(P.name);Is(i,pt,"choice",j[0]),P.main&&v.add(pt),P.main&&g.push(P.name+" · "+j[0]),P=null,j[1]()}function z(I){if(b==="duet")return{named:d.ends[I?0:1],ending:d.names.join("和")+"在"+d.site+"一同"+d.action+"。"+(I?"你把这段回忆带回了伙伴家园。":"它化作星光，为后来的人指路。"),choices:g.slice()};if(b==="trial")return{named:(S.master?"星耀 · ":"")+_.ending[I?0:1],ending:y+"与你唤醒了"+_.site+"。"+_.result[I?0:1]+(S.master?" 从此，两场梦之间多了一扇只有你们能打开的星门。":""),choices:g.slice()};if(E&&["memory","pact","homecoming","echo"].includes(b))return{named:{memory:["昨日来信","隔梦相望"],echo:["回声邮局","逆流的星"],pact:["双梦守望者","并翼星河"],homecoming:["归途灯塔","穿梦信使"]}[b][I?0:1],ending:y+(["homecoming","echo"].includes(b)?"把灯送回了《"+E.title+"》。":"把《"+E.title+"》的灯带到了这里。")+(I?"两场梦在瓶中相连。":"天上多了一道星桥。"),choices:g.slice(),source:E.id};const j=b==="bond"?I?"掌心的约定":"两颗同行星":b==="beacon"?I?"不灭的灯":"星河归途":I?"瓶底留光":"夜空来信",pt=b==="bond"?u+"收下了"+a+"，"+(I?"把一半光藏进了你的口袋。":"你们的影子化作并肩的双星。"):b==="beacon"?o+(I?"从此有了一盏永不熄灭的灯。":"亮起了一条通向银河的小路。"):u+(I?"在瓶底留下一枚印记。":"抬头看着光点飞回星空。");return{named:j,ending:pt,choices:g.slice()}}return{visitor:m,pair:d,partner:S,complete(I){var pt;const j=[];if(m&&v.add(m),d){v.add(d.names[1]);const ht=ff(d,i);j.push(ht?"双人同行 "+ht+" 场 · "+d.site:"小队羁绊未保存")}for(const ht of v){if(ht==="守梦人"||i.id==="SKY")continue;if(!Is(i,ht,"finish",I.named)){j.push("羁绊未保存");continue}const _t=cn(ht);j.push(ht+" ♥ "+_t.score+(_t.unlocked?ht===m||ht===(d==null?void 0:d.names[1])?" · "+_t.stage+(((pt=_t.form)==null?void 0:pt.name)||""):" · 可邀请同行":""))}return j.join("　")},get current(){return P},get branch(){return b},sign:c,begin(I,j){R(I,j),P&&I!==h&&["give","meet"].includes(I.kind)&&(P.line=D(P.name,P.line)),P&&(P.main=!0)},chat:q,choose(I){const j=P==null?void 0:P.main;G(I),j&&P&&(P.main=!0)},ending:z}}const Cs=Math.PI*2;function Y_({d:i,story:t,art:e,scene:n,group:s,put:r,shape:o,glow:a,sparks:l,heights:c,flying:u,gold:f,white:p,burst:h}){const{title:g,steps:v}=X_(t,e.targets,u),m=q_(i,t,v),d=m.visitor?$s(m.visitor,n,e,a,m.partner):null,x=m.pair,y=x==null?void 0:x.names[1],M=y&&cn(y),E=y&&$s(y,n,e,a,M),S=(tt,ft)=>{var X,Y,V;return((Y=(X=m.partner)==null?void 0:X.form)==null?void 0:Y.id)===tt||((V=M==null?void 0:M.form)==null?void 0:V.id)===tt||(x==null?void 0:x.index)===ft||(x==null?void 0:x.count)>=3},_=S("wind",0),w=S("moon",1),D=S("bloom",2);let b=null;function P(tt){if(!(!d||!B()||m.current)){if(b=B(),Is(i,m.visitor,"skill",!0),y&&Is(i,y,"skill",!0),tt(880),At){const ft=w?Gt.length:1;for(let X=0;X<ft&&At;X++)Wt(Gt[Ht],tt);return}bt=!Tt,Pt=x?x.names.join(" × ")+" · "+x.name+" · "+(x.count>=3?"三术合一":x.power):m.visitor+"「"+m.partner.voice+"」",wt=Lt+2300}}const O=new we({color:8911615}),R=s(n),q=s(n),G=s(n),z=(tt,ft,X,Y)=>r(tt,new oe(new Te(ft,X,6,40),Y)),U=new pe(1),W=new Ye,{item:I}=t;if(I==="钥匙"){z(R,.16,.037,f).position.y=.2,o(R,W,f,0,-.16,0,.052,.46,.052);for(const tt of[-.34,-.21])o(R,W,f,.078,tt,0,.15,.044,.052);R.rotation.z=-.54}else if(/信/.test(I)){o(R,W,p,0,0,0,.65,.4,.06);for(const tt of[-1,1])o(R,W,f,tt*.152,.082,.04,.364,.019,.014).rotation.z=tt*.58;o(R,U,O,0,0,.06,.091)}else if(/星|光|砂/.test(I))for(let tt=0;tt<5;tt++){const ft=Cs*tt/5;o(R,U,f,.149*Math.sin(ft),.149*Math.cos(ft),0,.14,.24,.116).rotation.z=-ft}else if(/花|蝶|贝壳|羽毛/.test(I)){const tt=new we({color:16759271});for(let ft=0;ft<7;ft++){const X=Cs*ft/7;o(R,U,tt,.15*Math.sin(X),.15*Math.cos(X),0,.109,.192,.074).rotation.z=-X}o(R,U,f,0,0,.07,.133)}else z(R,.31,.019,f),o(R,U,O,0,0,0,.18,.28,.18);a(R,5372666,1.83,0,.94),z(q,1.46,.037,O),z(q,1.56,.018,f);for(let tt=0;tt<10;tt++){const ft=Cs*tt/10;o(q,U,p,Math.sin(ft)*1.51,Math.cos(ft)*1.51,0,.064,.143,.064).rotation.z=-ft}const j=o(G,U,O,0,.35,0,.12,.24,.12);a(G,6160375,1.4,.35,.91),z(G,.42,.017,O).rotation.x=Math.PI/2;let pt=123;for(const tt of i.id+i.text)pt=Math.imul(pt,31)+tt.codePointAt(0)>>>0;const ht=()=>(pt=Math.imul(pt,1664525)+1013904223>>>0)/4294967296,_t=l(n,165,2.25,4.5,10027007,.14,ht);_t.visible=!1;const et=ht()>.5?1:-1;R.position.set(et*(1.1+ht()*1.45),0,-3-ht()*5),q.position.set(-et*(1.3+ht()*1.3),0,-8-ht()*4),q.rotation.y=et*.22;const lt=(tt,ft)=>u?ft:c(tt.x,tt.z)+1.42,Ct=lt(R.position,6+ht()*3);q.position.y=lt(q.position,8+ht()*4);const Q=s(n),it=s(Q),J=new we({color:16750543});for(let tt=0;tt<8;tt++){const ft=tt*Cs/8;o(it,U,tt%2?J:f,.27*Math.sin(ft),.27*Math.cos(ft),0,.125,.29,.093).rotation.z=-ft}a(it,16751324,2.5,0,.89);const mt=s(Q);z(mt,.39,.024,f),o(mt,U,p,0,0,0,.22,.46,.22),a(mt,16764528,3,0,.93);const K=new Z,$=new Z,St=new Z;let Mt=0,Tt=!1,ct="",Pt="",wt=0,Lt=0,Dt,bt=!1,ot=0;const Et=new Z,B=()=>v[Mt],Ot=["☾","✦","❀"],Gt=Array.from({length:3},()=>Ot[Math.floor(ht()*3)]);let Ht=0,At=!1;const Vt=s(q);z(Vt,.62,.043,f),o(Vt,new Oe(.174,20,12),f,0,.12,0,1),o(Vt,W,f,0,-.11,0,.16,.41,.13),Vt.visible=I==="钥匙";function Wt(tt,ft){if(!(!At||!Tt)){if(tt!==Gt[Ht]){if(D&&b===B()){Pt="花冠护住了已点亮的星纹",wt=Lt+1800,ft(440);return}Ht=0,Pt="星纹熄灭了，按顺序再试一次",wt=Lt+1600,ft(262);return}Ht++,ft(540+Ht*112),Pt="",wt=0,Ht===Gt.length&&(At=!1,Vt.visible=!1,Yt(ft))}}function Yt(tt){const ft=B();if(!(!ft||m.current)){if(!Tt){bt=!bt;return}if(bt=!1,ft.kind==="cross"&&I==="钥匙"&&Ht<Gt.length){At=!0,Pt="",wt=0;return}m.begin(ft,()=>N(ft,tt))}}function N(tt,ft){const X=tt.target;X&&(X.reaction=Lt+2250),tt.kind==="meet"?(Dt&&Dt!==X&&(Dt.arrived=Et.clone()),Dt=X,Et.copy(X.p.position),Pt=tt.verb==="安抚"?tt.label+"放松下来，跟上了你":tt.label+"回应了你，与你同行"):tt.kind==="secret"?(Pt=m.branch==="bond"?"伙伴接住了光，身边亮起一圈星尘。":"远处浮现了一座许愿台。",Dt&&m.branch==="bond"&&a(Dt.p,16751057,2.8,1,.85)):tt.kind==="beacon"?(Pt="暖光穿过了整片夜空。",a(n,16758872,8,0,.9).position.copy(K)):tt.kind==="give"?(Pt=tt.label+"接过了"+I+"，向你点头",Dt===X&&(Dt=null)):tt.kind==="collect"?Pt="你拾起了"+I:tt.kind==="cross"?Pt="门后传来你自己的回声":(Pt=tt.verb==="护送至"?"暖光照亮了归途，伙伴平安到家了":tt.label+"亮起了引路的光",tt.verb==="护送至"&&Dt&&(Dt.arrived=K.clone(),Dt.arrived.z+=1.45,Dt=null)),h(K,Lt),ft(550+Mt*82),wt=Lt+2100,Tt=!1,Mt++,Q.visible=G.visible=R.visible=q.visible=!1}function T(tt,ft){if(ct||B())return;ct=tt==="keep"?"收藏":"放飞";const X={title:g,answer:ct,...m.ending(tt==="keep"),route:v.map(vt=>vt.prompt)},{ending:Y}=X;function V(vt){const L=vt.endings||[vt.adventure].filter(Boolean);vt.endings=[X,...L.filter(k=>(k.named||k.answer)!==X.named)],vt.adventure=X}V(i);let at=!1;try{const vt="dream.v1."+i.id,L=localStorage.getItem(vt);if(L){const k=JSON.parse(L);k.text===i.text&&(V(k),i.endings=k.endings,localStorage.setItem(vt,JSON.stringify(k)),at=!0)}}catch{}Pt=[Jo(i,"end"),Y+(at?" 已写入档案 ":"")+m.complete(X)].filter(Boolean).join("　"),wt=Lt+6500,ot=Lt,ft(1174),_t.position.copy($),_t.position.y-=1.3,_t.visible=!0}function rt(tt,ft,X,Y){Lt=X,E==null||E(ft,Y,tt,!!B()&&b===B(),K,-1),d==null||d(ft,Y,tt,!!B()&&b===B(),K),$.copy(ft);const V=B();for(const H of e.targets)if(H.arrived){const{x:st,z:ut}=H.arrived;H.p.position.set(st,c(st,ut),ut),H.p.rotation.y=.12*Math.sin(tt)}if(Dt&&(V==null?void 0:V.kind)==="give"&&V.target===Dt&&(Dt.arrived=Et.clone(),Dt=null),Dt){const H=innerWidth<600,st=H?.75:1.1,ut=H?3.6:2.4,Nt=St.set(ft.x-st*Math.cos(Y)-ut*Math.sin(Y),0,ft.z+st*Math.sin(Y)-ut*Math.cos(Y)),dt=tt>0,Ut=dt?Math.min(1,(X-(Dt.last||X))*.004):1;Dt.last=X,Et.lerp(Nt,Ut);const Ft=Dt.p,It=/鲸|猫头鹰/.test(Dt.name);Ft.position.set(Et.x,(u?ft.y-(It?-.32:1.08):c(Et.x,Et.z)+(It?2.24:0))+(dt?.08*Math.abs(Math.sin(tt*6)):0),Et.z),Ft.rotation.y=Y+.34*Math.sin(tt*2),It&&/鲸/.test(Dt.name)&&Ft.scale.setScalar(.37)}if(_t.visible){const H=(X-ot)/4400;_t.rotation.y=tt*.85,_t.material.opacity=Math.max(0,1-H),ct==="放飞"&&tt?_t.position.y=$.y-1.3+5*H:_t.scale.setScalar(1-.68*Math.min(H,1)),H>=1&&(_t.visible=!1)}if(G.visible=!!V,R.visible=(V==null?void 0:V.kind)==="collect",q.visible=(V==null?void 0:V.kind)==="cross",Q.visible=(V==null?void 0:V.kind)==="secret"||(V==null?void 0:V.kind)==="beacon",!V)return;if(Q.visible){const H=V.kind==="secret";it.visible=H,mt.visible=!H,Q.position.set(H?-et*4:et*5,0,H?6:-5),Q.position.y=lt(Q.position,H?7:5)+.13*Math.sin(tt*2),Q.rotation.y=Math.atan2(ft.x-Q.position.x,ft.z-Q.position.z),it.rotation.z=tt*.55,K.copy(Q.position)}else if(R.visible)R.position.y=Ct+.15*Math.sin(tt*1.8),R.rotation.y=.76*Math.sin(tt),K.copy(R.position);else if(q.visible)K.copy(q.position);else{const H=V.target;K.copy(H.p.position),V.kind==="place"?(K.y=lt(K,4.8),/星塔|灯塔|小屋/.test(H.name)&&(K.z+=2.3)):/鲸|猫头鹰/.test(H.name)||(K.y+=1.25)}G.position.copy(K),G.position.y+=V.kind==="cross"?1.86:R.visible?.66:.95,j.position.y=.35+.11*Math.sin(tt*3),G.rotation.y=tt;const at=K.x-ft.x,vt=K.z-ft.z,L=Math.hypot(at,vt,u?K.y-ft.y:0);Tt=L<Rt.stopDistance+.46,q.visible&&I==="钥匙"&&(q.rotation.y=Math.atan2(-at,-vt)),Tt?bt=!1:At=!1;const k=Math.atan2(at,-vt)+Y,A="↑↗→↘↓↙←↖"[(Math.round(k*8/Cs)%8+8)%8];Rt.distance=A+" "+Math.ceil(L)+" m"}const Rt={talk:m,frameSpeaker(tt){var vt,L;G.visible=!1;const ft=(vt=m.current)==null?void 0:vt.name,X=e.targets.find(k=>k.name===ft)||((L=v.find(k=>k.label===ft))==null?void 0:L.target);if(!X)return;const Y=X.p.position.clone();Y.y+=X.spirit||/猫头鹰|鲸/.test(X.name)?0:/鹿/.test(X.name)?1.35:/猫|狗|兔|狐/.test(X.name)?1.05:1.35;const V=X.spirit?1.15:/鲸/.test(X.name)?6:tt.aspect<.7?2.9:2.45,at=/鲸/.test(X.name)?new Z().subVectors(tt.position,Y):new Z(0,0,1).applyQuaternion(X.p.quaternion);at.y=0,at.lengthSq()<.001&&(at.z=1),at.setLength(V),tt.position.copy(Y).add(at),tt.position.y+=.24,Y.y-=V*.13,tt.lookAt(Y)},cast:P,get boost(){return bt&&b===B()?_?(x==null?void 0:x.index)===0||(x==null?void 0:x.count)>=3?3:2:1.35:1},get stopDistance(){var tt,ft;return D&&b===B()&&((tt=B())==null?void 0:tt.kind)!=="cross"?4:((ft=B())==null?void 0:ft.kind)==="cross"?I==="钥匙"?3.65:.65:2},title:g,steps:v,code:Gt,symbols:Ot,rune:Wt,get locked(){return At},get progress(){return Ht},update:rt,act:Yt,finish:T,get destination(){return bt?K:null},get guide(){return bt},stop(){bt=!1},get nearby(){return Tt},get step(){return B()},get index(){return Mt},get answer(){return ct},get message(){return Lt<wt?Pt:""}};return Rt}const Yo=Math.PI*2;function K_({scene:i,group:t,shape:e,ball:n,box:s,cone:r,ink:o,gold:a,white:l,heights:c,material:u,lit:f,glow:p,moving:h,rng:g,text:v,art:m,compact:d,batch:x,flying:y}){const M=R=>R.test(v),E=u(8009282),S=u(12987942),_=u(16772561),w=u(2184310),D=(R,q)=>t(i,R,c(R,q),q),b=(R,q,G,z,U,W,I,j)=>e(R,s,q,G,z,U,W,I,j),P=(R,q,G,z,U)=>{const W=new Z(...G),I=new Z(...z),j=I.clone().sub(W),pt=W.lerp(I,.5);e(R,new Pe(.64,1,1,7),q,pt.x,pt.y,pt.z,U,j.length(),U).quaternion.setFromUnitVectors(new Z(0,1,0),j.normalize())},O=M(/狐狸|猫咪|小狗|兔子/)?1.65:0;if(M(/鹿/)){const R=D(O,-1.45),q=m.register(R,"星角鹿"),G=u(M(/白鹿|雪鹿/)?16773858:13138759);e(R,n,G,0,.88,0,.34,.38,.61),e(R,n,G,0,1.19,.33,.235,.47,.233).rotation.x=.27;const z=t(R,0,1.57,.46);e(z,n,G,0,0,0,.33,.32,.34),e(z,n,_,0,-.108,.235,.207,.154,.183),e(z,n,o,0,-.066,.402,.076,.048,.04);for(const U of[-1,1]){e(z,n,G,U*.353,.154,0,.091,.205,.081).rotation.z=-U*.86,e(z,n,o,U*.168,.024,.282,.047,.067,.035),e(z,n,l,U*.16,.045,.31,.014);for(const j of[-.33,.31])P(R,G,[.16*U,.07,j],[.196*U,.88,j],.069),e(R,n,o,U*.16,.066,j,.075,.071,.09);for(let j=0;j<5;j++)e(R,n,l,U*(.25+.056*Math.sin(j*.79)),1+j%2*.081,j*.122-.26,.03);const W=[[U*.13,.2,0],[U*.23,.51,-.06],[U*.45,.68,-.1],[U*.52,.88,-.08]];for(let j=1;j<W.length;j++)P(z,a,W[j-1],W[j],.046-j*.006);P(z,a,W[1],[U*.17,.76,-.1],.023),P(z,a,W[2],[U*.36,.93,-.08],.021);const I=e(z,new pe(.048),a,...W[3],1,1.53,1);p(I,16761975,.61,0,.83)}h.push(U=>{R.rotation.y=-.42+.18*Math.sin(U),z.rotation.x=Math.sin(U*.82)*.11+q.energy*.48,z.rotation.z=.09*Math.sin(U*1.44),y&&(R.position.y=4+.2*Math.sin(U))})}if(M(/猫头鹰|夜枭/)){const R=t(i),q=m.register(R,"月光猫头鹰");e(R,n,E,0,0,0,.34,.435,.28),e(R,n,_,0,-.12,.1,.26,.29,.22);for(const G of[-1,1]){e(R,r,E,G*.205,.374,0,.139,.228,.13).rotation.z=-G*.33;for(const[U,W,I]of[[_,.194,.184],[a,.312,.109],[o,.365,.084],[l,.44,.019]])e(R,n,U,G*.14,.119,W,I);const z=t(R,G*.263,.022,0);for(let U=0;U<4;U++)e(z,n,U%2?w:E,G*(.21+U*.037),.04-U*.064,0,.288,.076,.08);h.push(U=>z.rotation.z=G*Math.sin(U*5)*.54)}e(R,r,a,0,.005,.366,.057,.152,.058).rotation.x=-2.93,h.push(G=>R.position.set(1+.58*Math.sin(G*.73),(y?5.6:2.14)+.21*Math.cos(G*1.5)+q.energy,-1.36))}if(M(/神社|鸟居|古寺|寺庙|樱花/)){const R=D(0,-6.8),q=m.register(R,"朱砂鸟居");for(const z of[-1,1]){b(R,S,2*z,2,0,.34,4.9,.35),b(R,o,2*z,.3,0,.44,1,.46),b(R,a,2*z,.82,0,.45,.075,.47),b(R,o,2*z,4.06,0,.69,.18,.6);for(let U=0;U<3;U++){const W=z*(1.34-U*.388);b(R,E,W,3.23,0,.023,.55,.023);const I=e(R,n,S,W,2.92,0,.165,.203,.165);e(R,n,a,W,2.731,0,.096,.041,.096),p(I,16750135,5,0,.89)}}b(R,S,0,3.55,0,5.64,.24,.22),b(R,S,0,4.33,0,6.16,.27,.48),b(R,o,0,4.53,0,6.7,.22,.71),b(R,E,0,3.97,.16,.58,.84,.13),e(R,new pe(.16),a,0,3.96,.26,1,1.55,.5);for(const z of[-1,1])b(R,o,z*3.39,4.62,0,.86,.21,.71).rotation.z=z*.24;const G=p(R,16756313,4,3.25,.25);h.push(z=>G.material.opacity=.19+.07*Math.sin(z)+q.energy*.62)}if(M(/灯塔|海岸|海边|海岛|航海/)){const R=D(4,-9),q=m.register(R,"引航灯塔");e(R,new Js(1),o,0,-.25,0,3,1.12,2.7);for(let W=0;W<6;W++)e(R,new Pe(1-(W+1)*.065,1-W*.065,1,16),W%2?_:S,0,W+1,0,1);e(R,new Pe(1,1,.2,16),w,0,6.55,0,1),e(R,new Pe(.58,.58,1,12),a,0,7.1,0,1),e(R,r,S,0,8,0,1,.95,1);for(let W=0;W<6;W++)b(R,o,.58*Math.sin(W*Yo/6),7.1,.58*Math.cos(W*Yo/6),.08,1.16,.08);const G=p(R,16767626,6,7,.9),z=t(R,0,7,0),U=e(z,r,new we({color:16772513,transparent:!0,opacity:.09,depthWrite:!1,blending:Hs}),0,0,6,1.5,12,1.5);U.rotation.x=-Math.PI/2,h.push(W=>{z.rotation.y=W*.59,G.material.opacity=.59+.32*Math.cos(W*.59)+q.energy})}if(M(/木屋|雪夜|雪村|小屋|山村|风车/)){const R=D(2.5,-6),q=m.register(R,"松林小屋");b(R,E,0,1,0,3.6,2.55,3);for(const z of[-1,1])b(R,M(/雪/)?_:w,z,2.75,0,2.7,.25,3.65).rotation.z=-z*.62,b(R,a,z*1.08,1.3,1.51,.72,.83,.06),b(R,E,z*1.08,1.3,1.56,.07,.85,.056),b(R,E,z*1.08,1.3,1.56,.74,.07,.056);e(R,new An(2.53,1.39,4),E,0,2.78,0,1,1,.83).rotation.y=Math.PI/4,b(R,o,0,.74,1.536,.83,1.73,.09),b(R,E,1,3.31,0,.52,1.7,.62);const G=p(R,16758097,3,1.27,.62);if(G.position.z=1.64,h.push(z=>G.material.opacity=.46+.06*Math.sin(z*3)+q.energy),M(/风车/)){const z=t(R,0,3.03,1.96);for(let U=0;U<4;U++){const W=t(z);W.rotation.z=U*Yo/4,b(W,E,0,1.31,0,.105,2.62,.1),b(W,_,.25,1.71,0,.44,1.65,.07)}e(z,n,a,0,0,.1,.23),h.push(U=>z.rotation.z=U*.48)}}if(M(/樱花|桃花|枫叶|秋天|落叶/)){const R=M(/枫叶|秋天|落叶/),q=f(R?16750139:16759519),G=Array.from({length:d?120:260},()=>[g()*22-11,g()*9,g()*22-11]),z=x(new fi(.052),q,G.length,(W,I)=>{W.position.set(...G[I]),W.scale.set(.82,1.44,.32),W.rotation.set(0,I*.23,I)}),U=new ke;h.push(W=>{for(let I=0;I<z.count;I++){const[j,pt,ht]=G[I];U.position.set(j+.58*Math.sin(W+I),(pt+9-W*.57%9)%9,ht+.39*Math.cos(I+W)),U.rotation.set(W+I,I,W*.83+I),U.scale.set(.82,1.44,.32),U.updateMatrix(),z.setMatrixAt(I,U.matrix)}z.instanceMatrix.needsUpdate=!0})}}const Z_=[{kind:"人物",name:"紫色星月礼裙，宽裙摆收腰",radii:[9,7,5,3,5,4],color:"紫",detail:"星月",finish:"绒毛"},{kind:"人物",name:"青色羽翼斗篷",radii:[8,1,3,6,4,2],color:"青",detail:"羽翼",finish:"金属"},{kind:"人物",name:"粉色荷花裙",radii:[9,7,5,3,5,4],color:"粉",detail:"花瓣",finish:"水晶"},{kind:"人物",name:"银色收腰长袍",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"},{kind:"动物",name:"橙色狐狸，圆肚细颈",radii:[9,7,5,3,5,4],color:"橙",detail:"花瓣",finish:"金属"},{kind:"动物",name:"白色猫咪",radii:[9,7,5,3,5,4],color:"白",detail:"花瓣",finish:"金属"},{kind:"动物",name:"金色小狗",radii:[9,7,5,3,5,4],color:"金",detail:"花瓣",finish:"金属"},{kind:"动物",name:"银灰兔子",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"绒毛"},{kind:"建筑",name:"蓝色流线尖塔",radii:[9,6,4,3,2,1],color:"蓝",detail:"流苏",finish:"金属"},{kind:"建筑",name:"紫色洋葱圆顶",radii:[9,6,4,3,2,1],color:"紫",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"青色宝塔飞檐",radii:[9,6,4,3,2,1],color:"青",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"红色锥形钟楼",radii:[9,6,4,3,2,1],color:"红",detail:"花瓣",finish:"金属"},{kind:"物件",name:"金色流苏提灯",radii:[9,6,4,3,2,1],color:"金",detail:"流苏",finish:"金属"},{kind:"物件",name:"蓝水晶花瓶",radii:[9,7,5,3,5,4],color:"蓝",detail:"花瓣",finish:"水晶"},{kind:"物件",name:"粉色莲花灯",radii:[4,7,8,7,5,3],color:"粉",detail:"花瓣",finish:"金属"},{kind:"物件",name:"银色魔法瓶",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"}];function J_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Le;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){const f=i[u];let p=0,h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(e){let u=0;const f=[];for(let p=0;p<i.length;++p){const h=i[p].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+u);u+=i[p].attributes.position.count}l.setIndex(f)}for(const u in r){const f=qc(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<f;++p){const h=[];for(let v=0;v<o[u].length;++v)h.push(o[u][v][p]);const g=qc(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function qc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const f=u.isInterleavedBufferAttribute?ln:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new Tn(o,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const f=l/e;for(let p=0,h=u.count;p<h;p++)for(let g=0;g<e;g++){const v=u.getComponent(p,g);a.setComponent(p+f,g,v)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const $_=new Float64Array(1);new Int32Array($_.buffer);const ji=Math.PI*2,Q_={金:16759368,银:11782911,白:16774370,蓝:3565252,青:1617071,绿:5815156,紫:10247900,粉:15892648,红:12598352,橙:15429937,黑:2498617,棕:8737331};function $i(i,t,e,n,s,r=0,o=!1){const a=new ul(i.map((h,g)=>new kt(h,t*g/(i.length-1)))),l=[],c=[],u=o?32:64,f=o?14:32;a.getPoints(f).forEach(({x:h,y:g},v)=>{for(let m=0;m<u;m++){const d=ji*m/u,x=e*h*(1+s*Math.cos(n*d+r*v/f));l.push(Math.cos(d)*x,g,Math.sin(d)*x);const y=v*u+m,M=v*u+(m+1)%u;v&&c.push(y-u,y,M,M,M-u,y-u)}});const p=new Le;return p.setAttribute("position",new le(l,3)),p.setIndex(c),p.computeVertexNormals(),p}function j_({scene:i,group:t,shape:e,put:n,ball:s,ink:r,white:o,gold:a,glow:l,moving:c,rng:u,text:f,heights:p,flying:h,compact:g}){const v=[],m=new je({color:16762999,metalness:.52,roughness:.23,emissive:5580808}),d=(b,P=.44)=>new je({color:b,roughness:P,side:Sn});function x(b,P=null){const O=Z_.filter(G=>G.kind===b),R=O[P??Math.floor(u()*O.length)],q=new Qt(Q_[R.color]).offsetHSL((u()-.5)*.045,0,0);return{...R,color:q,fold:6+Math.floor(u()*8),curve:R.radii.map(G=>G/9*(.91+u()*.18))}}const y=(b,P,O,R=m,q=.012)=>{const G=n(b,new oe(new Te(P,q,8,44),R),0,O);return G.rotation.x=Math.PI/2,G};function M(b,P,O,R){const q=new Ru(P.map(G=>new Z(...G)));return n(b,new oe(new dl(q,18,O,7),R))}function E(b,P){const O={p:b,name:P,energy:0};return v.push(O),O}function S(b,P){const O=/紫色|紫裙/.test(f)?0:/粉色/.test(f)?2:null,R=x("人物",O),{color:q,curve:G,fold:z}=R,U=/魔女|魔法师|巫师|女巫|星术师/.test(P),W=/公主|王子|国王|女王/.test(P),I=/探险家|旅人|水手/.test(P),j=/精灵/.test(P);U&&q.set(5719725),W&&q.set(12337516),I&&q.set(3437690),j&&q.set(4832412);const pt=d(q,R.finish==="金属"?.3:.56),ht=d(/奶奶|爷爷|老人/.test(P)?13222869:3482423),_t=d(16762777),et=d(16157831),lt=t(b,0,1.5,0),Ct=E(b,P);if(U){e(lt,s,pt,0,.263,-.04,.52,.052,.46),n(lt,new oe($i([1,.85,.57,.43,.2,.012],.67,.316,8,.04),pt),0,.245,-.04).rotation.z=.19,y(lt,.29,.348,m,.027),e(lt,new pe(.071),a,-.13,.916,-.04,1,1.62,1);const K=t(b,.58,.15,.18);e(K,new Pe(.025,.034,1.59,7),m,0,.72,0,1);const $=e(K,new pe(.13),a,0,1.64,0,1,1.55,1);l($,9559807,1.13,0,.82),c.push(St=>{$.rotation.y=St,K.position.y=.19+.06*Math.sin(St*2)})}else if(W){y(lt,.235,.286,m,.039);for(let K=0;K<9;K++){const $=K*ji/9;e(lt,new An(.076,.202,5),m,Math.sin($)*.23,.38,Math.cos($)*.23,1,K%3?1:1.47,1)}e(lt,new pe(.063),a,0,.352,.281,1,1.44,1)}else if(I)e(lt,s,pt,0,.222,0,.42,.044,.39),e(lt,s,pt,0,.281,0,.291,.164,.284),y(lt,.288,.301,m,.021),e(b,s,ht,0,.881,-.235,.308,.331,.183);else if(j){for(const K of[-1,1])e(lt,s,_t,.294*K,.01,0,.064,.174,.064).rotation.z=-K*.95,e(lt,s,m,.357*K,.1,0,.022);y(lt,.24,.433,a,.012)}const Q=[.44,.37,.275,.172,.196,.15].map((K,$)=>K*(.75+.32*G[$])),it=.34+u()*.13;n(b,new oe($i(Q,1.22-it,1,z,.076,1.8),pt),0,it),y(b,Q[0],it+.01,m,.019),y(b,Q[3]+.012,it+(1.22-it)*.6,m,.029),e(b,s,_t,0,1.236,0,.093,.13,.092),e(lt,s,_t,0,0,0,.26,.274,.246),e(lt,s,ht,0,.066,-.068,.302,.285,.265);for(let K=-4;K<=4;K++){const $=K*.285;e(lt,s,ht,.232*Math.sin($),.184+.027*Math.sin(K),.218*Math.cos($),.077,.108+.03*Math.cos(K),.06).rotation.z=.39}const J=[],mt=[];for(const K of[-1,1]){const $=K;e(lt,s,ht,$*.245,.01,.04,.062,.193,.11),e(lt,s,ht,$*.237,.221,-.086,.118,.118,.118),e(lt,s,m,$*.25,-.14,.106,.025,.047,.025),mt.push(e(lt,s,r,$*.103,.001,.226,.035,.05,.023)),e(lt,s,o,$*.095,.019,.246,.011),e(lt,s,et,$*.147,-.062,.196,.042,.019,.013),M(lt,[[.065*$,.079,.233],[.108*$,.091,.218],[.144*$,.078,.199]],.009,ht);const St=t(b,$*.173,1.158,0);e(St,s,pt,0,-.061,0,.107,.125,.107),e(St,s,_t,0,-.279,0,.055,.185,.056),y(St,.058,-.39,m,.011),e(St,s,_t,0,-.47,0,.06,.083,.053),e(St,s,_t,.044,-.455,.029,.03,.048,.026);const Mt=t(b,$*.102,.57,0);e(Mt,s,o,0,-.26,0,.075,.275,.077),e(Mt,s,pt,0,-.504,.034,.094,.072,.139),e(Mt,s,m,0,-.48,.144,.043,.027,.025),J.push({arm:St,leg:Mt,sign:K});for(let Tt=0;Tt<5;Tt++){const ct=Tt*ji/5;e(lt,s,Tt%2?a:pt,$*.217+Math.cos(ct)*.042,.178+.043*Math.sin(ct),.186,.034,.032,.027)}}M(lt,[[-.039,-.084,.231],[0,-.097,.232],[.039,-.084,.231]],.007,d(11289675)),y(b,.171,1.202),e(b,new pe(.054),a,0,1.12,.202,1,1.4,1);for(let K=0;K<z;K++){const $=ji*K/z;e(b,new pe(.028),a,Math.sin($)*Q[0],it-.024,Math.cos($)*Q[0],1,1.55,1)}if(j||h||R.detail==="羽翼")for(const K of[-1,1])for(let $=0;$<6;$++){const St=e(b,s,d($%2?16768957:16774655),K*(.38+$*.029),.83+$*.07,-.21,.085,.34+$*.036,.046);St.rotation.z=K*(-1.99+$*.23)}return c.push(K=>{lt.rotation.z=.05*Math.sin(K*1.5)+Ct.energy*.26,lt.rotation.y=.12*Math.sin(K*.9),mt.forEach($=>$.scale.y=.05*(Math.cos(K*2+1.3)>.996?.14:1))}),{limbs:J,state:Ct}}function _(b,P,O){const R=/狐/.test(b),q=/兔/.test(b),G=/狗|犬/.test(b),z=x("动物",R?0:G?2:q?3:1),U=d(/白/.test(b)?16774107:/黑/.test(b)?3156288:/橘|橙/.test(b)?14846526:z.color,.86),W=d(16773849),I=d(16160662),j=[0,1.62,-.75][P],pt=[-1,-2.35,-3.76][P],ht=/睡|打盹/.test(O),_t=/跳|蹦/.test(O),et=/跑|追/.test(O),lt=t(i,j,0,pt),Ct=t(lt,0,1.07,.05),Q=E(lt,b);n(lt,new oe($i(z.curve.map((J,mt)=>[.24,.35,.37,.315,.24,.175][mt]*(.74+.42*J)),.87,1,z.fold,.018),U),0,.06),e(lt,s,W,0,.49,.256,.196,.314,.117),e(Ct,s,U,0,0,0,.468,.389,.394);for(const J of[-1,1]){const mt=t(Ct,.305*J,.235,0);mt.rotation.z=J*(G?-2.78:-.26);const K=q?.75:G?.43:R?.405:.295;for(const $ of[!1,!0]){const St=$i(G?[.65,1,.89,.03]:q?[.55,1,.79,.01]:[1,.81,.48,.01],K*($?.7:1),$?.091:.15,6,.016),Mt=n(mt,new oe(St,$?I:U),0,.012,$?.082:0);Mt.scale.z=.63}if(e(Ct,s,W,J*.092,-.092,.344,.147,.104,.091),e(Ct,s,r,J*.17,.019,.366,.068,.089,.04),e(Ct,s,o,J*.154,.05,.402,.019),e(Ct,s,I,J*.277,-.075,.313,.058,.026,.022),e(lt,s,W,J*.19,.12,.29,.145,.105,.164),!G&&!q)for(let $=0;$<3;$++)M(Ct,[[J*.148,-.1,.424],[J*.33,-.098+$*.026,.419],[J*.54,-.141+$*.06,.394]],.004,o)}e(Ct,s,r,0,-.058,.446,.05,.035,.034);const it=t(lt,.227,.16,-.16);M(it,[[0,0,0],[.31,.14,.01],[.49,.53,.01],[.37,.78,0]],R?.173:.083,U),e(it,s,W,.37,.78,0,R?.169:.086),y(lt,.265,.743,m,.03),e(lt,s,a,0,.67,.298,.064),c.push(J=>{lt.position.x=j+(et?Math.sin(J*1.8)*1.2:0),lt.position.z=pt+(et?Math.cos(J*1.8)*.66:0),lt.position.y=(_t||et?Math.abs(Math.sin(J*4))*(_t?.54:.14):0)+(h?4.24+.14*Math.sin(J):p(lt.position.x,lt.position.z))+Q.energy*.4,Ct.rotation.z=.091*Math.sin(J*1.44)+Q.energy*.36;const mt=ht?1-Q.energy:0;Ct.rotation.x=mt*.56+Q.energy*.21,lt.scale.y=1-mt*.41+Math.sin(J*2)*.015,it.rotation.z=Math.sin(J*(G?6:2)+Q.energy*3)*(.24+.52*Q.energy),lt.rotation.y=.19*Math.sin(J)})}function w(b,P,O,R){const q=t(i,b,p(b,P)-.24,P),G=x("建筑",R%4),z=.78+u()*.61,U=R%2?8:12,W=d(new Qt(6574474).lerp(G.color,.2)),I=d(G.color.clone().multiplyScalar(.6)),j=new Pe(z,z*1.1,O,U);n(q,new oe(j,W),0,O/2);const pt=G.curve.map((Q,it)=>Q*[1,.95,.72,.6,.44,.2][it]+(R%4===1?Math.sin(it*.63)*.35:0)),ht=O+z*2.14;n(q,new oe($i(pt,z*2.14,z*1.26,U,.056,0,g),I),0,O),e(q,new pe(.12),a,0,ht,0,1,2.8,1);const _t=[],et=[];for(let Q=0;Q<Math.floor(O);Q++)for(let it=0;it<8;it++){const J=ji*(it+.5)/8,mt=new ll(.105,.32,g?1:3,g?4:6);mt.translate(Math.sin(J)*z*(1.075-Q*.1/O),Q+.6,Math.cos(J)*z*(1.075-Q*.1/O)),et.push(mt)}for(const Q of[.36,O-.25,O,O+.12])_t.push(new Te(z*(Q<1?1.1:1.055),.041,g?4:6,g?18:32).rotateX(Math.PI/2).translate(0,Q,0));for(const[Q,it]of[[_t,m],[et,a]])n(q,new oe(J_(Q),it)),Q.forEach(J=>J.dispose());const lt=E(q,"星塔"),Ct=l(q,16759648,2.9,ht,.46);c.push(Q=>Ct.material.opacity=.38+.14*Math.sin(Q+R)+lt.energy)}function D(){const b=x("物件",/灯/.test(f)?0:/花瓶/.test(f)?1:3),P=t(i,1.66,h?5.12:1.43,-.32),O=E(P,/灯/.test(f)?"愿灯":"星瓶"),R=new id({color:b.color,emissive:b.color,emissiveIntensity:.42,roughness:.15,clearcoat:1,transparent:!0,opacity:.65,side:Sn});n(P,new oe($i(b.curve,.62,.31,b.fold,.145,2),R),0,-.31);for(const G of[-1,1])y(P,.31*b.curve[G<0?0:5],.31*G,m,.022);e(P,new pe(.119),a,0,0,0,1,1.65,1);const q=l(P,b.color,1.96,0,.65);M(P,[[-.14,.29,0],[-.17,.47,0],[0,.59,0],[.17,.47,0],[.14,.29,0]],.015,m);for(let G=0;G<6;G++){const z=ji*G/6,U=.3*b.curve[0];e(P,new pe(.04),m,U*Math.sin(z),-.38,U*Math.cos(z),1,2.5,1)}c.push(G=>{P.rotation.y=G*.63+O.energy*3,P.position.y=(h?5.1:1.42)+.095*Math.sin(G),q.material.opacity=.58+.21*Math.sin(G*2)+O.energy})}return{person:S,animal:_,tower:w,relic:D,register:E,targets:v}}const Ei=Math.PI*2;function tx(i,t,e,n,s=!1){const r=new js,o=W_(i.text+df(i.text)),a=o.text,l=i.plan,c=pf(a,l),u=l?[...l.places,...l.objects,...l.events,l.mood,l.action,a].join(" "):a,f=X=>X.test(u),p=f(/樱花|桃花|秋天|枫叶|落叶/),h=f(/灯塔|海|鲸|船|潜水|游泳|沙滩|湖|水面|河流|水下|大水/),g=p||f(/鹿|神社|木屋|树|森|林|花|草|山|公园|猫|狗|兔|狐狸/),v=f(/雪|冰川|冬天/),m=f(/城|宫殿|塔楼|学校|街|楼|家|房|村|车站|小镇|教室/),d=c||f(/飞|云端|天空|宇宙|星空|太空/),x=f(/雨|风暴/),y=f(/落日|夕阳|晚霞|黄昏|日出|火焰/),M=f(/黑暗|害怕|逃|追赶|恐怖|噩梦|焦虑|紧张|恐惧|不安/),E=new Qt(p?"#ff97c9":y?"#ff9969":v?"#a6e9ff":M?"#da5985":i.hue),S=new Qt(p?"#ffaccb":y?"#ff9261":M?"#8e477e":g?"#81d8cb":h?"#68bfff":"#c28aff").lerp(E,.22),_=t()*30;r.fog=new ds(S,.032);const w=X=>new je({color:X,roughness:.62}),D=X=>new we({color:X});function b(X,Y,V=0,at=0,vt=0){return Y.position.set(V,at,vt),X.add(Y),Y}const P=(...X)=>b(X[0],new be,...X.slice(1)),O=new Ye,R=new Oe(1,s?14:24,s?10:16),q=new Js(1),G=new An(1,1,9);function z(X,Y,V,at,vt,L,k,A=k,H=k){const st=b(X,new oe(Y,V),at,vt,L);return st.scale.set(k,A,H),st}const U=D(16770976),W=D(16775137),I=w(1381938),j=w(4405873),pt=w(v?13171455:2583668);r.add(new er(16772863,10060478,1.22));const ht=b(r,new us(16768693,2.35),-8,14,6);ht.castShadow=!0,Object.assign(ht.shadow.camera,{left:-16,right:16,bottom:-16,top:16,near:.3,far:45}),ht.shadow.camera.updateProjectionMatrix(),ht.shadow.mapSize.set(1024,1024),ht.shadow.normalBias=.026,ht.shadow.bias=-35e-5,b(r,new us(E,2.25),4,4,-7);const _t=b(r,new Iu(16759399,0,5),0,0,0),et={value:0},lt=new Rn({side:Qe,depthWrite:!1,uniforms:{clock:et,base:{value:S},light:{value:E},seed:{value:_}},vertexShader:`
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
 }`}),Ct=z(r,new Oe(1,64,32),lt,0,0,0,54),Q=n(r,4800,42,32,16775935,.14,t),it=z(r,R,W,-5,8,-25,3.15);e(it,E,4.8,0,.85);const J=(X,Y)=>h?0:Math.sin(X*.33+_)*Math.cos(Y*.41)*.53+.25*Math.sin(Y*.68+X*.15),mt=new hi(86,86,s?80:148,s?80:148);mt.rotateX(-Math.PI/2);const K=mt.attributes.position;for(let X=0;X<K.count;X++)K.setY(X,J(K.getX(X),K.getZ(X)));mt.computeVertexNormals();const $=w(v?11131642:g?1393746:4206693),St=new Rn({uniforms:{clock:et,base:{value:S}},vertexShader:`
 varying vec3 v;uniform float clock;void main(){v=position;v.y=.06*sin(v.x*1.7+clock)+.07*cos(v.z*2.-clock);gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:`
 varying vec3 v;uniform float clock;uniform vec3 base;
 void main(){vec3 n=normalize(cameraPosition-v);float d=length(cameraPosition-v);
 float wave=sin(16.*v.z+clock+2.*sin(v.x*2.+clock+v.z)+sin(8.*v.x+v.z*9.)+sin(v.x*14.-v.z*17.+clock));
 float b=pow(max(dot(normalize(-n.xz),normalize(vec2(-5.,-25.)+vec2(wave*3.,0.))),0.),75.);
 vec3 col=mix(vec3(.006,.028,.115),base,.08+.042*wave+.56*exp(-.26*d)+smoothstep(4.,45.,d)*.9);
 col+=vec3(1.,.78,.55)*b*smoothstep(.25,1.,wave)*smoothstep(2.,12.,d);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});b(r,new oe(mt,h?St:$)).receiveShadow=!0;const Mt=new ke;function Tt(X,Y,V,at){const vt=b(r,new Ks(X,Y,s?Math.ceil(V*(V>800?.38:V>=120?.73:1)):V));for(let L=0;L<V;L++)at(Mt,L),Mt.updateMatrix(),L<vt.count&&vt.setMatrixAt(L,Mt.matrix);return vt}Tt(G,j,64,(X,Y)=>{const V=Y*Ei/64,at=26+t()*10,vt=4+t()*12;X.position.set(Math.cos(V)*at,-1,Math.sin(V)*at),X.scale.set(4+t()*5,vt*2,6)});const ct=[];if(g||v||!h&&!m&&!d){for(let X=0;X<245;X++){const Y=t()*46-23,V=t()*46-23;if(Math.abs(Y)<3||Math.hypot(Y,V-4)<5)continue;const at=1+t()*4;p&&Math.abs(Y)<3.2+.65*at&&V>-12&&V<7||f(/木屋|风车|雪夜/)&&Math.hypot(Y-2.5,V+6)<5||ct.push([Y,J(Y,V)-.2,V,at])}Tt(O,I,ct.length,(X,Y)=>{const[V,at,vt,L]=ct[Y];X.position.set(V,at+L*.26,vt),X.scale.set(.16,L*.9,.16)}),Tt(p?new Js(1):G,p?w(f(/枫叶|秋天|落叶/)?15297323:16753103):v?w(13493758):pt,ct.length*3,(X,Y)=>{const[V,at,vt,L]=ct[Math.floor(Y/3)],k=Y%3;X.position.set(V,at+L*(.46+.22*k),vt),X.scale.setScalar(L*(.28-k*.045)),X.scale.y=L*.56,p&&(X.position.x+=Math.sin(Y*3.7)*.38*L,X.position.y=at+L*(.67+k*.13),X.scale.set(.37*L,.26*L,.34*L))})}const Pt=[],wt=[];let Lt=0;const Dt=f(/快乐|开心|温馨|温暖|喜悦|幸福|兴奋|愉悦/),bt=f(/平静|宁静|安详|思念|想念|怀念/);Dt&&S.lerp(new Qt("#ffc584"),.42),bt&&E.lerp(new Qt("#9fdfff"),.36);const ot=[...o.people,...(l==null?void 0:l.people)||[]],Et=j_({scene:r,group:P,shape:z,put:b,ball:R,ink:I,white:W,gold:U,glow:e,moving:Pt,rng:t,text:a,heights:J,flying:c,compact:s});f(/灯笼|提灯|灯盏|魔法瓶|花瓶|水晶瓶|愿灯|一盏|神灯/)&&Et.relic(),K_({scene:r,group:P,shape:z,ball:R,box:O,cone:G,ink:I,gold:U,white:W,heights:J,material:w,lit:D,glow:e,moving:Pt,rng:t,text:a,art:Et,compact:s,batch:Tt,flying:c});for(const[X,Y]of[...new Set(ot)].filter(V=>V&&!/^(无|自己|我|没有|未知)$/.test(V)).slice(0,4).entries()){const V=o.action(Y),at=/追逐|奔跑|跑步|追赶|逃跑/.test(V),vt=/跳舞|起舞|旋转/.test(V),L=/跳跃|蹦跳|跳起来/.test(V),k=/低头|鞠躬|哭|点头/.test(V),A=P(r),{limbs:H,state:st}=Et.person(A,Y);/小孩|孩子|小朋友/.test(Y)&&A.scale.setScalar(.73);const ut=(X%2?1:-1)*((s?1.14:1.65)+Math.floor(X/2)*1.4),Nt=-1-X*.8;Pt.push(dt=>{const Ut=Math.sin(dt*(at?7:2)+X),Ft=ut+(at?1.5*Math.sin(dt):0);A.position.set(Ft,c?4.15+.32*Math.sin(dt+X):J(Ft,Nt),Nt),(L||vt)&&(A.position.y+=Math.abs(Math.sin(dt*3.1))*(L?.46:.15)),A.rotation.x=k?.27+.22*Math.sin(dt*2.5):0,A.rotation.z=vt?.12*Math.sin(dt*3):0,A.rotation.y=vt?dt*1.5:-ut*.23;for(const{arm:It,leg:Jt,sign:ee}of H)It.rotation.z=ee===1&&(/挥手|招手/.test(V)||st.energy>.08)?2.54+.42*Math.sin(dt*5):ee*(c?1.42:vt?1.8+Ut*.55:.27),It.rotation.x=ee*Ut*(at?.78:.1),Jt.rotation.x=-ee*Ut*(at?.76:.09)}),e(A,16768407,1.3,1.25,.22)}if(c){for(let at=0;at<7;at++){const vt=at*Ei/7,L=P(r,Math.sin(vt)*12,5+Math.sin(vt*.5)*6,-Math.cos(vt)*12);L.rotation.y=-vt,wt.push(L);for(const k of[1.86,2.01])b(L,new oe(new Te(k,.022,8,80),k<2?U:W));for(let k=0;k<12;k++){const A=Ei*k/12,H=z(L,new pe(.08),W,Math.sin(A)*1.935,Math.cos(A)*1.935,0,1,k%3?1:2.8,1);H.rotation.z=-A,(!s||k%3===0)&&e(H,E,.93,0,.63)}Pt.push(k=>L.rotation.z=k*.16+at)}const X=D(16772863);X.transparent=!0,X.opacity=.062,X.depthWrite=!1;const Y=Array.from({length:24},()=>[t()*44-22,1+t()*10,t()*44-22]);Tt(new Oe(1,9,6),X,120,(at,vt)=>{const[L,k,A]=Y[Math.floor(vt/5)];at.position.set(L+vt%5-2,k+t()*.6,A+t()),at.scale.set(1.3+t(),.5+t()*.48,1.2)});const V=P(r);for(let at=0;at<9;at++){const vt=P(V,t()*11-5,6+t()*2,-7-t()*6);for(const L of[-1,1]){const k=P(vt);z(k,R,W,L*.21,0,0,.245,.025,.091),Pt.push(A=>k.rotation.z=L*(.26+.7*Math.sin(A*4+at)))}}Pt.push(at=>{V.rotation.y=at*.12,V.position.y=Math.sin(at*.6)*1.4})}if(f(/灯|思念|心愿|愿望|怀念|庙|古镇|节日|烟火|烟花/))for(let X=0;X<24;X++){const Y=P(r,t()*26-13,0,t()*26-13),V=t()*7+2;z(Y,new Pe(.17,.11,.39,8),U,0,0,0,1),z(Y,O,I,0,-.2,0,.21,.022,.21),e(Y,16750402,2.4,0,.7),Pt.push(at=>Y.position.y=V+Math.sin(at*.54+X)*.64)}if(f(/火车|列车|地铁|车厢|铁轨/)){const X=P(r);for(let Y=0;Y<5;Y++){const V=P(X,(Y-2)*3,0,0);z(V,O,w(8926030),0,.91,0,2.92,1.35,1.4),z(V,O,I,0,1.6,0,3.01,.14,1.53);for(const at of[-.95,0,.95])z(V,O,U,at,1.12,0,.57,.48,1.42);for(const at of[-.91,.91])z(V,R,I,at,.27,0,.29,.29,.77)}Pt.push(Y=>X.position.set((Y*2+25)%50-25,c?5:.4,-6))}function B(X,Y,V,at){if(c&&Math.hypot(X,V-4)<6)return;const vt=P(r,X,Y,V);z(vt,G,j,0,-at*.54,0,at,at*1.3,at).rotation.z=Math.PI,z(vt,q,pt,0,0,0,at*1.06,at*.23,at*1.06),Pt.push(L=>vt.position.y=Y+.25*Math.sin(L*.5+X))}if(d||!g&&!m&&!h)for(let X=0;X<14;X++)B((t()-.5)*38,4+t()*8,(t()-.5)*36,.65+t()*1.8);if(m)for(let X=0;X<15;X++)Et.tower((X%2?1:-1)*(4+t()*5),12-X*1.9,2+t()*6,X);if(f(/城堡|宫殿|古堡/)){Et.tower(0,-15,9,0);for(const X of[-1,1])Et.tower(X*2.1,-14,6,1)}if(f(/鲸|鱼|海豚/)){const X=P(r),Y=Et.register(X,"星鲸"),V=new je({color:8709887,emissive:3579903,emissiveIntensity:.8});for(let A=0;A<54;A++){const H=t()*3.45-1.75,st=t()*2.4+.23,ut=Math.sqrt(1-(H/2.35)**2);z(X,R,V,H,.89*ut*Math.sin(st),.939*ut*Math.cos(st),.012+t()*.021)}const at=n(X,200,1.62,.84,10087167,.091,t);at.position.y=.26;const vt=w(3701428),L=w(12774906);z(X,R,vt,0,0,0,2.35,.88,.93),z(X,R,L,-.25,-.31,0,1.94,.61,.84),z(X,R,vt,1.95,.14,0,1.54,.42,.44).rotation.z=.23;const k=P(X,3.25,.49,0);for(const A of[-1,1])z(k,R,vt,.15,0,A*.66,.55,.12,1).rotation.y=A*.5,z(X,R,vt,.1,-.37,A*.99,.53,.14,.94).rotation.z=-.37,z(X,R,I,-1.34,-.08,A*.764,.089),z(X,R,W,-1.37,-.06,A*.84,.024);for(let A=0;A<16;A++)z(X,R,W,t()*2-1,.87,t()*.13-.065,.023);Pt.push(A=>{X.position.set(Math.sin(A*.23)*5,(c?5.4:2.48)+Y.energy+Math.sin(A*.65)*.68,-4+Math.cos(A*.23)),X.rotation.set(.27,A*.23+.35,.1*Math.cos(A)),k.rotation.z=.36*Math.sin(2*A)})}if(o.animals.forEach((X,Y)=>Et.animal(X,Y,o.action(X))),f(/船|帆/)){const X=P(r,-3.5,0,-4);z(X,q,j,0,.1,0,1.4,.42,.64),z(X,O,I,0,1.24,0,.07,2.5,.07),z(X,G,W,.35,1.48,0,.74,1.88,.1),Pt.push(Y=>X.rotation.z=.09*Math.sin(Y))}if(!h&&!v&&(g||f(/花|草|花园/))){let Y=function(){return new je({color:16757983,emissive:7481687})};const X=Array.from({length:840},()=>{const V=t()*32-16,at=t()*32-16;return[V,J(V,at),at,.14+t()*.29]});Tt(new An(.014,1,4),pt,X.length,(V,at)=>{const[vt,L,k,A]=X[at];V.position.set(vt,L+A*.48,k),V.scale.set(1,A,1)}),Tt(new fi(1),Y(),X.length*5,(V,at)=>{const[vt,L,k,A]=X[Math.floor(at/5)],H=at*Ei/5;V.position.set(vt+Math.sin(H)*.048,L+A,k+Math.cos(H)*.048),V.scale.set(.036,.038,.064),V.rotation.set(-.38,H,0,"YXZ")}),Tt(q,U,X.length,(V,at)=>{const[vt,L,k,A]=X[at];V.position.set(vt,L+A+.026,k),V.rotation.set(0,0,0),V.scale.setScalar(.032)}),Tt(new An(1,1,3),pt,6200,V=>{const at=t()*32-16,vt=t()*32-16,L=.06+t()*.23;V.position.set(at,J(at,vt)+L*.4,vt),V.rotation.set(0,t()*Ei,.3),V.scale.set(.025,L,.024)})}const Ot=n(r,1700,26,13,x?11787519:16770202,v?.17:.092,t);(x||v)&&Pt.push(X=>{const Y=Ot.geometry.attributes.position;for(let V=0;V<Y.count;V++)Y.setY(V,(V*1.618+13-X*(x?4:.67)%13)%13);Y.needsUpdate=!0});const Gt=i.text.split(/[，。！？、；,!?\n]+/).map(X=>X.trim()).filter(Boolean).flatMap(X=>X.match(/.{1,26}/gu)||[]).slice(0,8);Gt.length||Gt.push(i.title);function Ht(X){const Y=b(X,new oe(new Te(.25,.009,8,36),U));Y.rotation.x=.56}let At=null;const Vt=Gt.map((X,Y)=>{const V=Y*Ei/Gt.length+.2,at=6+Y%3*2,vt=Math.sin(V)*at,L=4-Math.cos(V)*at,k=c?5+Y%4*2.3:J(vt,L)+1.35,A=z(r,new pe(.14),U,vt,k,L);return A.scale.set(1,1.75,1),e(A,16760160,1.25,0,1),Ht(A),Pt.push(H=>{A.rotation.y=H,A.position.y=k+.15*Math.sin(H+Y)}),A});if(r.traverse(X=>{!s&&X.isMesh&&X.material.isMeshStandardMaterial&&(X.castShadow=!0,X.receiveShadow=!0)}),s&&!h&&!c){const X=new Rn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.015,.009,.065,.49*(1.-smoothstep(.0,.49,length(p))));}"}),Y=new hi(1.5,1.2);for(const V of Et.targets){if(/星鲸|夜枭|猫头鹰|星塔|灯塔|小屋|鸟居|星瓶|愿灯/.test(V.name))continue;const at=b(r,new oe(Y,X));at.rotation.x=-Math.PI/2,Pt.push(()=>{const{x:vt,z:L}=V.p.position;at.position.set(vt,J(vt,L)+.045,L),at.rotation.order="YXZ",at.rotation.x=-Math.PI/2-Math.atan(J(vt,L+.5)-J(vt,L-.5)),at.rotation.y=Math.atan(J(vt+.5,L)-J(vt-.5,L))})}}const Wt=n(r,172,1,1,16768135,.16,t);Wt.visible=!1;let Yt=-1/0,N=null;function T(X,Y){Yt=Y,Wt.position.copy(X),_t.position.copy(X),_t.position.y+=.44}const rt=Y_({d:i,story:o,art:Et,scene:r,group:P,put:b,shape:z,glow:e,sparks:n,heights:J,flying:c,gold:U,white:W,burst:T}),Rt=new Set;let tt="",ft=0;return{scene:r,flying:c,quest:rt,touch(X,Y,V){var L;const at=X.intersectObjects(Et.targets.map(k=>k.p),!0).find(k=>k.object.isMesh);if(!at)return;let vt=at.object;for(;vt&&vt.parent!==r;)vt=vt.parent;if(N=Et.targets.find(k=>k.p===vt),!!N){if(rt.nearby&&((L=rt.step)==null?void 0:L.target)===N){rt.act(V);return}!/塔|小屋|鸟居|灯|星瓶/.test(N.name)&&!rt.locked&&rt.talk.chat(N.name,rt.step),tt="✧ "+xe(N.name)+" · Spark activated",ft=Y+1900,T(at.point,Y),V(920)}},get passed(){return Lt},get nearest(){return At},update(X,Y,V,at,vt=0){et.value=X,Ct.position.copy(Y),Q.rotation.y=X*.009;const L=Math.max(0,(V-Yt)/1350),k=Math.max(0,1-L);for(const dt of Et.targets)dt.energy=Math.max(dt===N?k:0,Math.min(1,Math.max(0,((dt.reaction||0)-V)/1800)));Wt.visible=L<1,Wt.visible&&(Wt.scale.setScalar(.12+L*1.7),Wt.material.opacity=k,Wt.rotation.y=L*2),_t.intensity=k*3,!x&&!v&&(Ot.rotation.y=X*.026,Ot.position.y=.31*Math.sin(X*.64)),Pt.forEach(dt=>dt(X));const A=Y.y;Y.y=0,Y.clampLength(0,20);const H=J(Y.x,Y.z)+1.6;Y.y=c?os.clamp(A,H,16):H,rt.update(X,Y,V,vt);for(const dt of wt){if(!dt.visible)continue;const Ut=dt.worldToLocal(Y.clone());if(Math.abs(Ut.z)<.46&&Math.hypot(Ut.x,Ut.y)<1.86){dt.visible=!1,T(dt.position,V),Lt++,at(550+60*Lt),tt=Lt===7?"All seven gates lit":"Star gates · "+Lt+" / 7";const Ft=Jo(i,"gate"+wt.indexOf(dt));Ft&&(tt+=" · "+Ft),ft=V+1800}}let st=1/0;At=null,Vt.forEach((dt,Ut)=>{if(Rt.has(Ut))return;const Ft=Y.distanceTo(dt.position);Ft<1.85?(T(dt.position,V),Rt.add(Ut),dt.visible=!1,tt=[Gt[Ut],Jo(i,"piece"+Ut)].filter(Boolean).join(" · "),ft=V+5500,at(680+Ut*50)):Ft<st&&(st=Ft,At=dt.position)});const ut=At?Math.atan2(At.x-Y.x,Y.z-At.z)+vt:0,Nt="↑↗→↘↓↙←↖"[(Math.round(ut*8/Ei)%8+8)%8];return[V<ft?"「"+tt+"」":Rt.size===Gt.length?"All fragments found":Nt+"  Find a spark · "+Math.ceil(st)+" m",Rt.size+" / "+Gt.length]},dispose(){r.traverse(X=>{var Y,V;(Y=X.geometry)==null||Y.dispose(),(V=X.material)==null||V.dispose(),X.isInstancedMesh&&X.dispose()}),ht.shadow.dispose(),$.dispose(),St.dispose()}}}const ex=""+new URL("atlas-small-1HOPauSb.webp",import.meta.url).href,nx=""+new URL("atlas-CKfR4c88.webp",import.meta.url).href,qn=Math.PI*2,Re=i=>document.querySelector(i);function Yc(i){let t=17;for(const e of i)t=Math.imul(t,31)+e.charCodeAt(0)>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function sx(i,t,e,n,s,r,o){const a=new f_({canvas:i,antialias:!0}),l=new js,c=new $e(68,1,.04,65);l.background=new Qt(1381440),l.fog=new ds(2170960,.055);const u=c.position;u.set(0,1.56,t.length?-1:2);let f=(e==null?void 0:e.yaw)||0,p=(e==null?void 0:e.pitch)??(t.length?0:.28),h=(e==null?void 0:e.idx)||0,g=null;e&&u.copy(e.pos);const v=new AbortController,m=(A,H,st)=>A.addEventListener(H,st,{signal:v.signal}),d=matchMedia("(pointer:coarse), (max-width:700px)").matches;let x=d?1.25:1.6;function y(){a.setPixelRatio(Math.min(devicePixelRatio,x)),a.setSize(innerWidth,innerHeight),c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix()}y(),m(window,"resize",y);function M(A,H,st,ut=0,Nt=0,dt=0){const Ut=new oe(H,st);return A.add(Ut),Ut.position.set(ut,Nt,dt),Ut}const E=A=>new we(A),S=new je({color:16761964,metalness:.48,roughness:.25}),_=new je({color:2433086});l.add(new er(16772607,11638271,1.6));const w=new us(16768687,2.6);w.position.set(3,5,3),l.add(w);function D(A,H,st,ut=.015,Nt=S){const dt=M(A,new Te(H,ut,8,80),Nt,0,st);return dt.rotation.x=Math.PI/2,dt}const b=new ud().load(d?ex:nx,()=>{P[1].needsUpdate=!0}),P=[0,1].map(A=>{const H=A?b.clone():b;return H.colorSpace=on,H.repeat.x=.497,H.offset.x=A*.5+.001,H.anisotropy=4,H}),O=new hi(4.31,8.58),R=new Pe(.14,.19,8.6,12);for(let A=0;A<12;A++){const H=new be;l.add(H),H.rotation.y=qn*A/12;const st=P[+(A%3===0)];M(H,O,E({map:st,color:13024746}),0,4.29,-8),M(H,O,E({map:st,color:8879817}),0,-4.29,-8).scale.y=-1,M(H,R,_,2.14,4.3,-7.89);for(const ut of[.22,7.98,8.4])M(H,new Pe(.25,.26,.12,12),S,2.14,ut,-7.89)}M(l,new ls(8.5,100),E({color:593193,transparent:!0,opacity:.77}),0,0).rotation.x=-Math.PI/2;for(const A of[1.2,1.32,3.21,3.28,4.75,4.83,7.5])D(l,A,.012,.01);for(let A=0;A<48;A++){const H=qn*A/48,st=M(l,new pe(.08),S,Math.sin(H)*3.06,.018,Math.cos(H)*3.06);st.rotation.y=H,st.scale.set(.48,.12,A%4?1:3)}for(const A of[5.8,6.1,8.48])D(l,A===8.48?8:2.7,A,.045);const q=document.createElement("canvas");q.width=q.height=128;const G=q.getContext("2d"),z=G.createRadialGradient(64,64,0,64,64,64);z.addColorStop(0,"white"),z.addColorStop(.28,"#ffffff60"),z.addColorStop(1,"#ffffff00"),G.fillStyle=z,G.fillRect(0,0,128,128);const U=new Oh(q);function W(A,H,st,ut,Nt){const dt=new Ih(new Mu({map:U,color:H,transparent:!0,opacity:Nt,blending:Hs,depthWrite:!1}));return dt.scale.setScalar(st),dt.position.y=ut,A.add(dt),dt}function I(A,H,st,ut,Nt,dt,Ut=Math.random){const Ft=[];for(let ee=0;ee<H;ee++){const Ee=Ut()*qn,ce=Math.sqrt(Ut())*st;Ft.push(Math.sin(Ee)*ce,Ut()*ut,Math.cos(Ee)*ce)}const It=new Le;It.setAttribute("position",new le(Ft,3));const Jt=new bu(It,new al({color:Nt,size:dt,map:U,transparent:!0,depthWrite:!1,blending:Hs}));return A.add(Jt),Jt}const j=I(l,2600,8,11,16768415,.073);I(l,2600,14,3,11656703,.12).position.y=8.5;const pt=[];for(let A=0;A<3;A++)D(l,1.25+A*.28,4.8,.019).rotation.set(.55+A*.9,A*1.7,.4);const ht=M(l,new Oe(.44,36,24),E({color:16772541}),0,4.8);W(ht,16759912,4,0,.83);for(let A=0;A<12;A++){const H=A*qn/12,st=M(l,new pe(.1),E({color:16766090}),Math.sin(H)*2.7,5.94,Math.cos(H)*2.7);st.scale.y=1.7}function _t(A,H){const st=Yc(A.id+A.text),ut=H*qn/12,Nt=new be;l.add(Nt),Nt.position.set(Math.sin(ut)*4,0,-Math.cos(ut)*4);const dt=new Qt(A.hue).offsetHSL((st()-.5)*.12,0,-.09);for(const[tn,pn,mi,ni,nr]of[[.47,.56,.08,.16,_],[.22,.37,.48,.68,_],[.44,.22,.87,.17,S],[.46,.46,.98,.09,_]])M(Nt,new Pe(tn,pn,ni,32),nr,0,mi);for(const[tn,pn]of[[.55,.065],[.47,.16],[.32,.4],[.245,.74],[.46,1.025]])D(Nt,tn,pn);D(Nt,.34,1.03,.012,E({color:dt}));const Ut=new be;Nt.add(Ut),Ut.position.y=1.56;const Ft=.24+st()*.105,It=.85+st()*.42,Jt=st()*.13,ee=[[0,-.31],[.16,-.3],[Ft,-.21],[Ft+.028,-Jt],[Ft,.08],[.12,.24],[.085,.29],[.09,.39]],Ee=new ul(ee.map(([tn,pn])=>new kt(tn,pn*It))),ce=new fl(Ee.getPoints(44),48),Ge=new Rn({transparent:!0,depthWrite:!1,uniforms:{tint:{value:dt}},vertexShader:`
 varying vec3 N,V;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`
 varying vec3 N,V;uniform vec3 tint;
 void main(){vec3 n=normalize(N),v=normalize(V);float f=pow(1.-abs(dot(n,v)),2.);
 float s=pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.6,.7,.3)))),28.);
 gl_FragColor=vec4(tint*(.52+f)+vec3(f*.85+s),.23+.73*f+.68*s);
 #include <colorspace_fragment>
 }`});M(Ut,ce,Ge);const Cn=M(Ut,new fi(.084+st()*.04,0),new sd({color:dt,emissive:dt,emissiveIntensity:.65,flatShading:!0})),un=D(Ut,.177,0,.005);un.rotation.z=st()*3,un.rotation.x=st()*2,I(Ut,85,Ft*.74,.34,16777215,.026,st).position.y=-.18,W(Ut,dt,1.6,0,.48),W(Ut,dt,.68,0,.95);const fn=.39*It;for(const tn of[fn,fn-.085])D(Ut,.104,tn,.019);M(Ut,new Pe(.083,.07,.112,20),S,0,fn+.052),M(Ut,new pe(.058),E({color:dt}),0,fn+.15),D(Ut,.161,-.298*It,.014);const He=M(Ut,new Oe(.43,12,8),E({visible:!1}));He.userData.i=H,pt.push({base:Nt,body:Ut,core:Cn,hit:He,phase:st()*qn})}const et=Math.floor(h/12)*12;t.slice(et,et+12).forEach(_t);const lt=new be;l.add(lt);for(let A=0;A<36;A++){const H=qn*A/36,st=2.5+Math.sin(7*H)*1.3,ut=M(lt,new pe(.06),E({color:A%2?16768161:10091263}),Math.sin(H)*st,3.4+Math.cos(H*5)*.64,Math.cos(H)*st);ut.scale.y=1.8,W(ut,ut.material.color,.78,0,.7)}const Ct=Re("#help"),Q=Re("#focusDream"),it=Re("#stick"),J=new Set,mt=new kt,K=new xl,$=getComputedStyle(it).display!=="none";function St(A){if(h=(A+t.length)%t.length,Math.floor(h/12)*12!==et){o({idx:h,pos:new Z(0,1.56,0),yaw:-h%12*qn/12,pitch:0});return}g=pt[h-et].base.position.clone().multiplyScalar(.51),g.y=1.56,s(460+h%12*24)}let Mt=!1,Tt,ct=null,Pt=null,wt,Lt=0;const Dt=Re("#room"),bt=Re("#back");let ot=null;const Et=document.createElement("button");Et.id="gate",Et.textContent=xe("✧ 伙伴家园");const B=P_(Dt,Et,t.length>0),Ot=$u(Re("#tourBar"),Vt),Gt=E_(Re("#tourBar"),t,A=>{const H=A%12*qn/12;o({idx:A,yaw:-H,pitch:0,pos:new Z(Math.sin(H)*2,1.56,-Math.cos(H)*2),direct:!0})}),Ht=document.createElement("button");Ht.id="sail",Ht.textContent=F("✧ 每周探险","✧ Weekly quest"),Re("#tourBar").append(Ht),Ht.onclick=()=>{ot||ct||Pt||(Rt(),B.close(),Dt.classList.add("visiting"),At(!1))};function At(A){ot==null||ot.dispose(),Rt(),ot=(A?S_:M_)({reset:Rt,joy:mt,chart:()=>At(!A),room:Dt,renderer:a,glow:W,sparks:I,keys:J,exit:Wt,still:n,ping:s})}function Vt(A,H){var Nt;if(["home","plant","wish","decor"].includes(A)&&B.invite()){ot&&Wt();return}if(A==="dream"){ot&&Wt(),B.close(),Q.click();return}ot||Et.click();const st=Re("#haven");if(!st)return;const ut={expand:"expand",plant:"tab1",decor:"tab2",home:"tab0"}[A];ut&&!(A==="home"&&st.querySelector("#starterTask:not([hidden])"))&&((Nt=st.querySelector('[data-action="'+ut+'"]'))==null||Nt.click()),(A==="gather"||A==="wish")&&(st.querySelector('[data-life="open"]').click(),A==="wish"&&Re("#islandLife [data-life=tab4]").click()),st.querySelector("section p").textContent=H}function Wt(){try{Ot(En()),Gt()}catch{}Rt(),ot==null||ot.dispose(),ot=null,Dt.classList.remove("visiting")}Et.onclick=()=>{ct||ot||Pt||(Rt(),B.close(),Dt.classList.add("visiting"),ot=O_(Dt,a,W,I,n,s,Wt,J,mt,Rt,Vt))};function Yt(A){B.close();const H=t[A],st=pt[A-et];y_(H),wt={idx:A,pos:u.clone(),yaw:f,pitch:p},g=null,Rt(),ft=null,a.shadowMap.enabled=!d,a.shadowMap.type=Ns,ct=tx(H,Yc(H.id+H.text),W,I,d),Tt=B_(Dt,ct.quest,s,()=>Mt=!1);const ut=st.body.getWorldPosition(new Z),Nt=new $e(68,c.aspect,.04,80);if(Nt.position.set(0,ct.flying?5:1.6,c.aspect<.6?5.35:4),ct.flying){const It=document.createElement("div");It.id="flight",It.innerHTML='<button aria-label="Up">↑</button><button aria-label="Down">↓</button>',Dt.append(It);for(const[Jt,ee]of[...It.children].entries()){const Ee=Jt?"lower":"raise";ee.onpointerdown=ce=>{ee.setPointerCapture(ce.pointerId),J.add(Ee)},ee.onlostpointercapture=()=>J.delete(Ee)}}const dt=new wn(d?384:640,d?384:640),Ut=M(l,new ls(1,64),E({map:dt.texture,transparent:!0,depthTest:!1,fog:!1}));Ut.renderOrder=100,Ut.position.copy(ut),Pt={begin:performance.now(),center:ut,view:Nt,rt:dt,portal:Ut,from:c.quaternion.clone(),to:null};const Ft=c.clone();Ft.lookAt(ut),Pt.to=Ft.quaternion,Dt.className="entering",bt.textContent="‹ Museum",bt.onclick=()=>o(wt),Re("#add").textContent="Journal",Re("#add").onclick=()=>r(H,wt),Re(".heading").firstChild.textContent="✧　"+xe(H.title)+"　✧",Re(".heading div").textContent="",Q.textContent="Follow light",Q.onclick=()=>{if(H.id==="SKY"&&(ct.passed>=7||!ct.nearest))return o(wt);ct.quest.stop(),Mt=!Mt},i.setAttribute("aria-label","Dream world")}function N(){if(!Pt)return;const{rt:A,portal:H}=Pt;l.remove(H),H.geometry.dispose(),H.material.dispose(),A.dispose(),Pt=null}function T(A){const{begin:H,center:st,view:ut,rt:Nt,portal:dt,from:Ut,to:Ft}=Pt,It=n?1:Math.min(1,Math.max(0,(A-H)/2700)),Jt=It*It*(3-2*It);u.lerpVectors(wt.pos,st,Jt*.982),c.quaternion.slerpQuaternions(Ut,Ft,Math.min(1,Jt*3)),dt.quaternion.copy(c.quaternion),dt.scale.setScalar(.105+.32*Jt),dt.material.opacity=Math.min(1,It*4);const ee=c.aspect;ut.aspect=ee,ut.updateProjectionMatrix();const Ee=2*u.distanceTo(st)*Math.tan(c.fov*Math.PI/360),ce=dt.scale.x*2/Ee;Nt.texture.repeat.set(ce/ee,ce),Nt.texture.offset.set(.5-ce/ee/2,.5-ce/2),ct.update(n?0:It,ut.position,A,s),a.setRenderTarget(Nt),a.render(ct.scene,ut),a.setRenderTarget(null),a.render(l,c),(ce>Math.hypot(1,ee)||It===1)&&(N(),f=p=0,u.copy(ut.position),Lt=n?0:It,Dt.className="dreaming",Rt(),s(1046))}function rt(A){if(ct)return;const H=pt[A-et];if(Math.hypot(u.x-H.base.position.x,u.z-H.base.position.z)>2.65){St(A);return}s(880),Yt(A)}Re("#prev").onclick=()=>St(h-1),Re("#next").onclick=()=>St(h+1),Q.onclick=()=>t.length?rt(h):Re("#add").click();for(const A of["#prev","#next"])Re(A).hidden=t.length<2;m(window,"keydown",A=>{if(!document.querySelector("#friends,#islandLife[open],#weekBook[open],#album[open]")){if(ot){A.code==="Escape"?Wt():J.add(A.code);return}if(A.code==="KeyE"&&t.length&&!A.repeat){ct&&!Pt?Tt.activate():rt(h);return}if(ct&&A.code==="Escape"){o(wt);return}ct!=null&&ct.flying&&A.code==="Space"&&A.preventDefault(),J.add(A.code)}}),m(window,"keyup",A=>J.delete(A.code));function Rt(){J.clear(),mt.set(0,0),it.firstChild.style.transform=""}m(window,"blur",Rt);function tt(A){const H=it.getBoundingClientRect();mt.set(A.clientX-H.left-48,A.clientY-H.top-48).clampLength(0,34),it.firstChild.style.transform="translate("+mt.x+"px,"+mt.y+"px)",mt.divideScalar(34)}it.onpointerdown=A=>{it.setPointerCapture(A.pointerId),tt(A)},it.onpointermove=A=>{it.hasPointerCapture(A.pointerId)&&tt(A)},it.onlostpointercapture=()=>{mt.set(0,0),it.firstChild.style.transform=""};let ft;i.onpointerdown=A=>{ft||(i.setPointerCapture(A.pointerId),ot==null||ot.start(A),ft={x:A.clientX,y:A.clientY,id:A.pointerId,total:0})},i.onpointermove=A=>{if((ft==null?void 0:ft.id)!==A.pointerId)return;const H=A.clientX-ft.x,st=A.clientY-ft.y;if(ft.total+=Math.hypot(H,st),ft.x=A.clientX,ft.y=A.clientY,ot)return ot.move(A,H,st,ft.total);ft.total>5&&(g=null,f-=H*.005,p=os.clamp(p-st*.004,-1.18,1.4))},i.onpointercancel=A=>{A.pointerId===(ft==null?void 0:ft.id)&&(ot==null||ot.finish(!0),ft=null)},i.onpointerup=A=>{if((ft==null?void 0:ft.id)!==A.pointerId)return;const H=ft.total<6;if(ft=null,ot==null||ot.finish(H),!H||Pt)return;if(ot)return ot.tap(A);if(K.setFromCamera(new kt(2*A.clientX/innerWidth-1,1-2*A.clientY/innerHeight),c),ct){ct.touch(K,performance.now(),s);return}const st=K.intersectObjects(pt.map(ut=>ut.hit),!1)[0];st&&rt(et+st.object.userData.i)};let X=performance.now();const Y=new Z,V=new Z,at=new Z(0,1,0);let vt=0,L=0;function k(A){var Ee;const H=Math.min(.075,(A-X)/1e3);if(X=A,ot)return ot.frame(A);if(Pt){T(A);return}if(d&&!document.hidden&&(vt++,L+=H,vt===60)){const ce=L>2.25?Math.max(.85,x-.2):L<1.25?Math.min(1.25,x+.1):x;ce!==x&&(x=ce,y()),vt=L=0}const st=n?0:A*.001;j.rotation.y=st*.018,lt.rotation.y=st*.038;const ut=ce=>Number(J.has(ce)),Nt=ut("ArrowLeft")-ut("ArrowRight");if(f+=Nt*H*1.8,Y.set(ut("KeyD")-ut("KeyA")+mt.x,0,ut("KeyS")-ut("KeyW")+ut("ArrowDown")-ut("ArrowUp")+mt.y).clampLength(0,1),ct!=null&&ct.quest.talk.current){Mt=!1,Rt(),Tt.update();const ce=u.clone(),Ge=c.quaternion.clone();ct.quest.frameSpeaker(c),a.render(ct.scene,c),u.copy(ce),c.quaternion.copy(Ge);return}if(ct){const ce=ct.flying?Math.sign(ut("Space")+ut("raise")-ut("ShiftLeft")-ut("ShiftRight")-ut("lower")):0;(Y.lengthSq()||Nt||ft||ce)&&(Mt=!1,ct.quest.stop());const Ge=ct.quest.destination||(Mt?ct.nearest:null);if(Ge){Y.subVectors(Ge,u),ct.flying||(Y.y=0);const pn=Math.atan2(-Y.x,-Y.z)-f;f+=Math.atan2(Math.sin(pn),Math.cos(pn))*(n?1:1-Math.exp(-H*5)),p*=Math.exp(-H*5);const mi=Y.length(),ni=ct.quest.destination?ct.quest.stopDistance:.6;u.addScaledVector(Y.normalize(),n?Math.max(0,mi-ni):Math.min(mi,H*4.4*ct.quest.boost))}else ct.flying&&(Y.applyAxisAngle(new Z(1,0,0),p),ce&&(Y.y=ce)),u.addScaledVector(Y.applyAxisAngle(at,f),H*(ct.flying?6.4:4.2));c.rotation.set(p,f,0,"YXZ"),Lt+=n?0:H;const[Cn,un]=ct.update(Lt,u,A,s,f);Tt.update(),(Cn.startsWith("「")||!ct.nearest)&&(Mt=!1);const fn=((Ee=t[h])==null?void 0:Ee.id)==="SKY"&&(ct.passed>=7||!ct.nearest);Q.hidden=!fn&&(!ct.nearest||Cn.startsWith("「"));const He=fn?"✧ My museum":Mt?"Stop":"Follow light";Q.textContent!==He&&(Q.textContent=He),Ct.textContent!==Cn&&(Ct.textContent=Cn);const tn=ct.flying?($?"Hold ↑ ↓ to fly":"Space up · Shift down")+"　"+u.y.toFixed(1)+" m　✦ "+un+"　◎ "+ct.passed+"/7":"Fragments　"+un;Re(".heading div").textContent!==tn&&(Re(".heading div").textContent=tn),a.render(ct.scene,c);return}if((Y.lengthSq()||Nt)&&(g=null),g){const ce=n?1:1-Math.exp(-H*5);u.lerp(g,ce);const Ge=Math.atan2(-g.x,-g.z)-f;f+=Math.atan2(Math.sin(Ge),Math.cos(Ge))*ce,p*=1-ce,u.distanceTo(g)<.01&&Math.cos(Ge)>.999&&(g=null)}else u.addScaledVector(Y.applyAxisAngle(at,f),H*2.9);u.y=0,u.clampLength(0,7.35);for(const ce of pt)Y.subVectors(u,ce.base.position),Y.length()<.83&&u.copy(ce.base.position).add(Y.setLength(.83));u.y=1.56,c.rotation.set(p,f,0,"YXZ"),c.getWorldDirection(V);let dt=.86;pt.forEach(({body:ce,base:Ge,core:Cn,phase:un},fn)=>{ce.position.y=1.56+.053*Math.sin(st*1.45+un),ce.rotation.y=st*.47+un,Cn.rotation.x=st+un,Y.subVectors(Ge.position,u),Y.y=0;const He=Y.normalize().dot(V);!g&&He>dt&&(dt=He,h=et+fn)});const Ut=pt[h-et],Ft=Ut&&Math.hypot(u.x-Ut.base.position.x,u.z-Ut.base.position.z)<=2.65,It=Ut?(Ft?"Visit":"Approach")+" · "+xe(t[h].title):"Write a dream",Jt=t[h],ee=Jt?(t.length>12?"Room "+(et/12+1)+" · ":"")+Jt.date+"　·　"+Jt.symbols.split(" · ")[0]+"　·　"+(h+1)+" / "+t.length:"Write a dream to light a bottle";Re(".heading div").textContent!==ee&&(Re(".heading div").textContent=ee),Q.textContent!==It&&(Q.textContent=It,Ct.textContent=$?"Move with joystick · Drag to look · Tap a bottle":"WASD to move · Drag to look · Press E"),a.render(l,c)}return e!=null&&e.direct&&(c.rotation.set(p,f,0,"YXZ"),Yt(h)),e!=null&&e.direct||B.start(),a.setAnimationLoop(k),()=>{N(),Wt(),ct==null||ct.dispose(),v.abort(),a.setAnimationLoop(null),l.traverse(A=>{var H,st;(H=A.geometry)==null||H.dispose(),(st=A.material)==null||st.dispose()}),P.forEach(A=>A.dispose()),U.dispose(),a.dispose(),a.forceContextLoss()}}export{sx as explore};
