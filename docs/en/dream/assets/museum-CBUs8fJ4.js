import{s as M,c as Qt,t as St,l as bn,j as ys,a as Mr,p as hn,f as qn,i as Qs,b as _a,d as yf,e as io,g as mo,r as Bu,h as Io,k as ku,m as Ji,n as Ii,o as zu,q as Gu,u as tc,v as Hu,w as so,x as Vu,y as va,z as Wu,A as No,B as Xu,C as nr,D as qu,E as Ma,F as Yu,G as Ku}from"./index-BnQPQi75.js";const Uo=[["琥珀 · 护盾 +1","Amber · Shield +1"],["月石 · 预知 +1","Moonstone · Sight +1"],["翡翠 · 星屑 +1","Jade · Shards +1"]],ri=[["日蚀斩","Sun cleave","推进至多 2 轮","Advance up to 2",16751426],["命运之线","Fate thread","显示余下答案","Reveal all answers",13080319],["镜阵","Mirror wall","获得 3 盾","Gain 3 shields",7796479],["霜封","Frost seal","推进至多 1 轮，获得 2 盾","Advance up to 1, gain 2 shields",13300479],["春醒","Springrise","回复 3 心","Heal 3 hearts",16748217],["听潮","Tide call","获得 5 星屑，显示答案","Gain 5 shards and reveal answers",5832653],["焰返","Fire return","回复 1 心，推进至多 1 轮","Heal 1 and advance up to 1",16737870],["星渊裂隙","Star rift","推进至多 2 轮，获得 2 盾","Advance up to 2, gain 2 shields",16764276]],_l=(i,e)=>{var t;return i.worn.includes(e.id)||((t=i.builds)==null?void 0:t.some(n=>n==null?void 0:n.includes(e.id)))||e.gem!=null||e.awake||e.tuned||e.offer};function Zu(i,e,t,n){var r,o,a;const s=i.armory;if(!s||s.rev!==e||![0,1,2].includes(n))return!1;if(t==="auto")s.auto=n;else if(t==="store"&&s.worn.some(Boolean))(s.builds??(s.builds=[]))[n]=s.worn.slice();else if(t==="recall"&&((o=(r=s.builds)==null?void 0:r[n])!=null&&o.every((l,c)=>!l||s.items.some(f=>f.id===l&&f.slot===c))))s.worn=s.builds[n].slice();else if(t==="forget"&&((a=s.builds)!=null&&a[n]))s.builds[n]=null;else return!1;return s.rev++,!0}function Ju(i,e,t,n){var s;if(t==="roll"&&i.ore>=2&&!e.offer)i.ore-=2,e.offer={stat:(e.stat+1+Math.floor(Math.random()*3))%4,roll:1+Math.floor(Math.random()*3)};else if((t==="accept"||t==="keep")&&e.offer)t==="accept"&&(Object.assign(e,e.offer),e.tuned=!0),delete e.offer;else if(t==="socket"&&[0,1,2].includes(n)&&((s=i.gems)==null?void 0:s[n])>0&&e.gem==null)i.gems[n]--,e.gem=n;else if(t==="removeGem"&&e.gem!=null)i.gems[e.gem]++,delete e.gem;else if(t==="awaken"&&e.slot===2&&!e.awake&&e.lv>=1&&i.ore>=5)e.awake=!0,i.ore-=5;else return!1;return!0}function $u(i,e){var n,s;const t=(n=i.gear)==null?void 0:n.power;return!ri[t]||![0,1,2,3].includes(e)||(s=i.casts)!=null&&s.includes(e)||(e<2?i.defeated.includes(e):e===2?i.lit.length!==2:!i.vault||i.floor%5||i.eclipseWon)?!1:((i.casts??(i.casts=[])).push(e),t===2&&(i.shield+=3),(t===3||t===7)&&(i.shield+=2),t===4&&(i.hp+=3),t===5&&(i.shards+=5),t===6&&i.hp++,!0)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vl="188",Qu=0,nc=1,ju=2,ir=1,eh=2,js=3,Gi=0,dn=1,In=2,vs=0,sr=1,bs=2,ic=3,sc=4,th=5,gs=100,nh=101,ih=102,sh=103,rh=104,oh=200,ah=201,lh=202,ch=203,bf=204,wf=205,fh=206,uh=207,hh=208,dh=209,ph=210,mh=211,gh=212,xh=213,_h=214,Sa=0,ya=1,ba=2,hr=3,wa=4,Ea=5,Ta=6,Aa=7,Ml=0,vh=1,Mh=2,fi=0,Ef=1,Tf=2,Af=3,Rf=4,Cf=5,Pf=6,Lf=7,Df=300,Ei=301,Hi=302,ro=303,oo=304,Ra=1e3,li=1001,Ca=1002,Wt=1003,Fo=1004,rc=1005,gn=1006,Sh=1007,ws=1008,Sn=1009,If=1010,Nf=1011,dr=1012,Sl=1013,Kn=1014,yn=1015,Zn=1016,yl=1017,bl=1018,Es=1020,Uf=35902,Ff=35899,Of=1021,Bf=1022,Yn=1023,hi=1026,oi=1027,wl=1028,El=1029,Vi=1030,Tl=1031,Al=1033,ao=33776,lo=33777,co=33778,fo=33779,Pa=35840,La=35841,Da=35842,Ia=35843,Na=36196,Ua=37492,Fa=37496,Oa=37488,Ba=37489,go=37490,ka=37491,za=37808,Ga=37809,Ha=37810,Va=37811,Wa=37812,Xa=37813,qa=37814,Ya=37815,Ka=37816,Za=37817,Ja=37818,$a=37819,Qa=37820,ja=37821,el=36492,tl=36494,nl=36495,il=36283,sl=36284,xo=36285,rl=36286,yh=3200,_o=0,bh=1,bi="",Mn="srgb",vo="srgb-linear",Mo="linear",Pt="srgb",Oo=7680,wh=519,Eh=512,Th=513,Ah=514,kf=515,Rh=516,Ch=517,zf=518,Gf=519,Hf=35044,oc="300 es",Un=2e3,pr=2001;function Ph(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lh(){const i=mr("canvas");return i.style.display="block",i}const ac={};function So(...i){const e="THREE."+i.shift();console.log(e,...i)}function Vf(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ot(...i){i=Vf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Et(...i){i=Vf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Fn(...i){const e=i.join(" ");e in ac||(ac[e]=!0,ot(...i))}function Dh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Ih={[Sa]:Sa,[ba]:Ta,[wa]:wa,[hr]:Ea,[ya]:ya,[Ta]:ba,[Aa]:Aa,[Ea]:hr};class qi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lc=1234567;const rr=Math.PI/180,gr=180/Math.PI;function Ri(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function Rl(i,e){return(i%e+e)%e}function Nh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Uh(i,e,t){return i!==e?(t-i)/(e-i):0}function or(i,e,t){return(1-t)*i+t*e}function Fh(i,e,t,n){return or(i,e,1-Math.exp(-t*n))}function Oh(i,e=1){return e-Math.abs(Rl(i,e*2)-e)}function Bh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function kh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function zh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Gh(i,e){return i+Math.random()*(e-i)}function Hh(i){return i*(.5-Math.random())}function Vh(i){i!==void 0&&(lc=i);let e=lc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wh(i){return i*rr}function Xh(i){return i*gr}function qh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Yh(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function yo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Kh(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),f=o((e+n)/2),u=r((e-n)/2),g=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*f,l*u,l*g,a*c);break;case"YZY":i.set(l*g,a*f,l*u,a*c);break;case"ZXZ":i.set(l*u,l*g,a*f,a*c);break;case"XZX":i.set(a*f,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*f,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*f,a*c);break;default:ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Co(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Co(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Pl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Co(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Ts={DEG2RAD:rr,RAD2DEG:gr,generateUUID:Ri,clamp:gt,euclideanModulo:Rl,mapLinear:Nh,inverseLerp:Uh,lerp:or,damp:Fh,pingpong:Oh,smoothstep:Bh,smootherstep:kh,randInt:zh,randFloat:Gh,randFloatSpread:Hh,seededRandom:Vh,degToRad:Wh,radToDeg:Xh,isPowerOfTwo:qh,ceilPowerOfTwo:Yh,floorPowerOfTwo:yo,setQuaternionFromProperEuler:Kh,normalize:Pl,denormalize:Cl},Jl=class Jl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jl.prototype.isVector2=!0;let Ye=Jl;class Ns{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],u=n[s+3],g=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==g||c!==d||f!==p){let m=l*g+c*d+f*p+u*x;m<0&&(g=-g,d=-d,p=-p,x=-x,m=-m);let h=1-a;if(m<.9995){const v=Math.acos(m),w=Math.sin(v);h=Math.sin(h*v)/w,a=Math.sin(a*v)/w,l=l*h+g*a,c=c*h+d*a,f=f*h+p*a,u=u*h+x*a}else{l=l*h+g*a,c=c*h+d*a,f=f*h+p*a,u=u*h+x*a;const v=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=v,c*=v,f*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],u=r[o],g=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+f*u+l*d-c*g,e[t+1]=l*p+f*g+c*u-a*d,e[t+2]=c*p+f*d+a*g-l*u,e[t+3]=f*p-a*u-l*g-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),u=a(r/2),g=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=g*f*u+c*d*p,this._y=c*d*u-g*f*p,this._z=c*f*p+g*d*u,this._w=c*f*u-g*d*p;break;case"YXZ":this._x=g*f*u+c*d*p,this._y=c*d*u-g*f*p,this._z=c*f*p-g*d*u,this._w=c*f*u+g*d*p;break;case"ZXY":this._x=g*f*u-c*d*p,this._y=c*d*u+g*f*p,this._z=c*f*p+g*d*u,this._w=c*f*u-g*d*p;break;case"ZYX":this._x=g*f*u-c*d*p,this._y=c*d*u+g*f*p,this._z=c*f*p-g*d*u,this._w=c*f*u+g*d*p;break;case"YZX":this._x=g*f*u+c*d*p,this._y=c*d*u+g*f*p,this._z=c*f*p-g*d*u,this._w=c*f*u-g*d*p;break;case"XZY":this._x=g*f*u-c*d*p,this._y=c*d*u-g*f*p,this._z=c*f*p+g*d*u,this._w=c*f*u+g*d*p;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],u=t[10],g=n+a+u;if(g>0){const d=.5/Math.sqrt(g+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const $l=class $l{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),f=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*f,this.y=n+l*f+a*c-r*u,this.z=s+l*u+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bo.copy(this).projectOnVector(e),this.sub(Bo)}reflect(e){return this.sub(Bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$l.prototype.isVector3=!0;let Y=$l;const Bo=new Y,cc=new Ns,Ql=class Ql{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],u=n[7],g=n[2],d=n[5],p=n[8],x=s[0],m=s[3],h=s[6],v=s[1],w=s[4],y=s[7],T=s[2],S=s[5],_=s[8];return r[0]=o*x+a*v+l*T,r[3]=o*m+a*w+l*S,r[6]=o*h+a*y+l*_,r[1]=c*x+f*v+u*T,r[4]=c*m+f*w+u*S,r[7]=c*h+f*y+u*_,r[2]=g*x+d*v+p*T,r[5]=g*m+d*w+p*S,r[8]=g*h+d*y+p*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=f*o-a*c,g=a*l-f*r,d=c*r-o*l,p=t*u+n*g+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=u*x,e[1]=(s*c-f*n)*x,e[2]=(a*n-s*o)*x,e[3]=g*x,e[4]=(f*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ko.makeScale(e,t)),this}rotate(e){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ko.makeRotation(-e)),this}translate(e,t){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ko.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ql.prototype.isMatrix3=!0;let ct=Ql;const ko=new ct,fc=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uc=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zh(){const i={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vo]:{primaries:e,whitePoint:n,transfer:Mo,toXYZ:fc,fromXYZ:uc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:fc,fromXYZ:uc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}const yt=Zh();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let $i;class Jh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$i===void 0&&($i=mr("canvas")),$i.width=e.width,$i.height=e.height;const s=$i.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $h=0;class Ll{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zo(s[o].image)):r.push(zo(s[o]))}else r=zo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}let Qh=0;const Go=new Y;class nn extends qi{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,n=li,s=li,r=gn,o=ws,a=Yn,l=Sn,c=nn.DEFAULT_ANISOTROPY,f=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Ri(),this.name="",this.source=new Ll(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Go).x}get height(){return this.source.getSize(Go).y}get depth(){return this.source.getSize(Go).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ra:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case Ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ra:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case Ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Df;nn.DEFAULT_ANISOTROPY=1;const jl=class jl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=gt(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],f=l[4],u=l[8],g=l[1],d=l[5],p=l[9],x=l[2],m=l[6],h=l[10];if(Math.abs(f-g)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+g)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,y=(d+1)/2,T=(h+1)/2,S=(f+g)/4,_=(u+x)/4,E=(p+m)/4;return w>y&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=_/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=E/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(g-f)*(g-f));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(g-f)/v,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jl.prototype.isVector4=!0;let Ft=jl;class jh extends qi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){const a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ll(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends jh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Wf extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ed extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ro=class Ro{constructor(e,t,n,s,r,o,a,l,c,f,u,g,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,f,u,g,d,p,x,m)}set(e,t,n,s,r,o,a,l,c,f,u,g,d,p,x,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=f,h[10]=u,h[14]=g,h[3]=d,h[7]=p,h[11]=x,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ro().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Qi.setFromMatrixColumn(e,0).length(),r=1/Qi.setFromMatrixColumn(e,1).length(),o=1/Qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const g=o*f,d=o*u,p=a*f,x=a*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=g-x*c,t[9]=-a*l,t[2]=x-g*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){const g=l*f,d=l*u,p=c*f,x=c*u;t[0]=g+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=d*a-p,t[6]=x+g*a,t[10]=o*l}else if(e.order==="ZXY"){const g=l*f,d=l*u,p=c*f,x=c*u;t[0]=g-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*f,t[9]=x-g*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const g=o*f,d=o*u,p=a*f,x=a*u;t[0]=l*f,t[4]=p*c-d,t[8]=g*c+x,t[1]=l*u,t[5]=x*c+g,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const g=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*f,t[4]=x-g*u,t[8]=p*u+d,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=d*u+p,t[10]=g-x*u}else if(e.order==="XZY"){const g=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=g*u+x,t[5]=o*f,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*f,t[10]=x*u+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(td,e,nd)}lookAt(e,t,n){const s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),_i.crossVectors(n,_n),_i.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),_i.crossVectors(n,_n)),_i.normalize(),wr.crossVectors(_n,_i),s[0]=_i.x,s[4]=wr.x,s[8]=_n.x,s[1]=_i.y,s[5]=wr.y,s[9]=_n.y,s[2]=_i.z,s[6]=wr.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],u=n[5],g=n[9],d=n[13],p=n[2],x=n[6],m=n[10],h=n[14],v=n[3],w=n[7],y=n[11],T=n[15],S=s[0],_=s[4],E=s[8],L=s[12],b=s[1],N=s[5],U=s[9],C=s[13],H=s[2],G=s[6],z=s[10],O=s[14],X=s[3],P=s[7],Z=s[11],ue=s[15];return r[0]=o*S+a*b+l*H+c*X,r[4]=o*_+a*N+l*G+c*P,r[8]=o*E+a*U+l*z+c*Z,r[12]=o*L+a*C+l*O+c*ue,r[1]=f*S+u*b+g*H+d*X,r[5]=f*_+u*N+g*G+d*P,r[9]=f*E+u*U+g*z+d*Z,r[13]=f*L+u*C+g*O+d*ue,r[2]=p*S+x*b+m*H+h*X,r[6]=p*_+x*N+m*G+h*P,r[10]=p*E+x*U+m*z+h*Z,r[14]=p*L+x*C+m*O+h*ue,r[3]=v*S+w*b+y*H+T*X,r[7]=v*_+w*N+y*G+T*P,r[11]=v*E+w*U+y*z+T*Z,r[15]=v*L+w*C+y*O+T*ue,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],u=e[6],g=e[10],d=e[14],p=e[3],x=e[7],m=e[11],h=e[15],v=l*d-c*g,w=a*d-c*u,y=a*g-l*u,T=o*d-c*f,S=o*g-l*f,_=o*u-a*f;return t*(x*v-m*w+h*y)-n*(p*v-m*T+h*S)+s*(p*w-x*T+h*_)-r*(p*y-x*S+m*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=e[9],g=e[10],d=e[11],p=e[12],x=e[13],m=e[14],h=e[15],v=t*a-n*o,w=t*l-s*o,y=t*c-r*o,T=n*l-s*a,S=n*c-r*a,_=s*c-r*l,E=f*x-u*p,L=f*m-g*p,b=f*h-d*p,N=u*m-g*x,U=u*h-d*x,C=g*h-d*m,H=v*C-w*U+y*N+T*b-S*L+_*E;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/H;return e[0]=(a*C-l*U+c*N)*G,e[1]=(s*U-n*C-r*N)*G,e[2]=(x*_-m*S+h*T)*G,e[3]=(g*S-u*_-d*T)*G,e[4]=(l*b-o*C-c*L)*G,e[5]=(t*C-s*b+r*L)*G,e[6]=(m*y-p*_-h*w)*G,e[7]=(f*_-g*y+d*w)*G,e[8]=(o*U-a*b+c*E)*G,e[9]=(n*b-t*U-r*E)*G,e[10]=(p*S-x*y+h*v)*G,e[11]=(u*y-f*S-d*v)*G,e[12]=(a*L-o*N-l*E)*G,e[13]=(t*N-n*L+s*E)*G,e[14]=(x*w-p*T-m*v)*G,e[15]=(f*T-u*w+g*v)*G,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,u=a+a,g=r*c,d=r*f,p=r*u,x=o*f,m=o*u,h=a*u,v=l*c,w=l*f,y=l*u,T=n.x,S=n.y,_=n.z;return s[0]=(1-(x+h))*T,s[1]=(d+y)*T,s[2]=(p-w)*T,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(g+h))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+w)*_,s[9]=(m-v)*_,s[10]=(1-(g+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Qi.set(s[0],s[1],s[2]).length();const a=Qi.set(s[4],s[5],s[6]).length(),l=Qi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Rn.copy(this);const c=1/o,f=1/a,u=1/l;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=f,Rn.elements[5]*=f,Rn.elements[6]*=f,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,t.setFromRotationMatrix(Rn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Un,l=!1){const c=this.elements,f=2*r/(t-e),u=2*r/(n-s),g=(t+e)/(t-e),d=(n+s)/(n-s);let p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Un)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===pr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=g,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Un,l=!1){const c=this.elements,f=2/(t-e),u=2/(n-s),g=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Un)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===pr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=g,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ro.prototype.isMatrix4=!0;let Rt=Ro;const Qi=new Y,Rn=new Rt,td=new Y(0,0,0),nd=new Y(1,1,1),_i=new Y,wr=new Y,_n=new Y,hc=new Rt,dc=new Ns;class di{constructor(e=0,t=0,n=0,s=di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],u=s[2],g=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(g,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(g,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dc.setFromEuler(this),this.setFromQuaternion(dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class Dl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let id=0;const pc=new Y,ji=new Ns,jn=new Rt,Er=new Y,ks=new Y,sd=new Y,rd=new Ns,mc=new Y(1,0,0),gc=new Y(0,1,0),xc=new Y(0,0,1),_c={type:"added"},od={type:"removed"},es={type:"childadded",child:null},Ho={type:"childremoved",child:null};let Vo=!0,Wo=!0;class jt extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new Y,t=new di,n=new Ns,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new ct}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=Vo,this.matrixWorldAutoUpdate=Wo,this.matrixWorldNeedsUpdate=!1,this.layers=new Dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(mc,e)}rotateY(e){return this.rotateOnAxis(gc,e)}rotateZ(e){return this.rotateOnAxis(xc,e)}translateOnAxis(e,t){return pc.copy(e).applyQuaternion(this.quaternion),this.position.add(pc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mc,e)}translateY(e){return this.translateOnAxis(gc,e)}translateZ(e){return this.translateOnAxis(xc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Er.copy(e):Er.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(ks,Er,this.up):jn.lookAt(Er,ks,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(jn),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_c),es.child=e,this.dispatchEvent(es),es.child=null):Et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(od),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_c),es.child=e,this.dispatchEvent(es),es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,e,sd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,rd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),u=o(e.shapes),g=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),g.length>0&&(n.skeletons=g),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wo=e}}jt.DEFAULT_UP=new Y(0,1,0);class It extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ad={type:"move"};class Xo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),h=this._getHandJoint(c,x);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],g=f.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&g>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&g<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ad)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Ni={h:0,s:0,l:0};function qo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class tt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=Rl(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=qo(o,r,e+1/3),this.g=qo(o,r,e),this.b=qo(o,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){const n=Xf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return yt.workingToColorSpace(on.copy(this),e),Math.round(gt(on.r*255,0,255))*65536+Math.round(gt(on.g*255,0,255))*256+Math.round(gt(on.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(on.copy(this),t);const n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Mn){yt.workingToColorSpace(on.copy(this),e);const t=on.r,n=on.g,s=on.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Cn),this.setHSL(Cn.h+e,Cn.s+t,Cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cn),e.getHSL(Ni),Cn.s===0&&(Cn.h=Ni.h),Ni.s===0&&(Ni.h=Cn.h);const n=or(Cn.h,Ni.h,t),s=or(Cn.s,Ni.s,t),r=or(Cn.l,Ni.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new tt;tt.NAMES=Xf;class Us{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new tt(e),this.density=t}clone(){return new Us(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Sr extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Pn=new Y,ei=new Y,Yo=new Y,ti=new Y,ts=new Y,ns=new Y,vc=new Y,Ko=new Y,Zo=new Y,Jo=new Y,$o=new Ft,Qo=new Ft,jo=new Ft;class ai{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pn.subVectors(s,t),ei.subVectors(n,t),Yo.subVectors(e,t);const o=Pn.dot(Pn),a=Pn.dot(ei),l=Pn.dot(Yo),c=ei.dot(ei),f=ei.dot(Yo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const g=1/u,d=(c*l-a*f)*g,p=(o*f-a*l)*g;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(o,ti.y),l.addScaledVector(a,ti.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return $o.setScalar(0),Qo.setScalar(0),jo.setScalar(0),$o.fromBufferAttribute(e,t),Qo.fromBufferAttribute(e,n),jo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($o,r.x),o.addScaledVector(Qo,r.y),o.addScaledVector(jo,r.z),o}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),ei.subVectors(e,t),Pn.cross(ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Pn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ai.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return ai.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;ts.subVectors(s,n),ns.subVectors(r,n),Ko.subVectors(e,n);const l=ts.dot(Ko),c=ns.dot(Ko);if(l<=0&&c<=0)return t.copy(n);Zo.subVectors(e,s);const f=ts.dot(Zo),u=ns.dot(Zo);if(f>=0&&u<=f)return t.copy(s);const g=l*u-f*c;if(g<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(n).addScaledVector(ts,o);Jo.subVectors(e,r);const d=ts.dot(Jo),p=ns.dot(Jo);if(p>=0&&d<=p)return t.copy(r);const x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(ns,a);const m=f*p-d*u;if(m<=0&&u-f>=0&&d-p>=0)return vc.subVectors(r,s),a=(u-f)/(u-f+(d-p)),t.copy(s).addScaledVector(vc,a);const h=1/(m+x+g);return o=x*h,a=g*h,t.copy(n).addScaledVector(ts,o).addScaledVector(ns,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Yi{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(e.matrixWorld),this.union(Tr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zs),Ar.subVectors(this.max,zs),is.subVectors(e.a,zs),ss.subVectors(e.b,zs),rs.subVectors(e.c,zs),!ea(ld,is,ss,rs,Ar)))return!1;vi.subVectors(ss,is),Mi.subVectors(rs,ss),Ui.subVectors(is,rs);let t=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-Ui.z,Ui.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,Ui.z,0,-Ui.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-Ui.y,Ui.x,0];return ea(t,is,ss,rs,Ar)?(Rr.crossVectors(vi,Mi),t=[Rr.x,Rr.y,Rr.z],ea(t,is,ss,rs,Ar)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ni=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ln=new Y,Tr=new Yi,is=new Y,ss=new Y,rs=new Y,vi=new Y,Mi=new Y,Ui=new Y,zs=new Y,Ar=new Y,Rr=new Y,Fi=new Y,ld=[1,0,0,0,1,0,0,0,1];function ea(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Fi.fromArray(i,r);const a=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),l=e.dot(Fi),c=t.dot(Fi),f=n.dot(Fi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const Yt=new Y,Cr=new Ye;let cd=0;class Bn extends qi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hf,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=e!==void 0?Co(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.applyMatrix3(e),this.setXY(t,Cr.x,Cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pl(e,this.array)}}class qf extends Bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Yf extends Bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class vt extends Bn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const fd=new Yi,Gs=new Y,ta=new Y;class Fs{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):fd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);const t=Gs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ta.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(ta)),this.expandByPoint(Gs.copy(e.center).sub(ta))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ud=0;const En=new Rt,na=new jt,os=new Y,vn=new Yi,Hs=new Yi,Gn=new Y,Pr=new Y,Lr=new Y;class Xt extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ph(e)?Yf:qf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return na.lookAt(e),na.updateMatrix(),this.applyMatrix4(na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pr.addVectors(this.boundingBox.min,vn.min),Lr.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Pr),this.boundingBox.expandByPoint(Lr)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Pr.addVectors(vn.min,Hs.min),Lr.addVectors(vn.max,Hs.max),vn.expandByPoint(Pr),vn.expandByPoint(Lr)):(vn.expandByPoint(Hs.min),vn.expandByPoint(Hs.max))}vn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Gn.fromBufferAttribute(a,c),l&&(os.fromBufferAttribute(e,c),Gn.add(os)),s=Math.max(s,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new Y,l[L]=new Y;const f=new Y,u=new Y,g=new Y,d=new Ye,p=new Ye,x=new Ye,m=new Y,h=new Y;function v(L,b,N){c[L]=c[b]=c[N]=1,f.fromBufferAttribute(n,L),u.fromBufferAttribute(n,b),g.fromBufferAttribute(n,N),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,b),x.fromBufferAttribute(r,N),u.sub(f),g.sub(f),p.sub(d),x.sub(d);const U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(g,-p.y).multiplyScalar(U),h.copy(g).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(U),a[L].add(m),a[b].add(m),a[N].add(m),l[L].add(h),l[b].add(h),l[N].add(h))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let L=0,b=w.length;L<b;++L){const N=w[L],U=N.start,C=N.count;for(let H=U,G=Math.min(e.count,U+C);H<G;H+=3)v(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const y=new Y,T=new Y,S=new Y,_=new Y;function E(L){S.fromBufferAttribute(s,L),_.copy(S);const b=a[L];y.copy(b),y.sub(S.multiplyScalar(S.dot(b))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),T.crossVectors(_,b);const U=T.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,U)}for(let L=0,b=n.count;L<b;++L)c[L]&&E(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let g=0,d=n.count;g<d;g++)n.setXYZ(g,0,0,0);const s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,f=new Y,u=new Y;if(e)for(let g=0,d=e.count;g<d;g+=3){const p=e.getX(g+0),x=e.getX(g+1),m=e.getX(g+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(f),l.add(f),c.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let g=0,d=t.count;g<d;g+=3)s.fromBufferAttribute(t,g+0),r.fromBufferAttribute(t,g+1),o.fromBufferAttribute(t,g+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),n.setXYZ(g+0,f.x,f.y,f.z),n.setXYZ(g+1,f.x,f.y,f.z),n.setXYZ(g+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gn.fromBufferAttribute(e,t),Gn.normalize(),e.setXYZ(t,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,u=a.normalized,g=new c.constructor(l.length*f);let d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*f;for(let h=0;h<f;h++)g[p++]=c[d++]}return new Bn(g,f,u)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xt,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let f=0,u=c.length;f<u;f++){const g=c[f],d=e(g,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,g=c.length;u<g;u++){const d=c[u];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(t))}const r=e.morphAttributes;for(const c in r){const f=[],u=r[c];for(let g=0,d=u.length;g<d;g++)f.push(u[g].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hf,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Mc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Mc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Mc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const cn=new Y;class bo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Co(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){So("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Bn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new bo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){So("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pl(e,this.data.array)}}const ia=new Y,dd=new Y,pd=new ct;class Dn{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ia.subVectors(n,t).cross(dd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(ia),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||pd.getNormalMatrix(e),s=this.coplanarPoint(ia).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let md=0;class Ci extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=sr,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bf,this.blendDst=wf,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Kf extends Ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let as;const Vs=new Y,ls=new Y,cs=new Y,fs=new Ye,Ws=new Ye,Zf=new Rt,Dr=new Y,Xs=new Y,Ir=new Y,Sc=new Ye,sa=new Ye,yc=new Ye;class gd extends jt{constructor(e=new Kf){if(super(),this.isSprite=!0,this.type="Sprite",as===void 0){as=new Xt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hd(t,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new bo(n,3,0,!1)),as.setAttribute("uv",new bo(n,2,3,!1))}this.geometry=as,this.material=e,this.center=new Ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Et('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ls.setFromMatrixScale(this.matrixWorld),Zf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ls.multiplyScalar(-cs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Nr(Dr.set(-.5,-.5,0),cs,o,ls,s,r),Nr(Xs.set(.5,-.5,0),cs,o,ls,s,r),Nr(Ir.set(.5,.5,0),cs,o,ls,s,r),Sc.set(0,0),sa.set(1,0),yc.set(1,1);let a=e.ray.intersectTriangle(Dr,Xs,Ir,!1,Vs);if(a===null&&(Nr(Xs.set(-.5,.5,0),cs,o,ls,s,r),sa.set(0,1),a=e.ray.intersectTriangle(Dr,Ir,Xs,!1,Vs),a===null))return;const l=e.ray.origin.distanceTo(Vs);l<e.near||l>e.far||t.push({distance:l,point:Vs.clone(),uv:ai.getInterpolation(Vs,Dr,Xs,Ir,Sc,sa,yc,new Ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function Nr(i,e,t,n,s,r){fs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ws.x=r*fs.x-s*fs.y,Ws.y=s*fs.x+r*fs.y):Ws.copy(fs),i.copy(e),i.x+=Ws.x,i.y+=Ws.y,i.applyMatrix4(Zf)}const ii=new Y,ra=new Y,Ur=new Y,Fr=new Y;class Il{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ra.copy(e).add(t).multiplyScalar(.5),Ur.copy(t).sub(e).normalize(),Fr.copy(this.origin).sub(ra);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Ur),a=Fr.dot(this.direction),l=-Fr.dot(Ur),c=Fr.lengthSq(),f=Math.abs(1-o*o);let u,g,d,p;if(f>0)if(u=o*l-a,g=o*a-l,p=r*f,u>=0)if(g>=-p)if(g<=p){const x=1/f;u*=x,g*=x,d=u*(u+o*g+2*a)+g*(o*u+g+2*l)+c}else g=r,u=Math.max(0,-(o*g+a)),d=-u*u+g*(g+2*l)+c;else g=-r,u=Math.max(0,-(o*g+a)),d=-u*u+g*(g+2*l)+c;else g<=-p?(u=Math.max(0,-(-o*r+a)),g=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+g*(g+2*l)+c):g<=p?(u=0,g=Math.min(Math.max(-r,-l),r),d=g*(g+2*l)+c):(u=Math.max(0,-(o*r+a)),g=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+g*(g+2*l)+c);else g=o>0?-r:r,u=Math.max(0,-(o*g+a)),d=-u*u+g*(g+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ra).addScaledVector(Ur,g),d}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);const n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,g=this.origin;return c>=0?(n=(e.min.x-g.x)*c,s=(e.max.x-g.x)*c):(n=(e.max.x-g.x)*c,s=(e.min.x-g.x)*c),f>=0?(r=(e.min.y-g.y)*f,o=(e.max.y-g.y)*f):(r=(e.max.y-g.y)*f,o=(e.min.y-g.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-g.z)*u,l=(e.max.z-g.z)*u):(a=(e.max.z-g.z)*u,l=(e.min.z-g.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,u=e.x-o.x,g=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,h=n.x-o.x,v=n.y-o.y,w=n.z-o.z,y=Math.abs(l),T=Math.abs(c),S=Math.abs(f);let _,E,L,b,N,U,C,H,G,z,O,X;if(y>=T&&y>=S?(L=l,U=u,G=p,X=h,l>=0?(_=c,E=f,b=g,N=d,C=x,H=m,z=v,O=w):(_=f,E=c,b=d,N=g,C=m,H=x,z=w,O=v)):T>=S?(L=c,U=g,G=x,X=v,c>=0?(_=f,E=l,b=d,N=u,C=m,H=p,z=w,O=h):(_=l,E=f,b=u,N=d,C=p,H=m,z=h,O=w)):(L=f,U=d,G=m,X=w,f>=0?(_=l,E=c,b=u,N=g,C=p,H=x,z=h,O=v):(_=c,E=l,b=g,N=u,C=x,H=p,z=v,O=h)),L===0)return null;const P=_/L,Z=E/L,ue=1/L,ve=b-P*U,Ee=N-Z*U,ee=C-P*G,ce=H-Z*G,de=z-P*X,$=O-Z*X,re=de*ce-$*ee,K=ve*$-Ee*de,xe=ee*Ee-ce*ve;if(s){if(re<0||K<0||xe<0)return null}else if((re<0||K<0||xe<0)&&(re>0||K>0||xe>0))return null;const q=re+K+xe;if(q===0)return null;const J=ue*(re*U+K*G+xe*X);return(q>0?J<0:J>0)?null:this.at(J/q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Lt extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bc=new Rt,Oi=new Il,Or=new Fs,wc=new Y,Br=new Y,kr=new Y,zr=new Y,Ec=new Y,Tc=new Y,Ac=new Y,Gr=new Ye,Hr=new Ye,Vr=new Ye,oa=new Ft,Wr=new Ft,Rc=new Y,Xr=new Y;class ft extends jt{constructor(e=new Xt,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(o&&l){Wr.setScalar(0);for(let c=0,f=o.length;c<f;c++){const u=l[c];u!==0&&(oa.fromBufferAttribute(o[c],t),a?Wr.addScaledVector(oa,u):Wr.addScaledVector(oa.sub(n),u))}n.add(Wr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Oi.copy(e.ray).recast(e.near),!(Or.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Or,wc)===null||Oi.origin.distanceToSquared(wc)>(e.far-e.near)**2))&&(bc.copy(r).invert(),Oi.copy(e.ray).applyMatrix4(bc),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,g=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=g.length;p<x;p++){const m=g[p],h=o[m.materialIndex],v=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,T=w;y<T;y+=3){const S=a.getX(y),_=a.getX(y+1),E=a.getX(y+2);s=qr(this,h,e,n,c,f,u,S,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,h=x;m<h;m+=3){const v=a.getX(m),w=a.getX(m+1),y=a.getX(m+2);s=qr(this,o,e,n,c,f,u,v,w,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=g.length;p<x;p++){const m=g[p],h=o[m.materialIndex],v=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,T=w;y<T;y+=3){const S=y,_=y+1,E=y+2;s=qr(this,h,e,n,c,f,u,S,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,h=x;m<h;m+=3){const v=m,w=m+1,y=m+2;s=qr(this,o,e,n,c,f,u,v,w,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function xd(i,e,t,n,s,r,o,a){let l;if(e.side===dn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Gi,a),l===null)return null;Xr.copy(a),Xr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Xr);return c<t.near||c>t.far?null:{distance:c,point:Xr.clone(),object:i}}function qr(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Br),i.getVertexAttribute("position",l,kr),i.getVertexAttribute("position",c,zr);const f=xd(i,e,t,n,Br,kr,zr,Rc);if(f){const u=new Y;ai.getBarycoord(Rc,Br,kr,zr,u),s&&(i.getVertexAttribute("uv",a,Gr),i.getVertexAttribute("uv",l,Hr),i.getVertexAttribute("uv",c,Vr),f.uv=new Ye().addScaledVector(Gr,u.x).addScaledVector(Hr,u.y).addScaledVector(Vr,u.z)),r&&(i.getVertexAttribute("uv1",a,Gr),i.getVertexAttribute("uv1",l,Hr),i.getVertexAttribute("uv1",c,Vr),f.uv1=new Ye().addScaledVector(Gr,u.x).addScaledVector(Hr,u.y).addScaledVector(Vr,u.z)),o&&(i.getVertexAttribute("normal",a,Ec),i.getVertexAttribute("normal",l,Tc),i.getVertexAttribute("normal",c,Ac),f.normal=new Y().addScaledVector(Ec,u.x).addScaledVector(Tc,u.y).addScaledVector(Ac,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const g={a,b:l,c,normal:new Y,materialIndex:0};ai.getNormal(Br,kr,zr,g.normal),f.face=g,f.barycoord=u}return f}class Jf extends nn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Wt,f=Wt,u,g){super(null,o,a,l,c,f,s,r,u,g),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cc extends Bn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const us=new Rt,Pc=new Rt,Yr=[],Lc=new Yi,_d=new Rt,qs=new ft,Ys=new Fs;class Wi extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_d)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),Lc.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(Lc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),Ys.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),e.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),Pc.multiplyMatrices(n,us),qs.matrixWorld=Pc,qs.raycast(e,Yr);for(let o=0,a=Yr.length;o<a;o++){const l=Yr[o];l.instanceId=r,l.object=this,t.push(l)}Yr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jf(new Float32Array(s*this.count),s,this.count,wl,yn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Bi=new Fs,vd=new Ye(.5,.5),Kr=new Y;class xr{constructor(e=new Dn,t=new Dn,n=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],u=r[5],g=r[6],d=r[7],p=r[8],x=r[9],m=r[10],h=r[11],v=r[12],w=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-o,d-f,h-p,T-v).normalize(),s[1].setComponents(c+o,d+f,h+p,T+v).normalize(),s[2].setComponents(c+a,d+u,h+x,T+w).normalize(),s[3].setComponents(c-a,d-u,h-x,T-w).normalize(),n)s[4].setComponents(l,g,m,y).normalize(),s[5].setComponents(c-l,d-g,h-m,T-y).normalize();else if(s[4].setComponents(c-l,d-g,h-m,T-y).normalize(),t===Un)s[5].setComponents(c+l,d+g,h+m,T+y).normalize();else if(t===pr)s[5].setComponents(l,g,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){Bi.center.set(0,0,0);const t=vd.distanceTo(e.center);return Bi.radius=.7071067811865476+t,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Kr.x=s.normal.x>0?e.max.x:e.min.x,Kr.y=s.normal.y>0?e.max.y:e.min.y,Kr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Dc=new Rt;class Nl{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Dc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xr),n[s].setFromProjectionMatrix(Dc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new xr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Nl().copy(this)}}class Ul extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ic=new Rt,ol=new Il,Zr=new Fs,Jr=new Y;class $f extends jt{constructor(e=new Xt,t=new Ul){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(s),Zr.radius+=r,e.ray.intersectsSphere(Zr)===!1)return;Ic.copy(s).invert(),ol.copy(e.ray).applyMatrix4(Ic);const a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const g=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=g,x=d;p<x;p++){const m=c.getX(p);Jr.fromBufferAttribute(u,m),Nc(Jr,m,l,s,e,t,this)}}else{const g=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=g,x=d;p<x;p++)Jr.fromBufferAttribute(u,p),Nc(Jr,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Nc(i,e,t,n,s,r,o){const a=ol.distanceSqToPoint(i);if(a<t){const l=new Y;ol.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Qf extends nn{constructor(e=[],t=Ei,n,s,r,o,a,l,c,f){super(e,t,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Md extends nn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class As extends nn{constructor(e,t,n=Kn,s,r,o,a=Wt,l=Wt,c,f=hi,u=1){if(f!==hi&&f!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:t,depth:u};super(g,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ll(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class jf extends As{constructor(e,t=Kn,n=Ei,s,r,o=Wt,a=Wt,l,c=hi){const f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class eu extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class an extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],f=[],u=[];let g=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(u,2));function p(x,m,h,v,w,y,T,S,_,E,L){const b=y/_,N=T/E,U=y/2,C=T/2,H=S/2,G=_+1,z=E+1;let O=0,X=0;const P=new Y;for(let Z=0;Z<z;Z++){const ue=Z*N-C;for(let ve=0;ve<G;ve++){const Ee=ve*b-U;P[x]=Ee*v,P[m]=ue*w,P[h]=H,c.push(P.x,P.y,P.z),P[x]=0,P[m]=0,P[h]=S>0?1:-1,f.push(P.x,P.y,P.z),u.push(ve/_),u.push(1-Z/E),O+=1}}for(let Z=0;Z<E;Z++)for(let ue=0;ue<_;ue++){const ve=g+ue+G*Z,Ee=g+ue+G*(Z+1),ee=g+(ue+1)+G*(Z+1),ce=g+(ue+1)+G*Z;l.push(ve,Ee,ce),l.push(Ee,ee,ce),X+=6}a.addGroup(d,X,L),d+=X,g+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Fl extends Xt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],f=t/2,u=Math.PI/2*e,g=t,d=2*u+g,p=n*2+r,x=s+1,m=new Y,h=new Y;for(let v=0;v<=p;v++){let w=0,y=0,T=0,S=0;if(v<=n){const L=v/n,b=L*Math.PI/2;y=-f-e*Math.cos(b),T=e*Math.sin(b),S=-e*Math.cos(b),w=L*u}else if(v<=n+r){const L=(v-n)/r;y=-f+L*t,T=e,S=0,w=u+L*g}else{const L=(v-n-r)/n,b=L*Math.PI/2;y=f+e*Math.sin(b),T=e*Math.cos(b),S=e*Math.sin(b),w=u+g+L*u}const _=Math.max(0,Math.min(1,w/d));let E=0;v===0?E=-.5/s:v===p&&(E=.5/s);for(let L=0;L<=s;L++){const b=L/s,N=b*Math.PI*2,U=Math.sin(N),C=Math.cos(N);h.x=-T*C,h.y=y,h.z=T*U,a.push(h.x,h.y,h.z),m.set(-T*C,S,T*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(b+E,_)}if(v>0){const L=(v-1)*x;for(let b=0;b<s;b++){const N=L+b,U=L+b+1,C=v*x+b,H=v*x+b+1;o.push(N,U,C),o.push(U,H,C)}}}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fl(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Rs extends Xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new Y,f=new Ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,g=3;u<=t;u++,g+=3){const d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[g]/e+1)/2,f.y=(o[g+1]/e+1)/2,l.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Gt extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const f=[],u=[],g=[],d=[];let p=0;const x=[],m=n/2;let h=0;v(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(f),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(g,3)),this.setAttribute("uv",new vt(d,2));function v(){const y=new Y,T=new Y;let S=0;const _=(t-e)/n;for(let E=0;E<=r;E++){const L=[],b=E/r,N=b*(t-e)+e;for(let U=0;U<=s;U++){const C=U/s,H=C*l+a,G=Math.sin(H),z=Math.cos(H);T.x=N*G,T.y=-b*n+m,T.z=N*z,u.push(T.x,T.y,T.z),y.set(G,_,z).normalize(),g.push(y.x,y.y,y.z),d.push(C,1-b),L.push(p++)}x.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){const b=x[L][E],N=x[L+1][E],U=x[L+1][E+1],C=x[L][E+1];(e>0||L!==0)&&(f.push(b,N,C),S+=3),(t>0||L!==r-1)&&(f.push(N,U,C),S+=3)}c.addGroup(h,S,0),h+=S}function w(y){const T=p,S=new Ye,_=new Y;let E=0;const L=y===!0?e:t,b=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*b,0),g.push(0,b,0),d.push(.5,.5),p++;const N=p;for(let U=0;U<=s;U++){const H=U/s*l+a,G=Math.cos(H),z=Math.sin(H);_.x=L*z,_.y=m*b,_.z=L*G,u.push(_.x,_.y,_.z),g.push(0,b,0),S.x=G*.5+.5,S.y=z*.5*b+.5,d.push(S.x,S.y),p++}for(let U=0;U<s;U++){const C=T+U,H=N+U;y===!0?f.push(H,H+1,C):f.push(H+1,H,C),E+=3}c.addGroup(h,E,y===!0?1:2),h+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class An extends Gt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new An(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yr extends Xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const w=new Y,y=new Y,T=new Y;for(let S=0;S<t.length;S+=3)d(t[S+0],w),d(t[S+1],y),d(t[S+2],T),l(w,y,T,v)}function l(v,w,y,T){const S=T+1,_=[];for(let E=0;E<=S;E++){_[E]=[];const L=v.clone().lerp(y,E/S),b=w.clone().lerp(y,E/S),N=S-E;for(let U=0;U<=N;U++)U===0&&E===S?_[E][U]=L:_[E][U]=L.clone().lerp(b,U/N)}for(let E=0;E<S;E++)for(let L=0;L<2*(S-E)-1;L++){const b=Math.floor(L/2);L%2===0?(g(_[E][b+1]),g(_[E+1][b]),g(_[E][b])):(g(_[E][b+1]),g(_[E+1][b+1]),g(_[E+1][b]))}}function c(v){const w=new Y;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(v),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function f(){const v=new Y;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];const y=m(v)/2/Math.PI+.5,T=h(v)/Math.PI+.5;o.push(y,1-T)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){const w=o[v+0],y=o[v+2],T=o[v+4],S=Math.max(w,y,T),_=Math.min(w,y,T);S>.9&&_<.1&&(w<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function g(v){r.push(v.x,v.y,v.z)}function d(v,w){const y=v*3;w.x=e[y+0],w.y=e[y+1],w.z=e[y+2]}function p(){const v=new Y,w=new Y,y=new Y,T=new Y,S=new Ye,_=new Ye,E=new Ye;for(let L=0,b=0;L<r.length;L+=9,b+=6){v.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),S.set(o[b+0],o[b+1]),_.set(o[b+2],o[b+3]),E.set(o[b+4],o[b+5]),T.copy(v).add(w).add(y).divideScalar(3);const N=m(T);x(S,b+0,v,N),x(_,b+2,w,N),x(E,b+4,y,N)}}function x(v,w,y,T){T<0&&v.x===1&&(o[w]=v.x-1),y.x===0&&y.z===0&&(o[w]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function h(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yr(e.vertices,e.indices,e.radius,e.detail)}}class _r extends yr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new _r(e.radius,e.detail)}}class mi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ot("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const f=n[s],g=n[s+1]-f,d=(o-f)/g;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ye:new Y);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new Y,s=[],r=[],o=[],a=new Y,l=new Rt;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new Y)}r[0]=new Y,o[0]=new Y;let c=Number.MAX_VALUE;const f=Math.abs(s[0].x),u=Math.abs(s[0].y),g=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),g<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(gt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(gt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class tu extends mi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ye){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),g=l-this.aX,d=c-this.aY;l=g*f-d*u+this.aX,c=g*u+d*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Sd extends tu{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ol(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,u){let g=(o-r)/c-(a-r)/(c+f)+(a-o)/f,d=(a-o)/f-(l-o)/(f+u)+(l-a)/u;g*=f,d*=f,s(o,a,g,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Uc=new Y,Fc=new Y,aa=new Ol,la=new Ol,ca=new Ol;class nu extends mi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Y){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(Fc.subVectors(s[0],s[1]).add(s[0]),c=Fc);const u=s[a%r],g=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Uc.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Uc),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(g),d),m=Math.pow(g.distanceToSquared(f),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),aa.initNonuniformCatmullRom(c.x,u.x,g.x,f.x,p,x,m),la.initNonuniformCatmullRom(c.y,u.y,g.y,f.y,p,x,m),ca.initNonuniformCatmullRom(c.z,u.z,g.z,f.z,p,x,m)}else this.curveType==="catmullrom"&&(aa.initCatmullRom(c.x,u.x,g.x,f.x,this.tension),la.initCatmullRom(c.y,u.y,g.y,f.y,this.tension),ca.initCatmullRom(c.z,u.z,g.z,f.z,this.tension));return n.set(aa.calc(l),la.calc(l),ca.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Y().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Oc(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function yd(i,e){const t=1-i;return t*t*e}function bd(i,e){return 2*(1-i)*i*e}function wd(i,e){return i*i*e}function ar(i,e,t,n){return yd(i,e)+bd(i,t)+wd(i,n)}function Ed(i,e){const t=1-i;return t*t*t*e}function Td(i,e){const t=1-i;return 3*t*t*i*e}function Ad(i,e){return 3*(1-i)*i*i*e}function Rd(i,e){return i*i*i*e}function lr(i,e,t,n,s){return Ed(i,e)+Td(i,t)+Ad(i,n)+Rd(i,s)}class Cd extends mi{constructor(e=new Ye,t=new Ye,n=new Ye,s=new Ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ye){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lr(e,s.x,r.x,o.x,a.x),lr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Pd extends mi{constructor(e=new Y,t=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Y){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lr(e,s.x,r.x,o.x,a.x),lr(e,s.y,r.y,o.y,a.y),lr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ld extends mi{constructor(e=new Ye,t=new Ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ye){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dd extends mi{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Id extends mi{constructor(e=new Ye,t=new Ye,n=new Ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ye){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ar(e,s.x,r.x,o.x),ar(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class iu extends mi{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ar(e,s.x,r.x,o.x),ar(e,s.y,r.y,o.y),ar(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bl extends mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ye){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Oc(a,l.x,c.x,f.x,u.x),Oc(a,l.y,c.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ye().fromArray(s))}return this}}var Nd=Object.freeze({__proto__:null,ArcCurve:Sd,CatmullRomCurve3:nu,CubicBezierCurve:Cd,CubicBezierCurve3:Pd,EllipseCurve:tu,LineCurve:Ld,LineCurve3:Dd,QuadraticBezierCurve:Id,QuadraticBezierCurve3:iu,SplineCurve:Bl});class Jn extends yr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Jn(e.radius,e.detail)}}class kl extends Xt{constructor(e=[new Ye(0,-.5),new Ye(.5,0),new Ye(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=gt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],f=1/t,u=new Y,g=new Ye,d=new Y,p=new Y,x=new Y;let m=0,h=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,h=e[v+1].y-e[v].y,d.x=h*1,d.y=-m,d.z=h*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,h=e[v+1].y-e[v].y,d.x=h*1,d.y=-m,d.z=h*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=t;v++){const w=n+v*f*s,y=Math.sin(w),T=Math.cos(w);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*T,o.push(u.x,u.y,u.z),g.x=v/t,g.y=S/(e.length-1),a.push(g.x,g.y);const _=l[3*S+0]*y,E=l[3*S+1],L=l[3*S+0]*T;c.push(_,E,L)}}for(let v=0;v<t;v++)for(let w=0;w<e.length-1;w++){const y=w+v*e.length,T=y,S=y+e.length,_=y+e.length+1,E=y+1;r.push(T,S,E),r.push(_,E,S)}this.setIndex(r),this.setAttribute("position",new vt(o,3)),this.setAttribute("uv",new vt(a,2)),this.setAttribute("normal",new vt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kl(e.points,e.segments,e.phiStart,e.phiLength)}}class Mt extends yr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Mt(e.radius,e.detail)}}class Ti extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,u=e/a,g=t/l,d=[],p=[],x=[],m=[];for(let h=0;h<f;h++){const v=h*g-o;for(let w=0;w<c;w++){const y=w*u-r;p.push(y,-v,0),x.push(0,0,1),m.push(w/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let v=0;v<a;v++){const w=v+c*h,y=v+c*(h+1),T=v+1+c*(h+1),S=v+1+c*h;d.push(w,y,S),d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.width,e.height,e.widthSegments,e.heightSegments)}}class zl extends Xt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],f=[];let u=e;const g=(t-e)/s,d=new Y,p=new Ye;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const h=r+m/n*o;d.x=u*Math.cos(h),d.y=u*Math.sin(h),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,f.push(p.x,p.y)}u+=g}for(let x=0;x<s;x++){const m=x*(n+1);for(let h=0;h<n;h++){const v=h+m,w=v,y=v+n+1,T=v+n+2,S=v+1;a.push(w,y,S),a.push(y,T,S)}}this.setIndex(a),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Zt extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const f=[],u=new Y,g=new Y,d=[],p=[],x=[],m=[];for(let h=0;h<=n;h++){const v=[],w=h/n,y=o+w*a,T=e*Math.cos(y),S=Math.sqrt(e*e-T*T);let _=0;h===0&&o===0?_=.5/t:h===n&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){const L=E/t,b=s+L*r;u.x=-S*Math.cos(b),u.y=T,u.z=S*Math.sin(b),p.push(u.x,u.y,u.z),g.copy(u).normalize(),x.push(g.x,g.y,g.z),m.push(L+_,1-w),v.push(c++)}f.push(v)}for(let h=0;h<n;h++)for(let v=0;v<t;v++){const w=f[h][v+1],y=f[h][v],T=f[h+1][v],S=f[h+1][v+1];(h!==0||o>0)&&d.push(w,y,S),(h!==n-1||l<Math.PI)&&d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class At extends Xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],f=[],u=[],g=new Y,d=new Y,p=new Y;for(let x=0;x<=n;x++){const m=o+x/n*a;for(let h=0;h<=s;h++){const v=h/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),g.x=e*Math.cos(v),g.y=e*Math.sin(v),p.subVectors(d,g).normalize(),f.push(p.x,p.y,p.z),u.push(h/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){const h=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,w=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(h,v,y),l.push(v,w,y)}this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Gl extends Xt{constructor(e=new iu(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new Y,l=new Y,c=new Ye;let f=new Y;const u=[],g=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(g,3)),this.setAttribute("uv",new vt(d,2));function x(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),v(),h()}function m(w){f=e.getPointAt(w/t,f);const y=o.normals[w],T=o.binormals[w];for(let S=0;S<=s;S++){const _=S/s*Math.PI*2,E=Math.sin(_),L=-Math.cos(_);l.x=L*y.x+E*T.x,l.y=L*y.y+E*T.y,l.z=L*y.z+E*T.z,l.normalize(),g.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,u.push(a.x,a.y,a.z)}}function h(){for(let w=1;w<=t;w++)for(let y=1;y<=s;y++){const T=(s+1)*(w-1)+(y-1),S=(s+1)*w+(y-1),_=(s+1)*w+y,E=(s+1)*(w-1)+y;p.push(T,S,E),p.push(S,_,E)}}function v(){for(let w=0;w<=t;w++)for(let y=0;y<=s;y++)c.x=w/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Gl(new Nd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Cs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Bc(s))s.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Bc(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function fn(i){const e={};for(let t=0;t<i.length;t++){const n=Cs(i[t]);for(const s in n)e[s]=n[s]}return e}function Bc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ud(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function su(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}const Fd={clone:Cs,merge:fn};var Od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Od,this.fragmentShader=Bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=Ud(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class kd extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pn extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zd extends pn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Gd extends Ci{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new tt(16777215),this.specular=new tt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Hd extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Vd extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const fa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(kc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!kc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function kc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Wd{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){const u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,g=c.length;u<g;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Xd=new Wd;class Hl{constructor(e){this.manager=e!==void 0?e:Xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Hl.DEFAULT_MATERIAL_NAME="__DEFAULT";const hs=new WeakMap;class qd extends Hl{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=fa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=hs.get(o);u===void 0&&(u=[],hs.set(o,u)),u.push({onLoad:t,onError:s})}return o}const a=mr("img");function l(){f(),t&&t(this);const u=hs.get(this)||[];for(let g=0;g<u.length;g++){const d=u[g];d.onLoad&&d.onLoad(this)}hs.delete(this),r.manager.itemEnd(e)}function c(u){f(),s&&s(u),fa.remove(`image:${e}`);const g=hs.get(this)||[];for(let d=0;d<g.length;d++){const p=g[d];p.onError&&p.onError(u)}hs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fa.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class Yd extends Hl{constructor(e){super(e)}load(e,t,n,s){const r=new nn,o=new qd(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Vl extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class br extends Vl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ua=new Rt,zc=new Y,Gc=new Y;class ru{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;zc.setFromMatrixPosition(e.matrixWorld),t.position.copy(zc),Gc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ua,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===pr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ua)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const $r=new Y,Qr=new Ns,Hn=new Y;class ou extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($r,Qr,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($r,Qr,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose($r,Qr,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($r,Qr,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Si=new Y,Hc=new Ye,Vc=new Ye;class un extends ou{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,Hc,Vc),t.subVectors(Vc,Hc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(rr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Kd extends ru{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}}class au extends Vl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Wl extends ou{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Zd extends ru{constructor(){super(new Wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ps extends Vl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Zd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ds=-90,ps=1;class Xl extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new un(ds,ps,e,t);s.layers=this.layers,this.add(s);const r=new un(ds,ps,e,t);r.layers=this.layers,this.add(r);const o=new un(ds,ps,e,t);o.layers=this.layers,this.add(o);const a=new un(ds,ps,e,t);a.layers=this.layers,this.add(a);const l=new un(ds,ps,e,t);l.layers=this.layers,this.add(l);const c=new un(ds,ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,f]=this.children,u=e.getRenderTarget(),g=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,g,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Jd extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Wc=new Rt;class ql{constructor(e,t,n=0,s=1/0){this.ray=new Il(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Dl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wc),this}intersectObject(e,t=!0,n=[]){return al(e,this,n,t),n.sort(Xc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)al(e[s],this,n,t);return n.sort(Xc),n}}function Xc(i,e){return i.distance-e.distance}function al(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)al(r[o],e,t,!0)}}function qc(i,e,t,n){const s=$d(n);switch(t){case Of:return i*e;case wl:return i*e/s.components*s.byteLength;case El:return i*e/s.components*s.byteLength;case Vi:return i*e*2/s.components*s.byteLength;case Tl:return i*e*2/s.components*s.byteLength;case Bf:return i*e*3/s.components*s.byteLength;case Yn:return i*e*4/s.components*s.byteLength;case Al:return i*e*4/s.components*s.byteLength;case ao:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case co:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case La:case Ia:return Math.max(i,16)*Math.max(e,8)/4;case Pa:case Da:return Math.max(i,8)*Math.max(e,8)/2;case Na:case Ua:case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fa:case go:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case el:case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case il:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xo:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $d(i){switch(i){case Sn:case If:return{byteLength:1,components:1};case dr:case Nf:case Zn:return{byteLength:2,components:1};case yl:case bl:return{byteLength:2,components:4};case Kn:case Sl:case yn:return{byteLength:4,components:1};case Uf:case Ff:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vl}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lu(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Qd(i){const e=new WeakMap;function t(l,c){const f=l.array,u=l.usage,g=f.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,f,u),l.onUploadCallback();let p;if(f instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=i.HALF_FLOAT;else if(f instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=i.SHORT;else if(f instanceof Uint32Array)p=i.UNSIGNED_INT;else if(f instanceof Int32Array)p=i.INT;else if(f instanceof Int8Array)p=i.BYTE;else if(f instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:g}}function n(l,c,f){const u=c.array,g=c.updateRanges;if(i.bindBuffer(f,l),g.length===0)i.bufferSubData(f,0,u);else{g.sort(s);let d=0;for(let p=1;p<g.length;p++){const x=g[d],m=g[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,g[d]=m)}g.length=d+1;for(let p=0,x=g.length;p<x;p++){const m=g[p];i.bufferSubData(f,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:o,update:a}}var jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ep=`#ifdef USE_ALPHAHASH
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
#endif`,tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rp=`#ifdef USE_AOMAP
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
#endif`,op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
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
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hp=`#ifdef USE_IRIDESCENCE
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
#endif`,dp=`#ifdef USE_BUMPMAP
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yp=`#define PI 3.141592653589793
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
} // validated`,bp=`vec3 transformedNormal = objectNormal;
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
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kp=`#ifdef USE_GRADIENTMAP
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
}`,zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wp=`#ifdef USE_ANISOTROPY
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
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zp=`PhysicalMaterial material;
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
#endif`,Jp=`uniform sampler2D dfgLUT;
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
}`,$p=`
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h0=`#if defined( USE_MORPHCOLORS )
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
#endif`,d0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`#ifdef USE_MORPHTARGETS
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
#endif`,m0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O0=`float getShadowMask() {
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
}`,B0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,H0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j0=`uniform sampler2D t2D;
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform float backgroundBlurriness;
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`#include <common>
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
}`,rm=`#if DEPTH_PACKING == 3200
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
}`,om=`#define DISTANCE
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
}`,am=`#define DISTANCE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`uniform float scale;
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
}`,um=`uniform vec3 diffuse;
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
}`,hm=`#include <common>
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
}`,dm=`uniform vec3 diffuse;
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define MATCAP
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
}`,xm=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,vm=`#define NORMAL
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
}`,Mm=`#define PHONG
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
}`,Sm=`#define PHONG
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
}`,ym=`#define STANDARD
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
}`,bm=`#define STANDARD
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
}`,wm=`#define TOON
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
}`,Em=`#define TOON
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
}`,Tm=`uniform float size;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Cm=`uniform vec3 color;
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
}`,Pm=`uniform float rotation;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:jd,alphahash_pars_fragment:ep,alphamap_fragment:tp,alphamap_pars_fragment:np,alphatest_fragment:ip,alphatest_pars_fragment:sp,aomap_fragment:rp,aomap_pars_fragment:op,batching_pars_vertex:ap,batching_vertex:lp,begin_vertex:cp,beginnormal_vertex:fp,bsdfs:up,iridescence_fragment:hp,bumpmap_pars_fragment:dp,clipping_planes_fragment:pp,clipping_planes_pars_fragment:mp,clipping_planes_pars_vertex:gp,clipping_planes_vertex:xp,color_fragment:_p,color_pars_fragment:vp,color_pars_vertex:Mp,color_vertex:Sp,common:yp,defaultnormal_vertex:bp,displacementmap_pars_vertex:wp,displacementmap_vertex:Ep,emissivemap_fragment:Tp,emissivemap_pars_fragment:Ap,colorspace_fragment:Rp,colorspace_pars_fragment:Cp,envmap_fragment:Pp,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Dp,envmap_pars_vertex:Ip,envmap_physical_pars_fragment:Wp,envmap_vertex:Np,fog_vertex:Up,fog_pars_vertex:Fp,fog_fragment:Op,fog_pars_fragment:Bp,gradientmap_pars_fragment:kp,lightmap_pars_fragment:zp,lights_lambert_fragment:Gp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Vp,lights_toon_fragment:Xp,lights_toon_pars_fragment:qp,lights_phong_fragment:Yp,lights_phong_pars_fragment:Kp,lights_physical_fragment:Zp,lights_physical_pars_fragment:Jp,lights_fragment_begin:$p,lights_fragment_maps:Qp,lights_fragment_end:jp,lightprobes_pars_fragment:e0,logdepthbuf_fragment:t0,logdepthbuf_pars_fragment:n0,logdepthbuf_pars_vertex:i0,logdepthbuf_vertex:s0,map_fragment:r0,map_pars_fragment:o0,map_particle_fragment:a0,map_particle_pars_fragment:l0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:f0,morphinstance_vertex:u0,morphcolor_vertex:h0,morphnormal_vertex:d0,morphtarget_pars_vertex:p0,morphtarget_vertex:m0,normal_fragment_begin:g0,normal_fragment_maps:x0,normal_pars_fragment:_0,normal_pars_vertex:v0,normal_vertex:M0,normalmap_pars_fragment:S0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:b0,clearcoat_pars_fragment:w0,iridescence_pars_fragment:E0,opaque_fragment:T0,packing:A0,premultiplied_alpha_fragment:R0,project_vertex:C0,dithering_fragment:P0,dithering_pars_fragment:L0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:N0,shadowmap_pars_vertex:U0,shadowmap_vertex:F0,shadowmask_pars_fragment:O0,skinbase_vertex:B0,skinning_pars_vertex:k0,skinning_vertex:z0,skinnormal_vertex:G0,specularmap_fragment:H0,specularmap_pars_fragment:V0,tonemapping_fragment:W0,tonemapping_pars_fragment:X0,transmission_fragment:q0,transmission_pars_fragment:Y0,uv_pars_fragment:K0,uv_pars_vertex:Z0,uv_vertex:J0,worldpos_vertex:$0,background_vert:Q0,background_frag:j0,backgroundCube_vert:em,backgroundCube_frag:tm,cube_vert:nm,cube_frag:im,depth_vert:sm,depth_frag:rm,distance_vert:om,distance_frag:am,equirect_vert:lm,equirect_frag:cm,linedashed_vert:fm,linedashed_frag:um,meshbasic_vert:hm,meshbasic_frag:dm,meshlambert_vert:pm,meshlambert_frag:mm,meshmatcap_vert:gm,meshmatcap_frag:xm,meshnormal_vert:_m,meshnormal_frag:vm,meshphong_vert:Mm,meshphong_frag:Sm,meshphysical_vert:ym,meshphysical_frag:bm,meshtoon_vert:wm,meshtoon_frag:Em,points_vert:Tm,points_frag:Am,shadow_vert:Rm,shadow_frag:Cm,sprite_vert:Pm,sprite_frag:Lm};class Yl extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:vs});r.uniforms.tEquirect.value=t;const o=new ft(s,r),a=t.minFilter;return t.minFilter===ws&&(t.minFilter=gn),new Xl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class cu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xl(1,10,null),this._boxMesh=new ft(new an(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ei||e.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function wo(i,e,t){return new Yl(i,{minFilter:ws,generateMipmaps:e,type:Zn,colorSpace:vo,depthBuffer:t})}function Os(i,e,t){return new kn({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:dn,blending:vs,depthTest:!1,depthWrite:!1})}function Yc(i){return Os(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kc(i){return Os(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Dm=256,Zc=256,Im=512;class Nm{constructor(e){this._cubeMapGenerator=new cu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(yo(6/r),16),Dm),a=Math.min(2*o,Zc),l=2/a,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=wo(o,!1,!1),n.texture.minFilter=gn);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Um());const g=this._blurMaterial.uniforms;return g.envMap.value=u.texture,g.falloff.value=-.5/(f*f),g.level.value=Math.log2(u.width/a),g.sourceSize.value=a,g.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Ei||e.mapping===Hi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yo(s),Zc),Im);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Um(){return Os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ze={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Xn={basic:{uniforms:fn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:fn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:fn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:fn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:fn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new tt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:fn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:fn([Ze.points,Ze.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:fn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:fn([Ze.common,Ze.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:fn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:fn([Ze.sprite,Ze.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:fn([Ze.common,Ze.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:fn([Ze.lights,Ze.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Xn.physical={uniforms:fn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const jr={r:0,b:0,g:0},Fm=new Rt,fu=new ct;fu.set(-1,0,0,0,1,0,0,0,1);function Om(i,e,t,n,s,r){const o=new tt(0);let a=s===!0?0:1,l,c,f=null,u=0,g=null,d=new WeakMap,p=null;function x(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){const _=S.mapping;(_===Ei||_===Hi||_===ro||_===oo)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(T):S=e.get(S)}return S}function m(T){const S=T.background;let _=d.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(T,_));const E=T.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==E){const L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Nm(i)),_.renderTarget=p.fromTexture(S,E,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=E}return _.renderTarget.texture}function h(T){let S=!1;const _=x(T);_===null?w(o,a):_&&_.isColor&&(w(_,1),S=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,S){const _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new ft(new an(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Cs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,L,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fm.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fu),c.material.toneMapped=yt.getTransfer(_.colorSpace)!==Pt,(f!==_||u!==_.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,g=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ft(new Ti(2,2),new kn({name:"BackgroundMaterial",uniforms:Cs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=yt.getTransfer(_.colorSpace)!==Pt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,f=_,u=_.version,g=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,S){T.getRGB(jr,su(i)),t.buffers.color.setClear(jr.r,jr.g,jr.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),a=S,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,w(o,a)},render:h,addToRenderList:v,dispose:y}}function Bm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null);let r=s,o=!1;function a(N,U,C,H,G){let z=!1;const O=u(N,H,C,U);r!==O&&(r=O,c(r.object)),z=d(N,H,C,G),z&&p(N,H,C,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(N,U,C,H),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function f(N){return i.deleteVertexArray(N)}function u(N,U,C,H){const G=H.wireframe===!0;let z=n[U.id];z===void 0&&(z={},n[U.id]=z);const O=N.isInstancedMesh===!0?N.id:0;let X=z[O];X===void 0&&(X={},z[O]=X);let P=X[C.id];P===void 0&&(P={},X[C.id]=P);let Z=P[G];return Z===void 0&&(Z=g(l()),P[G]=Z),Z}function g(N){const U=[],C=[],H=[];for(let G=0;G<t;G++)U[G]=0,C[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:C,attributeDivisors:H,object:N,attributes:{},index:null}}function d(N,U,C,H){const G=r.attributes,z=U.attributes;let O=0;const X=C.getAttributes();for(const P in X)if(X[P].location>=0){const ue=G[P];let ve=z[P];if(ve===void 0&&(P==="instanceMatrix"&&N.instanceMatrix&&(ve=N.instanceMatrix),P==="instanceColor"&&N.instanceColor&&(ve=N.instanceColor)),ue===void 0||ue.attribute!==ve||ve&&ue.data!==ve.data)return!0;O++}return r.attributesNum!==O||r.index!==H}function p(N,U,C,H){const G={},z=U.attributes;let O=0;const X=C.getAttributes();for(const P in X)if(X[P].location>=0){let ue=z[P];ue===void 0&&(P==="instanceMatrix"&&N.instanceMatrix&&(ue=N.instanceMatrix),P==="instanceColor"&&N.instanceColor&&(ue=N.instanceColor));const ve={};ve.attribute=ue,ue&&ue.data&&(ve.data=ue.data),G[P]=ve,O++}r.attributes=G,r.attributesNum=O,r.index=H}function x(){const N=r.newAttributes;for(let U=0,C=N.length;U<C;U++)N[U]=0}function m(N){h(N,0)}function h(N,U){const C=r.newAttributes,H=r.enabledAttributes,G=r.attributeDivisors;C[N]=1,H[N]===0&&(i.enableVertexAttribArray(N),H[N]=1),G[N]!==U&&(i.vertexAttribDivisor(N,U),G[N]=U)}function v(){const N=r.newAttributes,U=r.enabledAttributes;for(let C=0,H=U.length;C<H;C++)U[C]!==N[C]&&(i.disableVertexAttribArray(C),U[C]=0)}function w(N,U,C,H,G,z,O){O===!0?i.vertexAttribIPointer(N,U,C,G,z):i.vertexAttribPointer(N,U,C,H,G,z)}function y(N,U,C,H){x();const G=H.attributes,z=C.getAttributes(),O=U.defaultAttributeValues;for(const X in z){const P=z[X];if(P.location>=0){let Z=G[X];if(Z===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),Z!==void 0){const ue=Z.normalized,ve=Z.itemSize,Ee=e.get(Z);if(Ee===void 0)continue;const ee=Ee.buffer,ce=Ee.type,de=Ee.bytesPerElement,$=ce===i.INT||ce===i.UNSIGNED_INT||Z.gpuType===Sl;if(Z.isInterleavedBufferAttribute){const re=Z.data,K=re.isInterleavedBuffer===!0?re.stride:re.itemSize,xe=Z.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let q=0;q<P.locationSize;q++)h(P.location+q,re.meshPerAttribute);N.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let q=0;q<P.locationSize;q++)m(P.location+q);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let q=0;q<P.locationSize;q++)w(P.location+q,ve/P.locationSize,ce,ue,K*de,(xe+ve/P.locationSize*q)*de,$)}else{if(Z.isInstancedBufferAttribute){for(let re=0;re<P.locationSize;re++)h(P.location+re,Z.meshPerAttribute);N.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let re=0;re<P.locationSize;re++)m(P.location+re);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let re=0;re<P.locationSize;re++)w(P.location+re,ve/P.locationSize,ce,ue,ve*de,ve/P.locationSize*re*de,$)}}else if(O!==void 0){const ue=O[X];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(P.location,ue);break;case 3:i.vertexAttrib3fv(P.location,ue);break;case 4:i.vertexAttrib4fv(P.location,ue);break;default:i.vertexAttrib1fv(P.location,ue)}}}}v()}function T(){L();for(const N in n){const U=n[N];for(const C in U){const H=U[C];for(const G in H){const z=H[G];for(const O in z)f(z[O].object),delete z[O];delete H[G]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;const U=n[N.id];for(const C in U){const H=U[C];for(const G in H){const z=H[G];for(const O in z)f(z[O].object),delete z[O];delete H[G]}}delete n[N.id]}function _(N){for(const U in n){const C=n[U];for(const H in C){const G=C[H];if(G[N.id]===void 0)continue;const z=G[N.id];for(const O in z)f(z[O].object),delete z[O];delete G[N.id]}}}function E(N){for(const U in n){const C=n[U],H=N.isInstancedMesh===!0?N.id:0,G=C[H];if(G!==void 0){for(const z in G){const O=G[z];for(const X in O)f(O[X].object),delete O[X];delete G[z]}delete C[H],Object.keys(C).length===0&&delete n[U]}}}function L(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function km(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let g=0;for(let d=0;d<f;d++)g+=c[d];t.update(g,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function zm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Yn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const E=_===Zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Sn&&_!==yn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(ot("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:g,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,maxSamples:T,samples:S}}function Gm(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Dn,a=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,g){const d=u.length!==0||g||n!==0||s;return s=g,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,g){t=f(u,g,0)},this.setState=function(u,g,d){const p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,h=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?f(null):c();else{const v=r?0:n,w=v*4;let y=h.clippingState||null;l.value=y,y=f(p,g,w,d);for(let T=0;T!==w;++T)y[T]=t[T];h.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,g,d,p){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,p!==!0||m===null){const h=d+x*4,v=g.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<h)&&(m=new Float32Array(h));for(let w=0,y=d;w!==x;++w,y+=4)o.copy(u[w]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}const Jc=256,Hm=3,Vm=20,uu=256,hu=16,Wm=3,Xm=new Y,qm=new tt;class Eo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=Xm}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,g=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(qm));const m=new Xl(n,s,f);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=g,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jc,yo(e))}_fromTexture(e,t){e.mapping===Ei||e.mapping===Hi?this._setSize(e.image.length===0?Jc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=wo(e,!1,!1),n=Math.log2(e)-Hm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ym(),this._integrationMaterial=Km());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hu);for(let o=0;o<=n;o++){const a=Eo.lodToRoughness(o,n);if(o>n-Wm)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(uu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Zm());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function Ym(){return Os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uu}u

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
	`)}function Km(){return Os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hu}},`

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
	`)}function Zm(){return Os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vm}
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
	`)}function Jm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(g,d=!1){return g==null?null:d?o(g):r(g)}function r(g){if(g&&g.isTexture){const d=g.mapping;if(d===ro||d===oo)if(e.has(g)){const p=e.get(g).texture;return a(p,g.mapping)}else{const p=g.image;if(p&&p.height>0){const x=new Yl(p.height);return x.fromEquirectangularTexture(i,g),e.set(g,x),g.addEventListener("dispose",c),a(x.texture,g.mapping)}else return null}}return g}function o(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){const d=g.mapping,p=d===ro||d===oo,x=d===Ei||d===Hi;if(p||x){let m=t.get(g);const h=m!==void 0?m.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==h)return n===null&&(n=new Eo(i)),m=p?n.fromEquirectangular(g,m):n.fromCubemap(g,m),m.texture.pmremVersion=g.pmremVersion,t.set(g,m),m.texture;if(m!==void 0)return m.texture;{const v=g.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Eo(i)),m=p?n.fromEquirectangular(g):n.fromCubemap(g),m.texture.pmremVersion=g.pmremVersion,t.set(g,m),g.addEventListener("dispose",f),m.texture):null}}}return g}function a(g,d){return d===ro?g.mapping=Ei:d===oo&&(g.mapping=Hi),g}function l(g){let d=0;const p=6;for(let x=0;x<p;x++)g[x]!==void 0&&d++;return d===p}function c(g){const d=g.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(g){const d=g.target;d.removeEventListener("dispose",f);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function $m(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Fn("WebGLRenderer: "+n+" extension not supported."),s}}}function Qm(i,e,t,n){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function f(p){const x=p.attributes;for(const m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(p){const x=p.index,m=p.attributes.position;let h=0;if(m===void 0)return;const v=x!==null?x.count:m.count-1,w=m.count>=65535?Yf:qf,y=new w(Math.ceil(v/3)*6,1),T=y.array;if(x!==null){const _=x.array;h=x.version;for(let E=0,L=0;E<v;E+=3){const b=_[E+0],N=_[E+1],U=_[E+2];T[L++]=b,T[L++]=N,T[L++]=N,T[L++]=U,T[L++]=U,T[L++]=b}}else{h=m.version;for(let _=0,E=0;_<v;_+=3){const L=_+0,b=_+1,N=_+2;T[E++]=L,T[E++]=b,T[E++]=b,T[E++]=N,T[E++]=N,T[E++]=L}}y.version=h;const S=r.get(p);S&&e.remove(S),r.set(p,y)}function g(p){const x=r.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(const p in s){const x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:g,dispose:d}}function jm(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,g){i.drawElements(n,g,r,u*o),t.update(g,n,1)}function c(u,g,d){d!==0&&(i.drawElementsInstanced(n,g,r,u*o,d),t.update(g,n,d))}function f(u,g,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=g[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function eg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Et("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function tg(i,e,t){const n=new WeakMap,s=new Ft;function r(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let g=n.get(a);if(g===void 0||g.count!==u){let L=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",L)};g!==void 0&&g.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let w=0;d===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let y=a.attributes.position.count*w,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const S=new Float32Array(y*T*4*u),_=new Wf(S,y,T,u);_.type=yn,_.needsUpdate=!0;const E=w*4;for(let b=0;b<u;b++){const N=m[b],U=h[b],C=v[b],H=y*T*4*b;for(let G=0;G<N.count;G++){const z=G*E;d===!0&&(s.fromBufferAttribute(N,G),S[H+z+0]=s.x,S[H+z+1]=s.y,S[H+z+2]=s.z,S[H+z+3]=0),p===!0&&(s.fromBufferAttribute(U,G),S[H+z+4]=s.x,S[H+z+5]=s.y,S[H+z+6]=s.z,S[H+z+7]=0),x===!0&&(s.fromBufferAttribute(C,G),S[H+z+8]=s.x,S[H+z+9]=s.y,S[H+z+10]=s.z,S[H+z+11]=C.itemSize===4?s.w:1)}}g={count:u,texture:_,size:new Ye(y,T)},n.set(a,g),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function ng(i,e,t,n,s){let r=new WeakMap;function o(c){const f=s.render.frame,u=c.geometry,g=e.get(c,u);if(r.get(g)!==f&&(e.update(g),r.set(g,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return g}function a(){r=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}const ig={[Ef]:"LINEAR_TONE_MAPPING",[Tf]:"REINHARD_TONE_MAPPING",[Af]:"CINEON_TONE_MAPPING",[Rf]:"ACES_FILMIC_TONE_MAPPING",[Pf]:"AGX_TONE_MAPPING",[Lf]:"NEUTRAL_TONE_MAPPING",[Cf]:"CUSTOM_TONE_MAPPING"};function sg(i,e,t,n,s,r){const o=new On(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const f=new Xt;f.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new vt([0,2,0,0,2,0],2));const u=new kd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new ft(f,u),d=new Wl(-1,1,1,-1,0,1);let p=null,x=null,m=!1,h,v=null,w=[],y=!1,T=performance.now();this.setSize=function(S,_){o.setSize(S,_),a!==null&&a.setSize(S,_),l!==null&&l.setSize(S,_);for(let E=0;E<w.length;E++){const L=w[E];L.setSize&&L.setSize(S,_)}},this.setEffects=function(S){w=S,y=w.length>0&&w[0].isRenderPass===!0;const _=o.width,E=o.height;w.length>0&&a===null&&(a=new On(_,E,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new On(_,E,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));const L=s===!0&&w.some(b=>b.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new As(_,E),r===!0&&(c.format=oi,c.type=Es)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let b=0;b<w.length;b++){const N=w[b];N.setSize&&N.setSize(_,E),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,_){if(m||S.toneMapping===fi&&w.length===0)return!1;if(v=_,_!==null){const E=_.width,L=_.height;(o.width!==E||o.height!==L)&&this.setSize(E,L)}return y===!1&&S.setRenderTarget(o),h=S.toneMapping,S.toneMapping=fi,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=h,m=!0;const _=performance.now(),E=(_-T)/1e3;T=_;let L=o,b=a;for(let N=0;N<w.length;N++){const U=w[N];U.enabled!==!1&&(U.render(S,b,L,E),U.needsSwap!==!1&&(L=b,b=b===a?l:a))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},yt.getTransfer(p)===Pt&&(u.defines.SRGB_TRANSFER="");const N=ig[x];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(v),S.render(g,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}const du=new nn,pu=new As(1,1),mu=new jf(1),gu=new Wf,xu=new ed,_u=new Qf,$c=[],Qc=[],jc=new Float32Array(16),ef=new Float32Array(9),tf=new Float32Array(4);function Bs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=$c[s];if(r===void 0&&(r=new Float32Array(s),$c[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Po(i,e){let t=Qc[e];t===void 0&&(t=new Int32Array(e),Qc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function rg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function og(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function cg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;tf.set(n),i.uniformMatrix2fv(this.addr,!1,tf),$t(t,n)}}function fg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;ef.set(n),i.uniformMatrix3fv(this.addr,!1,ef),$t(t,n)}}function ug(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;jc.set(n),i.uniformMatrix4fv(this.addr,!1,jc),$t(t,n)}}function hg(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function gg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function _g(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function Lo(i){return i.version===0&&(i.compareFunction=Gf,i.needsUpdate=!0),i}function Mg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Lo(pu):r=du,t.setTexture2D(e||r,s)}function Sg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xu,s)}function yg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lo(mu):r=_u,t.setTextureCube(e||r,s)}function bg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gu,s)}function wg(i){switch(i){case 5126:return rg;case 35664:return og;case 35665:return ag;case 35666:return lg;case 35674:return cg;case 35675:return fg;case 35676:return ug;case 5124:case 35670:return hg;case 35667:case 35671:return dg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return xg;case 36295:return _g;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return bg}}function Eg(i,e){i.uniform1fv(this.addr,e)}function Tg(i,e){const t=Bs(e,this.size,2);i.uniform2fv(this.addr,t)}function Ag(i,e){const t=Bs(e,this.size,3);i.uniform3fv(this.addr,t)}function Rg(i,e){const t=Bs(e,this.size,4);i.uniform4fv(this.addr,t)}function Cg(i,e){const t=Bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Pg(i,e){const t=Bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lg(i,e){const t=Bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dg(i,e){i.uniform1iv(this.addr,e)}function Ig(i,e){i.uniform2iv(this.addr,e)}function Ng(i,e){i.uniform3iv(this.addr,e)}function Ug(i,e){i.uniform4iv(this.addr,e)}function Fg(i,e){i.uniform1uiv(this.addr,e)}function Og(i,e){i.uniform2uiv(this.addr,e)}function Bg(i,e){i.uniform3uiv(this.addr,e)}function kg(i,e){i.uniform4uiv(this.addr,e)}function zg(i,e,t){const n=this.cache,s=e.length,r=Po(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Lo(pu):o=du;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Gg(i,e,t){const n=this.cache,s=e.length,r=Po(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xu,r[o])}function Hg(i,e,t){const n=this.cache,s=e.length,r=Po(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Lo(mu):o=_u;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Vg(i,e,t){const n=this.cache,s=e.length,r=Po(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gu,r[o])}function Wg(i){switch(i){case 5126:return Eg;case 35664:return Tg;case 35665:return Ag;case 35666:return Rg;case 35674:return Cg;case 35675:return Pg;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ig;case 35668:case 35672:return Ng;case 35669:case 35673:return Ug;case 5125:return Fg;case 36294:return Og;case 36295:return Bg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Vg}}class Xg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wg(t.type)}}class qg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wg(t.type)}}class Yg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const ha=/(\w+)(\])?(\[|\.)?/g;function nf(i,e){i.seq.push(e),i.map[e.id]=e}function Kg(i,e,t){const n=i.name,s=n.length;for(ha.lastIndex=0;;){const r=ha.exec(n),o=ha.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nf(t,c===void 0?new Xg(a,i,e):new qg(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Yg(a),nf(t,u)),t=u}}}class uo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Kg(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function sf(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Zg=37297;let Jg=0;function $g(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const rf=new ct;function Qg(i){yt._getMatrix(rf,yt.workingColorSpace,i);const e=`mat3( ${rf.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case Mo:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function of(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$g(i.getShaderSource(e),a)}else return r}function jg(i,e){const t=Qg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ex={[Ef]:"Linear",[Tf]:"Reinhard",[Af]:"Cineon",[Rf]:"ACESFilmic",[Pf]:"AgX",[Lf]:"Neutral",[Cf]:"Custom"};function tx(i,e){const t=ex[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const eo=new Y;function nx(){yt.getLuminanceCoefficients(eo);const i=eo.x.toFixed(4),e=eo.y.toFixed(4),t=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ix(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function sx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function er(i){return i!==""}function af(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(i){return i.replace(ox,ax)}function ax(i,e){const t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ll(t)}const lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(i){return i.replace(lx,cx)}function cx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ff(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const fx={[ir]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function ux(i){return fx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const hx={[Hi]:"ENVMAP_MODE_REFRACTION"};function dx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":hx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const px={[Ml]:"ENVMAP_BLENDING_MULTIPLY",[vh]:"ENVMAP_BLENDING_MIX",[Mh]:"ENVMAP_BLENDING_ADD"};function mx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":px[i.combine]||"ENVMAP_BLENDING_NONE"}function gx(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=ux(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=dx(t),u=mx(t),g=ix(t),d=sx(r),p=s.createProgram();let x,m,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(er).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(er).join(`
`),m.length>0&&(m+=`
`)):(x=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),m=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?xt.tonemapping_pars_fragment:"",t.toneMapping!==fi?tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(er).join(`
`)),o=ll(o),o=af(o,t),o=lf(o,t),a=ll(a),a=af(a,t),a=lf(a,t),o=cf(o),a=cf(a),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,x=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=h+x+o,w=h+m+a,y=sf(s,s.VERTEX_SHADER,v),T=sf(s,s.FRAGMENT_SHADER,w);s.attachShader(p,y),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(b){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(y)||"",C=s.getShaderInfoLog(T)||"",H=N.trim(),G=U.trim(),z=C.trim();let O=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,T);else{const P=of(s,y,"vertex"),Z=of(s,T,"fragment");Et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+H+`
`+P+`
`+Z)}else H!==""?ot("WebGLProgram: Program Info Log:",H):(G===""||z==="")&&(X=!1);X&&(b.diagnostics={runnable:O,programLog:H,vertexShader:{log:G,prefix:x},fragmentShader:{log:z,prefix:m}})}s.deleteShader(y),s.deleteShader(T),_=new uo(s,p),E=rx(s,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,Zg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}let xx=0;class _x{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new vx(e),t.set(e,n)),n}}class vx{constructor(e){this.id=xx++,this.code=e,this.usedTimes=0}}function Mx(i){return i===Vi||i===go||i===xo}function Sx(i,e,t,n,s,r){const o=new Dl,a=new _x,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,E,L,b,N,U){const C=b.fog,H=N.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=e.get(_.envMap||G,z),X=g[_.type];let P=n.precision;_.precision!==null&&(P=n.getMaxPrecision(_.precision),P!==_.precision&&ot("WebGLProgram.getParameters:",_.precision,"not supported, using",P,"instead."));const Z=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ue=Z!==void 0?Z.length:0;let ve=0;H.morphAttributes.position!==void 0&&(ve=1),H.morphAttributes.normal!==void 0&&(ve=2),H.morphAttributes.color!==void 0&&(ve=3);let Ee,ee,ce,de;if(X){const Ne=Xn[X];Ee=Ne.vertexShader,ee=Ne.fragmentShader}else{Ee=_.vertexShader,ee=_.fragmentShader;const Ne=a.getVertexShaderStage(_),et=a.getFragmentShaderStage(_);a.update(_,Ne,et),ce=Ne.id,de=et.id}const $=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),K=N.isInstancedMesh===!0,xe=N.isBatchedMesh===!0,q=!!_.map,J=!!_.matcap,Me=!!O,be=Me&&O.isPMREMTexture===!0,Re=!!_.aoMap,oe=!!_.lightMap,Oe=!!_.bumpMap&&_.wireframe===!1,Ce=!!_.normalMap,Pe=!!_.displacementMap,Ue=!!_.emissiveMap,Te=!!_.metalnessMap,ae=!!_.roughnessMap,Ae=_.anisotropy>0,B=_.clearcoat>0,Be=_.diffuseRoughness>0,qe=_.dispersion>0,Ke=_.retroreflectivity>0,Ie=_.iridescence>0,nt=_.sheen>0,He=_.transmission>0,Qe=Ae&&!!_.anisotropyMap,F=B&&!!_.clearcoatMap,R=B&&!!_.clearcoatNormalMap,le=B&&!!_.clearcoatRoughnessMap,Le=Be&&!!_.diffuseRoughnessMap,j=Ie&&!!_.iridescenceMap,fe=Ie&&!!_.iridescenceThicknessMap,V=nt&&!!_.sheenColorMap,D=nt&&!!_.sheenRoughnessMap,W=!!_.specularMap,se=!!_.specularColorMap,Se=!!_.specularIntensityMap,I=He&&!!_.transmissionMap,ne=He&&!!_.thicknessMap,k=!!_.gradientMap,Q=!!_.alphaMap,he=_.alphaTest>0,we=!!_.alphaHash,ke=!!_.extensions;let ge=fi;_.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ge=i.toneMapping);const ze=be?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ge={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:Ee,fragmentShader:ee,defines:_.defines,customVertexShaderID:ce,customFragmentShaderID:de,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:P,batching:xe,batchingColor:xe&&N._colorsTexture!==null,instancing:K,instancingColor:K&&N.instanceColor!==null,instancingMorph:K&&N.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:q,matcap:J,envMap:Me,envMapMode:Me&&O.mapping,envMapPMREM:be,envMapMaxLod:be?ze.length-1:null,envMapSize:be?ze[0].width:null,aoMap:Re,lightMap:oe,bumpMap:Oe,normalMap:Ce,displacementMap:Pe,emissiveMap:Ue,normalMapObjectSpace:Ce&&_.normalMapType===bh,normalMapTangentSpace:Ce&&_.normalMapType===_o,packedNormalMap:Ce&&_.normalMapType===_o&&Mx(_.normalMap.format),metalnessMap:Te,roughnessMap:ae,anisotropy:Ae,anisotropyMap:Qe,clearcoat:B,clearcoatMap:F,clearcoatNormalMap:R,clearcoatRoughnessMap:le,diffuseRoughness:Be,diffuseRoughnessMap:Le,dispersion:qe,retroreflection:Ke,iridescence:Ie,iridescenceMap:j,iridescenceThicknessMap:fe,sheen:nt,sheenColorMap:V,sheenRoughnessMap:D,specularMap:W,specularColorMap:se,specularIntensityMap:Se,transmission:He,transmissionMap:I,thicknessMap:ne,gradientMap:k,opaque:_.transparent===!1&&_.blending===sr&&_.alphaToCoverage===!1,alphaMap:Q,alphaTest:he,alphaHash:we,combine:_.combine,mapUv:q&&d(_.map.channel),aoMapUv:Re&&d(_.aoMap.channel),lightMapUv:oe&&d(_.lightMap.channel),bumpMapUv:Oe&&d(_.bumpMap.channel),normalMapUv:Ce&&d(_.normalMap.channel),displacementMapUv:Pe&&d(_.displacementMap.channel),emissiveMapUv:Ue&&d(_.emissiveMap.channel),metalnessMapUv:Te&&d(_.metalnessMap.channel),roughnessMapUv:ae&&d(_.roughnessMap.channel),anisotropyMapUv:Qe&&d(_.anisotropyMap.channel),clearcoatMapUv:F&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Le&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:V&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:D&&d(_.sheenRoughnessMap.channel),specularMapUv:W&&d(_.specularMap.channel),specularColorMapUv:se&&d(_.specularColorMap.channel),specularIntensityMapUv:Se&&d(_.specularIntensityMap.channel),transmissionMapUv:I&&d(_.transmissionMap.channel),thicknessMapUv:ne&&d(_.thicknessMap.channel),alphaMapUv:Q&&d(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ce||Ae),vertexNormals:!!H.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(q||Q),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||H.attributes.normal===void 0&&Ce===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:ve,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:q&&_.map.isVideoTexture===!0&&yt.getTransfer(_.map.colorSpace)===Pt,decodeVideoTextureEmissive:Ue&&_.emissiveMap.isVideoTexture===!0&&yt.getTransfer(_.emissiveMap.colorSpace)===Pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===In,flipSided:_.side===dn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ke&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&_.extensions.multiDraw===!0||xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function x(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)E.push(L),E.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(m(E,_),h(E,_)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function h(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){const E=g[_.type];let L;if(E){const b=Xn[E];L=Fd.clone(b.uniforms)}else L=_.uniforms;return L}function w(_,E){let L=f.get(E);return L!==void 0?++L.usedTimes:(L=new gx(i,E,_,s),c.push(L),f.set(E,L)),L}function y(_){if(--_.usedTimes===0){const E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:S}}function yx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function bx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function uf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hf(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(g){let d=0;return g.isInstancedMesh&&(d+=2),g.isSkinnedMesh&&(d+=1),d}function a(g,d,p,x,m,h){let v=i[e];return v===void 0?(v={id:g.id,object:g,geometry:d,material:p,materialVariant:o(g),groupOrder:x,renderOrder:g.renderOrder,z:m,group:h},i[e]=v):(v.id=g.id,v.object=g,v.geometry=d,v.material=p,v.materialVariant=o(g),v.groupOrder=x,v.renderOrder=g.renderOrder,v.z=m,v.group=h),e++,v}function l(g,d,p,x,m,h,v){v.reversedDepth===!0&&(m=-m);const w=a(g,d,p,x,m,h);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):t.push(w)}function c(g,d,p,x,m,h){const v=a(g,d,p,x,m,h);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function f(g,d){t.length>1&&t.sort(g||bx),n.length>1&&n.sort(d||uf),s.length>1&&s.sort(d||uf)}function u(){for(let g=e,d=i.length;g<d;g++){const p=i[g];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:f}}function wx(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new hf,i.set(n,[o])):s>=r.length?(o=new hf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ex(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new tt};break;case"SpotLight":t={position:new Y,direction:new Y,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function Tx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Ax=0;function Rx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Cx(i){const e=new Ex,t=Tx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new Rt,o=new Rt;function a(c){let f=0,u=0,g=0,d=0,p=0,x=0,m=0,h=0,v=0,w=0,y=0,T=0,S=0,_=0,E=0,L=0;c.sort(Rx);for(let N=0,U=c.length;N<U;N++){const C=c[N],H=C.color,G=C.intensity,z=C.distance;let O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Vi?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)f+=H.r*G,u+=H.g*G,g+=H.b*G;else if(C.isSunLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const P=C.shadow,Z=t.get(C);Z.shadowIntensity=P.intensity,Z.shadowBias=P.bias,Z.shadowNormalBias=P.normalBias,Z.shadowRadius=P.radius,Z.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=O;const ue=P.getViewportCount();for(let ve=0;ve<ue;ve++)n.sunShadowMatrix[x+ve]=P.getMatrix(ve),n.sunShadowCascade[x+ve]=P._cascadeData[ve];x+=ue,p++}n.sun[d]=X,d++}else if(C.isDirectionalLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const P=C.shadow,Z=t.get(C);Z.shadowIntensity=P.intensity,Z.shadowBias=P.bias,Z.shadowNormalBias=P.normalBias,Z.shadowRadius=P.radius,Z.shadowMapSize=P.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=C.shadow.matrix,T++}n.directional[m]=X,m++}else if(C.isSpotLight){const X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(H).multiplyScalar(G),X.distance=z,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[v]=X;const P=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,P.updateMatrices(C),C.castShadow&&L++),n.spotLightMatrix[v]=P.matrix,C.castShadow){const Z=t.get(C);Z.shadowIntensity=P.intensity,Z.shadowBias=P.bias,Z.shadowNormalBias=P.normalBias,Z.shadowRadius=P.radius,Z.shadowMapSize=P.mapSize,n.spotShadow[v]=Z,n.spotShadowMap[v]=O,_++}v++}else if(C.isRectAreaLight){const X=e.get(C);X.color.copy(H).multiplyScalar(G),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=X,w++}else if(C.isPointLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const P=C.shadow,Z=t.get(C);Z.shadowIntensity=P.intensity,Z.shadowBias=P.bias,Z.shadowNormalBias=P.normalBias,Z.shadowRadius=P.radius,Z.shadowMapSize=P.mapSize,Z.shadowCameraNear=P.camera.near,Z.shadowCameraFar=P.camera.far,n.pointShadow[h]=Z,n.pointShadowMap[h]=O,n.pointShadowMatrix[h]=C.shadow.matrix,S++}n.point[h]=X,h++}else if(C.isHemisphereLight){const X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(G),X.groundColor.copy(C.groundColor).multiplyScalar(G),n.hemi[y]=X,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=g;const b=n.hash;(b.sunLength!==d||b.directionalLength!==m||b.pointLength!==h||b.spotLength!==v||b.rectAreaLength!==w||b.hemiLength!==y||b.numSunShadows!==p||b.numDirectionalShadows!==T||b.numPointShadows!==S||b.numSpotShadows!==_||b.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=w,n.point.length=h,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-L,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=L,b.sunLength=d,b.directionalLength=m,b.pointLength=h,b.spotLength=v,b.rectAreaLength=w,b.hemiLength=y,b.numSunShadows=p,b.numDirectionalShadows=T,b.numPointShadows=S,b.numSpotShadows=_,b.numSpotMaps=E,n.version=Ax++)}function l(c,f){let u=0,g=0,d=0,p=0,x=0,m=0;const h=f.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){const y=c[v];if(y.isSunLight){const T=n.sun[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(h),u++}else if(y.isDirectionalLight){const T=n.directional[g];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),g++}else if(y.isSpotLight){const T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),p++}else if(y.isRectAreaLight){const T=n.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(h),o.identity(),r.copy(y.matrixWorld),r.premultiply(h),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){const T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(h),d++}else if(y.isHemisphereLight){const T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(h),m++}}}return{setup:a,setupView:l,state:n}}function df(i){const e=new Cx(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,g)=>u.priority-g.priority||u.id-g.id)}function c(u){e.setupView(t,u)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Px(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new df(i),e.set(s,[a])):r>=o.length?(a=new df(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dx=`uniform sampler2D shadow_pass;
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
}`,Ix=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Nx=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],pf=new Rt,Ks=new Y,da=new Y;function Ux(i,e,t){let n=new xr;const s=new Ye,r=new Ye,o=new Ft,a=new Hd,l=new Vd,c={},f=t.maxTextureSize,u={[Gi]:dn,[dn]:Gi,[In]:In},g=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:Lx,fragmentShader:Dx}),d=g.clone();d.defines.HORIZONTAL_PASS=1;const p=new Xt;p.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ft(p,g),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let h=this.type;this.render=function(S,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===eh&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);const L=i.getRenderTarget(),b=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(vs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const C=h!==this.type;C&&_.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(G=>G.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,G=S.length;H<G;H++){const z=S[H],O=z.shadow;if(O===void 0){ot("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const X=O.getFrameExtents();s.multiply(X),r.copy(O.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/X.x),s.x=r.x*X.x,O.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/X.y),s.y=r.y*X.y,O.mapSize.y=r.y));const P=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=P,O.map===null||C===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===js){if(z.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new On(s.x,s.y,{format:Vi,type:Zn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new As(s.x,s.y,yn),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=hi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Wt,O.map.depthTexture.magFilter=Wt}else z.isPointLight?(O.map=new Yl(s.x),O.map.depthTexture=new jf(s.x,Kn)):(O.map=new On(s.x,s.y),O.map.depthTexture=new As(s.x,s.y,Kn)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=hi,this.type===ir?(O.map.depthTexture.compareFunction=P?zf:kf,O.map.depthTexture.minFilter=gn,O.map.depthTexture.magFilter=gn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Wt,O.map.depthTexture.magFilter=Wt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);const Z=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();z.isPointLight!==!0&&O.updateMatrices(z,E);const ue=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:E.layers;for(let ve=0;ve<Z;ve++){const Ee=O.getCamera(ve);if(z.isPointLight){const ee=O.camera,ce=O.matrix,de=z.distance||ee.far;de!==ee.far&&(ee.far=de,ee.updateProjectionMatrix()),Ks.setFromMatrixPosition(z.matrixWorld),ee.position.copy(Ks),da.copy(ee.position),da.add(Ix[ve]),ee.up.copy(Nx[ve]),ee.lookAt(da),ee.updateMatrixWorld(),ce.makeTranslation(-Ks.x,-Ks.y,-Ks.z),pf.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),O._frustum.setFromProjectionMatrix(pf,ee.coordinateSystem,ee.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(O.map),i.clear());const ee=O.getViewport(ve);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),U.viewport(o)}n=O.getFrustum(ve),y(_,E,Ee,z,ue,this.type)}O.isPointLightShadow!==!0&&this.type===js&&v(O,E),O.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(L,b,N)};function v(S,_){const E=e.update(x);g.defines.VSM_SAMPLES!==S.blurSamples&&(g.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,g.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new On(s.x,s.y,{format:Vi,type:Zn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),g.uniforms.shadow_pass.value=S.map.depthTexture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,E,g,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,E,d,x,null)}function w(S,_,E,L){let b=null;const N=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)b=N;else if(b=E.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const U=b.uuid,C=_.uuid;let H=c[U];H===void 0&&(H={},c[U]=H);let G=H[C];G===void 0&&(G=b.clone(),H[C]=G,_.addEventListener("dispose",T)),b=G}if(b.visible=_.visible,b.wireframe=_.wireframe,L===js?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:u[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const U=i.properties.get(b);U.light=E}return b}function y(S,_,E,L,b,N){if(S.visible===!1)return;if(S.layers.test(b)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===js)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);const H=e.update(S),G=S.material;if(Array.isArray(G)){const z=H.groups;for(let O=0,X=z.length;O<X;O++){const P=z[O],Z=G[P.materialIndex];if(Z&&Z.visible){const ue=w(S,Z,L,N);S.onBeforeShadow(i,S,_,E,H,ue,P),i.renderBufferDirect(E,null,H,ue,S,P),S.onAfterShadow(i,S,_,E,H,ue,P)}}}else if(G.visible){const z=w(S,G,L,N);S.onBeforeShadow(i,S,_,E,H,z,null),i.renderBufferDirect(E,null,H,z,S,null),S.onAfterShadow(i,S,_,E,H,z,null)}}const C=S.children;for(let H=0,G=C.length;H<G;H++)y(C[H],_,E,L,b,N)}function T(S){S.target.removeEventListener("dispose",T);for(const E in c){const L=c[E],b=S.target.uuid;b in L&&(L[b].dispose(),delete L[b])}}}function Fx(i,e){function t(){let I=!1;const ne=new Ft;let k=null;const Q=new Ft(0,0,0,0);return{setMask:function(he){k!==he&&!I&&(i.colorMask(he,he,he,he),k=he)},setLocked:function(he){I=he},setClear:function(he,we,ke,ge,ze){ze===!0&&(he*=ge,we*=ge,ke*=ge),ne.set(he,we,ke,ge),Q.equals(ne)===!1&&(i.clearColor(he,we,ke,ge),Q.copy(ne))},reset:function(){I=!1,k=null,Q.set(-1,0,0,0)}}}function n(){let I=!1,ne=!1,k=null,Q=null,he=null;return{setReversed:function(we){if(ne!==we){const ke=e.get("EXT_clip_control");we?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),ne=we;const ge=he;he=null,this.setClear(ge)}},getReversed:function(){return ne},setTest:function(we){we?re(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(we){k!==we&&!I&&(i.depthMask(we),k=we)},setFunc:function(we){if(ne&&(we=Ih[we]),Q!==we){switch(we){case Sa:i.depthFunc(i.NEVER);break;case ya:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=we}},setLocked:function(we){I=we},setClear:function(we){he!==we&&(he=we,ne&&(we=1-we),i.clearDepth(we))},reset:function(){I=!1,k=null,Q=null,he=null,ne=!1}}}function s(){let I=!1,ne=null,k=null,Q=null,he=null,we=null,ke=null,ge=null,ze=null;return{setTest:function(Ge){I||(Ge?re(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(Ge){ne!==Ge&&!I&&(i.stencilMask(Ge),ne=Ge)},setFunc:function(Ge,Ne,et){(k!==Ge||Q!==Ne||he!==et)&&(i.stencilFunc(Ge,Ne,et),k=Ge,Q=Ne,he=et)},setOp:function(Ge,Ne,et){(we!==Ge||ke!==Ne||ge!==et)&&(i.stencilOp(Ge,Ne,et),we=Ge,ke=Ne,ge=et)},setLocked:function(Ge){I=Ge},setClear:function(Ge){ze!==Ge&&(i.clearStencil(Ge),ze=Ge)},reset:function(){I=!1,ne=null,k=null,Q=null,he=null,we=null,ke=null,ge=null,ze=null}}}const r=new t,o=new n,a=new s;let l={};const c=new WeakMap;let f={},u={},g={},d=new WeakMap,p=[],x=null,m=!1,h=null,v=null,w=null,y=null,T=null,S=null,_=null,E=new tt(0,0,0),L=0,b=!1,N=null,U=null,C=null,H=null,G=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,X=0;const P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(P)[1]),O=X>=1):P.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),O=X>=2);let Z=null,ue={};const ve=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),ee=new Ft().fromArray(ve),ce=new Ft().fromArray(Ee);function de(I,ne,k,Q){const he=new Uint8Array(4),we=i.createTexture();i.bindTexture(I,we),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<k;ke++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(ne+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return we}const $={};$[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(hr),Ce(!1),Pe(nc),re(i.CULL_FACE),oe(vs);function re(I){f[I]!==!0&&(i.enable(I),f[I]=!0)}function K(I){f[I]!==!1&&(i.disable(I),f[I]=!1)}function xe(I,ne){return I===i.FRAMEBUFFER?g[i.DRAW_FRAMEBUFFER]===ne&&g[i.READ_FRAMEBUFFER]===ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ne),g[i.DRAW_FRAMEBUFFER]=ne,g[i.READ_FRAMEBUFFER]=ne,!0):g[I]===ne?!1:(i.bindFramebuffer(I,ne),g[I]=ne,!0)}function q(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),g[I]||null}function J(I,ne){let k=p,Q=!1;if(I){k=d.get(ne),k===void 0&&(k=[],d.set(ne,k));const he=I.textures;if(k.length!==he.length||k[0]!==i.COLOR_ATTACHMENT0){for(let we=0,ke=he.length;we<ke;we++)k[we]=i.COLOR_ATTACHMENT0+we;k.length=he.length,Q=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,Q=!0);Q&&i.drawBuffers(k)}function Me(I){return x!==I?(i.useProgram(I),x=I,!0):!1}const be={[gs]:i.FUNC_ADD,[nh]:i.FUNC_SUBTRACT,[ih]:i.FUNC_REVERSE_SUBTRACT};be[sh]=i.MIN,be[rh]=i.MAX;const Re={[oh]:i.ZERO,[ah]:i.ONE,[lh]:i.SRC_COLOR,[bf]:i.SRC_ALPHA,[ph]:i.SRC_ALPHA_SATURATE,[hh]:i.DST_COLOR,[fh]:i.DST_ALPHA,[ch]:i.ONE_MINUS_SRC_COLOR,[wf]:i.ONE_MINUS_SRC_ALPHA,[dh]:i.ONE_MINUS_DST_COLOR,[uh]:i.ONE_MINUS_DST_ALPHA,[mh]:i.CONSTANT_COLOR,[gh]:i.ONE_MINUS_CONSTANT_COLOR,[xh]:i.CONSTANT_ALPHA,[_h]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(I,ne,k,Q,he,we,ke,ge,ze,Ge){if(I===vs){m===!0&&(K(i.BLEND),m=!1);return}if(m===!1&&(re(i.BLEND),m=!0),I!==th){if(I!==h||Ge!==b){if((v!==gs||T!==gs)&&(i.blendEquation(i.FUNC_ADD),v=gs,T=gs),Ge)switch(I){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bs:i.blendFunc(i.ONE,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Et("WebGLState: Invalid blending: ",I);break}else switch(I){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ic:Et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:Et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Et("WebGLState: Invalid blending: ",I);break}w=null,y=null,S=null,_=null,E.set(0,0,0),L=0,h=I,b=Ge}return}he=he||ne,we=we||k,ke=ke||Q,(ne!==v||he!==T)&&(i.blendEquationSeparate(be[ne],be[he]),v=ne,T=he),(k!==w||Q!==y||we!==S||ke!==_)&&(i.blendFuncSeparate(Re[k],Re[Q],Re[we],Re[ke]),w=k,y=Q,S=we,_=ke),(ge.equals(E)===!1||ze!==L)&&(i.blendColor(ge.r,ge.g,ge.b,ze),E.copy(ge),L=ze),h=I,b=!1}function Oe(I,ne){I.side===In?K(i.CULL_FACE):re(i.CULL_FACE);let k=I.side===dn;ne&&(k=!k),Ce(k),I.blending===sr&&I.transparent===!1?oe(vs):oe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const Q=I.stencilWrite;a.setTest(Q),Q&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Te(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(I){N!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),N=I)}function Pe(I){I!==Qu?(re(i.CULL_FACE),I!==U&&(I===nc?i.cullFace(i.BACK):I===ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),U=I}function Ue(I){I!==C&&(O&&i.lineWidth(I),C=I)}function Te(I,ne,k){I?(re(i.POLYGON_OFFSET_FILL),(H!==ne||G!==k)&&(H=ne,G=k,o.getReversed()&&(ne=-ne,k=-k),i.polygonOffset(ne,k))):K(i.POLYGON_OFFSET_FILL)}function ae(I){I?re(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function Ae(I){I===void 0&&(I=i.TEXTURE0+z-1),Z!==I&&(i.activeTexture(I),Z=I)}function B(I,ne,k){k===void 0&&(Z===null?k=i.TEXTURE0+z-1:k=Z);let Q=ue[k];Q===void 0&&(Q={type:void 0,texture:void 0},ue[k]=Q),(Q.type!==I||Q.texture!==ne)&&(Z!==k&&(i.activeTexture(k),Z=k),i.bindTexture(I,ne||$[I]),Q.type=I,Q.texture=ne)}function Be(){const I=ue[Z];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function qe(){try{i.compressedTexImage2D(...arguments)}catch(I){Et("WebGLState:",I)}}function Ke(){try{i.compressedTexImage3D(...arguments)}catch(I){Et("WebGLState:",I)}}function Ie(){try{i.texSubImage2D(...arguments)}catch(I){Et("WebGLState:",I)}}function nt(){try{i.texSubImage3D(...arguments)}catch(I){Et("WebGLState:",I)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Et("WebGLState:",I)}}function Qe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Et("WebGLState:",I)}}function F(){try{i.texStorage2D(...arguments)}catch(I){Et("WebGLState:",I)}}function R(){try{i.texStorage3D(...arguments)}catch(I){Et("WebGLState:",I)}}function le(){try{i.texImage2D(...arguments)}catch(I){Et("WebGLState:",I)}}function Le(){try{i.texImage3D(...arguments)}catch(I){Et("WebGLState:",I)}}function j(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function fe(I,ne){u[I]!==ne&&(i.pixelStorei(I,ne),u[I]=ne)}function V(I){ee.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ee.copy(I))}function D(I){ce.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ce.copy(I))}function W(I,ne){let k=c.get(ne);k===void 0&&(k=new WeakMap,c.set(ne,k));let Q=k.get(I);Q===void 0&&(Q=i.getUniformBlockIndex(ne,I.name),i.uniformBlockBinding(ne,Q,Q),k.set(I,Q))}function se(I,ne,k){const he=c.get(ne).get(I);l[he]!==k&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,k),l[he]=k)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},Z=null,ue={},g={},l={},d=new WeakMap,p=[],x=null,m=!1,h=null,v=null,w=null,y=null,T=null,S=null,_=null,E=new tt(0,0,0),L=0,b=!1,N=null,U=null,C=null,H=null,G=null,ee.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:K,bindFramebuffer:xe,getBoundFramebuffer:q,drawBuffers:J,useProgram:Me,setBlending:oe,setMaterial:Oe,setFlipSided:Ce,setCullFace:Pe,setLineWidth:Ue,setPolygonOffset:Te,setScissorTest:ae,activeTexture:Ae,bindTexture:B,unbindTexture:Be,compressedTexImage2D:qe,compressedTexImage3D:Ke,texImage2D:le,texImage3D:Le,pixelStorei:fe,getParameter:j,updateUBOMapping:W,uniformBlockBinding:se,texStorage2D:F,texStorage3D:R,texSubImage2D:Ie,texSubImage3D:nt,compressedTexSubImage2D:He,compressedTexSubImage3D:Qe,scissor:V,viewport:D,reset:Se}}function Ox(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,f=new WeakMap,u=new Set;let g;const d=new WeakMap,p=new Set,x=new FinalizationRegistry(F=>p.delete(F));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(F,R){return m?new OffscreenCanvas(F,R):mr("canvas")}function v(F,R,le){let Le=1;const j=Qe(F);if((j.width>le||j.height>le)&&(Le=le/Math.max(j.width,j.height)),Le<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const fe=Math.floor(Le*j.width),V=Math.floor(Le*j.height);g===void 0&&(g=h(fe,V));const D=R?h(fe,V):g;return D.width=fe,D.height=V,D.getContext("2d").drawImage(F,0,0,fe,V),ot("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+fe+"x"+V+")."),D}else return"data"in F&&ot("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),F;return F}function w(F){return F.type===yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function y(F){i.generateMipmap(F)}function T(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(F,R,le,Le,j,fe=!1){if(F!==null){if(i[F]!==void 0)return i[F];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let V;Le&&(V=e.get("EXT_texture_norm16"),V||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=R;if(R===i.RED&&(le===i.FLOAT&&(D=i.R32F),le===i.HALF_FLOAT&&(D=i.R16F),le===i.UNSIGNED_BYTE&&(D=i.R8),le===i.UNSIGNED_SHORT&&V&&(D=V.R16_EXT),le===i.SHORT&&V&&(D=V.R16_SNORM_EXT)),R===i.RED_INTEGER&&(le===i.UNSIGNED_BYTE&&(D=i.R8UI),le===i.UNSIGNED_SHORT&&(D=i.R16UI),le===i.UNSIGNED_INT&&(D=i.R32UI),le===i.BYTE&&(D=i.R8I),le===i.SHORT&&(D=i.R16I),le===i.INT&&(D=i.R32I)),R===i.RG&&(le===i.FLOAT&&(D=i.RG32F),le===i.HALF_FLOAT&&(D=i.RG16F),le===i.UNSIGNED_BYTE&&(D=i.RG8),le===i.UNSIGNED_SHORT&&V&&(D=V.RG16_EXT),le===i.SHORT&&V&&(D=V.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(le===i.UNSIGNED_BYTE&&(D=i.RG8UI),le===i.UNSIGNED_SHORT&&(D=i.RG16UI),le===i.UNSIGNED_INT&&(D=i.RG32UI),le===i.BYTE&&(D=i.RG8I),le===i.SHORT&&(D=i.RG16I),le===i.INT&&(D=i.RG32I)),R===i.RGB_INTEGER&&(le===i.UNSIGNED_BYTE&&(D=i.RGB8UI),le===i.UNSIGNED_SHORT&&(D=i.RGB16UI),le===i.UNSIGNED_INT&&(D=i.RGB32UI),le===i.BYTE&&(D=i.RGB8I),le===i.SHORT&&(D=i.RGB16I),le===i.INT&&(D=i.RGB32I)),R===i.RGBA_INTEGER&&(le===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),le===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),le===i.UNSIGNED_INT&&(D=i.RGBA32UI),le===i.BYTE&&(D=i.RGBA8I),le===i.SHORT&&(D=i.RGBA16I),le===i.INT&&(D=i.RGBA32I)),R===i.RGB&&(le===i.UNSIGNED_SHORT&&V&&(D=V.RGB16_EXT),le===i.SHORT&&V&&(D=V.RGB16_SNORM_EXT),le===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),le===i.UNSIGNED_INT_10F_11F_11F_REV&&(D=i.R11F_G11F_B10F)),R===i.RGBA){const W=fe?Mo:yt.getTransfer(j);le===i.FLOAT&&(D=i.RGBA32F),le===i.HALF_FLOAT&&(D=i.RGBA16F),le===i.UNSIGNED_BYTE&&(D=W===Pt?i.SRGB8_ALPHA8:i.RGBA8),le===i.UNSIGNED_SHORT&&V&&(D=V.RGBA16_EXT),le===i.SHORT&&V&&(D=V.RGBA16_SNORM_EXT),le===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),le===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return(D===i.R16F||D===i.R32F||D===i.RG16F||D===i.RG32F||D===i.RGBA16F||D===i.RGBA32F)&&e.get("EXT_color_buffer_float"),D}function _(F,R){let le;return F?R===null||R===Kn||R===Es?le=i.DEPTH24_STENCIL8:R===yn?le=i.DEPTH32F_STENCIL8:R===dr&&(le=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Kn||R===Es?le=i.DEPTH_COMPONENT24:R===yn?le=i.DEPTH_COMPONENT32F:R===dr&&(le=i.DEPTH_COMPONENT16),le}function E(F,R){return w(F)===!0||F.isFramebufferTexture&&F.minFilter!==Wt&&F.minFilter!==gn?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function L(F){const R=new WeakRef(F);n.get(F).__ref=R,p.add(R),x.register(F,R,R)}function b(F){const R=n.get(F).__ref;R!==void 0&&(p.delete(R),x.unregister(R))}function N(F){C(F.target)}function U(F){H(F.target)}function C(F){F.removeEventListener("dispose",N),b(F),z(F),F.isVideoTexture&&f.delete(F),F.isHTMLTexture&&u.delete(F)}function H(F){F.removeEventListener("dispose",U),b(F),X(F)}function G(){for(const F of p){const R=F.deref();R!==void 0&&(R.isRenderTarget===!0?H(R):C(R))}p.clear(),u.clear()}function z(F){const R=n.get(F);if(R.__webglInit===void 0)return;const le=F.source,Le=d.get(le);if(Le){const j=Le[R.__cacheKey];j.usedTimes--,j.usedTimes===0&&O(F),Object.keys(Le).length===0&&d.delete(le)}n.remove(F)}function O(F){const R=n.get(F);i.deleteTexture(R.__webglTexture);const le=F.source,Le=d.get(le);delete Le[R.__cacheKey],o.memory.textures--}function X(F){const R=n.get(F);R.__depthDisposeCallback&&R.__depthDisposeCallback();const le=F.depthTexture;if(le&&le.renderTarget===F&&C(le),F.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(R.__webglFramebuffer[j]))for(let fe=0;fe<R.__webglFramebuffer[j].length;fe++)i.deleteFramebuffer(R.__webglFramebuffer[j][fe]);else i.deleteFramebuffer(R.__webglFramebuffer[j]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[j])}else{if(Array.isArray(R.__webglFramebuffer))for(let j=0;j<R.__webglFramebuffer.length;j++)i.deleteFramebuffer(R.__webglFramebuffer[j]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let j=0;j<R.__webglColorRenderbuffer.length;j++)R.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[j]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Le=F.textures;for(let j=0,fe=Le.length;j<fe;j++){const V=n.get(Le[j]);V.__webglTexture&&(i.deleteTexture(V.__webglTexture),o.memory.textures--),n.remove(Le[j])}n.remove(F)}let P=0;function Z(){P=0}function ue(){return P}function ve(F){P=F}function Ee(){const F=P;return F>=s.maxTextures&&ot("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,F}function ee(F){const R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.mipmapsAutoUpdate),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function ce(F,R){const le=n.get(F);if(F.isVideoTexture&&nt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&le.__version!==F.version){const Le=F.image;if(Le===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(Le.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(le,F,R);return}}else F.isExternalTexture&&(le.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,le.__webglTexture,i.TEXTURE0+R)}function de(F,R){const le=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&le.__version!==F.version){oe(le,F,R);return}else F.isExternalTexture&&(le.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,le.__webglTexture,i.TEXTURE0+R)}function $(F,R){const le=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&le.__version!==F.version){oe(le,F,R);return}t.bindTexture(i.TEXTURE_3D,le.__webglTexture,i.TEXTURE0+R)}function re(F,R){const le=n.get(F);if(F.version>0&&le.__version!==F.version){Oe(le,F,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture,i.TEXTURE0+R)}const K={[Ra]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},xe={[Wt]:i.NEAREST,[Fo]:i.NEAREST_MIPMAP_NEAREST,[rc]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Sh]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},q={[Eh]:i.NEVER,[Gf]:i.ALWAYS,[Th]:i.LESS,[kf]:i.LEQUAL,[Ah]:i.EQUAL,[zf]:i.GEQUAL,[Rh]:i.GREATER,[Ch]:i.NOTEQUAL};function J(F,R){let le=R.magFilter,Le=R.minFilter;if(R.type===yn&&R.format!==hi&&R.format!==oi&&e.has("OES_texture_float_linear")===!1&&((le!==Wt||Le!==Wt&&Le!==Fo)&&Fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),le=Wt,Le=Le!==Wt&&Le!==gn&&R.mipmaps.length>0?Fo:Wt),i.texParameteri(F,i.TEXTURE_WRAP_S,K[R.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,K[R.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,K[R.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,xe[le]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,xe[Le]),R.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,q[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Wt||R.minFilter!==rc&&R.minFilter!==ws||R.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Me(F,R){let le=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",N),L(R));const Le=R.source;let j=d.get(Le);j===void 0&&(j={},d.set(Le,j));const fe=ee(R);if(fe!==F.__cacheKey){j[fe]===void 0&&(j[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,le=!0),j[fe].usedTimes++;const V=j[F.__cacheKey];V!==void 0&&(j[F.__cacheKey].usedTimes--,V.usedTimes===0&&O(R)),F.__cacheKey=fe,F.__webglTexture=j[fe].texture}return le}function be(F,R,le){return Math.floor(Math.floor(F/le)/R)}function Re(F,R,le,Le){const fe=F.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,le,Le,R.data);else{fe.sort((Se,I)=>Se.start-I.start);let V=0;for(let Se=1;Se<fe.length;Se++){const I=fe[V],ne=fe[Se],k=I.start+I.count,Q=be(ne.start,R.width,4),he=be(I.start,R.width,4);ne.start<=k+1&&Q===he&&be(ne.start+ne.count-1,R.width,4)===Q?I.count=Math.max(I.count,ne.start+ne.count-I.start):(++V,fe[V]=ne)}fe.length=V+1;const D=t.getParameter(i.UNPACK_ROW_LENGTH),W=t.getParameter(i.UNPACK_SKIP_PIXELS),se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Se=0,I=fe.length;Se<I;Se++){const ne=fe[Se],k=Math.floor(ne.start/4),Q=Math.ceil(ne.count/4),he=k%R.width,we=Math.floor(k/R.width),ke=Q,ge=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,we),t.texSubImage2D(i.TEXTURE_2D,0,he,we,ke,ge,le,Le,R.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,D),t.pixelStorei(i.UNPACK_SKIP_PIXELS,W),t.pixelStorei(i.UNPACK_SKIP_ROWS,se)}}function oe(F,R,le){let Le=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Le=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Le=i.TEXTURE_3D);const j=Me(F,R),fe=R.source;t.bindTexture(Le,F.__webglTexture,i.TEXTURE0+le);const V=n.get(fe);if(fe.version!==V.__version||j===!0){if(t.activeTexture(i.TEXTURE0+le),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const ge=yt.getPrimaries(yt.workingColorSpace),ze=R.colorSpace===bi?null:yt.getPrimaries(R.colorSpace),Ge=R.colorSpace===bi||ge===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let W=v(R.image,!1,s.maxTextureSize);W=He(R,W);const se=r.convert(R.format,R.colorSpace),Se=r.convert(R.type);let I=S(R.internalFormat,se,Se,R.normalized,R.colorSpace,R.isVideoTexture);J(Le,R);let ne;const k=R.mipmaps,Q=R.isVideoTexture!==!0,he=V.__version===void 0||j===!0,we=fe.dataReady,ke=E(R,W);if(R.isDepthTexture)I=_(R.format===oi,R.type),he&&(Q?t.texStorage2D(i.TEXTURE_2D,1,I,W.width,W.height):t.texImage2D(i.TEXTURE_2D,0,I,W.width,W.height,0,se,Se,null));else if(R.isDataTexture)if(k.length>0){Q&&he&&t.texStorage2D(i.TEXTURE_2D,ke,I,k[0].width,k[0].height);for(let ge=0,ze=k.length;ge<ze;ge++)ne=k[ge],Q?we&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,ne.width,ne.height,se,Se,ne.data):t.texImage2D(i.TEXTURE_2D,ge,I,ne.width,ne.height,0,se,Se,ne.data);R.generateMipmaps=!1}else Q?(he&&t.texStorage2D(i.TEXTURE_2D,ke,I,W.width,W.height),we&&Re(R,W,se,Se)):t.texImage2D(i.TEXTURE_2D,0,I,W.width,W.height,0,se,Se,W.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Q&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,I,k[0].width,k[0].height,W.depth);for(let ge=0,ze=k.length;ge<ze;ge++)if(ne=k[ge],R.format!==Yn)if(se!==null)if(Q){if(we)if(R.layerUpdates.size>0){const Ge=qc(ne.width,ne.height,R.format,R.type);for(const Ne of R.layerUpdates){const et=ne.data.subarray(Ne*Ge/ne.data.BYTES_PER_ELEMENT,(Ne+1)*Ge/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Ne,ne.width,ne.height,1,se,et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,ne.width,ne.height,W.depth,se,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,I,ne.width,ne.height,W.depth,0,ne.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,ne.width,ne.height,W.depth,se,Se,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,I,ne.width,ne.height,W.depth,0,se,Se,ne.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Q&&he&&t.texStorage2D(i.TEXTURE_2D,ke,I,k[0].width,k[0].height);for(let ge=0,ze=k.length;ge<ze;ge++)ne=k[ge],R.format!==Yn?se!==null?Q?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,ne.width,ne.height,se,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,I,ne.width,ne.height,0,ne.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?we&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,ne.width,ne.height,se,Se,ne.data):t.texImage2D(i.TEXTURE_2D,ge,I,ne.width,ne.height,0,se,Se,ne.data)}else if(R.isDataArrayTexture)if(Q){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,I,W.width,W.height,W.depth),we)if(R.layerUpdates.size>0){const ge=qc(W.width,W.height,R.format,R.type);for(const ze of R.layerUpdates){const Ge=W.data.subarray(ze*ge/W.data.BYTES_PER_ELEMENT,(ze+1)*ge/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,W.width,W.height,1,se,Se,Ge)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,se,Se,W.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,W.width,W.height,W.depth,0,se,Se,W.data);else if(R.isData3DTexture)Q?(he&&t.texStorage3D(i.TEXTURE_3D,ke,I,W.width,W.height,W.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,se,Se,W.data)):t.texImage3D(i.TEXTURE_3D,0,I,W.width,W.height,W.depth,0,se,Se,W.data);else if(R.isFramebufferTexture){if(he)if(Q)t.texStorage2D(i.TEXTURE_2D,ke,I,W.width,W.height);else{let ge=W.width,ze=W.height;for(let Ge=0;Ge<ke;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,I,ge,ze,0,se,Se,null),ge>>=1,ze>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ge=i.canvas;if(ge.getAttribute("content")!=="drawable"&&ge.setAttribute("content","drawable"),W.hasAttribute("drawable")||W.setAttribute("drawable",""),W.parentNode!==ge){ge.appendChild(W),u.add(R),ge.onpaint=et=>{const lt=et.changedElements;for(const Dt of u)lt.includes(Dt.image)&&(Dt.needsUpdate=!0)},ge.requestPaint();return}let ze;try{ze=ge.getElementImageDefaultSize(W)}catch(et){if(et.name!=="InvalidStateError")throw et;ge.requestPaint();return}const Ge=Math.ceil(ze.width),Ne=Math.ceil(ze.height);if(Ge===0||Ne===0)return;(he||F.__width!==Ge||F.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ge,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=Ge,F.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,W,{width:Ge,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(k.length>0){if(Q&&he){const ge=Qe(k[0]);t.texStorage2D(i.TEXTURE_2D,ke,I,ge.width,ge.height)}for(let ge=0,ze=k.length;ge<ze;ge++)ne=k[ge],Q?we&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,se,Se,ne):t.texImage2D(i.TEXTURE_2D,ge,I,se,Se,ne);R.generateMipmaps=!1}else if(Q){if(he){const ge=Qe(W);t.texStorage2D(i.TEXTURE_2D,ke,I,ge.width,ge.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se,Se,W)}else t.texImage2D(i.TEXTURE_2D,0,I,se,Se,W);w(R)&&R.mipmapsAutoUpdate===!0&&y(Le),V.__version=fe.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function Oe(F,R,le){if(R.image.length!==6)return;const Le=Me(F,R),j=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+le);const fe=n.get(j);if(j.version!==fe.__version||Le===!0){t.activeTexture(i.TEXTURE0+le);const V=yt.getPrimaries(yt.workingColorSpace),D=R.colorSpace===bi?null:yt.getPrimaries(R.colorSpace),W=R.colorSpace===bi||V===D?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);const se=R.isCompressedTexture||R.image[0].isCompressedTexture,Se=R.image[0]&&R.image[0].isDataTexture,I=[];for(let Ne=0;Ne<6;Ne++)!se&&!Se?I[Ne]=v(R.image[Ne],!0,s.maxCubemapSize):I[Ne]=Se?R.image[Ne].image:R.image[Ne],I[Ne]=He(R,I[Ne]);const ne=I[0],k=r.convert(R.format,R.colorSpace),Q=r.convert(R.type);let he=S(R.internalFormat,k,Q,R.normalized,R.colorSpace);const we=R.isVideoTexture!==!0,ke=fe.__version===void 0||Le===!0,ge=j.dataReady;let ze=E(R,ne);J(i.TEXTURE_CUBE_MAP,R);let Ge;if(R.isDepthTexture){if(he=_(R.format===oi,R.type),ke)if(we)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,he,ne.width,ne.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,he,ne.width,ne.height,0,k,Q,null)}else if(se){we&&ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,he,ne.width,ne.height);for(let Ne=0;Ne<6;Ne++){Ge=I[Ne].mipmaps;for(let et=0;et<Ge.length;et++){const lt=Ge[et];R.format!==Yn?k!==null?we?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,et,0,0,lt.width,lt.height,k,lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,et,he,lt.width,lt.height,0,lt.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,et,0,0,lt.width,lt.height,k,Q,lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,et,he,lt.width,lt.height,0,k,Q,lt.data)}}}else{if(Ge=R.mipmaps,we&&ke){Ge.length>0&&ze++;const Ne=Qe(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,he,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(Se){we?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,I[Ne].width,I[Ne].height,k,Q,I[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,he,I[Ne].width,I[Ne].height,0,k,Q,I[Ne].data);for(let et=0;et<Ge.length;et++){const Dt=Ge[et].image[Ne].image;we?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,et+1,0,0,Dt.width,Dt.height,k,Q,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,et+1,he,Dt.width,Dt.height,0,k,Q,Dt.data)}}else{we?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,k,Q,I[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,he,k,Q,I[Ne]);for(let et=0;et<Ge.length;et++){const lt=Ge[et];we?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,et+1,0,0,k,Q,lt.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,et+1,he,k,Q,lt.image[Ne])}}}w(R)&&R.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),fe.__version=j.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function Ce(F,R,le,Le,j,fe){const V=r.convert(le.format,le.colorSpace),D=r.convert(le.type),W=S(le.internalFormat,V,D,le.normalized,le.colorSpace),se=n.get(R),Se=n.get(le);if(Se.__renderTarget=R,!se.__hasExternalTextures){const I=Math.max(1,R.width>>fe),ne=Math.max(1,R.height>>fe);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,fe,W,I,ne,R.depth,0,V,D,null):t.texImage2D(j,fe,W,I,ne,0,V,D,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Ie(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,j,Se.__webglTexture,0,Ke(R)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Le,j,Se.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(F,R,le){if(i.bindRenderbuffer(i.RENDERBUFFER,F),R.depthBuffer){const Le=R.depthTexture,j=Le&&Le.isDepthTexture?Le.type:null,fe=_(R.stencilBuffer,j),V=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ie(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(R),fe,R.width,R.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(R),fe,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,fe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,F)}else{const Le=R.textures;for(let j=0;j<Le.length;j++){const fe=Le[j],V=r.convert(fe.format,fe.colorSpace),D=r.convert(fe.type),W=S(fe.internalFormat,V,D,fe.normalized,fe.colorSpace);Ie(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(R),W,R.width,R.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(R),W,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,W,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(F,R,le){const Le=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(R.depthTexture);j.__renderTarget=R;const fe=Le?R.depthTexture.image[0]:R.depthTexture.image;(!j.__webglTexture||fe.width!==R.width||fe.height!==R.height)&&(fe.width=R.width,fe.height=R.height,R.depthTexture.needsUpdate=!0),Le?re(R.depthTexture,0):ce(R.depthTexture,0);const V=j.__webglTexture,D=Ke(R),W=Le?i.TEXTURE_CUBE_MAP_POSITIVE_X+le:i.TEXTURE_2D,se=R.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===hi)Ie(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,W,V,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,se,W,V,0);else if(R.depthTexture.format===oi)Ie(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,W,V,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,se,W,V,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(F){const R=n.get(F),le=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){const Le=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Le){const j=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Le.removeEventListener("dispose",j)};Le.addEventListener("dispose",j),R.__depthDisposeCallback=j}R.__boundDepthTexture=Le}if(F.depthTexture&&!R.__autoAllocateDepthBuffer)if(le)for(let Le=0;Le<6;Le++)Ue(R.__webglFramebuffer[Le],F,Le);else F.texture.mipmaps.length>0?Ue(R.__webglFramebuffer[0],F,0):Ue(R.__webglFramebuffer,F,0);else if(le){R.__webglDepthbuffer=[];for(let Le=0;Le<6;Le++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Le]),R.__webglDepthbuffer[Le]===void 0)R.__webglDepthbuffer[Le]=i.createRenderbuffer(),Pe(R.__webglDepthbuffer[Le],F,!1);else{const j=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=R.__webglDepthbuffer[Le];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,fe)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Pe(R.__webglDepthbuffer,F,!1);else{const j=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(F,R,le){const Le=n.get(F);R!==void 0&&Ce(Le.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),le!==void 0&&Te(F)}function Ae(F){const R=F.texture,le=n.get(F),Le=n.get(R);F.addEventListener("dispose",U),L(F);const j=F.textures,fe=F.isWebGLCubeRenderTarget===!0,V=j.length>1;if(V||(Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture()),Le.__version=R.version,o.memory.textures++),fe){le.__webglFramebuffer=[];for(let D=0;D<6;D++)if(R.mipmaps.length>0){le.__webglFramebuffer[D]=[];for(let W=0;W<R.mipmaps.length;W++)le.__webglFramebuffer[D][W]=i.createFramebuffer()}else le.__webglFramebuffer[D]=i.createFramebuffer()}else{if(R.mipmaps.length>0){le.__webglFramebuffer=[];for(let D=0;D<R.mipmaps.length;D++)le.__webglFramebuffer[D]=i.createFramebuffer()}else le.__webglFramebuffer=i.createFramebuffer();if(V)for(let D=0,W=j.length;D<W;D++){const se=n.get(j[D]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Ie(F)===!1){le.__webglMultisampledFramebuffer=i.createFramebuffer(),le.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer);for(let D=0;D<j.length;D++){const W=j[D];le.__webglColorRenderbuffer[D]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,le.__webglColorRenderbuffer[D]);const se=r.convert(W.format,W.colorSpace),Se=r.convert(W.type),I=S(W.internalFormat,se,Se,W.normalized,W.colorSpace,F.isXRRenderTarget===!0),ne=Ke(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,I,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,le.__webglColorRenderbuffer[D])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(le.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(le.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,Le.__webglTexture),J(i.TEXTURE_CUBE_MAP,R);for(let D=0;D<6;D++)if(R.mipmaps.length>0)for(let W=0;W<R.mipmaps.length;W++)Ce(le.__webglFramebuffer[D][W],F,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,W);else Ce(le.__webglFramebuffer[D],F,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);w(R)?y(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(V){for(let D=0,W=j.length;D<W;D++){const se=j[D],Se=n.get(se);let I=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(I=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Se.__webglTexture),J(I,se),Ce(le.__webglFramebuffer,F,se,i.COLOR_ATTACHMENT0+D,I,0),w(se)&&y(I)}t.unbindTexture()}else{let D=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(D=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Le.__webglTexture),J(D,R),R.mipmaps.length>0)for(let W=0;W<R.mipmaps.length;W++)Ce(le.__webglFramebuffer[W],F,R,i.COLOR_ATTACHMENT0,D,W);else Ce(le.__webglFramebuffer,F,R,i.COLOR_ATTACHMENT0,D,0);w(R)?y(D):R.mipmaps.length>0&&i.texParameteri(D,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Te(F)}function B(F){const R=F.textures;for(let le=0,Le=R.length;le<Le;le++){const j=R[le];if(w(j)&&j.mipmapsAutoUpdate===!0){const fe=T(F),V=n.get(j).__webglTexture;t.bindTexture(fe,V),y(fe),t.unbindTexture()}}}const Be=[];function qe(F){if(F.samples>0){if(Ie(F)===!1){const R=F.textures,le=F.width,Le=F.height;let j=i.COLOR_BUFFER_BIT;const fe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=n.get(F),D=R.length>1;if(D)for(let se=0;se<R.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let se=0;se<R.length;se++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),D){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,V.__webglColorRenderbuffer[se]);const Se=n.get(R[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,le,Le,0,0,le,Le,j,i.NEAREST),l===!0&&(Be.length=0,Be.push(i.COLOR_ATTACHMENT0+se),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Be.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),D)for(let se=0;se<R.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,V.__webglColorRenderbuffer[se]);const Se=n.get(R[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){const R=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Ke(F){return Math.min(s.maxSamples,F.samples)}function Ie(F){const R=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function nt(F){const R=o.render.frame;f.get(F)!==R&&(f.set(F,R),F.update())}function He(F,R){const le=F.colorSpace,Le=F.format,j=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||le!==vo&&le!==bi&&(yt.getTransfer(le)===Pt?(Le!==Yn||j!==Sn)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Et("WebGLTextures: Unsupported texture color space:",le)),R}function Qe(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=Ee,this.resetTextureUnits=Z,this.getTextureUnits=ue,this.setTextureUnits=ve,this.setTexture2D=ce,this.setTexture2DArray=de,this.setTexture3D=$,this.setTextureCube=re,this.rebindTextures=ae,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Ie,this.dispose=G}function Bx(i,e){function t(n,s=bi){let r;const o=yt.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ff)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===If)return i.BYTE;if(n===Nf)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Sl)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===Of)return i.ALPHA;if(n===Bf)return i.RGB;if(n===Yn)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===wl)return i.RED;if(n===El)return i.RED_INTEGER;if(n===Vi)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===ao||n===lo||n===co||n===fo)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pa||n===La||n===Da||n===Ia)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===go||n===ka)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Na||n===Ua)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oa)return r.COMPRESSED_R11_EAC;if(n===Ba)return r.COMPRESSED_SIGNED_R11_EAC;if(n===go)return r.COMPRESSED_RG11_EAC;if(n===ka)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===za||n===Ga||n===Ha||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===Ka||n===Za||n===Ja||n===$a||n===Qa||n===ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===za)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ha)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Va)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ja)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$a)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ja)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===tl||n===nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===el)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===il||n===sl||n===xo||n===rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zx=`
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

}`;class Gx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new eu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new kn({vertexShader:kx,fragmentShader:zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hx extends qi{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,u=null,g=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",m=new Gx,h={},v=t.getContextAttributes();let w=null,y=null;const T=[],S=[],_=new Ye;let E=null,L=null;const b=new un;b.viewport=new Ft;const N=new un;N.viewport=new Ft;const U=[b,N],C=new Jd;let H=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ce=T[ee];return ce===void 0&&(ce=new Xo,T[ee]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(ee){let ce=T[ee];return ce===void 0&&(ce=new Xo,T[ee]=ce),ce.getGripSpace()},this.getHand=function(ee){let ce=T[ee];return ce===void 0&&(ce=new Xo,T[ee]=ce),ce.getHandSpace()};function z(ee){const ce=S.indexOf(ee.inputSource);if(ce===-1)return;const de=T[ce];de!==void 0&&(de.update(ee.inputSource,ee.frame,c||o),de.dispatchEvent({type:ee.type,data:ee.inputSource}))}function O(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",X);for(let ee=0;ee<T.length;ee++){const ce=S[ee];ce!==null&&(S[ee]=null,T[ee].disconnect(ce))}H=null,G=null,m.reset();for(const ee in h)delete h[ee];if(e.setRenderTarget(w),d=null,g=null,u=null,s=null,y=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),L!==null){const ee=L.camera;ee.fov=L.fov,ee.zoom=L.zoom,ee.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return g!==null?g:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,$=null,re=null;v.depth&&(re=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=v.stencil?oi:hi,$=v.stencil?Es:Kn);const K={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=this.getBinding(),g=u.createProjectionLayer(K),s.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),y=new On(g.textureWidth,g.textureHeight,{format:Yn,type:Sn,depthTexture:new As(g.textureWidth,g.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const de={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new On(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ee.setContext(s),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(ee){for(let ce=0;ce<ee.removed.length;ce++){const de=ee.removed[ce],$=S.indexOf(de);$>=0&&(S[$]=null,T[$].disconnect(de))}for(let ce=0;ce<ee.added.length;ce++){const de=ee.added[ce];let $=S.indexOf(de);if($===-1){for(let K=0;K<T.length;K++)if(K>=S.length){S.push(de),$=K;break}else if(S[K]===null){S[K]=de,$=K;break}if($===-1)break}const re=T[$];re&&re.connect(de)}}function P(ee,ce){ce===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ce.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let ce=ee.near,de=ee.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(de=m.depthFar)),C.near=N.near=b.near=ce,C.far=N.far=b.far=de,(H!==C.near||G!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),H=C.near,G=C.far),C.layers.mask=ee.layers.mask|6,b.layers.mask=C.layers.mask&-5,N.layers.mask=C.layers.mask&-3;const $=ee.parent,re=C.cameras;P(C,$);for(let K=0;K<re.length;K++)P(re[K],$);C.projectionMatrix.copy(b.projectionMatrix),C.projectionMatrixInverse.copy(b.projectionMatrixInverse),L===null&&ee.isPerspectiveCamera&&(L={camera:ee,fov:ee.fov,zoom:ee.zoom}),Z(ee,C,$)};function Z(ee,ce,de){de===null?ee.matrix.copy(ce.matrixWorld):(ee.matrix.copy(de.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ce.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ce.projectionMatrix),ee.projectionMatrixInverse.copy(ce.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=gr*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(g===null&&d===null))return l},this.setFoveation=function(ee){l=ee,g!==null&&(g.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(ee){return h[ee]};let ue=null;function ve(ee,ce){if(f=ce.getViewerPose(c||o),p=ce,f!==null){const de=f.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let $=!1;de.length!==C.cameras.length&&(C.cameras.length=0,$=!0);for(let q=0;q<de.length;q++){const J=de[q];let Me=null;if(d!==null)Me=d.getViewport(J);else{const Re=u.getViewSubImage(g,J);Me=Re.viewport,q===0&&(e.setRenderTargetTextures(y,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(y))}let be=U[q];be===void 0&&(be=new un,be.layers.enable(q),be.viewport=new Ft,U[q]=be),be.matrix.fromArray(J.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(J.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Me.x,Me.y,Me.width,Me.height),q===0&&(C.matrix.copy(be.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),$===!0&&C.cameras.push(be)}const re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const q=u.getDepthInformation(de[0]);q&&q.isValid&&q.texture&&m.init(q,s.renderState)}if(re&&re.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let q=0;q<de.length;q++){const J=de[q].camera;if(J){let Me=h[J];Me||(Me=new eu,h[J]=Me);const be=u.getCameraImage(J);Me.sourceTexture=be}}}}for(let de=0;de<T.length;de++){const $=S[de],re=T[de];$!==null&&re!==void 0&&re.update($,ce,c||o)}ue&&ue(ee,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),p=null}const Ee=new lu;Ee.setAnimationLoop(ve),this.setAnimationLoop=function(ee){ue=ee},this.dispose=function(){}}}const Vx=new Rt,vu=new ct;vu.set(-1,0,0,0,1,0,0,0,1);function Wx(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,su(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,v,w,y){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(m,h):h.isMeshLambertMaterial?(r(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(m,h),u(m,h)):h.isMeshPhongMaterial?(r(m,h),f(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(m,h),g(m,h),h.isMeshPhysicalMaterial&&d(m,h,y)):h.isMeshMatcapMaterial?(r(m,h),p(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),x(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,v,w):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===dn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===dn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const v=e.get(h),w=v.envMap,y=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vu),m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,v,w){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*v,m.scale.value=w*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function f(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function u(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function g(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function d(m,h,v){m.ior.value=h.ior,h.diffuseRoughness>0&&(m.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===dn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.retroreflectivity>0&&(m.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,h){h.matcap&&(m.matcap.value=h.matcap)}function x(m,h){const v=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xx(i,e,t,n){let s={},r={};function o(v,w){const y=w.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,w){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));const T=w.program;n.updateUBOMapping(v,T);const S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){const w=i.createBuffer(),y=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){const w=s[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,_=y.length;S<_;S++){const E=y[S];if(Array.isArray(E))for(let L=0,b=E.length;L<b;L++)f(E[L],S,L,T);else f(E,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,w,y,T){if(g(v,w,y,T)===!0){const S=v.__offset,_=v.value;if(Array.isArray(_)){let E=0;for(let L=0;L<_.length;L++){const b=_[L],N=x(b,!0);u(b,v.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,w,y){typeof v=="number"||typeof v=="boolean"?w[y]=v:v.isMatrix3?(w[y]=v.elements[0],w[y+1]=v.elements[1],w[y+2]=v.elements[2],w[y+3]=0,w[y+4]=v.elements[3],w[y+5]=v.elements[4],w[y+6]=v.elements[5],w[y+7]=0,w[y+8]=v.elements[6],w[y+9]=v.elements[7],w[y+10]=v.elements[8],w[y+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-y),y):v.toArray(w,y)}function g(v,w,y,T){const S=v.value,_=w+"_"+y;if(Array.isArray(S)){T[_]===void 0&&(T[_]=[]);const E=T[_];let L=!1;for(let b=0;b<S.length;b++)d(S[b],E,b)===!0&&(L=!0);return L}return d(S,T,_)}function d(v,w,y){if(w[y]===void 0)return typeof v=="number"||typeof v=="boolean"?w[y]=v:ArrayBuffer.isView(v)?w[y]=v.slice():w[y]=v.clone(),!0;{const T=w[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return w[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){const w=v.uniforms;let y=0;const T=16;for(let _=0,E=w.length;_<E;_++){const L=Array.isArray(w[_])?w[_]:[w[_]];for(let b=0,N=L.length;b<N;b++){const U=L[b],C=Array.isArray(U.value)?U.value:[U.value],H=Array.isArray(w[_])||Array.isArray(U.value);let G=y;for(let O=0,X=C.length;O<X;O++){const P=C[O],Z=x(P,H),ue=y%T,ve=ue%Z.boundary,Ee=ue+ve;y+=ve,Ee!==0&&T-Ee<Z.storage&&(y+=T-Ee),O===0&&(G=y),y+=Z.storage}const z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new z((y-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}const S=y%T;return S>0&&(y+=T-S),v.__size=y,v.__cache={},this}function x(v,w){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){const w=v.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function h(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:h}}const qx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vn=null;function Yx(){return Vn===null&&(Vn=new Jf(qx,16,16,Vi,Zn),Vn.name="DFG_LUT",Vn.minFilter=gn,Vn.magFilter=gn,Vn.wrapS=li,Vn.wrapT=li,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}class Kx{constructor(e={}){const{canvas:t=Lh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:g=!1,outputBufferType:d=Sn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const x=d,m=new Set([Al,Tl,El]),h=new Set([Sn,Kn,dr,Es,yl,bl]),v=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,S=null;const _=[],E=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let N=!1,U=null,C=null,H=null,G=null;this._outputColorSpace=Mn;let z=0,O=0,X=null,P=-1,Z=null;const ue=new Ft,ve=new Ft;let Ee=null;const ee=new tt(0);let ce=0,de=t.width,$=t.height,re=1,K=null,xe=null;const q=new Ft(0,0,de,$),J=new Ft(0,0,de,$);let Me=!1;const be=new xr,Re=new Nl;let oe=!1,Oe=!1;const Ce=new Rt,Pe=new Y,Ue=new Ft,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function Ae(){return X===null?re:1}let B=n;function Be(A,te){return t.getContext(A,te)}let qe,Ke,Ie,nt,He,Qe,F,R,le,Le,j,fe,V,D,W,se,Se,I,ne,k,Q,he,we;try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vl}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),B===null){const te="webgl2";if(B=Be(te,A),B===null)throw Be(te)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(A){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Et("WebGLRenderer: "+A.message),A}function ke(){qe=new $m(B),qe.init(),Q=new Bx(B,qe),Ke=new zm(B,qe,e,Q),Ie=new Fx(B,qe),Ke.reversedDepthBuffer&&g&&Ie.buffers.depth.setReversed(!0),C=B.createFramebuffer(),H=B.createFramebuffer(),G=B.createFramebuffer(),nt=new eg(B),He=new yx,Qe=new Ox(B,qe,Ie,He,Ke,Q,nt),F=new Jm(b),R=new Qd(B),he=new Bm(B,R),le=new Qm(B,R,nt,he),Le=new ng(B,le,R,he,nt),I=new tg(B,Ke,Qe),W=new Gm(He),j=new Sx(b,F,qe,Ke,he,W),fe=new Wx(b,He),V=new wx,D=new Px(qe),Se=new Om(b,F,Ie,Le,p,l),se=new Ux(b,Le,Ke),we=new Xx(B,nt,Ke,Ie),ne=new km(B,qe,nt),k=new jm(B,qe,nt),nt.programs=j.programs,b.capabilities=Ke,b.extensions=qe,b.properties=He,b.renderLists=V,b.shadowMap=se,b.state=Ie,b.info=nt}x!==Sn&&(L=new sg(x,t.width,t.height,a,s,r));const ge=new Hx(b,B);this.xr=ge,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=qe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=qe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(A){A===void 0||A===re||(re=A,this.setSize(de,$,!1))},this.getSize=function(A){return A.set(de,$)},this.setSize=function(A,te,ye=!0){if(ge.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}de=A,$=te,t.width=Math.floor(A*re),t.height=Math.floor(te*re),ye===!0&&(t.style.width=A+"px",t.style.height=te+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,te)},this.getDrawingBufferSize=function(A){return A.set(de*re,$*re).floor()},this.setDrawingBufferSize=function(A,te,ye){de=A,$=te,re=ye,t.width=Math.floor(A*ye),t.height=Math.floor(te*ye),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,te)},this.setEffects=function(A){if(x===Sn){Et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let te=0;te<A.length;te++)if(A[te].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ue)},this.getViewport=function(A){return A.copy(q)},this.setViewport=function(A,te,ye,me){A.isVector4?q.set(A.x,A.y,A.z,A.w):q.set(A,te,ye,me),Ie.viewport(ue.copy(q).multiplyScalar(Ae()).round())},this.getScissor=function(A){return A.copy(J)},this.setScissor=function(A,te,ye,me){A.isVector4?J.set(A.x,A.y,A.z,A.w):J.set(A,te,ye,me),Ie.scissor(ve.copy(J).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(A){Ie.setScissorTest(Me=A)},this.setOpaqueSort=function(A){K=A},this.setTransparentSort=function(A){xe=A},this.getClearColor=function(A){return A.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(A=!0,te=!0,ye=!0){let me=0;if(A){let _e=!1;if(X!==null){const Ve=X.texture.format;_e=m.has(Ve)}if(_e){const Ve=X.texture.type,je=h.has(Ve),We=Se.getClearColor(),ie=Se.getClearAlpha(),pe=We.r,De=We.g,Xe=We.b;je?(v[0]=pe,v[1]=De,v[2]=Xe,v[3]=ie,B.clearBufferuiv(B.COLOR,0,v)):(w[0]=pe,w[1]=De,w[2]=Xe,w[3]=ie,B.clearBufferiv(B.COLOR,0,w))}else me|=B.COLOR_BUFFER_BIT}te&&(me|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ye&&(me|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),me!==0&&B.clear(me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),L!==null&&L.dispose(),Se.dispose(),V.dispose(),D.dispose(),Qe.dispose(),He.dispose(),F.dispose(),Le.dispose(),le.dispose(),he.dispose(),we.dispose(),j.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",pt),ge.removeEventListener("sessionend",qt),bt.stop()};function ze(A){A.preventDefault(),So("WebGLRenderer: Context Lost."),N=!0}function Ge(){So("WebGLRenderer: Context Restored."),N=!1;const A=nt.autoReset,te=se.enabled,ye=se.autoUpdate,me=se.needsUpdate,_e=se.type;ke(),nt.autoReset=A,se.enabled=te,se.autoUpdate=ye,se.needsUpdate=me,se.type=_e}function Ne(A){Et("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function et(A){const te=A.target;te.removeEventListener("dispose",et),lt(te)}function lt(A){Dt(A),He.remove(A)}function Dt(A){const te=He.get(A).programs;te!==void 0&&(te.forEach(function(ye){j.releaseProgram(ye)}),(A.isShaderMaterial||A.isNodeMaterial)&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,te,ye,me,_e,Ve){te===null&&(te=Te);const je=_e.isMesh&&_e.matrixWorld.determinantAffine()<0,We=xi(A,te,ye,me,_e);Ie.setMaterial(me,je);let ie=ye.index,pe=1;if(me.wireframe===!0){if(ie=le.getWireframeAttribute(ye),ie===void 0)return;pe=2}const De=ye.drawRange,Xe=ye.attributes.position;let Fe=De.start*pe,Je=(De.start+De.count)*pe;Ve!==null&&(Fe=Math.max(Fe,Ve.start*pe),Je=Math.min(Je,(Ve.start+Ve.count)*pe)),ie!==null?(Fe=Math.max(Fe,0),Je=Math.min(Je,ie.count)):Xe!=null&&(Fe=Math.max(Fe,0),Je=Math.min(Je,Xe.count));const ut=Je-Fe;if(ut<0||ut===1/0)return;he.setup(_e,me,We,ye,ie);let mt,_t=ne;if(ie!==null&&(mt=R.get(ie),_t=k,_t.setIndex(mt)),_e.isMesh)me.wireframe===!0?(Ie.setLineWidth(me.wireframeLinewidth*Ae()),_t.setMode(B.LINES)):_t.setMode(B.TRIANGLES);else if(_e.isLine){let Ht=me.linewidth;Ht===void 0&&(Ht=1),Ie.setLineWidth(Ht*Ae()),_e.isLineSegments?_t.setMode(B.LINES):_e.isLineLoop?_t.setMode(B.LINE_LOOP):_t.setMode(B.LINE_STRIP)}else _e.isPoints?_t.setMode(B.POINTS):_e.isSprite&&_t.setMode(B.TRIANGLES);if(_e.isBatchedMesh)if(qe.get("WEBGL_multi_draw"))_t.renderMultiDraw(_e._multiDrawStarts,_e._multiDrawCounts,_e._multiDrawCount);else{const Ht=_e._multiDrawStarts,$e=_e._multiDrawCounts,zt=_e._multiDrawCount,wt=ie?R.get(ie).bytesPerElement:1,it=He.get(me).currentProgram.getUniforms();for(let st=0;st<zt;st++)it.setValue(B,"_gl_DrawID",st),_t.render(Ht[st]/wt,$e[st])}else if(_e.isInstancedMesh)_t.renderInstances(Fe,ut,_e.count);else if(ye.isInstancedBufferGeometry){const Ht=ye._maxInstanceCount!==void 0?ye._maxInstanceCount:1/0,$e=Math.min(ye.instanceCount,Ht);_t.renderInstances(Fe,ut,$e)}else _t.render(Fe,ut)};function ht(A,te,ye,me){U!==null&&A.isNodeMaterial&&U.setObject(me,A),oe===!0&&W.setState(A,ye,!1),A.transparent===!0&&A.side===In&&A.forceSinglePass===!1?(A.side=dn,A.needsUpdate=!0,$n(A,te,me),A.side=Gi,A.needsUpdate=!0,$n(A,te,me),A.side=In):$n(A,te,me)}this.compile=function(A,te,ye=null){ye===null&&(ye=A),U!==null&&U.renderStart(A,te,ye),S=D.get(ye),S.init(te),E.push(S),ye.traverseVisible(function(_e){_e.isLight&&_e.layers.test(te.layers)&&(S.pushLight(_e),_e.castShadow&&S.pushShadow(_e))}),A!==ye&&A.traverseVisible(function(_e){_e.isLight&&_e.layers.test(te.layers)&&(S.pushLight(_e),_e.castShadow&&S.pushShadow(_e))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),Oe=this.localClippingEnabled,oe=W.init(this.clippingPlanes,Oe),oe===!0&&W.setGlobalState(this.clippingPlanes,te),U!==null&&se.render(S.state.shadowsArray,ye,te);const me=new Set;return A.traverse(function(_e){if(!(_e.isMesh||_e.isPoints||_e.isLine||_e.isSprite))return;const Ve=_e.material;if(Ve)if(Array.isArray(Ve))for(let je=0;je<Ve.length;je++){const We=Ve[je];ht(We,ye,te,_e),me.add(We)}else ht(Ve,ye,te,_e),me.add(Ve)}),S=E.pop(),U!==null&&U.renderEnd(),me},this.compileAsync=function(A,te,ye=null){const me=this.compile(A,te,ye);return new Promise(_e=>{function Ve(){if(me.forEach(function(je){const ie=He.get(je).currentProgram;(ie===void 0||ie.isReady())&&me.delete(je)}),me.size===0){_e(A);return}setTimeout(Ve,10)}qe.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let Ot=null;function en(A){Ot&&Ot(A)}function pt(){bt.stop()}function qt(){bt.start()}const bt=new lu;bt.setAnimationLoop(en),typeof self<"u"&&bt.setContext(self),this.setAnimationLoop=function(A){Ot=A,ge.setAnimationLoop(A),A===null?bt.stop():bt.start()},ge.addEventListener("sessionstart",pt),ge.addEventListener("sessionend",qt),this.render=function(A,te){if(te!==void 0&&te.isCamera!==!0){Et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(A,te);const ye=ge.enabled===!0&&ge.isPresenting===!0,me=L!==null&&(X===null||ye)&&L.begin(b,X);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(te),te=ge.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,te,X),S=D.get(A,E.length),S.init(te),S.state.textureUnits=Qe.getTextureUnits(),E.push(S),Ce.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),te.isArrayCamera?Re.setFromArrayCamera(te):be.setFromProjectionMatrix(Ce,Un,te.reversedDepth),Oe=this.localClippingEnabled,oe=W.init(this.clippingPlanes,Oe),T=V.get(A,_.length),T.init(),_.push(T),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){const je=b.xr.getDepthSensingMesh();je!==null&&dt(je,te,-1/0,b.sortObjects)}dt(A,te,0,b.sortObjects),T.finish(),U!==null&&U.updateLights(S.state.lightsArray),b.sortObjects===!0&&T.sort(K,xe),ae=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,ae&&Se.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),oe===!0&&W.beginShadows();const _e=S.state.shadowsArray;if(se.render(_e,A,te),oe===!0&&W.endShadows(),(me&&L.hasRenderPass())===!1){const je=T.opaque,We=T.transmissive;if(S.setupLights(),te.isArrayCamera){const ie=te.cameras;if(We.length>0)for(let pe=0,De=ie.length;pe<De;pe++){const Xe=ie[pe];wn(je,We,A,Xe)}ae&&Se.render(A);for(let pe=0,De=ie.length;pe<De;pe++){const Xe=ie[pe];mn(T,A,Xe,Xe.viewport)}}else We.length>0&&wn(je,We,A,te),ae&&Se.render(A),mn(T,A,te)}X!==null&&O===0&&(Qe.updateMultisampleRenderTarget(X),Qe.updateRenderTargetMipmap(X)),me&&L.end(b),A.isScene===!0&&A.onAfterRender(b,A,te),he.resetDefaultState(),P=-1,Z=null,E.pop(),E.length>0?(S=E[E.length-1],Qe.setTextureUnits(S.state.textureUnits),oe===!0&&W.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,U!==null&&U.renderEnd()};function dt(A,te,ye,me){if(A.visible===!1)return;if(A.layers.test(te.layers)){if(A.isGroup)ye=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(te);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){const je=te.isArrayCamera?Re:be;if(!A.frustumCulled||A.intersectsFrustum(je)){me&&Ue.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ce);const We=Le.update(A),ie=A.material;ie.visible&&T.push(A,We,ie,ye,Ue.z,null,te)}}else if(A.isMesh||A.isLine||A.isPoints){const je=te.isArrayCamera?Re:be;if(!A.frustumCulled||A.intersectsFrustum(je)){const We=Le.update(A),ie=A.material;if(me&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ue.copy(A.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),Ue.copy(We.boundingSphere.center)),Ue.applyMatrix4(A.matrixWorld).applyMatrix4(Ce)),Array.isArray(ie)){const pe=We.groups;for(let De=0,Xe=pe.length;De<Xe;De++){const Fe=pe[De],Je=ie[Fe.materialIndex];Je&&Je.visible&&T.push(A,We,Je,ye,Ue.z,Fe,te)}}else ie.visible&&T.push(A,We,ie,ye,Ue.z,null,te)}}}const Ve=A.children;for(let je=0,We=Ve.length;je<We;je++)dt(Ve[je],te,ye,me)}function mn(A,te,ye,me){const{opaque:_e,transmissive:Ve,transparent:je}=A;S.setupLightsView(ye),oe===!0&&W.setGlobalState(b.clippingPlanes,ye),me&&Ie.viewport(ue.copy(me)),_e.length>0&&rt(_e,te,ye),Ve.length>0&&rt(Ve,te,ye),je.length>0&&rt(je,te,ye),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function wn(A,te,ye,me){if((ye.isScene===!0?ye.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[me.id]===void 0){const Fe=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[me.id]=new On(1,1,{generateMipmaps:!0,type:Fe?Zn:Sn,minFilter:ws,samples:Math.max(4,Ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}const Ve=S.state.transmissionRenderTarget[me.id],je=me.viewport||ue;Ve.setSize(je.z*b.transmissionResolutionScale,je.w*b.transmissionResolutionScale);const We=b.getRenderTarget(),ie=b.getActiveCubeFace(),pe=b.getActiveMipmapLevel();b.setRenderTarget(Ve),b.getClearColor(ee),ce=b.getClearAlpha(),ce<1&&b.setClearColor(16777215,.5),b.clear(),ae&&Se.render(ye);const De=b.toneMapping;b.toneMapping=fi;const Xe=me.viewport;if(me.viewport!==void 0&&(me.viewport=void 0),S.setupLightsView(me),oe===!0&&W.setGlobalState(b.clippingPlanes,me),rt(A,ye,me),Qe.updateMultisampleRenderTarget(Ve),Qe.updateRenderTargetMipmap(Ve),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Je=0,ut=te.length;Je<ut;Je++){const mt=te[Je],{object:_t,geometry:Ht,material:$e,group:zt}=mt;if($e.side===In&&_t.layers.test(me.layers)){const wt=$e.side;$e.side=dn,$e.needsUpdate=!0,Pi(_t,ye,me,Ht,$e,zt),$e.side=wt,$e.needsUpdate=!0,Fe=!0}}Fe===!0&&(Qe.updateMultisampleRenderTarget(Ve),Qe.updateRenderTargetMipmap(Ve))}b.setRenderTarget(We,ie,pe),b.setClearColor(ee,ce),Xe!==void 0&&(me.viewport=Xe),b.toneMapping=De}function rt(A,te,ye){const me=te.isScene===!0?te.overrideMaterial:null;for(let _e=0,Ve=A.length;_e<Ve;_e++){const je=A[_e],{object:We,geometry:ie,group:pe}=je;let De=je.material;De.allowOverride===!0&&me!==null&&(De=me),We.layers.test(ye.layers)&&Pi(We,te,ye,ie,De,pe)}}function Pi(A,te,ye,me,_e,Ve){U!==null&&_e.isNodeMaterial&&U.setObject(A,_e),A.onBeforeRender(b,te,ye,me,_e,Ve),A.modelViewMatrix.multiplyMatrices(ye.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),_e.onBeforeRender(b,te,ye,me,A,Ve),_e.transparent===!0&&_e.side===In&&_e.forceSinglePass===!1?(_e.side=dn,_e.needsUpdate=!0,b.renderBufferDirect(ye,te,me,_e,A,Ve),_e.side=Gi,_e.needsUpdate=!0,b.renderBufferDirect(ye,te,me,_e,A,Ve),_e.side=In):b.renderBufferDirect(ye,te,me,_e,A,Ve),A.onAfterRender(b,te,ye,me,_e,Ve)}function gi(A){let te=0;for(const ye of A)ye.texture!==null&&te++;return te}function $n(A,te,ye){te.isScene!==!0&&(te=Te);const me=He.get(A),_e=S.state.lights,Ve=S.state.shadowsArray,je=_e.state.version,We=j.getParameters(A,_e.state,Ve,te,ye,S.state.lightProbeGridArray),ie=j.getProgramCacheKey(We);let pe=me.programs;me.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?te.environment:null,me.fog=te.fog;const De=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;me.envMap=F.get(A.envMap||me.environment,De),me.envMapRotation=me.environment!==null&&A.envMap===null?te.environmentRotation:A.envMapRotation,pe===void 0&&(A.addEventListener("dispose",et),pe=new Map,me.programs=pe,me.programVariants=new Map);let Xe=pe.get(ie);if(Xe!==void 0){if(me.currentProgram===Xe&&me.lightsStateVersion===je)return Ki(A,We),Xe}else We.uniforms=j.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,ye,We),A.onBeforeCompile(We,b),Xe=j.acquireProgram(We,ie),pe.set(ie,Xe),me.uniforms=We.uniforms;const Fe=me.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=W.uniform),Ki(A,We),me.needsLights=Li(A),me.lightsStateVersion=je,me.needsLights&&(Fe.ambientLightColor.value=_e.state.ambient,Fe.sunLights.value=_e.state.sun,Fe.sunLightShadows.value=_e.state.sunShadow,Fe.directionalLights.value=_e.state.directional,Fe.directionalLightShadows.value=_e.state.directionalShadow,Fe.spotLights.value=_e.state.spot,Fe.spotLightShadows.value=_e.state.spotShadow,Fe.rectAreaLights.value=_e.state.rectArea,Fe.ltc_1.value=_e.state.rectAreaLTC1,Fe.ltc_2.value=_e.state.rectAreaLTC2,Fe.pointLights.value=_e.state.point,Fe.pointLightShadows.value=_e.state.pointShadow,Fe.hemisphereLights.value=_e.state.hemi,Fe.sunShadowMatrix.value=_e.state.sunShadowMatrix,Fe.sunShadowCascade.value=_e.state.sunShadowCascade,Fe.directionalShadowMatrix.value=_e.state.directionalShadowMatrix,Fe.spotLightMatrix.value=_e.state.spotLightMatrix,Fe.spotLightMap.value=_e.state.spotLightMap,Fe.pointShadowMatrix.value=_e.state.pointShadowMatrix),me.numLightProbeGrids=gi(S.state.lightProbeGridArray),me.currentProgram=Xe,me.uniformsList=null,Xe}function ln(A,te,ye,me,_e){const Ve=He.get(A),je=Ve.currentProgram.id+","+me+","+_e;let We=Ve.programVariants.get(je);return We===void 0?(We=$n(A,te,ye),Ve.programVariants.set(je,We)):(Ve.currentProgram=We,Ve.uniformsList=null,Ve.outputColorSpace=me,Ve.toneMapping=_e),We}function Qn(A){if(A.uniformsList===null){const te=A.currentProgram.getUniforms();A.uniformsList=uo.seqWithValue(te.seq,A.uniforms)}return A.uniformsList}function Ki(A,te){const ye=He.get(A);ye.outputColorSpace=te.outputColorSpace,ye.batching=te.batching,ye.batchingColor=te.batchingColor,ye.instancing=te.instancing,ye.instancingColor=te.instancingColor,ye.instancingMorph=te.instancingMorph,ye.skinning=te.skinning,ye.morphTargets=te.morphTargets,ye.morphNormals=te.morphNormals,ye.morphColors=te.morphColors,ye.morphTargetsCount=te.morphTargetsCount,ye.numClippingPlanes=te.numClippingPlanes,ye.numIntersection=te.numClipIntersection,ye.vertexAlphas=te.vertexAlphas,ye.vertexTangents=te.vertexTangents,ye.toneMapping=te.toneMapping}function xi(A,te,ye,me,_e){te.isScene!==!0&&(te=Te),Qe.resetTextureUnits();const Ve=te.fog,je=me.isMeshStandardMaterial||me.isMeshLambertMaterial||me.isMeshPhongMaterial?te.environment:null,We=X===null?b.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:yt.workingColorSpace,ie=me.isMeshStandardMaterial||me.isMeshLambertMaterial&&!me.envMap||me.isMeshPhongMaterial&&!me.envMap,pe=F.get(me.envMap||je,ie),De=me.vertexColors===!0&&!!ye.attributes.color&&ye.attributes.color.itemSize===4,Xe=!!ye.attributes.tangent&&(!!me.normalMap||me.anisotropy>0),Fe=!!ye.morphAttributes.position,Je=!!ye.morphAttributes.normal,ut=!!ye.morphAttributes.color;let mt=fi;me.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(mt=b.toneMapping);const _t=ye.morphAttributes.position||ye.morphAttributes.normal||ye.morphAttributes.color,Ht=_t!==void 0?_t.length:0,$e=He.get(me),zt=S.state.lights;if(oe===!0&&(Oe===!0||A!==Z)){const Ut=A===Z&&me.id===P;W.setState(me,A,Ut)}let wt=!1,it=!1;me.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==zt.state.version||_e.isBatchedMesh&&$e.batching===!1||!_e.isBatchedMesh&&$e.batching===!0||_e.isBatchedMesh&&$e.batchingColor===!0&&_e._colorsTexture===null||_e.isBatchedMesh&&$e.batchingColor===!1&&_e._colorsTexture!==null||_e.isInstancedMesh&&$e.instancing===!1||!_e.isInstancedMesh&&$e.instancing===!0||_e.isSkinnedMesh&&$e.skinning===!1||!_e.isSkinnedMesh&&$e.skinning===!0||_e.isInstancedMesh&&$e.instancingColor===!0&&_e.instanceColor===null||_e.isInstancedMesh&&$e.instancingColor===!1&&_e.instanceColor!==null||_e.isInstancedMesh&&$e.instancingMorph===!0&&_e.morphTexture===null||_e.isInstancedMesh&&$e.instancingMorph===!1&&_e.morphTexture!==null||$e.envMap!==pe||me.fog===!0&&$e.fog!==Ve||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==W.numPlanes||$e.numIntersection!==W.numIntersection)||$e.vertexAlphas!==De||$e.vertexTangents!==Xe||$e.morphTargets!==Fe||$e.morphNormals!==Je||$e.morphColors!==ut||$e.morphTargetsCount!==Ht||$e.numLightProbeGrids!==gi(S.state.lightProbeGridArray)?wt=!0:($e.outputColorSpace!==We||$e.toneMapping!==mt)&&(it=!0):(wt=!0,$e.__version=me.version);let st=$e.currentProgram;(wt===!0||it===!0)&&(st=it===!0?ln(me,te,_e,We,mt):$n(me,te,_e),U&&me.isNodeMaterial&&U.onUpdateProgram(me,st,$e));let Ct=!1,Tt=!1,Bt=!1;const at=st.getUniforms(),kt=$e.uniforms;if(Ie.useProgram(st.program)&&(Ct=!0,Tt=!0,Bt=!0),me.id!==P&&(P=me.id,Tt=!0),Ct||Z!==A){Ie.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),at.setValue(B,"projectionMatrix",A.projectionMatrix),at.setValue(B,"viewMatrix",A.matrixWorldInverse);const Kt=at.map.cameraPosition;Kt!==void 0&&Kt.setValue(B,Pe.setFromMatrixPosition(A.matrixWorld)),Ke.logarithmicDepthBuffer&&at.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(me.isMeshPhongMaterial||me.isMeshToonMaterial||me.isMeshLambertMaterial||me.isMeshBasicMaterial||me.isMeshStandardMaterial||me.isShaderMaterial)&&at.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,Tt=!0,Bt=!0)}if($e.needsLights&&(zt.state.sunShadowMap.length>0&&at.setValue(B,"sunShadowMap",zt.state.sunShadowMap,Qe),zt.state.directionalShadowMap.length>0&&at.setValue(B,"directionalShadowMap",zt.state.directionalShadowMap,Qe),zt.state.spotShadowMap.length>0&&at.setValue(B,"spotShadowMap",zt.state.spotShadowMap,Qe),zt.state.pointShadowMap.length>0&&at.setValue(B,"pointShadowMap",zt.state.pointShadowMap,Qe)),_e.isSkinnedMesh){at.setOptional(B,_e,"bindMatrix"),at.setOptional(B,_e,"bindMatrixInverse");const Ut=_e.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),at.setValue(B,"boneTexture",Ut.boneTexture,Qe))}_e.isBatchedMesh&&(at.setOptional(B,_e,"batchingTexture"),at.setValue(B,"batchingTexture",_e._matricesTexture,Qe),at.setOptional(B,_e,"batchingIdTexture"),at.setValue(B,"batchingIdTexture",_e._indirectTexture,Qe),at.setOptional(B,_e,"batchingColorTexture"),_e._colorsTexture!==null&&at.setValue(B,"batchingColorTexture",_e._colorsTexture,Qe));const xn=ye.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&I.update(_e,ye,st),(Tt||$e.receiveShadow!==_e.receiveShadow)&&($e.receiveShadow=_e.receiveShadow,at.setValue(B,"receiveShadow",_e.receiveShadow)),(me.isMeshStandardMaterial||me.isMeshLambertMaterial||me.isMeshPhongMaterial)&&me.envMap===null&&te.environment!==null&&(kt.envMapIntensity.value=te.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=Yx()),Tt){if(at.setValue(B,"toneMappingExposure",b.toneMappingExposure),$e.needsLights&&Zi(kt,Bt),Ve&&me.fog===!0&&fe.refreshFogUniforms(kt,Ve),fe.refreshMaterialUniforms(kt,me,re,$,S.state.transmissionRenderTarget[A.id]),$e.needsLights&&$e.numLightProbeGrids>0){const Ut=y;let Kt=0;for(const zn of S.state.lightProbeGridArray)zn.texture!==null&&(Ut.textures[Kt]=zn.texture,Ut.min[Kt]=zn.boundingBox.min,Ut.max[Kt]=zn.boundingBox.max,Ut.resolution[Kt]=zn.resolution,Ut.intensity[Kt]=zn.intensity,Kt++);for(const zn in Ut)Ut[zn].length=Kt;kt.probesSH.value=Ut.textures,kt.probesMin.value=Ut.min,kt.probesMax.value=Ut.max,kt.probesResolution.value=Ut.resolution,kt.probesIntensity.value=Ut.intensity}uo.upload(B,Qn($e),kt,Qe)}if(me.isShaderMaterial&&me.uniformsNeedUpdate===!0&&(uo.upload(B,Qn($e),kt,Qe),me.uniformsNeedUpdate=!1),me.isSpriteMaterial&&at.setValue(B,"center",_e.center),at.setValue(B,"modelViewMatrix",_e.modelViewMatrix),at.setValue(B,"normalMatrix",_e.normalMatrix),at.setValue(B,"modelMatrix",_e.matrixWorld),me.uniformsGroups!==void 0){const Ut=me.uniformsGroups;for(let Kt=0,zn=Ut.length;Kt<zn;Kt++){const ec=Ut[Kt];we.update(ec,st),we.bind(ec,st)}}return st}function Zi(A,te){A.ambientLightColor.needsUpdate=te,A.sunLights.needsUpdate=te,A.sunLightShadows.needsUpdate=te,A.directionalLights.needsUpdate=te,A.directionalLightShadows.needsUpdate=te,A.pointLights.needsUpdate=te,A.pointLightShadows.needsUpdate=te,A.spotLights.needsUpdate=te,A.spotLightShadows.needsUpdate=te,A.rectAreaLights.needsUpdate=te,A.hemisphereLights.needsUpdate=te}function Li(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,te,ye){const me=He.get(A);me.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,me.__autoAllocateDepthBuffer===!1&&(me.__useRenderToTexture=!1),He.get(A.texture).__webglTexture=te,He.get(A.depthTexture).__webglTexture=me.__autoAllocateDepthBuffer?void 0:ye,me.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,te){const ye=He.get(A);ye.__webglFramebuffer=te,ye.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(A,te=0,ye=0){X=A,z=te,O=ye;let me=null,_e=!1,Ve=!1;if(A){const We=He.get(A);if(We.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(B.FRAMEBUFFER,We.__webglFramebuffer),ue.copy(A.viewport),ve.copy(A.scissor),Ee=A.scissorTest,Ie.viewport(ue),Ie.scissor(ve),Ie.setScissorTest(Ee),P=-1;return}else if(We.__webglFramebuffer===void 0)Qe.setupRenderTarget(A);else if(We.__hasExternalTextures)Qe.rebindTextures(A,He.get(A.texture).__webglTexture,He.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const De=A.depthTexture;if(We.__boundDepthTexture!==De){if(De!==null&&He.has(De)&&(A.width!==De.image.width||A.height!==De.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(A)}}const ie=A.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Ve=!0);const pe=He.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(pe[te])?me=pe[te][ye]:me=pe[te],_e=!0):A.samples>0&&Qe.useMultisampledRTT(A)===!1?me=He.get(A).__webglMultisampledFramebuffer:Array.isArray(pe)?me=pe[ye]:me=pe,ue.copy(A.viewport),ve.copy(A.scissor),Ee=A.scissorTest}else ue.copy(q).multiplyScalar(re).round(),ve.copy(J).multiplyScalar(re).round(),Ee=Me;if(ye!==0&&(me=C),Ie.bindFramebuffer(B.FRAMEBUFFER,me)&&Ie.drawBuffers(A,me),Ie.viewport(ue),Ie.scissor(ve),Ie.setScissorTest(Ee),_e){const We=He.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+te,We.__webglTexture,ye)}else if(Ve){const We=te;for(let ie=0;ie<A.textures.length;ie++){const pe=He.get(A.textures[ie]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ie,pe.__webglTexture,ye,We)}}else if(A!==null&&ye!==0){const We=He.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,We.__webglTexture,ye)}P=-1};function Di(A){const te=He.get(A);return(te.__readFormat!==A.format||te.__readType!==A.type)&&(te.__readFormat=A.format,te.__readType=A.type,te.__formatReadable=Ke.textureFormatReadable(A.format),te.__typeReadable=Ke.textureTypeReadable(A.type)),te}this.readRenderTargetPixels=function(A,te,ye,me,_e,Ve,je,We=0){if(!(A&&A.isWebGLRenderTarget)){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ie=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&je!==void 0&&(ie=ie[je]),Array.isArray(ie)&&(ie=ie[0]),ie){const pe=Ie.getBoundFramebuffer(B.READ_FRAMEBUFFER);Ie.bindFramebuffer(B.READ_FRAMEBUFFER,ie);try{const De=A.textures[We],Xe=De.format,Fe=De.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+We);const Je=Di(De);if(Je.__formatReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=A.width-me&&ye>=0&&ye<=A.height-_e&&B.readPixels(te,ye,me,_e,Q.convert(Xe),Q.convert(Fe),Ve)}finally{Ie.bindFramebuffer(B.READ_FRAMEBUFFER,pe)}}},this.readRenderTargetPixelsAsync=async function(A,te,ye,me,_e,Ve,je,We=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ie=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&je!==void 0&&(ie=ie[je]),Array.isArray(ie)&&(ie=ie[0]),ie)if(te>=0&&te<=A.width-me&&ye>=0&&ye<=A.height-_e){const pe=Ie.getBoundFramebuffer(B.READ_FRAMEBUFFER);Ie.bindFramebuffer(B.READ_FRAMEBUFFER,ie);const De=A.textures[We],Xe=De.format,Fe=De.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+We);const Je=Di(De);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.bufferData(B.PIXEL_PACK_BUFFER,Ve.byteLength,B.STREAM_READ),B.readPixels(te,ye,me,_e,Q.convert(Xe),Q.convert(Fe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Ie.bindFramebuffer(B.READ_FRAMEBUFFER,pe);const mt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Dh(B,mt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ve),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ut),B.deleteSync(mt),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,te=null,ye=0){const me=Math.pow(2,-ye),_e=Math.floor(A.image.width*me),Ve=Math.floor(A.image.height*me),je=te!==null?te.x:0,We=te!==null?te.y:0;Qe.setTexture2D(A,0),Ie.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,ye,0,0,je,We,_e,Ve),Ie.unbindTexture()},this.copyTextureToTexture=function(A,te,ye=null,me=null,_e=0,Ve=0){let je,We,ie,pe,De,Xe,Fe,Je,ut;const mt=A.isCompressedTexture?A.mipmaps[Ve]:A.image;if(ye!==null)je=ye.max.x-ye.min.x,We=ye.max.y-ye.min.y,ie=ye.isBox3?ye.max.z-ye.min.z:1,pe=ye.min.x,De=ye.min.y,Xe=ye.isBox3?ye.min.z:0;else{const at=Math.pow(2,-_e);je=Math.floor(A.width*at),We=Math.floor(A.height*at),A.isDataArrayTexture?ie=mt.depth:A.isData3DTexture?ie=Math.floor(mt.depth*at):ie=1,pe=0,De=0,Xe=0}me!==null?(Fe=me.x,Je=me.y,ut=me.z):(Fe=0,Je=0,ut=0);const _t=Q.convert(te.format),Ht=Q.convert(te.type);let $e;te.isData3DTexture?(Qe.setTexture3D(te,0),$e=B.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(Qe.setTexture2DArray(te,0),$e=B.TEXTURE_2D_ARRAY):(Qe.setTexture2D(te,0),$e=B.TEXTURE_2D),Ie.activeTexture(B.TEXTURE0),Ie.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,te.flipY),Ie.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),Ie.pixelStorei(B.UNPACK_ALIGNMENT,te.unpackAlignment);const zt=Ie.getParameter(B.UNPACK_ROW_LENGTH),wt=Ie.getParameter(B.UNPACK_IMAGE_HEIGHT),it=Ie.getParameter(B.UNPACK_SKIP_PIXELS),st=Ie.getParameter(B.UNPACK_SKIP_ROWS),Ct=Ie.getParameter(B.UNPACK_SKIP_IMAGES);Ie.pixelStorei(B.UNPACK_ROW_LENGTH,mt.width),Ie.pixelStorei(B.UNPACK_IMAGE_HEIGHT,mt.height),Ie.pixelStorei(B.UNPACK_SKIP_PIXELS,pe),Ie.pixelStorei(B.UNPACK_SKIP_ROWS,De),Ie.pixelStorei(B.UNPACK_SKIP_IMAGES,Xe);const Tt=A.isDataArrayTexture||A.isData3DTexture,Bt=te.isDataArrayTexture||te.isData3DTexture;if(A.isDepthTexture){const at=He.get(A),kt=He.get(te),xn=He.get(at.__renderTarget),Ut=He.get(kt.__renderTarget);Ie.bindFramebuffer(B.READ_FRAMEBUFFER,xn.__webglFramebuffer),Ie.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Kt=0;Kt<ie;Kt++)Tt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.get(A).__webglTexture,_e,Xe+Kt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.get(te).__webglTexture,Ve,ut+Kt)),B.blitFramebuffer(pe,De,pe+je,De+We,Fe,Je,Fe+je,Je+We,B.DEPTH_BUFFER_BIT,B.NEAREST);Ie.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(_e!==0||A.isRenderTargetTexture||He.has(A)){const at=He.get(A),kt=He.get(te);Ie.bindFramebuffer(B.READ_FRAMEBUFFER,H),Ie.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let xn=0;xn<ie;xn++)Tt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,at.__webglTexture,_e,Xe+xn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,at.__webglTexture,_e),Bt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.__webglTexture,Ve,ut+xn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,kt.__webglTexture,Ve),_e!==0?B.blitFramebuffer(pe,De,pe+je,De+We,Fe,Je,Fe+je,Je+We,B.COLOR_BUFFER_BIT,B.NEAREST):Bt?B.copyTexSubImage3D($e,Ve,Fe,Je,ut+xn,pe,De,je,We):B.copyTexSubImage2D($e,Ve,Fe,Je,pe,De,je,We);Ie.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Bt?A.isDataTexture||A.isData3DTexture?B.texSubImage3D($e,Ve,Fe,Je,ut,je,We,ie,_t,Ht,mt.data):te.isCompressedArrayTexture?B.compressedTexSubImage3D($e,Ve,Fe,Je,ut,mt.width,mt.height,ie,_t,mt.data):B.texSubImage3D($e,Ve,Fe,Je,ut,je,We,ie,_t,Ht,mt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ve,Fe,Je,je,We,_t,Ht,mt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ve,Fe,Je,mt.width,mt.height,_t,mt.data):B.texSubImage2D(B.TEXTURE_2D,Ve,Fe,Je,je,We,_t,Ht,mt);Ie.pixelStorei(B.UNPACK_ROW_LENGTH,zt),Ie.pixelStorei(B.UNPACK_IMAGE_HEIGHT,wt),Ie.pixelStorei(B.UNPACK_SKIP_PIXELS,it),Ie.pixelStorei(B.UNPACK_SKIP_ROWS,st),Ie.pixelStorei(B.UNPACK_SKIP_IMAGES,Ct),Ve===0&&te.generateMipmaps===!0&&te.mipmapsAutoUpdate===!0&&B.generateMipmap($e),Ie.unbindTexture()},this.initRenderTarget=function(A){He.get(A).__webglFramebuffer===void 0&&Qe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Qe.setTextureCube(A,0):A.isData3DTexture?Qe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Qe.setTexture2DArray(A,0):Qe.setTexture2D(A,0),Ie.unbindTexture()},this.resetState=function(){z=0,O=0,X=null,Ie.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}}function Zx(i,e,t){const n=new It;n.position.x=110,i.add(n),e(n,0,1.6,0,1.16,1.35,1,4203608,new Jn(1,1)),e(n,0,1.65,.94,.74,.46,.22,16763757,t,!0),e(n,0,1.65,1.1,.14,.39,.08,3806541,t);const s=new At(1.75,.04,5,40);for(const r of[-1,1]){e(n,0,1.65,0,1,.75,1,16752595,s,!0).rotation.z=r*.63;for(let o=0;o<5;o++)e(n,r*(1.1+.28*o),2.5-.22*o,-.2,.18,.91-.07*o,.23,o%2?16763499:12284671,t,!0).rotation.z=-r*(.28+o*.23)}return n}function Jx(i,e,t){const n=ri[e][4],s=new It;i.add(s);const r=new Lt({color:n,transparent:!0,depthWrite:!1,blending:bs}),o=new ft(new At(1,.035,5,40),r);s.add(o);const a=innerWidth<900?18:36,l=new Wi(new Mt(.11),r,a);l.frustumCulled=!1,s.add(l);const c=new jt,f=performance.now();return(u,g)=>{s.position.copy(g.position),s.position.y+=1.6;const d=Math.max(0,(u-f)/(t?400:1080));if(s.visible=d<1,!s.visible)return i.remove(s),l.dispose(),l.geometry.dispose(),o.geometry.dispose(),r.dispose(),!1;const p=t?.35:d;r.opacity=1-d*d,o.rotation.set(e%2?.85:.35,.4*Math.sin(p*6),p*3),o.scale.setScalar(.6+2.6*p);for(let x=0;x<a;x++){const m=x*2*Math.PI/a+p*(e%3+1),h=.4+(1-(1-p)**3)*(1.1+x%4*.45);c.position.set(h*Math.cos(m),h*Math.sin(m),.3+Math.sin(3*m+p*7)),(e===0||e===6)&&c.position.set((x/a-.5)*6,(x/a-.5)*5+Math.sin(x)*p,1+p),(e===1||e===5)&&c.position.set(2*Math.sin(m),2.3*Math.cos(m*2+p),1+Math.cos(m)),(e===2||e===3)&&c.position.set(Math.cos(m)*(2+p),Math.sin(m)*(2+p),1+.3*Math.cos(m*6)),e===4&&c.position.set(Math.sin(m)*1.7,(x/a+p)%1*5-2.5,1+Math.cos(m)),c.rotation.set(0,m,-Math.PI/2+m),c.scale.set(.42,1+e%4,.6),c.updateMatrix(),l.setMatrixAt(x,c.matrix)}l.instanceMatrix.needsUpdate=!0}}const ci={fish:["银鳞鱼","Silverscale",4,2],ore:["星矿","Star ore",5,3],wood:["星木","Wood",4,2],dew:["月露","Dew",3,1],dust:["星砂","Dust",6,3],stew:["月露鱼汤","Moon soup",0,8],grill:["星火烤鱼","Star roast",0,12],tank:["星海鱼缸","Star aquarium",0,17],clock:["潮汐钟","Tide clock",0,21],spring:["樱花灯","Bloom lantern"],summer:["珊瑚灯","Coral lantern"],fall:["枫叶灯","Maple lantern"],winter:["冰晶灯","Frost lantern"],coin:["月币","Coins"]},cl={stew:{fish:1,dew:1},grill:{fish:2,dust:1},tank:{fish:1,ore:2,wood:1},clock:{ore:3,wood:2,dust:1}},$x=[["winter","冰湖星祭","Frozen Lake Festival",{ore:3,stew:1}],["spring","花朝集会","Blossom Fair",{wood:2,fish:2}],["summer","潮汐夜市","Summer Tides",{fish:3,dew:1}],["fall","丰收晚宴","Harvest Feast",{grill:1,wood:2}]],Tn=i=>M(...ci[i]),Xi=(i,e)=>{var n;const t=["wood","dew","dust"].indexOf(e);return t>=0?i.bag[t]:((n=i.life)==null?void 0:n.stock[e])||0},fl=(i,e)=>Object.entries(e).every(([t,n])=>Xi(i,t)>=n);function Nt(i,e,t){if(["tank","clock","spring","summer","fall","winter"].includes(e)&&(t>0||Xi(i,e)>0)){const s=i.keepsakes??(i.keepsakes=[]);s.includes(e)||s.push(e)}const n=["wood","dew","dust"].indexOf(e);n>=0?i.bag[n]+=t:i.life.stock[e]=Xi(i,e)+t}function pi(i){const e=new Date(i),t=e.getMonth(),n=e.getFullYear(),s=Math.floor(Date.UTC(n,t,e.getDate())/864e5),r=$x[Math.floor((t+1)%12/3)];return{serial:s,season:r,festival:r[0]+(n+(t===11?1:0)),tasks:["fish","ore",["cook","sell","craft"][s%3]]}}function sn(i,e){const t=i.life??(i.life={stock:{coin:10},jobs:{},festivals:[],thanks:{},boost:0}),{serial:n}=pi(e);return(!t.day||t.day.serial!==n)&&(t.day={serial:n,progress:{},claimed:[],wishes:[]}),t}function Mu(i){return Array.from(i).reduce((e,t)=>e+t.codePointAt(0),0)}const Su=(i,e)=>["fish","ore","stew","grill"][(Mu(i)+e)%4],cr=(i,e)=>["fish","ore","wood"][(Mu(i)+e)%3];function Qx(i,e,t){var r;const n=sn(i,t),s=[];for(const o of e){const a=(r=n.jobs)[o]??(r[o]={since:t}),l=Math.max(0,Math.floor((t-a.since)/9e4));if(!l)continue;const c=cr(o,pi(a.since).serial),f=Math.min(l,6)*(1+Math.min(2,Math.floor((n.thanks[o]||0)/3)));Nt(i,c,f),s.push({who:o,id:c,n:f}),a.since+=l*9e4}return s}function jx(i,e,t,n=[],s=Date.now()){var d,p;const r=sn(i,s),o=r.day,{festival:a,season:l,tasks:c}=pi(s);let f={},u={},g=e;if(e==="catch"&&["fish","ore"].includes(t)){i.gathers=Math.min(2,(i.gathers||0)+1);const x=n.some(m=>cr(m,o.serial)===t);u[t]=1+Number(x)+ +(r.boost>0),r.boost&&r.boost--,g=t}else if(e==="make"&&Object.hasOwn(cl,t))f=cl[t],u[t]=1,g=["stew","grill"].includes(t)?"cook":"craft";else if(e==="eat"&&["stew","grill"].includes(t)){if(r.boost||!Xi(i,t))return;f[t]=1,r.boost=t==="stew"?3:5}else if(e==="buy"&&((d=ci[t])!=null&&d[2]))f.coin=ci[t][2],u[t]=1;else if(e==="sell"&&((p=ci[t])!=null&&p[3]))f[t]=1,u.coin=ci[t][3];else if(e==="wish"&&n.includes(t)){if(o.wishes.includes(t))return;f[Su(t,o.serial)]=1,u={coin:12,dust:1}}else if(e==="daily"&&c.includes(t)){if(o.claimed.includes(t)||!o.progress[t])return;u={coin:6,wood:1}}else if(e==="season"&&t===a){if(r.festivals.includes(a))return;f=l[3],u={[l[0]]:1,coin:15}}else return;if(fl(i,f)){e==="wish"&&(o.wishes.push(t),r.thanks[t]=(r.thanks[t]||0)+1),e==="daily"&&o.claimed.push(t),e==="season"&&r.festivals.push(a),o.progress[g]=(o.progress[g]||0)+1;for(const[x,m]of Object.entries(f))Nt(i,x,-m);for(const[x,m]of Object.entries(u))Nt(i,x,m);return u}}const ul=[["风羽","Wind feather","狮鹫说，第五座岛从海图上消失的那天，风里只剩半句歌。","The griffin heard half a song the day a fifth island vanished from the chart."],["潮珠","Tide pearl","水母从鲸歌里捞出后半句：有人替我们守着被遗忘的梦。","The medusa finds the missing verse in a whale song. Someone still guards our forgotten dreams."],["月种","Moon seed","古树根下埋着守梦人的信：我快忘了自己的名字。","A letter lies beneath the roots. “I guard your dreams, but my own name is fading.”"],["霜钥","Frost key","冰镜浮现一个名字：织夜。四枚信物能唤醒它，谁来接过它的长夜？","A name appears in the ice. Nightweaver. Four seals can wake it, but who will take its watch?"]];function vr(i){const e=i.voyage;return ul.map((t,n)=>{var s,r,o,a,l,c,f;return!!((r=(s=i.saga)==null?void 0:s.tokens)!=null&&r.includes(n)||(a=(o=i.album)==null?void 0:o.chapters)!=null&&a.includes(n)||(c=n?(l=e==null?void 0:e.islands)==null?void 0:l[n]:e==null?void 0:e.ruins)!=null&&c.won||!n&&((f=i.album)!=null&&f.lore)&&!i.album.chapters)})}function yu(i){var t,n;const e=vr(i).flatMap((s,r)=>s?[r]:[]);return!e.length||e.length===((n=(t=i.saga)==null?void 0:t.tokens)==null?void 0:n.length)?!1:((i.saga??(i.saga={})).tokens=e,!0)}const e_=[["长夜的灯","Lamp of night","你接过灯，织夜第一次入睡。天亮时，窗边多了一封它写给你的梦。","You take the lamp. Nightweaver sleeps for the first time and leaves a dream on your sill."],["流星归海","Starfall","你打开星门，旧梦化作流星。织夜跟着最后一颗星，走进了你的家园。","You open the gate. Dreams fall like stars. Nightweaver follows the last one to your home."],["轮值星河","Shared watch","伙伴把灯分成四盏。四岛从此轮流守夜，你和织夜终于能一起做梦。","Your companions split the lamp in four. The islands take turns keeping watch. You and Nightweaver dream together."],["第五个黎明","The fifth dawn","伙伴唤出织夜的名字。梦群循声归来，在你们脚下织出永不消失的第五岛。","Your friends call Nightweaver by name. Returning dreams weave a fifth island that will never fade."]];function t_(i,e,t){var o;if(!((o=i.saga)!=null&&o.victory)||!vr(i).every(Boolean)||![0,1].includes(e))return!1;const n=i.saga,s=e+(t>=5?2:0);n.last=s;const r=n.endings??(n.endings=[]);if(r.includes(s)||(sn(i,Date.now()),Nt(i,"dust",10),r.push(s)),!n.reward){const a=i.visitors??(i.visitors=[]);a.includes("织夜")||a.push("织夜"),Nt(i,"coin",300),n.reward=!0}return!0}const Kl=[["霜晶湾","Frost Bay","霜铃兔","Frost Hare","霜羽","Frost plume",10481663,4678030,"❄"],["樱雾岛","Bloom Isle","樱羽雀","Bloom Finch","花羽","Bloom plume",16755928,5600377,"✿"],["珊瑚礁","Coral Reef","潮汐鲸","Tide Whale","海羽","Tide plume",5832676,2124160,"≈"],["琥珀林","Amber Grove","枫灯狐","Maple Fox","枫羽","Maple plume",16759396,8409690,"❖"]];function Ls(i=Date.now()){const{serial:e}=pi(i),t=Math.floor((e+3)/7),n=t*7-3,s=Math.floor((new Date(n*864e5).getUTCMonth()+1)%12/3);let r=t;function o(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}function a(g){for(let d=g.length-1;d>0;d--){const p=Math.floor(o()*(d+1));[g[d],g[p]]=[g[p],g[d]]}return g}const l=a([0,1,2,3]),c=a([0,1,2,3]),f=a([0,1,2,3]).concat(t%4),u=new Date((n+7)*864e5);return{week:t,season:s,order:l,layout:c,echo:f,pattern:t%4,end:u.getUTCMonth()+1+"/"+u.getUTCDate(),angle:(o()-.5)*.55}}const Do=(i,e)=>{var t;return((t=i.voyage)==null?void 0:t.week)===e?i.voyage:{week:e,lit:0,petals:[],chest:!1,echo:0}};function n_(i,e,t,n=Date.now()){var o,a;const s=Ls(n);if(e!==s.week||((o=i.voyage)==null?void 0:o.week)>e)return!1;const r=Do(i,e);if(t==="chest"){if(r.chest||r.lit!==4)return!1;r.chest=!0;const l=i.beacons??(i.beacons=[]);l.includes(s.season)||l.push(s.season),sn(i,n),Nt(i,"beacon"+s.season,1),Nt(i,"coin",20)}else if(Number.isInteger(t)&&t>=4&&t<=6){if(r.petals.includes(t))return!1;if(r.petals.push(t),r.petals.length===3){const l=i.visitors??(i.visitors=[]),c=Kl[s.season][2];l.includes(c)||l.push(c),sn(i,n),Nt(i,"dust",3)}}else if(Number.isInteger(t)&&t>=0&&t<4)if(r.chest){if(r.echo>=5)return!1;if(r.echo=s.echo[r.echo]===t?r.echo+1:0,r.echo===5){const l=(a=i.album??(i.album={})).plumes??(a.plumes=[]);l.includes(s.season)||l.push(s.season),sn(i,n),Nt(i,"coin",35)}}else{if(r.lit===4)return!1;r.lit=s.order[r.lit]===t?r.lit+1:0}else return!1;return i.voyage=r,!0}const tn=6,_s=32,i_=[3,7,14,12],wi=i=>/鹿|鲸|狗/.test(i)?"ward":/狐|猫(?!头鹰)/.test(i)?"track":/鸟|雀|猫头鹰/.test(i)?"insight":"swift";function To(i){let e=i*1987;const t=d=>(e=Math.imul(e,1664525)+1013904223>>>0,Math.floor(e/4294967296*d)),n=Array.from({length:tn*tn},()=>[]),s=[_s],r=new Set(s);for(;s.length;){const d=s.at(-1),p=[d-1,d+1,d-tn,d+tn].filter(m=>m>=0&&m<tn*tn&&!r.has(m)&&(Math.abs(d-m)===tn||Math.floor(d/tn)===Math.floor(m/tn)));if(!p.length){s.pop();continue}const x=p[t(p.length)];n[d].push(x),n[x].push(d),r.add(x),s.push(x)}function o(d,p){const x=[d],m=new Map([[d,null]]);for(const v of x)for(const w of n[v])m.has(w)||(m.set(w,v),x.push(w));const h=[];for(let v=p;v!=null&&v!==d;v=m.get(v))h.unshift(v);return h}const a=n.map((d,p)=>p).sort((d,p)=>o(_s,d).length-o(_s,p).length),l=a.at(-1),c=[a[9+t(5)],a[21+t(6)]],f=a.filter(d=>d!==l&&d!==_s&&!c.includes(d)&&n[d].length===1).at(-1)??a[18],u=c.map(()=>1+t(13)),g=[t(3),t(3),t(3),t(3)];return{links:n,guardian:l,locks:c,secret:f,path:o,lamps:u,strikes:g}}function hl(i,e,t=0){var s;const n=Do(i,e);return(t?(s=n.islands)==null?void 0:s[t]:n.ruins)||{lit:[],chest:!1,won:!1}}function s_(i,e,t,n=Date.now(),s=0){var a;if(!Number.isInteger(s)||s<0||s>4||s===4&&!vr(i).every(Boolean)||Ls(n).week!==e||((a=i.voyage)==null?void 0:a.week)>e)return!1;const r=Do(i,e),o=hl(i,e,s);if(t===0||t===1){if(o.lit.includes(t))return!1;o.lit.push(t)}else if(t==="chest"){if(o.chest)return!1;o.chest=!0,sn(i,n),Nt(i,"relic",1),Nt(i,"dust",5)}else if(t==="won"){if(o.won||o.lit.length!==2)return!1;o.won=!0,sn(i,n),Nt(i,"coin",60),(i.album??(i.album={})).aegis=!0}else return!1;return o.chest&&o.won&&bu(i,s,n),s?(r.islands??(r.islands={}))[s]=o:r.ruins=o,i.voyage=r,yu(i),s===4&&o.won&&(i.saga.victory=!0),!0}function bu(i,e,t){const n=i.album??(i.album={});n.lore=!0;const s=n.chapters??(n.chapters=[]);return s.includes(e)?!1:(s.push(e),sn(i,t),Nt(i,"totem"+e,1),!0)}function r_(i){var e;return!((e=i.album)!=null&&e.lore)||i.album.chapters?!1:bu(i,0,Date.now())}const pa=[["普通","Common"],["稀有","Rare"],["史诗","Epic"],["传说","Legendary"]],wu=[["星刃","Blade"],["斗篷","Cloak"],["神器","Artifact"]],o_=[["每层护盾","Shield / floor"],["每战预知","Reveals / fight"],["击敌星屑","Shards / mob"],["通关月币","Coins / clear"]],fr=[["晨曦","Dawn","两件 · 护盾 +1，守护伙伴或星盾再 +1","Pair · +1 shield, +1 with Ward or defender"],["夜幕","Dusk","两件 · 首领少一轮，织夜或破阵再少一轮","Pair · −1 boss round, −1 more with Nightweaver or Breach"],["流星","Comet","两件 · 击敌获得 1 星屑，寻宝伙伴或炼金再得 2","Pair · +1 shard per mob, +2 with Scout or Alchemy"]],ho=[["吞日之牙","Solar fang","首领少一轮","−1 boss round"],["虚空纺锤","Void spindle","每战预知 +1","+1 reveal per fight"],["万镜之心","Mirror heart","每层护盾 +1","+1 shield per floor"],["霜铃","Frost bell","每层护盾 +1","+1 shield per floor"],["花神冠","Bloom crown","击败精英回复 1 心","Heal 1 per elite"],["潮汐螺","Tide shell","每战预知 +1","+1 reveal per fight"],["枫火灯","Maple lamp","首领少一轮","−1 boss round"],["星渊之眼","Abyss eye","每战预知 +1","Sight +1 per fight"]],Eu=["winter","spring","summer","fall"],Tu=i=>(i.roll+i.q+i.lv)*(i.stat===3?5:1),Zl=()=>({rev:0,seq:0,items:[],seen:[],worn:[],ore:0});function tr(i,e,t=-1){const n=i.armory??(i.armory=Zl());let s=(e.seed^Math.imul(e.floor,2654435761)^Math.imul(t+2,2246822519))>>>0;function r(c){return s=Math.imul(s,1664525)+1013904223>>>0,Math.floor(s/4294967296*c)}const o=r(100),a={id:++n.seq,slot:t>=0?2:r(2),set:r(3),stat:r(4),roll:1+r(2),q:t>=3?3:t>=0?2+ +(o<40):o<5?3:o<25?2:o<65?1:0,lv:0,relic:t};t>=0&&!n.seen.includes(t)&&n.seen.push(t);const l=r(3);return(n.gems??(n.gems=[0,0,0]))[l]++,(e.stones??(e.stones=[])).push(l),a.slot!==2&&a.q<Math.min(2,n.auto||0)?(n.ore+=a.q+1,e.recycled=(e.recycled||0)+1):(n.items.unshift(a),(e.loot??(e.loot=[])).push(a.id)),n.ore+=t>=0?5:2,n.rev++,a}function Au(i,e){return i.items.filter(t=>t.id!==e.id&&t.q===e.q&&t.slot!==2&&!t.lv&&!_l(i,t))}function a_(i,e,t,n,s){const r=i.armory;if(!r||r.rev!==e)return!1;const o=r.items.find(a=>a.id===t);if(!o)return!1;if(n==="wear")r.worn[o.slot]=r.worn[o.slot]===t?null:t;else if(n==="upgrade"){const a=2*(o.lv+1);if(o.lv>=3||r.ore<a)return!1;r.ore-=a,o.lv++}else if(n==="fuse"){if(o.q>=3||!Au(r,o).some(a=>a.id===s))return!1;r.items=r.items.filter(a=>a.id!==s),o.q++}else if(n==="salvage"){if(_l(r,o)||o.relic>=3||o.slot===2&&!r.items.some(a=>a.id!==t&&a.relic===o.relic))return!1;r.items=r.items.filter(a=>a.id!==t),r.ore+=o.q+1}else if(!Ju(r,o,n,s))return!1;return r.rev++,!0}function Ru(i){var s,r,o;const e=i.armory||Zl(),t=e.worn.map(a=>e.items.find(l=>l.id===a)).filter(Boolean),n=[0,0,0,0];for(const a of t)n[a.stat]+=Tu(a),a.gem!=null&&(n[a.gem]+=1+Number(a.gem===a.set&&t.some(l=>l!==a&&l.set===a.set)));return{bonus:n,power:((s=t.find(a=>a.awake))==null?void 0:s.relic)??-1,set:fr.findIndex((a,l)=>t.filter(c=>c.set===l).length>=2),relic:((r=t.find(a=>a.slot===2))==null?void 0:r.relic)??-1,trio:t.length===3&&t.every(a=>a.set===t[0].set),talent:((o=i.training)==null?void 0:o.levels.some(a=>a>0))||!1}}function Nn(i){const{bonus:e,set:t,relic:n,trio:s,talent:r}=i.gear||{bonus:[0,0,0,0],set:-1,relic:-1},o=i.party.map(wi);return{shield:e[0]+Number([2,3].includes(n))+(t===0?1+Number(o.includes("ward")||i.skills[0]>0):0)+Number(s&&r),reveal:e[1]+Number([1,5,7].includes(n)),shards:e[2]+(t===2?1+2*Number(o.includes("track")||i.skills[5]>0):0),coins:e[3],heal:+(n===4),cut:Number([0,6].includes(n))+(t===1?1+Number(i.party.includes("织夜")||i.skills[3]>0):0)}}function l_(i){var t;if(!i.run||!i.training||i.training.clears<10)return!1;const e=Eu.findIndex(n=>{var s;return(s=i.training.season)==null?void 0:s.startsWith(n)});return e<0||(t=i.armory)!=null&&t.seen.includes(e+3)?!1:(tr(i,i.run,e+3),!0)}function yi(i){return M(...fr[i.set])+" · "+M(...ho[i.relic]||wu[i.slot])+" +"+i.lv}const Zs=i=>M(...o_[i.stat])+" +"+Tu(i),c_=["#d8efff","#79e3ff","#e6a7ff","#ffcc72"];function f_({archive:i,title:e,hint:t,button:n,go:s,state:r}){var d;const o=i.armory||Zl();function a(p="list"){r.view=p,s("armory")}const l=o.items.find(p=>p.id===r.id);function c(p,x){const m=Qt(h=>a_(h,o.rev,l.id,p,x));if(!m){t.textContent=M("存档已变化，请重新进入。","Save changed. Reopen your armory.");return}i.armory=m.armory,a(p==="roll"?"tune":p==="salvage"?"list":"detail")}function f(p,x){const m=Math.max(1,Math.ceil(p.length/4));r.page=Math.min(r.page,m-1);for(const h of p.slice(r.page*4,r.page*4+4)){const v=n("gear"+h.id,(o.worn.includes(h.id)?"✓ ":"")+yi(h)+" · "+M(...pa[h.q]),()=>x(h));ma(v,h.relic>=0?h.relic:h.slot+8),v.className="gearRow",v.style.setProperty("--rarity",c_[h.q])}m>1&&(n("prev","‹ "+(r.page+1)+"/"+m,()=>{r.page=(r.page+m-1)%m,a(r.view)}),n("more",M("下页 ›","More ›"),()=>{r.page=(r.page+1)%m,a(r.view)}))}const u=M("三件同套 + 任一天赋，每层再加 1 盾。","Three matching pieces + any talent grant 1 extra shield per floor.");function g(p,x){const m=Qt(h=>Zu(h,o.rev,p,x));if(!m){t.textContent=M("存档已变化，请重新进入。","Save changed. Reopen.");return}i.armory=m.armory,r.note=p==="recall"?M("已换装，下一层生效。","Equipped for the next floor."):M("已保存","Saved"),a("builds")}if(r.view==="builds"){e.textContent=M("流派预设","Loadouts"),t.textContent=(r.note||M("保存当前三个装备槽，下一层生效。","Save all three slots. Changes apply next floor."))+`
`+M("自动分解仅处理新掉落的武器和斗篷，返还锻晶。","Auto-salvage converts only new blades and cloaks into crystals.");for(let p=0;p<3;p++){const x=(d=o.builds)==null?void 0:d[p],m=n("recall"+p,p+1+" · "+(x?x.map(h=>o.items.find(v=>v.id===h)).filter(Boolean).map(h=>M(...fr[h.set])).join(" / "):M("空位","Empty")),()=>g("recall",p));m.className="loadout",m.disabled=!x,m.setAttribute("aria-pressed",!!x&&JSON.stringify(x)===JSON.stringify(o.worn)),n("store"+p,M("保存","Save"),()=>{x?(r.target=p,a("overwrite")):g("store",p)}).disabled=!o.worn.some(Boolean),x&&n("forget"+p,"−",()=>g("forget",p)).setAttribute("aria-label",M("删除预设","Delete loadout"))}[M("关闭","Off"),M("普通","Common"),M("普通及稀有","Through rare")].forEach((p,x)=>n("auto"+x,p,()=>g("auto",x)).setAttribute("aria-pressed",(o.auto||0)===x)),n("pack",M("返回","Back"),()=>a())}else if(r.view==="overwrite")e.textContent=M("替换预设 ","Replace loadout ")+(r.target+1),t.textContent=M("仅替换预设，装备仍在库中。","All items remain in your armory."),n("cancel",M("取消","Cancel"),()=>a("builds")),n("replace",M("替换","Replace"),()=>g("store",r.target));else if(r.view==="tune"&&l)e.textContent=M("洗练 · ","Reforge · ")+yi(l),t.textContent=Zs(l)+(l.offer?" → "+Zs({...l,...l.offer}):M(" · 2 锻晶随机更换词条，可保留原属性，费用不退。"," · Spend 2 crystals for a new stat. Keeping the original does not refund the cost.")),l.offer?(n("accept",M("替换词条","Accept"),()=>c("accept")),n("keep",M("保留原词条","Keep original"),()=>c("keep"))):n("roll",M("洗练 2 ◆","Roll 2 ◆"),()=>c("roll")).disabled=o.ore<2,n("cancel",M("返回","Back"),()=>a("detail"));else if(r.view==="gem"&&l)e.textContent=M("宝石镶嵌","Socket a gem"),t.textContent=M("掉落装备时获得宝石，免费拆卸。激活两件套时，同套共鸣宝石效果翻倍。","Each drop grants a gem. Remove free. Matching gems double on an active pair.")+`
✦ `+M(...Uo[l.set]),Uo.forEach((p,x)=>{var m,h;return n("gem"+x,(x===l.set?"✦ ":"")+M(...p)+" ×"+(((m=o.gems)==null?void 0:m[x])||0),()=>c("socket",x)).disabled=l.gem!=null||!((h=o.gems)!=null&&h[x])}),l.gem!=null&&n("unsocket",M("拆卸","Remove gem"),()=>c("removeGem")),n("cancel",M("返回","Back"),()=>a("detail"));else if(r.view==="awake"&&l)e.textContent=M(...ri[l.relic]),t.textContent=M(...ri[l.relic].slice(2))+" · "+M("强化至 +1，花费 5 锻晶觉醒。穿戴后每战主动释放一次。","Enhance to +1 and spend 5 crystals. Cast once per fight while equipped."),n("awaken",M("觉醒 5 ◆","Awaken 5 ◆"),()=>c("awaken")).disabled=l.lv<1||o.ore<5,n("cancel",M("返回","Back"),()=>a("detail"));else if(r.view==="book"){e.textContent=M("神器图鉴 ","Artifact atlas ")+o.seen.length+"/8";const p=r.index??0,[x,m,h,v]=ho[p];t.textContent=M(x,m)+" · "+M(h,v)+" · "+M(...ri[p])+" · "+(p===7?M("每五层进入隐室，击败蚀星兽","Defeat the Eclipse beast in the vault every fifth floor"):p<3?M("第 "+(p+1)*10+" 层起，每 30 层掉落","Every 30 floors from F"+(p+1)*10):M(["冬","春","夏","秋"][p-3]+"季累计通关 10 层","Clear 10 floors in "+["winter","spring","summer","fall"][p-3])),ho.forEach(([w,y],T)=>{const S=n("artifact"+T,(o.seen.includes(T)?"✦ ":"◇ ")+M(w,y),()=>{r.index=T,a("book")});ma(S,T),S.setAttribute("aria-pressed",T===p)}),n("pack",M("装备库","Armory"),()=>a())}else if(r.view==="fuse"&&l){e.textContent=M("合成 · 选择素材","Fuse · Choose material"),t.textContent=M("消耗一件同品质、未穿戴、未强化的武器或斗篷。保留主件属性并提升一档品质。","Consume one unworn, unenhanced non-artifact of equal rarity. Promote the base item one tier.");const p=Au(o,l);p.length||(t.textContent+=M(" 暂无可用素材。"," No eligible materials.")),f(p,x=>{r.other=x.id,a("confirm")}),n("cancel",M("取消","Cancel"),()=>a("detail"))}else if((r.view==="confirm"||r.view==="scrap")&&l){const p=r.view==="confirm",x=p?o.items.find(m=>m.id===r.other):l;e.textContent=p?yi(l)+" → "+M(...pa[l.q+1]):M("分解获得 ","Salvage for ")+(l.q+1)+" ◆",t.textContent=M("将永久消耗 ","Permanently consume ")+yi(x)+" · "+Zs(x)+" #"+x.id,n("cancel",M("取消","Cancel"),()=>a("detail")),n("confirm",M("确认消耗","Confirm"),()=>c(p?"fuse":"salvage",x.id))}else if(r.view==="detail"&&l){const p=o.worn.includes(l.id),x=2*(l.lv+1),m=o.items.find(h=>h.id===o.worn[l.slot]);e.textContent=yi(l)+" · "+M(...pa[l.q]),ma(e,l.relic>=0?l.relic:l.slot+8),t.textContent=Zs(l)+(l.relic>=0?" · "+M(...ho[l.relic].slice(2)):"")+`
`+M(...fr[l.set].slice(2))+`
`+u+(m&&!p?`
`+M("替换 ","Replace ")+yi(m)+" · "+Zs(m):"")+`
◆ `+o.ore+M(" 锻晶 · 下一层生效"," crystals · Applies next floor"),l.gem!=null&&(t.textContent+=" · "+M(...Uo[l.gem])),l.awake&&(t.textContent+=" · "+M(...ri[l.relic])+" "+M(...ri[l.relic].slice(2))),n("wear",p?M("卸下","Remove"):M("穿戴","Equip"),()=>c("wear")),n("upgrade",l.lv===3?"MAX":M("强化 ","Enhance ")+x+" ◆",()=>c("upgrade")).disabled=l.lv===3||x>o.ore,n("tune",M("洗练","Reforge"),()=>a("tune")),n("socket",M("宝石","Gems"),()=>a("gem")),l.slot===2&&!l.awake&&n("awake",M("神器觉醒","Awaken"),()=>a("awake")),l.q<3&&n("fuse",M("合成","Fuse"),()=>{r.page=0,a("fuse")}),!_l(o,l)&&(l.slot!==2||l.relic<3&&o.items.some(h=>h.id!==l.id&&h.relic===l.relic))&&n("scrap",M("分解","Salvage"),()=>a("scrap")),n("pack",M("装备库","Armory"),()=>{r.page=0,a()})}else{const p=Ru(i);e.textContent=M("装备库","Armory")+" · "+o.items.length+"　◆ "+o.ore,t.textContent=p.set>=0?M(...fr[p.set].slice(2))+(p.trio?" "+u:""):M("精英掉落装备与锻晶，每十层首领掉落神器。同套两件激活效果，下一层或新局生效。","Elites drop gear and crystals. Every tenth boss drops an artifact. Match two pieces. Changes apply next floor or run."),n("book",M("神器图鉴 ","Atlas ")+o.seen.length+"/8",()=>a("book")),n("builds",M("预设与分解","Loadouts & salvage"),()=>{r.note="",a("builds")}),[M("全部","All"),...wu.map(x=>M(...x))].forEach((x,m)=>n("slot"+m,x,()=>{r.slot=m,r.page=0,a()}).setAttribute("aria-pressed",r.slot===m)),f(o.items.filter(x=>!r.slot||r.slot===x.slot+1),x=>{r.id=x.id,a("detail")}),n("backGear",M("返回","Back"),()=>s(r.back))}}const u_=["M5 3Q24 3 8 22Q13 11 5 3ZM4 7L19 4M15 12L18 14","M6 4L18 20M18 4L6 20M4 4H20M4 20H20M5 12L12 6L19 12L12 18Z","M12 21L3 10L6 4L12 7L18 4L21 10ZM3 10H21M12 7V21","M3 18Q6 15 6 10A6 6 0 0 1 18 10Q18 15 21 18ZM10 21H14M12 2V6M9 11H15M12 8V14","M3 7L8 12L12 4L16 12L21 7L18 19H6ZM6 16H18M12 11V14","M5 18Q-1 3 13 3C24 3 24 17 14 17C5 17 7 7 13 8C18 9 15 14 12 12M5 18L16 21L14 17","M5 7H19L17 18H7ZM12 2L5 7M12 2L19 7M12 18V22M12 10L14 13L12 15L10 13Z","M2 12Q12 0 22 12Q12 24 2 12ZM12 8L15 12L12 16L9 12Z","M3 21L8 16M5 12L12 19M7 14L17 4L21 3L20 8L10 17Z","M8 4Q12 1 16 4L15 8L21 20Q12 17 3 20L9 8ZM9 8H15M12 8L10 15"];function ma(i,e){const t="http://www.w3.org/2000/svg",n=document.createElementNS(t,"svg"),s=document.createElementNS(t,"path");n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("aria-hidden","true"),s.setAttribute("d",u_[e]),n.append(s),i.prepend(n)}const dl={winter:["雪夜星环","Snow halo"],spring:["花雨星环","Petal halo"],summer:["潮光星环","Surf halo"],fall:["焰枫星环","Maple halo"]},h_=[["吞日龙","Sun eater"],["虚空织者","Void weaver"],["万镜女王","Mirror queen"]],d_=[["星井倒映出两个月亮。带走哪一枚？","Two moons in a well. Which will you take?",["满月 · 生命 +2","Full · +2 HP"],["弯月 · 星屑 +4","Crescent · +4 shards"]],["流浪铁匠愿意替你重铸一件装备。","A wandering smith offers a new tool.",["锻盾 · 护盾 +2","Shield · +2 blocks"],["铸钥 · 星钥 +1","Key · +1 skip"]],["迷路的星鲸背上藏着两份礼物。","A lost whale carries two gifts.",["鲸歌 · 洞察 +1","Song · +1 Sight"],["星贝 · 星屑 +5","Shell · +5 shards"]]],Cu=[["心露 +2","Heal 2",3],["护盾 +2","Block 2",4],["星钥 +1","Key +1",5],["洞察 +1","Sight +1",6]],Pu=[["初始生命","Starting HP"],["每层护盾","Floor shield"],["初始星屑","Starting shards"]];function p_(i,e){const t=i.training;return!t||!Pu[e]||t.levels[e]>=3||t.points<=t.levels[e]?!1:(t.points-=t.levels[e]+1,t.levels[e]++,!0)}function Ds(i){const e=i.party.map(wi),t=n=>e.includes(n);return[t("ward")&&i.skills[0]>0,t("track")&&i.skills[5]>0,t("swift")&&i.skills[3]>0,t("insight")&&i.skills[2]>0,i.party.includes("织夜")&&t("ward")]}const m_=[["反震 · 击败精英回复 1 心","Rebound · Heal 1 on elite wins"],["寻金 · 击败梦魇多得 2 星屑","Prospect · +2 shards per mob"],["突袭 · 梦魇少一轮","Ambush · One less mob round"],["明镜 · 预知翻倍","Mirror · Double Sight"],["双星 · 每层多一盾","Twin stars · +1 shield per floor"]];function Ai(i){const e=Math.imul(i.seed,2654435761)+Math.imul(i.floor,2246822519)>>>0;return{event:e%3,elite:i.floor%2===0?(e>>>5)%2:-1,legend:i.floor%10===0?(Math.floor(i.floor/10)-1)%3:-1,sale:(e>>>9)%4}}function g_(i,e){const{event:t,sale:n}=Ai(i);if(e==="gift0"||e==="gift1"){if(i.gift)return!1;i.gift=e;const s=e==="gift1";t===0&&(s?i.shards+=4:i.hp+=2),t===1&&(s?i.skills[4]++:i.shield+=2),t===2&&(s?i.shards+=5:i.skills[2]++)}else if(/^buy[0-3]$/.test(e)){const s=Number(e.at(-1)),r=Cu[s][2]-+(s===n);if(i.shards<r||i.bought.includes(s))return!1;i.bought.push(s),i.shards-=r,s===0&&(i.hp+=2),s===1&&(i.shield+=2),s===2&&i.skills[4]++,s===3&&i.skills[2]++}else if(e==="vault"){if(!i.chest||i.vault)return!1;i.vault=!0,i.shards+=4,i.shield++}else return!1;return!0}function x_(i,e,t){var a;const{season:n,festival:s}=pi(t),r=i.training??(i.training={points:0,levels:[0,0,0]}),o=Ai(e).legend>=0;if(r.points+=o?3:1,o&&(Nt(i,"relic",1),Nt(i,"coin",120)),r.season!==s&&(r.season=s,r.clears=0),r.clears++,r.clears===10){const l=(a=i.album??(i.album={})).mantles??(a.mantles=[]);l.includes(n[0])||l.push(n[0]),e.prize=n[0]}}const mf=[["星盾 · 每层多挡一次","Ward · Block one more hit per floor"],["复苏 · 恢复 3 心","Bloom · Heal 3 hearts"],["洞察 · 每战多预知一次","Sight · One more reveal per battle"],["破阵 · 守护者少一轮","Breach · One less boss round"],["星钥 · 跳过一道机关","Key · Skip one puzzle"],["炼金 · 每层多得 15 月币","Alchemy · 15 extra coins per floor"]],__=[["焰尾蝠","Ember bat"],["棘刺灵","Thorn wisp"],["冰晶蛾","Frost moth"],["潮汐眼","Tide eye"]];function pl(i){let e=i.seed+Math.imul(i.floor,2654435761)>>>0;function t(d){return e=Math.imul(e,1664525)+1013904223>>>0,Math.floor(e/4294967296*d)}const n=To(e),s=t(5),r=t(5),o=[t(4),t(4)],a=[t(5),t(5)];o[1]===o[0]&&(o[1]=(o[1]+1)%4);const l=[0,1,2,3,4,5].filter(d=>![0,3].includes(d)||i.skills[d]<4),c=Array.from({length:3},()=>l.splice(t(l.length),1)[0]),f=[...o,r].map((d,p)=>Array.from({length:p===2?Math.max(3,Math.min(16,4+Math.floor(i.floor/2))-Math.min(4,i.skills[3])-Nn(i).cut):Math.min(6,1+Math.ceil(i.floor/4))},(x,m)=>[t(3),(d+m+t(3))%3])),{elite:u,legend:g}=Ai(i);if(u>=0&&f[u].push([t(3),1],[t(3),2]),Ds(i)[2])for(const d of f.slice(0,2))d.pop();if(g>=0)for(let d=0;d<6;d++)f[2].push([t(3),(g+d)%3]);return i.floor%5===0&&f.push(Array.from({length:Math.max(6,Math.min(18,9+Math.floor(i.floor/5))-Nn(i).cut)},(d,p)=>[t(3),(p+t(3))%3])),{map:n,theme:s,boss:r,enemies:o,locks:a,draft:c,battles:f}}function Lu(i,e){i.gear=Ru(e),i.loot=[],i.stones=[],i.casts=[],i.eclipseWon=!1,i.recycled=0,Object.assign(i,{lit:[],defeated:[],won:!1,chest:!1,gift:null,bought:[],vault:!1,prize:null,picked:!1,shield:(i.armor||0)+Nn(i).shield+Number(Ds(i)[4])+Math.min(4,i.skills[0])+Number(i.party.some(t=>wi(t)==="ward"))})}function v_(i,e,t){var s,r,o,a;if(!((s=i.saga)!=null&&s.reward)||!e.length||e.length>2||new Set(e).size!==e.length||!e.every(l=>t.includes(l)))return!1;const n={seed:Math.floor(Math.random()*2**32),floor:1,hp:5+(((r=i.training)==null?void 0:r.levels[0])||0),armor:((o=i.training)==null?void 0:o.levels[1])||0,shards:3+2*(((a=i.training)==null?void 0:a.levels[2])||0),party:e,skills:[0,0,0,0,0,0],rev:0};return Lu(n,i),i.run=n,!0}function M_(i,e,t){const n=i.run;if(!n||n.seed!==e.seed||n.rev!==e.rev||!n.hp)return!1;if(n.bought??(n.bought=[]),n.shards??(n.shards=3),n.won){if(t!=="next")return!1;n.floor++,Lu(n,i)}else if(n.picked){if(/^cast[0-3]$/.test(t)){if(!$u(n,Number(t.at(-1))))return!1}else if(t==="eclipse"){if(!n.vault||n.eclipseWon||n.floor%5)return!1;n.eclipseWon=!0,tr(i,n,7)}else if(t==="hit")n.shield?n.shield--:n.hp--;else if(t==="chest"){if(n.chest)return!1;n.chest=!0,n.hp++,sn(i,Date.now()),Nt(i,"dust",5)}else if(t==="mob0"||t==="mob1"){const s=Number(t.at(-1));if(n.defeated.includes(s))return!1;n.defeated.push(s);const r=Ai(n).elite===s;r&&(tr(i,n),n.hp+=Nn(n).heal),n.shards+=Nn(n).shards+(r?5:2)+(Ds(n)[1]?2:0),r&&Ds(n)[0]&&n.hp++}else if([0,1,"skip0","skip1"].includes(t)){const s=Number(String(t).at(-1));if(!n.defeated.includes(s)||n.lit.includes(s))return!1;if(typeof t=="string"){if(!n.skills[4])return!1;n.skills[4]--}n.lit.push(s)}else if(t==="won"){if(n.lit.length!==2)return!1;n.won=!0,sn(i,Date.now()),x_(i,n,Date.now());const s=Ai(n).legend;s>=0&&tr(i,n,s),n.prize&&tr(i,n,3+Eu.indexOf(n.prize)),Nt(i,"coin",30+Nn(n).coins+15*n.skills[5]),Nt(i,"dust",5),n.floor%3===0&&Nt(i,"relic",1),i.depth=Math.max(i.depth||0,n.floor),i.depth>=3&&((i.album??(i.album={})).eclipse=!0),i.depth>=5&&(i.saga.ascended=!0)}else if(!g_(n,t))return!1}else{if(!pl(n).draft.includes(t))return!1;const s=Nn(n).shield;n.skills[t]++,n.shield+=Nn(n).shield-s,n.picked=!0,t===1&&(n.hp+=3),t===0&&n.shield++}return n.rev++,!0}function S_({title:i,hint:e,button:t,mode:n,archive:s,roster:r,selected:o,go:a,swap:l,save:c,r:f,plan:u}){var T;const g=s.run,d=()=>l(0,!1),p=()=>l(0,"endless"),x=M("最高通关 ","Best clear ")+(s.depth||0),{season:m,festival:h}=pi(Date.now()),v=s.training||{points:0,levels:[0,0,0]},w=v.season===h?v.clears:0,y=M(m[1],m[2])+" · "+Math.min(w,10)+"/10 "+M(...dl[m[0]]);if(n==="talents")i.textContent=M("永久天赋 · ","Talents · ")+v.points+M(" 点"," points"),e.textContent=M("新挑战生效。每级消耗 1 / 2 / 3 点。赛季累计通关 10 层得外观和限定神器。","Applies to new runs. Levels cost 1 / 2 / 3 points. Clear 10 floors this season for a look and artifact. ")+y,Pu.forEach(([S,_],E)=>t("train"+E,M(S,_)+" +"+v.levels[E]*(E===2?2:1)+" → "+(v.levels[E]===3?M("已满","MAX"):(E===2?2:1)*(v.levels[E]+1)),()=>{const L=Qt(b=>p_(b,E));L&&(s.training=L.training,a("talents"))}).disabled=v.levels[E]>=3||v.points<=v.levels[E]),t("tower",M("返回","Back"),()=>a("tower"));else if(n==="fortune"){const[S,_,...E]=d_[Ai(f).event];i.textContent=M("星途奇遇","Crossroads"),e.textContent=M(S,_),E.forEach((L,b)=>t("gift"+b,M(...L),()=>{c("gift"+b)&&a("")}))}else if(n==="vault")i.textContent=M("隐室 · 星砂宝库","Hidden vault"),e.textContent=f.vault?f.eclipseWon?M("已获得限定神器「星渊之眼」。","Abyss eye acquired."):M("宝库已开启。每五层可挑战蚀星兽。","Vault claimed. Eclipse beast appears every fifth floor."):M("星门背后藏着古老的防护符。","An ancient ward glows behind the gate."),f.vault||t("claimVault",M("领取 4 星屑和 1 盾","Take 4 shards + 1 shield"),()=>{c("vault")&&a("vault")}),t("shop",M("神秘商店","Mystery shop"),()=>a("shop"));else if(n==="shop")i.textContent=M("神秘商店 · 星屑 ","Mystery shop · Shards ")+(f.shards??3),e.textContent=M("每种商品每层限购一次。★ 本层特价","One of each per floor. ★ Floor deal"),Cu.forEach(([S,_,E],L)=>{var C;const b=L===Ai(f).sale,N=E-Number(b),U=(C=f.bought)==null?void 0:C.includes(L);t("buy"+L,(b?"★ ":"")+M(S,_)+" · "+(U?M("售罄","Sold"):N+" ✦"),()=>{c("buy"+L)&&a("shop")}).disabled=U||(f.shards??3)<N});else if(n==="tower")i.textContent=M("无尽梦境","Endless dreams")+" · "+x,e.textContent=M("两名伙伴同行。每层击退两只梦魇、解机关、挑战守护者。第三层解锁蚀月羽冠，第五层织夜进化。","Bring up to two friends. Defeat two nightmares, solve seals and face a keeper. Floor 3 grants the Eclipse crest. Nightweaver evolves on floor 5."),e.textContent+=" "+y,t("talents",M("永久天赋 ","Talents ")+v.points,()=>a("talents")),g!=null&&g.hp&&t("resumeRun",M("续玩 · 第 ","Resume · F")+g.floor+" ♥"+g.hp,p),t("party",M("新挑战","New run"),()=>a("party"));else if(n==="party"){i.textContent=M("选择伙伴 ","Choose party ")+o.length+"/2",e.textContent=g!=null&&g.hp?M("开始新挑战会替换当前挑战进度，保留纪录与奖励。","Starting replaces this run. Records and rewards stay."):M("选择一至两名伙伴。每层选一次强化。","Select one or two friends. Draft one perk per floor."),e.textContent+=M(" 鹿配星盾、狐配炼金、疾行配破阵、洞察伙伴配洞察。织夜与守护伙伴每层多一盾。"," Pair Ward with deer, Alchemy with foxes, Breach with Dash and Sight with Insight. Nightweaver + a defender adds a shield.");for(const[S,_]of r.entries())t("ally"+S,(o.includes(_)?"✓ ":"")+St(_),()=>{const E=o.indexOf(_);E>=0?o.splice(E,1):(o.length===2&&o.shift(),o.push(_)),a("party")});t("startRun",M("开始挑战","Begin run"),()=>{Qt(S=>v_(S,o,r))?p():e.textContent=M("存档失败，请重试","Could not save. Retry.")}).disabled=!o.length}else if(n==="draft"){i.textContent=M("第 ","Floor ")+f.floor+M(" 层 · 选择强化"," · Pick a perk")+" ♥"+f.hp,e.textContent=M("本局持续生效。护盾强化上限 4，破阵上限 4。","Run perks persist. Ward and Breach cap at 4.");for(const S of u.draft)t("perk"+S,M(...mf[S]),()=>{c(S)&&a("fortune")})}else if(n==="lost")i.textContent=M("梦醒 · 第 ","Awake · Floor ")+f.floor+" · "+x,e.textContent=M("本局结束，已获得的奖励保留。","Run over. Your earned rewards are safe."),t("retry",M("重新组队","New party"),()=>a("party")),t("leaveRun",M("返回主线","Back to saga"),d);else if(n==="cleared"){i.textContent=M("通关 · 第 ","Cleared · Floor ")+f.floor+" · "+x,e.textContent="✦ "+(30+Nn(f).coins+15*f.skills[5])+M(" 月币 · 5 星砂"," coins · 5 dust")+(f.floor%3===0?M(" · 古钥匙"," · Ancient key"):"")+(f.floor===3?M(" · 蚀月羽冠已解锁，前往收藏册穿戴。"," · Eclipse crest unlocked in Companions."):"")+(f.floor===5?M(" · 织夜进化为星翼形态，每战额外预知一次。"," · Nightweaver evolved into Starwing. One extra reveal per fight."):""),e.textContent+=(f.floor%10===0?M(" · 传说奖励 +120 月币、古钥匙、3 天赋点"," · Legendary bonus +120 coins, key, 3 talent points"):M(" · 天赋点 +1"," · Talent +1"))+" · "+(f.prize?M("解锁 ","Unlocked ")+M(...dl[f.prize]):y);const S=(f.loot||[]).map(_=>{var E;return(E=s.armory)==null?void 0:E.items.find(L=>L.id===_)}).filter(Boolean);S.length&&(e.textContent+=M(" · 本层掉落 "," · Loot ")+S.map(yi).join(" / ")),(T=f.stones)!=null&&T.length&&(e.textContent+=M(" · 宝石 ×"," · Gems ×")+f.stones.length),f.recycled&&(e.textContent+=M(" · 自动分解 ×"," · Auto-salvaged ×")+f.recycled),t("nextFloor",M("下一层","Next floor"),()=>{c("next")&&p()}),t("leaveRun",M("稍后继续","Save & exit"),d)}else{i.textContent=f.party.map(E=>St(E)).join(" × ")+" · "+x,e.textContent="♥ "+f.hp+" · ♢ "+f.shield+`
`+f.skills.map((E,L)=>E?M(...mf[L]).split(" · ")[0]+" ×"+E:"").filter(Boolean).join(" · "),e.textContent+=" · "+Ds(f).map((E,L)=>E?M(...m_[L]):"").filter(Boolean).join(" · ");const S=Nn(f),_=[["护盾","Shield",S.shield],["预知","Sight",S.reveal],["星屑","Shards",S.shards],["月币","Coins",S.coins],["首领减轮","Rounds off",S.cut],["精英回复","Elite heal",S.heal]].filter(E=>E[2]).map(([E,L,b])=>M(E,L)+" +"+b);_.length&&(e.textContent+=M(" · 本层装备 "," · Active gear ")+_.join(" / ")),t("shop",M("神秘商店","Mystery shop"),()=>a("shop")),f.gift||t("fortune",M("奇遇","Encounter"),()=>a("fortune")),t("leaveRun",M("保存并返回","Save & exit"),d)}}const Du=i=>[0,1,2,3].every(e=>{var t;return(t=i==null?void 0:i.endings)==null?void 0:t.includes(e)}),zi=i=>{var e,t;return((t=(e=i.saga)==null?void 0:e.night)==null?void 0:t.rooms.filter(n=>n.won).length)||0};function y_(i){const e=i.saga;if(!(e!=null&&e.reward)||e.night)return!1;const t=[0,1,2,3,4];for(let n=4;n>0;n--){const s=Math.floor(Math.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return e.night={seed:Math.floor(Math.random()*1e8),rooms:t.map(n=>({event:n,lit:[],won:!1,chest:!1}))},!0}function b_(i,e){const t=To(i+e*3571);return t.strikes.push(...To(i+e*3571+1).strikes.slice(0,e===4?4:2)),t}const w_=(i,e)=>(i.event+e+(e%2?1:0)+Math.floor(e/3))%3;function E_(i,e,t){var s,r;const n=(r=(s=i.saga)==null?void 0:s.night)==null?void 0:r.rooms[e];if(!n||e>zi(i))return!1;if(t===0||t===1){if(n.lit.includes(t))return!1;n.lit.push(t)}else if(t==="chest"){if(n.chest)return!1;n.chest=!0,sn(i,Date.now()),Nt(i,"dust",15)}else if(t==="listen"||t==="guard"){if(n.choice||n.lit.length!==2)return!1;n.choice=t}else if(t==="won"){if(!n.choice||n.won||n.lit.length!==2)return!1;n.won=!0,sn(i,Date.now()),Nt(i,"coin",100),e===4&&Nt(i,"totem5",1)}else return!1;return!0}function T_(i){var e;return!((e=i.saga)!=null&&e.victory)||!Du(i.saga)||i.saga.dawn?!1:(sn(i,Date.now()),Nt(i,"totem6",1),i.saga.dawn=!0,!0)}const A_=[["无声的钟","Silent bell","钟摆停在你出生前一刻。","The pendulum stopped just before your birth.","钟里藏着你第一次笑的声音。","Inside the bell you hear your very first laugh."],["逆流来信","Letter upstream","一封湿透的信逆流而上，收件人是织夜。","A sodden letter floats upstream to Nightweaver.","信上只有一行：这次，换我等你回家。","One line remains. “My turn to wait for you at home.”"],["睡着的树","Sleeping tree","树在梦里轻声喊你的名字。","A tree whispers your name in its sleep.","树根缠着一枚旧路标，箭头指向你的枕边。","Roots cradle a signpost pointing to your pillow."],["雪中足迹","Snow prints","身后的脚印比你们多一双。","An extra trail of footsteps follows you.","是年幼的织夜。它一直害怕独自醒来。","A younger Nightweaver was afraid to wake alone."],["掉色的星","Fading star","星星的光从织夜指尖漏下。","Starlight slips through Nightweaver’s fingers.","每一束光都是一个醒来后仍记得它的人。","Each ray belongs to someone who remembered it after waking."]],Ss=[{name:["天空之城","Sky City"],boss:["风翼狮鹫","Wind griffin"],story:["狮鹫把城里最后一阵风藏在钥匙中。钟声响起，沉睡百年的浮岛终于再次起航。","The griffin hid the last wind inside the key. As the bells ring, the city sails again after a century asleep."],colors:[9549805,8551332,14600089,16768393,15723519],signs:["☀","☾","✦"]},{name:["海底遗迹","Sunken Ruins"],boss:["潮汐水母","Tide medusa"],story:["钥匙是一枚鲸歌音叉。水母点亮珊瑚，失散的鲸群循着歌声找到了回家的路。","The key hums like a whale. The medusa lights the coral, and a lost pod follows the song home."],colors:[342360,1267047,3115401,7208946,16748214],signs:["≈","◇","☾"]},{name:["魔法森林","Enchanted Grove"],boss:["古树鹿灵","Elder stag"],story:["鹿灵用钥匙打开树洞，里面藏着每个离家孩子的笑声。风吹过时，整片森林都笑了。","The stag unlocks a hollow full of laughter left by children who grew up. A breeze sets the whole forest laughing."],colors:[1262142,2380359,5804118,14286733,16753883],signs:["♧","✿","☀"]},{name:["冰雪城堡","Ice Castle"],boss:["霜晶王后","Frost queen"],story:["王后把最后一场春雨冻成了钥匙。你们把它捧暖，城堡的每一扇窗都开出了花。","The queen froze the last spring rain into a key. Warmed in your hands, it makes flowers bloom in every castle window."],colors:[3491457,5732268,10081789,12255231,13347839],signs:["❄","♢","✦"]},{name:["永夜星环","Midnight Halo"],boss:["终焉守护者 · 织夜","Nightweaver"],story:["星匣里是织夜守护的第一场梦：四座小岛第一次点灯。","Inside lies the first dream Nightweaver kept. Four islands light their lamps for the first time."],colors:[2298947,4732014,16760689,7733215,15052287],signs:["☀","☾","✦"]}];function R_(i,e){if(i===4){const n=Array.from({length:4},(o,a)=>(e+a*(e%2?1:3))%4),s=["羽","珠","种","钥"].map((o,a)=>M(o,["Wind","Tide","Seed","Key"][a]));let r=0;return{view:()=>[M("逆流星轨","Rewind")+" "+r+"/4",M("从右向左触碰信物 ","Tap right to left ")+n.map(o=>s[o]).join(" · "),s],press(o){return r=o===n[3-r]?r+1:0,r===4}}}if(i===1){let n=0,s=0;const r=e%2?4:2;return{view:()=>[M("潮汐池","Tide pools")+" "+n+"/3 · "+s+"/5",M("让右池恰好有 "+r+" 格水。倒水直到满或空。","Leave "+r+" units on the right. Pour until full or empty."),[M("满左","Fill L"),M("满右","Fill R"),"→","←",M("清左","Drain L"),M("清右","Drain R")]],press(o){if(o===0&&(n=3),o===1&&(s=5),o===2){const a=Math.min(n,5-s);n-=a,s+=a}if(o===3){const a=Math.min(s,3-n);s-=a,n+=a}return o===4&&(n=0),o===5&&(s=0),s===r}}}if(i===2){const n=[0,1,2,3],s=["✿","♧","❀","✾"];for(let o=3;o>0;o--){const a=e%(o+1);[n[a],n[o]]=[n[o],n[a]],e=Math.floor(e/2)}let r=0;return{view:()=>[M("花径 ","Bloom ")+r+"/4",M("按花瓣数从少到多授粉，点错重来。","Pollinate from fewest petals to most. Mistakes reset."),n.map((o,a)=>s[a]+" "+(o+3))],press(o){return r=n[o]===r?r+1:0,r===4}}}const t=[1+e%3,e%4,(e+1)%4];return{view:()=>[M("冰轮 ","Ice dials ")+t.map(n=>"↑→↓←"[n]).join("　"),M("全部转向上。转一格，右邻也会转。","Point all arrows up. Each dial turns its right neighbor too."),["1 ↻","2 ↻","3 ↻"]],press(n){for(let s=n;s<Math.min(3,n+2);s++)t[s]=(t[s]+1)%4;return t.every(s=>s===0)}}}function C_(i,e,t){return(e+[2,0,1,t%2?2:0,[2,0,1][t%3]][i])%3}function P_(i,e,t,n,s){const[r,o,a,l,c]=Ss[i].colors,f=new Jn(1,0),u=new An(1,1,8),g=new Gt(1,1,1,8),d=new At(1,.07,5,24),p=new Map;function x(h,v,w,y,T,S,_,E=s,L=!1,b=0){const N=t(e,h,v,w,y,T,S,_,E,L);N.rotation.z=b;const U=E.uuid+N.material.uuid;p.has(U)||p.set(U,[]),p.get(U).push(N)}function m(h,v,w,y){x(h,w/2,v,y,w,y,o,g);for(const T of[.5,w-.42,w])x(h,T,v,y*1.16,.18,y*1.16,a,g);x(h,w+y,v,y*1.15,y*2,y*1.15,i===3?l:c,u),x(h,w+y*2+.25,v,.14,.42,.14,l,n,!0);for(let T=0;T<6;T++)x(h+Math.sin(T*1.047)*y*.95,w*.65,v+Math.cos(T*1.047)*y*.95,.14,.75,.14,l,s,!0)}for(let h=0;h<32;h++){const v=h*Math.PI/16,w=19+3*(h%3),y=w*Math.sin(v),T=w*Math.cos(v),S=3+h%6;if(i===4)x(y,S,T,2,2,2,a,d,!0),x(y,S,T,.8,1.65,.8,h%2?l:c,n,!0),x(y,S-4,T,1.15,2,1.15,o,n);else if(i===0)m(y,T,S,1.35),x(y,-1,T,3.6,1.1,2.3,16512767,f),x(y-1.8,-.65,T,1.8,1.5,1.6,16512767,f);else if(i===1){x(y,S/2,T,.72,S,.72,a,g),x(y,S,T,2,.42,2,o);for(let _=-2;_<=2;_++)x(y+_*.46,1.1,T+1.4,.14,2.8-Math.abs(_)*.5,.14,c,g,!1,-_*.32);for(let _=0;_<3;_++)x(y+.44*_,S+_*.8,T,.17,.17,.17,l,f,!0)}else if(i===2){x(y,2,T,.74,5,.74,5452871,g);for(let _=-1;_<=1;_++)x(y+_*1.3,S*.7+1-Math.abs(_),T,2.6,2,2.6,_===0?a:o,f);x(y,2.3,T+1,.32,.52,.32,c,n,!0)}else m(y,T,S+2,1.9),x(y,0,T,3.7,2,3.7,15268607,f)}for(let h=0;h<36;h++){const v=h%6*4-12,w=Math.floor(h/6)*4-12;if(i===0)x(v,2.1,w,.48,.08,.48,l,g),h%3===0&&x(v,2.47,w,.56,.56,.56,l,d,!0);else if(i===1){for(let y=-1;y<=1;y++)x(v+y*.2,1.96,w,.065,.86-Math.abs(y)*.18,.065,c,g,!1,-y*.58);x(v,2.52,w,.085,.085,.085,l,f,!0)}else if(i===2){x(v,1.78,w,.68,.37,.68,a,f),x(v,2.08,w,.26,.26,.26,c,f,!0);for(let y=0;y<3;y++)x(v+.3+y*.34,.17,w+.46,.16,.22,.16,y%2?l:c,f)}else for(let y=-1;y<=1;y++)x(v+.24*y,1.94,w,.24,1.65-Math.abs(y)*.7,.24,y?c:l,u,!1,-y*.36)}for(let h=-10;h<=10;h+=4)for(let v=-10;v<=10;v+=4){const w=(v+h)%8===0?1:-1,y=v+w*1.4,T=h-1.38;if(i===0){for(let S=0;S<3;S++)x(y+S*.22,.3+S*.16,T,.34,.17,.32,16773091,f);x(y,.83,T,.29,.29,.29,l,d,!0)}else if(i===1){for(let S=0;S<4;S++)x(y+.18*Math.cos(S*3),.33+S*.34,T,.1,.1,.1,l,d,!0);for(let S=-1;S<=1;S++)x(y+S*.17,.25,T+.22,.08,.54,.08,c,g,!1,-S*.44)}else if(i===2){x(y,.38,T,.13,.83,.13,16766622,g),x(y,.79,T,.45,.28,.45,c,f);for(let S=-1;S<=1;S++)x(y+S*.19,.99-Math.abs(S)*.055,T,.056,.056,.056,l,f,!0)}else for(let S=-1;S<=1;S++)x(y+S*.2,.52,T,.16,.78-Math.abs(S)*.25,.16,S?c:l,n,!1,-S*.43)}for(const h of p.values()){const v=new Wi(h[0].geometry,h[0].material,h.length);h.forEach((w,y)=>{w.updateMatrix(),v.setMatrixAt(y,w.matrix),e.remove(w)}),e.add(v)}}function L_(i,e,t,n){const[,s,r,o,a]=Ss[i].colors,l=new Jn(1,1),c=(f,u,g,d,p,x,m,h=l,v=0)=>{const w=t(e,f,u,g,d,p,x,m,h,m===o);w.rotation.z=v};c(0,1.62,0,.79,i===1?.55:.97,.74,i===1?a:s);for(const f of[-1,1])if(c(.32*f,1.72,.68,.105,.17,.085,o,n),i===4){c(f*.95,1.85,-.2,1,1.7,1,r,new At(1,.05,5,28),-f*.48);for(let u=0;u<4;u++)c(f*(1+u*.34),2.7-u*.44,-.2,.24,.55,.24,u%2?o:a,n,-f*.8)}else if(i===0){c(0,1.42,.85,.23,.26,.36,r,n);for(let u=0;u<5;u++)c(f*(.85+u*.21),1.7+u*.12,0,.24,.95-u*.08,.14,u%2?o:a,n,-f*.6)}else if(i===1)for(let u=0;u<4;u++)c(f*(.11+u*.18),.88,0,.055,.63+u*.025,.055,u%2?o:r,l,f*.16);else if(i===2){c(f*.65,2.65,0,.085,.84,.095,r,l,-f*.44);for(let u=0;u<3;u++)c(f*(.76+u*.23),2.54+u*.3,0,.065,.36,.065,o,n,-f*.72)}else{c(f*.6,1.12,0,.47,.98,.47,r,n,f*.55);for(let u=0;u<3;u++)c(f*u*.22,2.55,0,.16,.64-u*.1,.16,o,n,-f*u*.25)}}function Is(i,e,t,n,s){let r=7;for(const v of i)r=r*31+v.charCodeAt(0)>>>0;const o=new It;e.add(o);const a=new tt().setHSL(r%360/360,.83,.73),l=s.form;l&&a.lerp(new tt(l.color),.72);const c=s.skin;c&&a.setHex({winter:11333631,spring:16750285,summer:4521915,fall:16746786,eclipse:12747263,aegis:16760180,plume0:10481663,plume1:16755928,plume2:5832676,plume3:16759396,rose:16749254,aqua:6220543,star:11901439}[c]);const f=new pn({color:a,emissive:a,emissiveIntensity:.47,roughness:.18}),u=new Lt({color:16770471}),g=new Lt({color:1188675}),d=new Zt(1,14,10);function p(v,w,y,T,S,_,E,L=d){const b=new ft(L,v);return b.position.set(w,y,T),b.scale.set(S,_,E),o.add(b),b}if(["winter","spring","summer","fall"].includes(c)&&(p(f,0,.23,0,1,1,1,new At(.24,.014,5,24)).rotation.x=1.25),s.ascended||c==="eclipse"){const v=new Mt;for(let w=0;w<7;w++){const y=(w-3)*.38;p(w%2?u:f,.29*Math.sin(y),.32*Math.cos(y),-.08,.026,.069,.026,v).rotation.z=-y}if(s.ascended)for(const w of[-1,1])p(f,w*.27,.08,-.08,.054,.21,.06,v).rotation.z=-w*.83}if(i==="织夜"){const v=new At(.19,.009,5,24);for(const w of[-1,1])p(u,0,.06,-.085,1,1.45,1,v).rotation.z=.65*w;p(f,0,.31,0,.034,.062,.034,new Mt)}p(f,0,0,0,.155,.142,.14);const x=[];for(const v of[-1,1])p(g,v*.054,0,.13,.013,.023,.012),x.push(p(u,v*.182,.035,-.022,.111,.035,.046)),/狐|猫|兔|狗|鹿/.test(i)&&(p(f,v*.095,.128,0,.062,/兔/.test(i)?.225:.124,.055,new An(1,1,6)).rotation.z=-v*.24);p(u,0,.238,0,1,1,1,new At(.12,.009,6,26)).rotation.x=1.3;const m=new It;if(o.add(m),l){const v=new Mt(1);for(let w=0;w<6;w++){const y=w*Math.PI/3;if(l.id==="wind"){const T=w%2?1:-1,S=Math.floor(w/2);p(f,T*(.26-S*.025),.1-S*.06,-.04,.165-S*.02,.028,.03,v).rotation.z=T*(.65-S*.32)}else{const T=l.id==="bloom",S=p(w%2?u:f,Math.cos(y)*.19,T?.22:Math.sin(y)*.24,T?Math.sin(y)*.19:-.08,.04,T?.074:.038,.035,v);m.add(S)}}l.id==="moon"&&m.add(p(u,0,0,-.08,1,1,1,new At(.24,.007,5,32))),s.master&&p(u,0,.36,0,.05,.085,.05,v)}if(c!=null&&c.startsWith("plume")||/霜铃兔|樱羽雀|潮汐鲸|枫灯狐/.test(i))for(const v of[-1,1])for(let w=0;w<4;w++){const y=p(w===3?u:f,v*(.16+w*.034),.13-w*.042,-.09,.034,.15-w*.014,.035,new Mt(1));y.rotation.z=-v*(.55+w*.24)}if(c==="aqua")for(const v of[-1,1])for(let w=0;w<3;w++){const y=p(f,v*(.21+w*.017),.105-w*.065,-.06,.165,.036,.02);y.rotation.z=v*(.6-w*.33)}if(c==="rose")for(let v=0;v<8;v++){const w=v*Math.PI/4;p(v%2?u:f,Math.cos(w)*.15,.155,Math.sin(w)*.15,.048,.06,.038,new Mt(1))}if(c==="star"){const v=p(f,0,-.09,0,1,1,1,new At(.235,.012,6,32));v.rotation.x=1.2;for(let w=-2;w<=2;w++)p(u,.075*w,-.18-.03*(2-Math.abs(w)),-.07,.025,.06,.025,new Mt(1))}if(c==="aegis"){for(let v=-2;v<=2;v++)p(u,v*.067,.22+.024*(2-Math.abs(v)),.09,.044,.085,.035,new Mt(1));p(f,0,.31,.11,.035,.07,.035,new Mt(1))}if(n(o,a,1.24,0,.67),!t)return o;const h=t.register(o,i);return h.spirit=!0,(v,w,y,T,S,_=1)=>{const E=_*(innerWidth<620?.48:1.28);o.position.set(v.x+E*Math.cos(w)-2.15*Math.sin(w),v.y+.36+.09*Math.sin(y*2),v.z-E*Math.sin(w)-2.15*Math.cos(w)),T&&o.position.lerp(S,.22),f.emissiveIntensity=T?1.2+.4*Math.sin(y*7):.47,m.rotation[(l==null?void 0:l.id)==="moon"?"z":"y"]=y*.7,o.rotation.y=w-_*.22,x.forEach((L,b)=>L.rotation.z=(b?1:-1)*(.45+.53*Math.sin(y*6)))}}function D_({room:i,renderer:e,glow:t,sparks:n,keys:s,joy:r,reset:o,exit:a,chart:l,id:c,swap:f,hard:u,still:g,ping:d}){var je,We;const p=u==="endless",x=p?pl(bn().run):null;p&&(u=!1,c=x.theme);const m=Ls(),h=Ss[c],[v,w,y,T]=h.colors,S=p?x.map:u?b_(bn().saga.night.seed,c):To(m.week+c*7919),_=ys();!p&&!u&&c===4&&S.strikes.push((S.strikes[1]+1)%3,(S.strikes[0]+2)%3);let E=Qt(ie=>{const pe=r_(ie),De=l_(ie);return yu(ie)||pe||De})||bn(),L=vr(E),b=p?E.run:u?E.saga.night.rooms[c]:hl(E,m.week,c);const N={},U=[...new Set([...u?["织夜"]:[],...Mr(_),...Object.keys(_.friends).filter(ie=>hn(ie,_).unlocked)])];(je=E.saga)!=null&&je.reward&&!U.includes("织夜")&&U.push("织夜");const{elite:C,legend:H}=p?Ai(b):{elite:-1,legend:-1},G=p&&b.party.some(ie=>wi(ie)==="swift"),z=(((We=E.run)==null?void 0:We.party)||U).slice(0,2),O=new Sr,X=new un(68,innerWidth/innerHeight,.04,125);O.background=new tt(v),O.fog=new Us(v,.035),O.add(new br(16772351,9924257,1.8));const P=new Ps(16770732,2.3);P.position.set(-8,14,6),O.add(P);const Z=n(O,innerWidth<900?p?320:480:980,44,20,T,.18),ue=ie=>new Y((ie%tn-2.5)*4,0,(Math.floor(ie/tn)-2.5)*4),ve=ie=>Math.floor((ie.z+12)/4)*tn+Math.floor((ie.x+12)/4),Ee=new an(1,1,1),ee=new Mt(1),ce=new Map;function de(ie,pe,De,Xe,Fe,Je,ut,mt,_t=Ee,Ht=!1){const $e=mt+":"+Ht;ce.has($e)||ce.set($e,Ht?new Lt({color:mt}):new pn({color:mt,flatShading:!0}));const zt=new ft(_t,ce.get($e));return ie.add(zt),zt.position.set(pe,De,Xe),zt.scale.set(Fe,Je,ut),zt}de(O,0,-1,0,19,1.9,19,3289173,new Gt(1,.77,1,18)),de(O,0,-.23,0,18,.3,18,w,new Gt(1,1,1,18)),de(O,0,-2.5,0,120,.1,120,1656427);const $=de(O,-10,11,-27,3,3,3,16770988,new Zt(1,24,16),!0);t($,16767634,4,0,.6),P_(c,O,de,ee,Ee);const re=de(O,0,-2.42,0,22,22,22,T,new At(1,.001,4,64),!0);re.rotation.x=Math.PI/2;const K=[],xe=[];function q(ie,pe,De){const Xe=De?4.22:.28,Fe=De?.28:4.22;K.push([ie,pe,Xe/2+.235,Fe/2+.235]),xe.push(de(O,ie,.61,pe,Xe,1.22,Fe,w),de(O,ie,1.25,pe,Xe+.04,.09,Fe+.04,y),de(O,ie,.96,pe,Xe+.02,.038,Fe+.02,T,Ee,!0))}for(let ie=0;ie<tn*tn;ie++){const{x:pe,z:De}=ue(ie);xe.push(de(O,pe,-.09,De,3.98,.18,3.98,ie%2?w:v));for(const Xe of S.links[ie]){const Fe=ue(Xe).sub(ue(ie)).normalize();for(let Je=0;Je<3;Je++){const ut=.7+Je*.48;xe.push(de(O,pe+Fe.x*ut,.012,De+Fe.z*ut,.13,.018,.13,9156794))}}if(ie%3===1){const Xe=de(O,pe-1.6,.45,De-1.6,.08,.36,.08,16768902,ee,!0);t(Xe,16756050,7,0,.52)}S.links[ie].includes(ie+1)||q(pe+2,De,!1),S.links[ie].includes(ie+tn)||q(pe,De+2,!0),ie%tn===0&&q(pe-2,De,!1),ie<tn&&q(pe,De-2,!0),xe.push(de(O,pe-2,.8,De-2,.48,1.65,.48,3748703),de(O,pe-2,1.84,De-2,.16,.29,.16,T,ee,!0))}for(const ie of ce.values()){const pe=xe.filter(Xe=>Xe.material===ie);if(!pe.length)continue;const De=new Wi(pe[0].geometry,ie,pe.length);pe.forEach((Xe,Fe)=>{Xe.updateMatrix(),De.setMatrixAt(Fe,Xe.matrix),O.remove(Xe)}),O.add(De)}const J=ie=>{const pe=new It;return pe.position.copy(ue(ie)),O.add(pe),pe},Me=S.locks.map(ie=>{const pe=J(ie);de(pe,0,.22,0,.72,.44,.72,4338519,new Gt(1,1,1,8));const De=de(pe,0,1.1,0,.44,.65,.44,16759410,ee,!0);return t(pe,16760420,3,1,.85),De}),be=J(S.secret);de(be,0,.36,0,1.36,.72,.87,11687235);for(const ie of[-.48,.48])de(be,ie,.4,0,.12,.86,.99,16762717);de(be,0,.85,0,1.45,.18,.96,16702322),t(be,16761960,3,1,.8);const Re=J(S.guardian);if(L_(H>=0?[0,4,3][H]:(x==null?void 0:x.boss)??c,Re,de,ee),H>=0){const ie=[16749398,11501823,10027001][H];Re.scale.setScalar(1.14);for(const pe of[-1,1])if(H===0)de(Re,pe*.51,2.62,.18,.14,.82,.18,ie,ee,!0).rotation.z=-pe*.46,de(Re,pe*.17,1.42,.92,.18,.09,.26,ie,ee,!0);else if(H===1)for(let De=0;De<3;De++)de(Re,pe*(.55+De*.18),.7,-.1,.065,.73,.08,ie,ee,!0).rotation.z=pe*(.2+De*.22);else de(Re,pe*1.22,1.86,.12,.38,.78,.11,ie,ee,!0);de(Re,0,1.9,-.65,1.9,1.9,1.9,ie,new At(1,.04,6,32),!0);for(let pe=0;pe<8;pe++){const De=pe*Math.PI/4;de(Re,1.92*Math.sin(De),1.9+1.92*Math.cos(De),-.55,.18,.42,.2,ie,ee,!0).rotation.z=-De}}let oe;function Oe(){if(!oe){oe=new It,O.add(oe),oe.position.x=80,de(oe,0,-.25,0,15,.5,16,w),de(oe,0,3,-4,16,8,.4,w);for(const ie of[-1,1]){de(oe,ie*4,3,0,.4,8,12,w);for(let pe=0;pe<3;pe++)de(oe,ie*3,3,pe*3-3,.56,6,.56,y),de(oe,ie*2.8,2,pe*3-3,.24,1,.24,T,ee,!0)}de(oe,0,2,-2.9,2.3,2.3,1,T,new At(1,.045,5,40),!0),de(oe,0,.6,0,2,1.2,2,y),de(oe,0,2.2,0,.78,1,.78,16764776,ee,!0),t(oe,16759123,4,2.2,.2)}}const Ce=p?S.locks.map((ie,pe)=>{const De=J(ie),Xe=x.enemies[pe],Fe=[16741724,9565075,8966143,12418303][Xe];if(pe===C){De.scale.setScalar(1.2);for(let Je=-1;Je<=1;Je++)de(De,.36*Je,2.38,.1,.16,.4,.16,16760900,ee,!0)}de(De,0,1.35,0,.83,1,.68,Fe,ee);for(const Je of[-1,1]){de(De,.24*Je,1.45,.4,.09,.16,.09,16774314,ee,!0);for(let ut=0;ut<=Xe;ut++)de(De,Je*(.67+.11*ut),1.45-.22*ut,0,.25+.1*Xe,.61,.19,Fe,ee,ut===0).rotation.z=-Je*(Xe+1)*.32}return De}):[];let Pe=2,Ue,Te,ae;const Ae=()=>Pe===3?Ue:Pe===2?Re:Ce[Pe];function B(ie){D=ie,o(),j=[],A()}t(Re,T,5,1.5,.6);const Be=ue(_s),qe=new It;O.add(qe),de(qe,0,.45,0,.24,.39,.24,16772004,ee,!0),t(qe,16762209,1.15,.47,.76);const Ke=new au(16763522,5,6);Ke.position.y=1.55,qe.add(Ke);const Ie=n(O,400,17,3,16768392,.14),nt=new Map;let He,Qe,F,R=0,le=.4,Le=performance.now(),j=[],fe=-1,V=-1,D="",W=0,se=!1,Se=!1,I=!1,ne=0;const k=[...S.lamps],Q=k.map((ie,pe)=>R_((x==null?void 0:x.locks[pe])??c,ie+pe));let he,we,ke=0;const ge=[],ze=n(O,100,1.6,2,T,.28);ze.visible=!1;const Ge=document.createElement("div");Ge.id="ruins",i.append(Ge),i.classList.add("islandWalk","inRuins");const Ne=(ie,pe,De,Xe)=>{const Fe=document.createElement(pe);return Fe.textContent=De,Xe&&(Fe.onclick=Xe),ie.append(Fe),Fe},et=Ne(Ge,"div","");et.className="rBar",Ne(et,"button",M("回馆","Exit"),a),p||Ne(et,"button",M("海图","Chart"),l);const lt=Ne(et,"button",M("换岛","Islands"),()=>f((c+1)%(u?Math.min(5,zi(E)+1):L.every(Boolean)?5:4)));function Dt(){D=p?"stats":"saga",o(),j=[],A()}const ht=Ne(et,"button","",Dt);ht.id="sagaOpen",lt.id="swapIsland",lt.hidden=p;const Ot=Ne(et,"button","",()=>p||u?Dt():Pi((U.indexOf(He)+1)%U.length)),en=Ne(Ge,"canvas","");en.width=en.height=264,en.id="rMap";const pt=en.getContext("2d"),qt=Ne(Ge,"div","");qt.className="rPanel";const bt=Ne(qt,"strong",""),dt=Ne(qt,"div",""),mn=Ne(qt,"div","");dt.setAttribute("aria-live","polite");const wn=Ne(Ge,"output","");wn.hidden=!0;function rt(ie,pe,De){const Xe=Ne(mn,"button",pe,De);return Xe.dataset.ruin=ie,Xe}function Pi(ie){if(He=p?b.party[0]:U[ie],we&&(we.visible=!1),he=p?b.party[1]:u?U[1]:U.length>1?U[(ie+1)%U.length]:null,he&&!nt.has(he)){const pe=Is(he,O,null,t,hn(he,_));pe.scale.setScalar(2),nt.set(he,pe)}if(we=nt.get(he),we&&(we.visible=!0),F=wi(He||""),Qe&&Qe!==we&&(Qe.visible=!1),!nt.has(He)){const pe=He?Is(He,O,null,t,hn(He,_)):new It;He||(O.add(pe),t(pe,T,1,0,1)),pe.scale.setScalar(2),nt.set(He,pe)}Qe=nt.get(He),Qe.visible=!0,Ot.textContent=(He?St(He):M("萤火","Firefly"))+" · "+{ward:M("守护","Shield"),track:M("寻宝","Scout"),insight:M("解锁","Insight"),swift:M("疾行","Dash")}[F]+(U.length>1?" ↻":""),he&&(Ot.textContent=St(He)+" × "+St(he)+" ↻"),Ot.disabled=!u&&U.length<2,u&&(Ot.textContent=St("织夜")+" ✦ "+zi(E)+"/5"),(F==="track"||Li()||p&&b.party.some(pe=>wi(pe)==="track"))&&(Se=!0),D==="boss"&&F!=="ward"&&(se=!1),gi(),A()}function gi(){pt.fillStyle="#071533e6",pt.fillRect(0,0,264,264),pt.strokeStyle="#a1bde2",pt.lineWidth=4;for(const[pe,De,Xe,Fe]of K)pt.beginPath(),pt.moveTo(132+10*(pe-(Xe>Fe?2:0)),132+10*(De-(Xe<Fe?2:0))),pt.lineTo(132+10*(pe+(Xe>Fe?2:0)),132+10*(De+(Xe<Fe?2:0))),pt.stroke();pt.lineWidth=3,pt.strokeStyle="#91ffe7",pt.beginPath(),pt.moveTo(132+Be.x*10,132+Be.z*10);for(const pe of j)pt.lineTo(132+pe.x*10,132+pe.z*10);pt.stroke();function ie(pe,De,Xe){const Fe=ue(pe);pt.fillStyle=Xe,pt.font="bold 28px system-ui",pt.textAlign="center",pt.fillText(De,132+Fe.x*10,142+Fe.z*10)}S.locks.forEach((pe,De)=>ie(pe,b.lit.includes(De)?"✓":String(De+1),"#ffdd87")),ie(S.guardian,"♛","#ff97ca"),(Se||b.chest)&&ie(S.secret,"◆","#9bfdea"),pt.save(),pt.translate(132+Be.x*10,132+Be.z*10),pt.rotate(-R),pt.fillStyle="white",pt.beginPath(),pt.moveTo(0,-12),pt.lineTo(-9,10),pt.lineTo(9,10),pt.fill(),pt.restore()}const $n=ie=>{D||I||(j=[ue(ve(Be)),...S.path(ve(Be),ie).map(ue)],A(),gi())};en.onclick=ie=>{const pe=en.getBoundingClientRect(),De=Xe=>Math.max(0,Math.min(5,Math.floor((Xe*26.4-1.2)/4)));$n(De((ie.clientX-pe.left)/pe.width)+6*De((ie.clientY-pe.top)/pe.height))};function ln(ie){const pe=Qt(De=>p?M_(De,b,ie):u?E_(De,c,ie):s_(De,m.week,ie,Date.now(),c));return pe?(p&&!b.picked&&(x.battles=pl(pe.run).battles),E=pe,L=vr(pe),b=p?pe.run:u?pe.saga.night.rooms[c]:hl(pe,m.week,c),d(880),gi(),!0):(A(M("请重新进岛，检查存档或活动时间。","Re-enter and check storage or the week.")),!1)}const Qn=h.signs;function Ki(ie){return performance.now()<ke&&ge.includes(ie)}let xi=0,Zi=!1;function Li(){return He==="织夜"||he==="织夜"}function Di(){var ie;D="boss",W=0,xi=Number(Li())*((zi(E)>=4?2:1)+ +!!((ie=E.saga)!=null&&ie.ascended))+(p?b.skills[2]+Number(b.party.some(pe=>wi(pe)==="insight")):0),p&&(xi+=Nn(b).reveal),p&&Ds(b)[3]&&(xi*=2),p&&(S.strikes=x.battles[Pe].map(pe=>pe[0])),se=p?b.shield:u?+(zi(E)>=2)+ +(b.choice==="guard"):F==="ward"||performance.now()<ke||Li()&&zi(E)>=2,o(),j=[],A()}function A(ie=""){var mt,_t,Ht,$e,zt,wt;if(mn.replaceChildren(),qt.scrollTop=0,be.visible=!b.chest&&(Se||V===S.secret),Re.visible=!b.won,Me.forEach((it,st)=>{p&&(Ce[st].visible=!b.defeated.includes(st)),it.visible=!b.lit.includes(st)&&(!p||!Ce[st].visible)}),Ot.disabled=!p&&!u&&U.length<2||D==="boss",qt.classList.toggle("expanded",!!D),I){bt.textContent=M("新一周已开启","A new week begins"),dt.textContent=M("回馆后重新登岛。","Exit and re-enter.");return}const pe=L.filter(Boolean).length;ht.disabled=D==="boss",ht.textContent=M("主线 ","Saga ")+pe+"/4";const De=E.saga||{};function Xe(){Zi=!1,D="choice",A()}const Fe=zi(E),Je=u?A_[b.event]:null;u&&(Ot.textContent=St("织夜")+" ✦ "+Fe+"/5"),u&&(ht.textContent=M("夜巡 ","NG+ ")+Fe+"/5"),p&&(ht.textContent="∞ "+b.floor+" · ♥"+b.hp+" ♢"+b.shield,Ot.textContent=b.party.map(it=>St(it)).join(" × "),D!=="party"&&D!=="armory"&&(D=b.hp?b.won?"cleared":b.picked?D:"draft":"lost"),qt.classList.toggle("expanded",!!D));function ut(){De.reward&&rt("tower",M("∞ 无尽梦境","∞ Endless"),()=>B("tower")),Du(De)&&rt("dawn",M("✦ 真结局","✦ True ending"),()=>{if(!De.dawn){const it=Qt(T_);if(!it)return A(M("请重新进岛","Please re-enter"));E=it}D="dawn",A()}),De.reward&&rt("night",M("二周目 · 织夜","NG+ · Nightweaver")+" "+Fe+"/5",()=>{if(!De.night){const it=Qt(y_);if(!it)return A(M("请重新进岛","Please re-enter"));E=it}f(Math.min(Fe,4),!0)})}if(Ue&&(Ue.visible=D==="boss"&&Pe===3),(D==="vault"||D==="shop")&&Oe(),oe&&(oe.visible=D==="vault"||D==="shop"),qt.classList.toggle("armory",D==="armory"),D==="armory")f_({archive:E,title:bt,hint:dt,button:rt,go:B,state:N});else if(["talents","fortune","vault","shop","tower","stats","draft","party","lost","cleared"].includes(D))["tower","stats","cleared","lost"].includes(D)&&rt("armory",M("装备库","Armory")+" ◆"+(((mt=E.armory)==null?void 0:mt.ore)||0),()=>{Object.assign(N,{view:"list",page:0,slot:0,back:D}),B("armory")}),D==="vault"&&b.vault&&b.floor%5===0&&!b.eclipseWon&&rt("eclipse",M("挑战蚀星兽","Eclipse beast"),()=>{Ue??(Ue=Zx(O,de,ee)),Pe=3,Di()}),S_({title:bt,hint:dt,button:rt,mode:D,archive:E,roster:U,selected:z,go:B,swap:f,save:ln,r:b,plan:x});else if(D==="dawn")bt.textContent=M("真结局 · 天亮以后","True ending · After sunrise"),dt.textContent=M("四条时间线在海边相遇。你认出一直替自己守夜的，是每一个不肯忘记伙伴的你。织夜吹熄星灯，第一次陪你看见了日出。获得传说家具「晨曦之心」。","Four timelines meet on the shore. The keeper in each was you, refusing to forget a friend. Nightweaver blows out the lamp. For the first time you share a sunrise. Legendary dawn heart unlocked.");else if(u&&D==="saga")bt.textContent=M("织夜 · 夜巡","Nightweaver · Night watch")+" "+Fe+"/5",dt.textContent=M("依次攻克五岛，手动解开机关。织夜能追踪暗箱，每战可预知一次。胜两岛增加护盾，四岛可预知两次，五岛获得传说织星仪。","Clear five islands in order. Solve seals by hand. Nightweaver tracks caches and reveals one move per duel. Win twice for a shield, four times for two reveals and five for the legendary star loom."),rt("normal",M("返回一周目","Normal mode"),()=>f(0,!1)),rt("resume",M("继续夜巡","Continue NG+"),()=>f(Math.min(Fe,4),!0));else if(D==="event"){bt.textContent=M(Je[0],Je[1]),dt.textContent=M(Je[2],Je[3]);for(const[it,st]of[["listen",M("倾听 · 秘闻","Listen · Lore")],["guard",M("封印 · 护盾","Seal · Shield")]])rt(it,st,()=>{ln(it)&&(D="echo",A())})}else if(D==="echo")bt.textContent=M(Je[0],Je[1]),dt.textContent=b.choice==="listen"?M(Je[4],Je[5]):M("织夜将回声织成一层护盾。","Nightweaver turns the echo into a shield."),rt("fight",M("开始挑战","Begin duel"),Di);else if(D==="saga")ut(),bt.textContent=M("消失的第五岛","The lost fifth island")+" · "+pe+"/4",dt.textContent=pe===4?M("四枚信物拼成星门。去永夜星环唤醒织夜。","Four seals form a gate. Wake Nightweaver in Midnight Halo."):M("四岛曾共守一场梦。战胜各岛守护者，找回四枚永久信物。","Four islands shared one dream. Defeat their guardians to recover four permanent seals."),ul.forEach(([it,st,Ct,Tt],Bt)=>{rt("chapter"+Bt,(L[Bt]?"✦ ":"◇ ")+M(...Ss[Bt].name)+" · "+M(it,st),()=>{L[Bt]?dt.textContent=M(Ct,Tt):c!==Bt?f(Bt):(D="",A())})}),pe===4&&c!==4&&rt("portal",M("进入永夜星环","Enter Midnight Halo"),()=>f(4)),De.victory&&rt("replay",M("重选结局","Revisit ending")+" "+(((_t=De.endings)==null?void 0:_t.length)||0)+"/4",Xe);else if(D==="choice"){const it=Zi?0:[He,he].filter(Boolean).reduce((st,Ct)=>{var Tt,Bt;return st+hn(Ct,_).score+(((Bt=(Tt=E.life)==null?void 0:Tt.thanks)==null?void 0:Bt[Ct])||0)},0);bt.textContent=M("织夜 · 谁来守梦？","Nightweaver · Who will watch?"),dt.textContent=ie||M("队伍羁绊 "+it+" · 一起经历梦境或完成心愿，满 5 点伙伴就会参与抉择。","Party bond "+it+" · Share dreams or grant wishes. At 5 points your friends join the decision."),!Zi&&it>=5&&rt("solo",M("独自决定","Decide alone"),()=>{Zi=!0,A()}),[M("接过星灯","Take the lamp"),M("放归旧梦","Free the dreams")].forEach((st,Ct)=>rt("path"+Ct,st,()=>{const Tt=Qt(Bt=>t_(Bt,Ct,it));if(!Tt)return A(M("存档失败，请重试","Could not save. Retry."));E=Tt,D="ending",d(1175),A()}))}else if(D==="ending"){const[it,st,Ct,Tt]=e_[De.last];bt.textContent=M(it,st)+" · "+De.endings.length+"/4",dt.textContent=M(Ct,Tt)+M(" 首通：传说伙伴织夜、300 月币。每个新结局赠 10 星砂。"," First clear: legendary Nightweaver and 300 coins. Each new ending grants 10 dust."),ut(),rt("replay",M("重选结局","Revisit ending"),Xe)}else if(D==="lock"&&((x==null?void 0:x.locks[fe])??c)){const it=Q[fe],[st,Ct,Tt]=it.view();bt.textContent=st,dt.textContent=Ct,Tt.forEach((Bt,at)=>rt("lamp"+at,Bt,()=>{d(380+at*50),it.press(at)&&ln(fe)&&(D=""),A()})),!p&&!u&&(F==="insight"||Ki("insight"))&&rt("solve",M("星灵解锁","Unlock"),()=>{ln(fe)&&(D="",A())})}else if(D==="lock")bt.textContent=M("共鸣机关 · ","Resonance · ")+k[fe].toString(2).padStart(4,"0").split("").reverse().map(it=>it==="1"?"●":"○").join(" "),dt.textContent=M("点击会翻转自身和相邻灯。让四盏灯全亮。","Flip a lamp and its neighbors. Light all four."),i_.forEach((it,st)=>rt("lamp"+st,String(st+1),()=>{k[fe]^=it,d(430+st*85),k[fe]===15&&ln(fe)?(D="",A(M("机关解开了！","Seal released!"))):A()})),!p&&!u&&(F==="insight"||Ki("insight"))&&rt("solve",M("星灵解锁","Unlock"),()=>{ln(fe)&&(D="",A())});else if(D==="boss"){bt.textContent=(p&&Pe===C?M("精英 ","Elite "):p&&Pe===2&&H>=0?M("传说 ","Legend "):"")+(p?M(...Pe===3?["蚀星兽","Eclipse beast"]:Pe===2?H>=0?h_[H]:Ss[x.boss].boss:__[x.enemies[Pe]]):M(...h.boss))+" · "+(W+1)+"/"+S.strikes.length+"　"+Qn[S.strikes[W]]+(se?" ♡":"");const it=[M("☀ 克 ☾，☾ 克 ✦，✦ 克 ☀","☀ beats ☾, ☾ beats ✦, ✦ beats ☀"),M("模仿水母的潮汐符号。","Match the medusa’s sign."),M("跟随下一季：♧ → ✿ → ☀ → ♧","Next season: ♧ → ✿ → ☀ → ♧"),W%2?M("退一格：❄ ← ♢ ← ✦ ← ❄","Step back in ❄ → ♢ → ✦ → ❄"):M("镜像：选择相同符号。","Mirror the same sign.")];dt.textContent=(ie||"")+" "+(c===4?[it[0],M("选择相同符号","Match the sign"),M("下一符号：☀ → ☾ → ✦ → ☀","Next: ☀ → ☾ → ✦ → ☀")][W%3]:it[c]);const st=p?x.battles[Pe][W][1]:w_(b,W),Ct=u||p?(S.strikes[W]+st)%3:C_(c,S.strikes[W],W);if(u||p){const at=[M("同符号","Match"),M("向右一格","Next"),M("向左一格","Previous")];dt.textContent=(ie||"")+" "+at[st]+" · "+Qn.join(" → ")+" → "+Qn[0]}p&&Pe===2&&H>=0&&W>=S.strikes.length-6&&(dt.textContent=M("终焉阶段 · ","Final phase · ")+dt.textContent);const Tt=p?(Ht=b.gear)==null?void 0:Ht.power:-1,Bt=p&&(($e=b.casts)==null?void 0:$e.includes(Pe));if(Bt&&[1,5].includes(Tt)&&(dt.textContent="✦ "+Qn[Ct]+" · "+dt.textContent),Qn.forEach((at,kt)=>rt("counter"+kt,at,()=>{if(kt===Ct){if(W===S.strikes.length-1){if(p&&Pe===3){ln("eclipse")&&B("vault");return}if(p&&Pe!==2){ln("mob"+Pe)&&B("lock");return}ln("won")&&(D="story",A());return}W++,d(650),A()}else if(p){const xn=b.shield;ln("hit")&&(se=b.shield,A(xn?M("护盾抵挡","Blocked"):M("失去一心","Lost a heart")))}else se?(se=Number(se)-1,A(M("伙伴替你挡住了反击！","Your friend blocked the strike!"))):(W=0,A(M("重新挑战。","Retry.")))})),ri[Tt]&&!Bt){const at=ri[Tt],kt=rt("cast","✦ "+M(...at),()=>{ln("cast"+Pe)&&(Te&&Te(1/0,ae),Te=Jx(O,Tt,g),_e=0,ae=Ae(),se=b.shield,W=Math.min(S.strikes.length-1,W+[2,0,0,1,0,0,1,2][Tt]),d(1080),A(M(...at.slice(2))+" · "))});kt.style.borderColor="#"+at[4].toString(16).padStart(6,"0"),kt.title=M(...at.slice(2))}(Li()||p)&&xi&&rt("reveal",M("预知","Foresight")+" ×"+xi,()=>{xi--,A(M("选 ","Pick ")+Qn[Ct]+" · ")})}else if(D==="story"&&u)bt.textContent=M("夜巡胜利","Night watch")+" · "+Fe+"/5",dt.textContent=M("获得 100 月币。","100 coins earned. ")+(b.choice==="listen"||b.chest?M(Je[4],Je[5]):M("开启暗箱可找回秘闻。","Open the cache for lost lore."))+(c===4?M(" 传说织星仪已送到家园。"," Legendary star loom delivered."):Fe===2?M(" 织夜领悟星盾。"," Star shield unlocked."):Fe===4?M(" 预知次数升至两次。"," Two reveals unlocked."):""),c<4?rt("advance",M("下一岛","Next island"),()=>f(c+1)):rt("normal",M("返回一周目","Normal mode"),()=>f(0,!1));else if(D==="story")if(bt.textContent=M("守护者的誓言","The keeper’s oath"),dt.textContent=(b.chest?M(...h.story)+" ✦ "+M(...qn["totem"+c]):M("「我在等一把钥匙。」去迷宫尽头的岔路找隐藏宝箱。","“I await a key.” Search a dead end for a hidden chest."))+M(" 已获守望星冠和 60 月币。"," Keeper crown and 60 coins earned."),c===4)rt("decide",M("决定织夜的命运","Decide their fate"),Xe);else{const[it,st,Ct,Tt]=ul[c];bt.textContent="✦ "+M(it,st)+" · "+pe+"/4",dt.textContent=M(Ct,Tt)+" "+dt.textContent,rt("next",pe===4?M("进入永夜星环","Enter Midnight Halo"):M("下一枚信物","Next seal"),()=>f(pe===4?4:L.indexOf(!1)))}else{const it=S.locks.indexOf(V),st=S.locks.find((Ct,Tt)=>!b.lit.includes(Tt))??S.guardian;bt.textContent=M(...h.name)+" · "+M("机关 ","Seals ")+b.lit.length+"/2",dt.textContent=ie||(j.length?M("正在寻路，移动可中断","Following trail. Move to stop."):M("拖动环顾，点地图行走。","Drag to look. Tap map to walk.")),p&&V===S.secret&&b.chest&&rt("vault",M("进入隐室","Hidden vault"),()=>B("vault")),V===S.secret&&!b.chest?rt("cache",M("开启暗箱","Open cache"),()=>{if(ln("chest")){if(p){B("vault");return}D=b.won?"story":"",A(p?M("生命 +1 · 星砂 +5","Heart +1 · Dust +5"):u?M("星砂 ×15","15 dust"):M("古钥匙、星砂 ×5 和秘钥座！","Key, 5 dust and a key shrine!"))}}):it>=0&&!b.lit.includes(it)?rt("lock",p&&!b.defeated.includes(it)?M("击退梦魇","Battle"):M("解机关","Puzzle"),()=>{if(fe=it,p&&!b.defeated.includes(it)){Pe=it,Di();return}D="lock",o(),j=[],A()}):V===S.guardian&&b.lit.length===2&&!b.won?rt("duel",M("挑战守护者","Challenge"),()=>{Pe=2,u&&!b.choice?(D="event",o(),j=[],A()):Di()}):b.won?rt("story",M("重读誓言","Story"),()=>{D="story",A()}):rt("guide",st===S.guardian?M("去守护者","Guardian"):M("去机关","Find seal"),()=>$n(st)),!b.chest&&V!==S.secret&&rt("seek",M("寻宝","Treasure"),()=>{if(p||Se||Li()||F==="track"||Ki("track"))$n(S.secret);else{const Ct=ue(S.secret),Tt=(Ct.z<0?M("北","north"):M("南","south"))+(Ct.x<0?M("西","west"):M("东","east"));dt.textContent=M("暗箱藏在"+(Ct.x<0?"西":"东")+(Ct.z<0?"北":"南")+"方的岔路尽头。","Search the "+Tt+" dead ends.")}})}if(p&&D==="lock"&&Pe===C&&((zt=b.loot)!=null&&zt.length)){const it=(wt=E.armory)==null?void 0:wt.items.find(st=>st.id===b.loot[0]);it&&(dt.textContent+=" · "+M("掉落 ","Loot ")+yi(it))}if(p&&!D&&rt("shop",M("商店","Shop")+" "+(b.shards??3),()=>B("shop")),p&&D==="lock"&&b.skills[4]&&rt("key",M("星钥","Key")+" ×"+b.skills[4],()=>{ln("skip"+fe)&&B("")}),!p&&!u&&he&&!b.won&&!D&&!I){const it=[F,wi(he)],st=it.includes("track")?M("双星寻宝","Twin trail"):it.includes("insight")?M("共鸣解锁","Twin key"):M("星盾疾行","Star rush"),Ct=rt("combo",st,()=>{ge.splice(0,2,...it),ke=performance.now()+15e3,it.includes("track")&&(Se=!0),d(1046),gi(),A(M("合击 15 秒，疾行和护盾","15s dash + shield")+(it.includes("insight")?M("、解锁"," + unlock"):""))});Ct.disabled=performance.now()<ke}D&&!["draft","lost","cleared"].includes(D)&&rt("close","×",()=>{D="",A()})}V=_s,Pi(0);const te=(ie,pe)=>!K.some(([De,Xe,Fe,Je])=>Math.abs(ie-De)<Fe&&Math.abs(pe-Xe)<Je),ye=new Y;let me=0,_e=0,Ve="";return{start(){},finish(){},tap(){},move(ie,pe,De){D||(R-=pe*.006,le=Ts.clamp(le+De*.005,.25,1.18))},frame(ie){const pe=Math.max(0,Math.min(.075,(ie-Le)/1e3));if(Le=ie,ie>ne&&(ne=ie+1500,!p&&!u&&!I&&Ls().week!==m.week&&(I=!0,D="",j=[],A())),D&&Ve===D&&innerWidth<900&&ie-_e<(D==="armory"?100:50))return;if(_e=ie,Ve=D,!D&&!I){const Fe=r.x+Number(s.has("KeyD"))-Number(s.has("KeyA")),Je=r.y+Number(s.has("KeyS"))-Number(s.has("KeyW"));R+=pe*2*(Number(s.has("ArrowLeft"))-Number(s.has("ArrowRight")));const ut=ie<ke?10:F==="swift"||G?7:4.6;if(Fe||Je)j=[],ye.set(Fe*Math.cos(R)+Je*Math.sin(R),0,Je*Math.cos(R)-Fe*Math.sin(R)).clampLength(0,1).multiplyScalar(pe*ut),te(Be.x+ye.x,Be.z)&&(Be.x+=ye.x),te(Be.x,Be.z+ye.z)&&(Be.z+=ye.z);else if(j.length){const mt=j[0],_t=Be.distanceTo(mt);Be.lerp(mt,g||_t<.04?1:Math.min(1,pe*ut/_t)),Be.distanceTo(mt)<.03&&(j.shift(),j.length||A())}ve(Be)!==V&&(V=ve(Be),A())}if(qe.position.copy(Be),Qe.position.set(Be.x+.52*Math.cos(R),.94+(g?0:.13*Math.sin(ie*.003)),Be.z-.52*Math.sin(R)),Qe.rotation.y=R,we&&(we.position.set(Be.x-.56*Math.cos(R),.88+(g?0:.1*Math.cos(ie*.004)),Be.z+.56*Math.sin(R)),we.rotation.y=R),ze.visible=ie<ke,g||(ze.rotation.y=ie*.004),wn.hidden=!ze.visible,ze.visible){const Fe="✦ "+Math.ceil((ke-ie)/1e3)+"s";wn.textContent!==Fe&&(wn.textContent=Fe)}ze.position.copy(Be),ke&&ie>=ke&&(ke=0,A()),Re.rotation.y=Math.atan2(Be.x-Re.position.x,Be.z-Re.position.z);const De=innerHeight>innerWidth?8.2:7.5,Xe=Math.cos(le)*De;if(X.aspect!==innerWidth/innerHeight&&(X.aspect=innerWidth/innerHeight,X.updateProjectionMatrix()),X.position.set(Be.x+Xe*Math.sin(R),1.15+Math.sin(le)*De,Be.z+Xe*Math.cos(R)),oe!=null&&oe.visible)X.position.set(80,3.1,X.aspect<1?6.8:5.3),X.lookAt(80,X.aspect<1?1.5:.65,0);else if(["boss","event","echo"].includes(D)){const Fe=p?Ae():Re,{x:Je,z:ut}=Fe.position,mt=Pe===3?0:Math.atan2(-Je,-ut);Fe.rotation.y=mt;const _t=Pe===3||H>=0&&Pe===2?X.aspect<1?9:6:X.aspect<1?6.8:4.6;X.position.set(Je+Math.sin(mt)*_t,4.5,ut+Math.cos(mt)*_t),X.lookAt(Je,X.aspect<1?1.35:.55,ut)}else X.lookAt(Be.x,.62,Be.z);g||(Ie.rotation.y=ie*7e-5),g||(Z.rotation.y=ie*25e-6,Re.position.y=.2*Math.sin(ie*.002),Me.forEach(Fe=>Fe.rotation.y=ie*.001)),!D&&ie-me>(innerWidth<900?110:75)&&(gi(),me=ie),Te&&Te(ie,ae)===!1&&(Te=null),e.render(O,X)},dispose(){i.classList.remove("islandWalk","inRuins"),Ge.remove(),O.traverse(ie=>{var pe,De;ie.isInstancedMesh&&ie.dispose(),(pe=ie.geometry)==null||pe.dispose(),(De=ie.material)==null||De.dispose()})}}}function I_({room:i,chart:e,renderer:t,glow:n,sparks:s,keys:r,exit:o,still:a,ping:l}){const c=Ls(),f=Kl[c.season],u=f[6],g=["☾","✦","◇","☀"];let d=Do(bn(),c.week);const p=ys(),x=Mr(p)[0]||Object.keys(p.friends).find(Te=>hn(Te,p).unlocked),m=x?St(x):M("引路萤火","Firefly"),h=new Sr,v=new Wl(-7,7,7,-7,.1,80);v.position.set(0,15,13),v.lookAt(0,0,0);const w=new It;h.add(w,new br(16772863,5461126,2.1));const y=new Ps(16772305,2.2);y.position.set(-6,10,4),h.add(y);const T=s(h,360,10,6,u,.18),S=[M("从左往右 ","Left to right "),M("从右往左 ","Right to left "),M("先两端后中间 ","Outer pair first "),M("先中间后两端 ","Inner pair first ")],_=[[0,1,2,3],[3,2,1,0],[0,3,1,2],[1,2,0,3]][c.pattern],E=[];_.forEach((Te,ae)=>E[Te]=c.order[ae]);function L(Te,ae,Ae,B,Be,qe=!1){const Ke=new ft(Te,qe?new Lt({color:ae}):new pn({color:ae,flatShading:!0}));return w.add(Ke),Ke.position.set(Ae,B,Be),Ke}const b=(Te,ae,Ae,B,Be,qe)=>L(new Gt(Te,Te*.91,ae,12),qe,Ae,B,Be);b(5.35,1.4,0,-.96,0,3421273);const N=b(5.2,.36,0,-.33,0,f[7]);b(5.12,.04,0,-.54,0,u);for(let Te=0;Te<3;Te++){const ae=L(new At(5.6+Te*.55,.016,4,72),Te===0?u:5462158,0,-1.15,0,!0);ae.rotation.x=Math.PI/2}for(let Te=0;Te<26;Te++){const ae=Te*2.4+c.angle,Ae=4.7+Te%4*.12,B=Ae*Math.sin(ae),Be=Ae*Math.cos(ae);Te%4===0?(b(.08,.7,B,.18,Be,5519705),L(c.season===0?new An(.5,1.35,6):new Jn(.49,0),u,B,.83,Be)):L(new Mt(.16+Te%3*.06),Te%3?f[7]:u,B,.04,Be).scale.y=1+Te%4*.5}const U=x?Is(x,h,null,n,hn(x,p)):new It;x||(h.add(U),n(U,16768902,1,0,1)),U.scale.setScalar(2.3),U.position.set(0,.8,1.35);const C=new It;h.add(C);const H=new ft(new Zt(.19,14,10),new Lt({color:16772546}));C.add(H),n(C,16760156,1.4,0,.94),C.position.set(0,.34,1.5);const G=document.createElement("div");G.id="voyage",i.append(G);const z=(Te,ae,Ae,B)=>{const Be=document.createElement(ae);return Be.textContent=Ae,B&&(Be.onclick=B),Te.append(Be),Be},O=z(G,"div","");O.className="vTop",z(O,"strong",M(f[0],f[1])+" · "+M("至 ","Until ")+c.end),z(O,"button",M("迷宫","Maze"),e),z(O,"button",M("回馆","Exit"),o);const X=z(G,"div","");X.className="vInfo";const P=z(X,"strong",""),Z=z(X,"div","");Z.setAttribute("aria-live","polite");const ue=z(X,"div",""),ve=z(ue,"button",m+" · "+M("引路","Guide"),Re),Ee=z(ue,"button","",()=>{const Te=[4,5,6].find(ae=>!d.petals.includes(ae));Te&&be(Te)}),ee=new Map;L(new an(1.25,.67,.85),12086321,0,.2,0);const ce=L(new an(1.32,.18,.93),16767618,0,.61,0,!0);for(const Te of[-.46,.46])L(new an(.11,.86,.98),16761187,Te,.28,0);L(new an(.28,.31,.15),16765569,0,.35,.44,!0),L(new Mt(.113),u,0,.35,.55,!0);for(let Te=0;Te<2;Te++){const ae=L(new At(1.16+Te*.22,.022,4,48),u,0,-.11,0,!0);ae.rotation.x=Math.PI/2}const de=[];let $=null,re=null,K=0,xe=performance.now(),q=0,J=!1;function Me(Te,ae,Ae,B){const Be=new Y(ae,.34,Ae),qe=z(G,"button",B,()=>be(Te));qe.className="vMark",qe.dataset.rune=Te;const Ke=L(new Mt(Te<4?.43:.24),Te<4?16768420:u,ae,.52,Ae,!0);n(Ke,u,1.5,0,.65),ee.set(Te,{pos:Be,b:qe,stone:Ke})}for(let Te=0;Te<4;Te++){const ae=Te*Math.PI/2+c.angle,Ae=3.4*Math.cos(ae),B=3.4*Math.sin(ae);b(.76,.4,Ae,.02,B,4340325),b(.64,.07,Ae,.25,B,u),Me(c.layout[Te],Ae,B,g[c.layout[Te]]);const Be=L(new an(1.65,.04,.085),u,Ae*.58,-.085,B*.58,!0);Be.rotation.y=-ae,de[c.layout[Te]]=Be;for(const qe of[-.32,.32]){const Ke=L(new an(.32,.055,.28),9999799,Ae*.58+qe*Math.cos(ae),-.09,B*.58+qe*Math.sin(ae));Ke.rotation.y=-ae}}for(let Te=0;Te<3;Te++){const ae=(Te+c.week%4+.5)*Math.PI/2+c.angle;Me(Te+4,3.35*Math.cos(ae),3.35*Math.sin(ae),f[8])}Me("chest",0,0,"✧");function be(Te){J||(d.chest&&Te<4&&K&&(K=0,oe()),re=Te,$=ee.get(Te).pos.clone())}function Re(){if(!J){if(d.chest&&d.echo<5){K=performance.now()+4e3,oe();return}d.chest||be(d.lit===4?"chest":c.order[d.lit])}}function oe(Te=""){const ae=d.chest&&d.echo<5;N.material.color.setHex(ae?5320819:f[7]),T.material.color.setHex(ae?16761087:u),h.background=new tt(ae?2298946:664647);for(const[B,{b:Be,stone:qe}]of ee){Be.hidden=B==="chest"?d.lit!==4||d.chest:B>=4?d.petals.includes(B):d.echo===5,qe.visible=!Be.hidden&&B!=="chest";const Ke=typeof B=="number"&&B<4&&!d.chest&&c.order.slice(0,d.lit).includes(B);B<4&&de[B].material.color.setHex((ae?c.echo.slice(0,d.echo).includes(B):Ke||d.chest)?16771729:3222614),Be.classList.toggle("lit",Ke),Be.disabled=Ke||J}ce.rotation.x=d.chest?-1:0,ce.position.y=d.chest?.93:.61,ve.hidden=d.echo===5,ve.textContent=ae?M("重看星序","Reveal code"):m+" · "+M("引路","Guide"),Ee.textContent=f[8]+" "+d.petals.length+"/3 · "+St(f[2]),Ee.disabled=d.petals.length===3;const Ae=ae?c.echo:E;P.textContent=d.echo===5?M("秘境通过 · ","Vault cleared · ")+M(f[4],f[5]):ae?M("回声秘境 ","Echo vault ")+d.echo+"/5　"+Ae.map((B,Be)=>K>performance.now()||Be<d.echo?g[B]:"·").join(" "):d.lit===4?M("✧ 打开中央宝箱","✧ Open the chest"):S[c.pattern]+Ae.map(B=>g[B]).join(" "),Z.textContent=Te||(ae?M("记住星序后依次点亮，解锁限定外观。","Repeat the code to unlock a look."):d.echo===5?M("在伙伴收藏册换装。","Equip in Collections → Friends."):M("按线索点石碑，收集三枚季节印记。","Tap runes in order. Gather 3 seasonal seals."))}function Oe(Te){const ae=Qt(B=>n_(B,c.week,Te));if(!ae){oe(M("进度已变化，请返回重进或检查存储。","Reopen the island or check storage."));return}d=ae.voyage;let Ae="";Te==="chest"?(K=performance.now()+4800,Ae="✦ "+M(...qn["beacon"+c.season])+M(" +20 月币 · 记住星序！"," +20 coins · Memorize!")):Te>=4?Ae=d.petals.length===3?St(f[2])+M(" 已入住！ +3 星砂"," joined! +3 dust"):M("季节印记 +1","Seasonal seal +1"):d.echo===5?Ae=M("外观已解锁 · 35 月币","Look unlocked · 35 coins"):(d.chest?d.echo:d.lit)===0&&(Ae=M("顺序不对，重新开始。","Wrong rune. Start again.")),l(Ae?520:760),oe(Ae)}function Ce(){const Te=innerWidth>innerHeight*1.4,ae=Math.min(innerWidth*(Te?.6:.96),innerHeight-(Te?40:212)),Ae=Math.max(7,ae/10.7),B=Te?innerWidth*.32:innerWidth*.5,Be=Te?innerHeight*.52:(innerHeight-60)*.5;v.left=-B/Ae,v.right=(innerWidth-B)/Ae,v.top=Be/Ae,v.bottom=-(innerHeight-Be)/Ae,v.updateProjectionMatrix(),v.updateMatrixWorld();for(const{pos:qe,b:Ke}of ee.values()){const Ie=qe.clone().project(v);Ke.style.left=(Ie.x+1)*50+"%",Ke.style.top=(1-Ie.y)*50+"%"}}Ce(),d.chest&&d.echo<5&&(K=performance.now()+4e3),oe(),window.addEventListener("resize",Ce);const Pe=new ql,Ue=new Dn(new Y(0,1,0),-.34);return{start(){},move(){},finish(){},tap(Te){Pe.setFromCamera(new Ye(Te.clientX/innerWidth*2-1,1-Te.clientY/innerHeight*2),v);const ae=Pe.ray.intersectPlane(Ue,new Y);ae&&Math.hypot(ae.x,ae.z)<5&&(re=null,$=ae)},frame(Te){const ae=Math.max(0,Math.min(.08,(Te-xe)/1e3));xe=Te,Te>q&&(q=Te+1500,!J&&Ls().week!==c.week&&(J=!0,K=0,$=null,oe(M("新岛已开放，请回馆重新出发。","A new island awaits. Exit and re-enter.")),ve.disabled=Ee.disabled=!0)),K&&Te>=K&&(K=0,d.echo<5&&oe());const Ae=Number(r.has("KeyD"))-Number(r.has("KeyA")),B=Number(r.has("KeyS"))-Number(r.has("KeyW"));if((Ae||B)&&($=null,C.position.x+=Ae*ae*4,C.position.z+=B*ae*4,C.position.clampLength(0,5),C.position.y=.34),$){const Be=C.position.distanceTo($);C.position.lerp($,a||Be<.04?1:Math.min(1,ae*7/Be)),C.position.distanceTo($)<.04&&($=null,re!==null&&Oe(re),re=null)}if(U.position.lerp(C.position.clone().add(new Y(.58,.53+Math.sin(a?0:Te*.003)*.11,.3)),a?1:.13),!a){T.rotation.y+=ae*.03;for(const{stone:Be}of ee.values())Be.rotation.y+=ae}t.render(h,v)},dispose(){window.removeEventListener("resize",Ce),G.remove(),h.traverse(Te=>{var ae,Ae;(ae=Te.geometry)==null||ae.dispose(),(Ae=Te.material)==null||Ae.dispose()})}}}const Iu=[["#48dbff","潮汐来信","海浪","Waves"],["#63f6bc","林间秘语","森林","Forest"],["#c4a1ff","失重漫游","飞翔","Flight"],["#909cff","午夜迷宫","迷路","Getting lost"],["#ff9dbb","旧日放映厅","家人","Family"],["#ffcc72","奇遇手记","沙漠","Desert"],["#ffa7d0","樱雨回廊","樱花","Cherry blossoms"],["#a3eaff","雪灯夜话","雪村","Snow village"],["#64dcff","守灯人的海","灯塔","Lighthouse"],["#ff995f","风的信笺","风车","Windmill"]],Ao=["tank","clock","spring","summer","fall","winter"],Js={...dl,eclipse:["蚀月羽冠","Eclipse crest"],aegis:["守望星冠","Keeper crown"],plume0:["霜羽","Frost plume"],plume1:["花羽","Bloom plume"],plume2:["海羽","Tide plume"],plume3:["枫羽","Maple plume"],aqua:["潮光羽","Tide wings"],rose:["绯樱冠","Petal crown"],star:["星环斗篷","Orbit mantle"]};function N_(i){!i.id||i.id==="SKY"||Qt(e=>{const t=e.album??(e.album={}),n=t.seen??(t.seen=[]);return n.includes(i.id)?!1:(n.push(i.id),!0)})}function ml(i,e,t){var d,p;const n=i.album||{},s=Object.keys(t.friends).map(x=>hn(x,t)),r=new Set([...n.seen||[],...Object.keys(i.claims||{}).map(x=>x.split(".")[0]),...s.flatMap(x=>x.memories.map(m=>m.id)),...e.filter(x=>x.adventure).map(x=>x.id)]),o=i.plots[0].flatMap(x=>(x==null?void 0:x.room)||[]).filter(Boolean),a=Ao.filter(x=>{var m,h,v,w,y;return((m=i.life)==null?void 0:m.stock[x])>0||o.some(T=>T.id===x)||((h=i.keepsakes)==null?void 0:h.includes(x))||((w=(v=i.life)==null?void 0:v.festivals)==null?void 0:w.some(T=>T.startsWith(x)))||x==="clock"&&((y=i.week)==null?void 0:y.paid.includes(6))}),l=e.filter(x=>r.has(x.id)),c=new Set(l.map(x=>x.hue)),f=Iu.filter(([x])=>c.has(x)).length,u=s.reduce((x,m)=>x+m.score,0),g=[["first","点灯人","Lamplighter","探索梦境","Explore dreams",l.length,1],["sea","逐浪者","Wave rider","探索不同主题","Explore themes",f,3,"aqua"],["week","月湾居民","Bay resident","领取七日成长奖励","Claim journey rewards",((d=i.week)==null?void 0:d.paid.length)||0,7,"orrery"],["friends","知心旅伴","Kindred soul","累计伙伴好感","Earn hearts",u,15,"rose"],["tales","藏星人","Star keeper","解锁小岛奇遇","Discover island tales",i.events.length,3,"tree"],["rare","寻宝家","Treasure hunter","集齐不同珍藏","Collect rare items",a.length,3,"star"],["worlds","梦境绘图师","Dream cartographer","探索不同主题","Explore themes",f,10],["evolve","星契导师","Spirit mentor","进化伙伴","Evolve spirits",s.filter(x=>x.form).length,3],["library","百梦馆长","Grand archivist","探索不同梦瓶","Explore bottles",l.length,100],["master","星灵守护者","Spirit guardian","培养大师伙伴","Master spirits",s.filter(x=>x.master).length,3],["seasons","四季拾光者","Season collector","集齐四季灯","Collect seasonal lamps",a.filter(x=>Ao.indexOf(x)>1).length,4],["month","守夜人","Night watch","累计签到","Check in",((p=i.week)==null?void 0:p.count)||0,30]];return{a:n,friends:s,visited:r,found:a,tasks:g,n:f}}function U_(i,e,t,n){const s=ml(i,e,t).tasks.find(a=>a[0]===n);if(!s||s[5]<s[6])return!1;const r=i.album??(i.album={}),o=r.paid??(r.paid=[]);return o.includes(n)?!1:(o.push(n),r.title=n,qn[s[7]]&&(sn(i,Date.now()),Nt(i,s[7],1)),!0)}function F_(i,e,t){const n=(a,l,c,f)=>{const u=document.createElement(l);return u.textContent=c,f&&(u.onclick=f),a.append(u),u},s=n(i,"button","",o);s.id="albumOpen";function r(){try{const{a,tasks:l}=ml(bn(),e,ys()),c=l.find(u=>u[0]===a.title),f=l.filter(u=>{var g;return u[5]>=u[6]&&!((g=a.paid)!=null&&g.includes(u[0]))}).length;s.textContent=(c?"✧ "+M(c[1],c[2])+" · ":"")+M("成就与图鉴","Collections")+(f?"  ✦ "+f:"")}catch{s.hidden=!0}}r();function o(){const a=n(document.body,"dialog","");a.id="album",a.ariaLabel=M("成就与图鉴","Collections");const l=n(a,"div","");l.className="albumTop";const c=n(l,"strong","");n(l,"button","×",()=>a.close()).ariaLabel=M("关闭","Close");const f=n(a,"div","");f.className="albumTabs";const u=n(a,"small","");u.setAttribute("role","status");const g=n(a,"div","");g.className="albumGrid";let d=0;const p=[M("成就","Awards"),M("梦境","Dreams"),M("伙伴","Friends"),M("珍藏","Rare")].map((m,h)=>n(f,"button",m,()=>{d=h,x(),g.scrollTop=0}));function x(m=""){var C,H,G,z,O;const h=g.scrollTop,v=ys(),w=bn(),{tasks:y,visited:T,found:S,friends:_,a:E,n:L}=ml(w,e,v),b=E.paid||[],N=(X,P)=>{const Z=n(g,"div","");return n(Z,"strong",X),n(Z,"small",P),Z};function U(X,P){const Z=Qt(X);r(),x(Z?P:M("未保存，请重试","Could not save. Try again."))}if(p.forEach((X,P)=>X.setAttribute("aria-pressed",String(d===P))),g.replaceChildren(),c.textContent=[M("终身成就","Lifetime awards")+" · "+b.length+"/"+y.length,M("梦境图鉴","Dream atlas")+" · "+L+"/10",M("伙伴收藏册","Companions")+" · "+_.length,M("珍藏","Rare finds")+" · "+(S.length+(((C=w.beacons)==null?void 0:C.length)||0)+(((H=E.plumes)==null?void 0:H.length)||0)+(((G=w.visitors)==null?void 0:G.filter(X=>X!=="织夜").length)||0))+"/18"][d],u.textContent=m||[M("领奖后自动佩戴称号，可随时更换。","Claim a title to wear it. Switch anytime."),M("进入梦瓶点亮主题，试飞不计入。","Visit a personal dream to light its theme."),M("在梦里交谈结识伙伴。外观会随伙伴登岛、入梦。","Meet friends in dreams. Looks travel with them."),M("已获得的物品放置或出售后仍会留在图鉴。","Placed or sold items stay in your collection.")][d],d===0){const X=P=>b.includes(P[0])?2:P[5]>=P[6]?0:1;for(const[P,Z,ue,ve,Ee,ee,ce,de]of y.sort(($,re)=>X($)-X(re))){const $=Js[de]?M("外观 · ","Look · ")+M(...Js[de]):de?M("家具 · ","Decor · ")+M(...qn[de]):"",re=N("✧ "+M(Z,ue),M(ve,Ee)+"  "+Math.min(ee,ce)+"/"+ce),K=n(re,"progress","");K.max=ce,K.value=ee,$&&n(re,"small",$);const xe=b.includes(P);if(xe||ee>=ce){const q=n(re,"button",E.title===P?M("佩戴中","Wearing"):xe?M("佩戴","Wear"):M("领取","Claim"),()=>U(J=>{var Me;return xe?(Me=J.album)!=null&&Me.paid.includes(P)?(J.album.title=P,!0):!1:U_(J,e,v,P)},M("已佩戴 · ","Wearing · ")+M(Z,ue)+(de&&!xe?Js[de]?M(" · 在伙伴页换装"," · Dress up in Friends"):M(" · 进屋摆放家具"," · Place inside a house"):"")));q.disabled=E.title===P,q.dataset.award=P}}}else if(d===1){const X=new Map;e.forEach((P,Z)=>{X.has(P.hue)||X.set(P.hue,[]),X.get(P.hue).push(Z)});for(const[P,Z,ue,ve]of Iu){const Ee=X.get(P)||[],ee=Ee.filter(de=>T.has(e[de].id)).length,ce=N((ee?"✦ ":"◇ ")+St(Z),Ee.length?M("已探索 ","Visited ")+ee+"/"+Ee.length:M("线索 · ","Hint · ")+M(ue,ve));if(ce.style.borderLeftColor=P,Ee.length){let de=Ee.find(K=>!T.has(e[K].id))??Ee[0];const $=()=>T.has(e[de].id)?M("重温","Replay"):M("探索","Explore");if(Ee.length>1){const K=n(ce,"select","");K.ariaLabel=St(Z);for(const xe of Ee){const q=e[xe];n(K,"option",(T.has(q.id)?"✦ ":"◇ ")+q.date+" · "+q.symbols).value=xe}K.value=de,K.onchange=()=>{de=Number(K.value),re.textContent=$()}}else n(ce,"small",e[de].date+" · "+e[de].symbols);const re=n(ce,"button",$(),()=>{a.close(),t(de)})}}}else if(d===2){const X=y.filter(P=>b.includes(P[0])&&Js[P[7]]).map(P=>P[7]);E.aegis&&X.push("aegis"),E.eclipse&&X.push("eclipse"),X.push(...E.mantles||[]),X.push(...(E.plumes||[]).map(P=>"plume"+P));for(const P of _){const Z=N(St(P.id)+(Mr(v).includes(P.id)?M(" · 在队"," · Team"):""),"♥ "+P.score+" · "+P.memories.length+M(" 场梦"," dreams")+" · "+St(P.nature));if(n(Z,"small",P.form?St(P.form.name):P.unlocked?M("已结契","Bonded"):M("2 场梦和 5 ♥ 后可组队","Team up at 2 dreams and 5 ♥")),X.length)for(const ue of["",...X]){const ve=n(Z,"button",ue?M(...Js[ue]):M("原貌","Original"),()=>U(Ee=>{var ce;const ee=(ce=Ee.album).skins??(ce.skins={});return ee[P.id]=ue,!0},M("换装成功，下次见面生效","Equipped for your next meeting")));ve.disabled=(((z=E.skins)==null?void 0:z[P.id])||"")===ue,ve.dataset.skin=ue}}for(const P of["白狐狸","白鹿","猫头鹰","鲸鱼","兔子"])v.friends[P]||N("◇ "+St(P),M("试着梦见它，再和它说说话。","Dream of this friend and say hello."))}else{Ss.forEach((X,P)=>{var ue;const Z=(ue=E.chapters)==null?void 0:ue.includes(P);N((Z?"✦ ":"◇ ")+M(...X.name)+" · "+M(...qn["totem"+P]),Z?M(...X.story):M("同一周打开暗箱并击败守护者。","Open the cache and defeat the keeper in one week."))}),E.lore&&!((O=E.chapters)!=null&&O.length)&&N(M("✦ 守护者的誓言","✦ The keeper’s oath"),M("第一只迷路的伙伴把钥匙藏在岔路尽头，自己留下来为后来者点灯。","The first lost companion hid the key in a dead end and stayed to light the way.")),Kl.forEach((X,P)=>{var Ee,ee,ce;const Z=[(Ee=w.visitors)==null?void 0:Ee.includes(X[2]),(ee=w.beacons)==null?void 0:ee.includes(P),(ce=E.plumes)==null?void 0:ce.includes(P)],ue=[St(X[2]),M(...qn["beacon"+P]),M(X[4],X[5])],ve=N(X[8]+" "+M(X[0],X[1])+" · "+Z.filter(Boolean).length+"/3",M("每周探险 · 印记 / 宝箱 / 秘境","Weekly · Seals / Chest / Vault"));ue.forEach((de,$)=>n(ve,"small",(Z[$]?"✦ ":"◇ ")+de))});for(const X of Ao)N((S.includes(X)?"✦ ":"◇ ")+Tn(X),S.includes(X)?M("已收藏","Collected"):Ao.indexOf(X)<2?M("在小岛「生活」制作","Craft in Island Life"):M("在对应季节的活动中兑换","Redeem at the seasonal festival"))}g.scrollTop=h}x(),a.onclose=()=>a.remove(),a.showModal()}return r}const gl=[{wood:2},{dew:2},{dust:2},{wood:3,dew:2},{fish:2},{ore:3},{coin:30}],Nu=[{coin:8},{wood:3},{dust:3},{dew:4},{coin:15},{wood:4,dust:2},{clock:1,coin:50}],Wn=[["窗边的信","Window Letter","用建房礼包建一间小屋，再邀我入住吧。","Build a lodge with your kit and invite me in.","home"],["瓶中寻星","Starlight","点梦瓶进入自己的梦，跟着光收集一枚碎片。没有梦瓶就先记梦吧。","Enter your own bottle and follow the light to a fragment. Write a dream first if needed.","dream"],["月湾采集","Gather","在「生活」钓鱼或采矿，成功两次就好。","Catch fish or mine twice in Life.","gather"],["新岸线","New shores","攒齐 4 星木、2 月露、2 星砂，和我扩建小岛。","Gather 4 wood, 2 dew and 2 dust to grow our island.","expand"],["花间访客","Garden Visitor","种花浇水，花开后别急着收，留在岛上等我带来萤火虫。","Water a flower. Leave it in bloom and stay on the island until I visit.","plant"],["小小心愿","Make a wish","去「生活」看看伙伴的心愿，送出一份礼物。","Visit Wishes in Life and give a friend a gift.","wish"],["月湾合奏","Moon Bay Duet","在两场梦中与另一位伙伴攒够 5 ♥。放一件装饰，留在岛上等两位居民相聚。","Earn 5 ♥ with another friend across two dreams. Place decor and stay for two residents to meet.","decor"]];function ur(i,e=Date.now()){var l;const t=i.week||{count:0,paid:[]},n=[0,1,2].map(c=>i.events.some(f=>f.which===c)),s=i.gathers||0,r=[n[0],Object.keys(i.claims||{}).some(c=>c.includes(".piece")),s>=2,!!i.level,n[1],Object.values(((l=i.life)==null?void 0:l.thanks)||{}).some(Boolean),n[2]],o=r.map((c,f)=>f<t.count&&c&&!t.paid.includes(f)),a=pi(e).serial;return{w:t,today:a,can:t.last==null||a>t.last,done:r,ready:o,n:s}}function O_(i,e,t=Date.now()){const{w:n,today:s,can:r,ready:o}=ur(i,t);let a;if(e===-1){if(!r)return;a=gl[n.count%7],n.count++,n.last=s}else{if(!Number.isInteger(e)||!o[e])return;n.paid.push(e),a=Nu[e]}i.week=n,sn(i,t);for(const[l,c]of Object.entries(a))Nt(i,l,c);return a}const to=i=>Object.entries(i).map(([e,t])=>Tn(e)+" ×"+t).join(" · ");function Uu(i,e){return!i.starter&&[0,4,5,6].includes(e)?M("先领一位伙伴，带它登岛吧。","Adopt a companion and visit the island together."):M(Wn[e][2],Wn[e][3])}function B_(i){var a;if(!((a=i.starter)!=null&&a.paid))return"";const{w:e,ready:t,can:n,done:s}=ur(i),r=Wn.findIndex((l,c)=>c<e.count&&!s[c]),o=t.some(Boolean)?M("礼物准备好啦，点领奖吧！","Your gift is ready. Tap Claim!"):r>=0?Uu(i,r):n?M("今天的签到礼物还在等你！","Your check-in gift is waiting!"):"";return o?St(i.starter.name)+" · "+o:""}function Fu(i,e,t=()=>{}){const n=document.createElement("button");n.className="weekBtn",i.prepend(n);function s(r){var a;const o=ur(r);if(n.textContent=o.can?M("✦ 签到","✦ Check in"):o.ready.some(Boolean)?M("✦ 领奖","✦ Claim"):M("七日成长","Journey"),i.tagName==="SECTION"&&((a=r.starter)!=null&&a.name)){const l=Wn.findIndex((c,f)=>f<o.w.count&&!o.done[f]);n.textContent=St(r.starter.name)+" · "+(!o.can&&!o.ready.some(Boolean)&&l>=0?M(Wn[l][0],Wn[l][1])+" ›":n.textContent)}}try{s(bn())}catch{n.hidden=!0}return n.onclick=()=>{const r=document.createElement("dialog");r.id="weekBook",r.setAttribute("aria-label",M("七日成长","Seven-day journey")),document.body.append(r);const o=setInterval(()=>{var c;r.open&&ur(bn()).can&&((c=r.querySelector("#dailyCheck"))!=null&&c.disabled)&&l()},3e4);r.onclose=()=>{clearInterval(o),r.remove()};const a=(c,f,u,g)=>{const d=document.createElement(f);return d.textContent=u,c.append(d),g&&(d.onclick=g),d};function l(c=""){var _,E;const f=bn(),{w:u,can:g,done:d,ready:p,n:x}=ur(f);s(f),r.replaceChildren(),r.scrollTop=0;const m=a(r,"header","");a(m,"strong",M("七日成长","Seven-day journey")+" · "+Math.min(7,u.count)+"/7"),a(m,"button","×",()=>r.close()).ariaLabel=M("关闭","Close"),a(r,"small",c||M("每天签到解锁一项，漏签不重置。每签到七次循环发奖。","Check in to unlock a step. Missed days won’t reset progress. Gifts repeat every 7 visits.")).setAttribute("role","status");function v(L){let b;const N=Qt(U=>!!(b=O_(U,L)));N&&t(N),l(N?"✦ +"+to(b):N===!1?M("存储空间不足","Check storage"):M("进度已更新","Progress updated"))}const w=a(r,"button",g?M("今日签到 · ","Check in · ")+to(gl[u.count%7]):M("✓ 已签到 · 明日 ","✓ Checked in · Next ")+to(gl[u.count%7]),()=>v(-1));w.disabled=!g,w.id="dailyCheck";const y=p.indexOf(!0)>=0?p.indexOf(!0):Wn.findIndex((L,b)=>!u.paid.includes(b)&&!d[b]&&b<u.count),T=((_=f.starter)==null?void 0:_.name)||Object.keys(((E=f.life)==null?void 0:E.jobs)||{})[0],S=a(r,"p",(T?St(T):M("守梦人","Dream keeper"))+" · "+(y<0?u.paid.length===7?M("七段旅程都完成了！明天再一起看海吧。","All seven complete! Meet me by the sea tomorrow."):M("明天再来找我吧。","See you tomorrow."):p[y]?M("做到了！快收下礼物吧。","You did it! Claim your gift."):Uu(f,y)));g&&y<0&&u.count<7&&(S.textContent=(T?St(T):M("守梦人","Dream keeper"))+" · "+M("签到后和我一起出发吧！","Check in and join me!")),Wn.forEach(([L,b,,,N],U)=>{const C=a(r,"div",""),H=a(C,"div",U+1+" · "+M(L,b)+(U===2?" "+Math.min(x,2)+"/2":""));a(H,"small",to(Nu[U]));const G=u.paid.includes(U),z=U>=u.count,O=a(C,"button",G?"✓":z?M("未解锁","Locked"):p[U]?M("领取","Claim"):M("前往","Go"),()=>{if(p[U])return v(U);r.close(),e(N,M(Wn[U][2],Wn[U][3]))});O.disabled=G||z,O.dataset.day=U+1,U===y&&(C.className="current")})}l(),r.showModal()},s}const Ou=["白狐狸","白鹿","猫头鹰"];function gf(){var i;try{return(i=bn().starter)==null?void 0:i.name}catch{return null}}function k_(i,e){return i.starter||!Ou.includes(e)?!1:(i.starter={name:e},i.bag[1]+=2,!0)}function po(i){return!i.starter||i.starter.paid?-1:i.events.some(e=>e.which===0)?2:i.plots[0].some(Boolean)?1:0}function z_(i,e){return po(i)!==e?!1:e===0?(i.starter.kitUsed||(Qs.cottage[3].forEach((t,n)=>i.bag[n]+=t),i.starter.kitUsed=!0),_a(i,0,0,"cottage")):e===1?yf(i,0,[i.starter.name]):e!==2?!1:(i.starter.paid=!0,sn(i,Date.now()).stock.coin+=20,i.bag[2]+=3,!0)}function G_(i,e){var t;return[(t=e.starter)!=null&&t.kitUsed?M("重新放置松果屋","Restore lodge"):M("✦ 1/3  用礼包建松果屋","✦ 1/3  Build free lodge"),M("✦ 2/3  邀伙伴入住，找彩蛋","✦ 2/3  Welcome your friend"),M("✦ 3/3  拆信领 20 月币和 3 星砂","✦ 3/3  Read letter · +20 coins +3 dust")][i]}const xf="bublaxy:museum-tour:v1";function H_(i,e,t){const n=document.createElement("div");n.id="tourBar";const s=document.createElement("button");s.id="tourOpen",s.textContent=M("✧ 导览","✧ Guide");const r=document.createElement("div");r.id="tourCard",r.hidden=!0,r.innerHTML='<strong></strong><p aria-live="polite"></p><div><button id="tourSkip"></button><button id="tourGo"></button><button id="tourNext"></button></div>',n.append(e,s,r),i.append(n);const o=[[M("瓶中的梦","Dreams in bottles"),t?M("拖动环顾，轻点发光的梦瓶走近它，再点一次重温梦境。","Drag to look around. Tap a glowing bottle to approach, then tap again to enter."):M("记下一场梦，它就会变成发光的梦瓶。点梦瓶可以回到梦里。","Write a dream to light your first bottle. Tap it to return to that world."),t?M("找梦瓶","Find bottle"):M("记梦","Write"),()=>i.querySelector("#focusDream").click()],[M("伙伴家园 · 梦境小岛","Companion island"),M("从「伙伴家园」登岛，在「生活」里钓鱼、做饭。在两场梦里结识同一位伙伴，攒够 5 ♥ 就能邀它入住。","Open Spirit haven to visit your island. Tap Life to fish or cook. Meet a friend in two dreams and earn 5 ♥ to have them move in."),M("去小岛","Visit"),()=>e.click()],[M("隐藏彩蛋 · 窗边的信","Secret · Window Letter"),M("在岛上建一间小屋，等伙伴回来休息。打开「奇遇」还能找到另外两条线索。","Build a cottage and wait for a resident to rest. Open Tales for two more clues."),M("看奇遇","Tales"),()=>{var y;e.click(),(y=i.querySelector('[data-action="tab3"]'))==null||y.click()}]],a=ys(),l=Ou.filter(y=>!hn(y,a).unlocked),c=document.createElement("div");c.id="starterChoices",r.querySelector("p").after(c);let f=l[0];function u(y){f=y,Array.from(c.children).forEach((T,S)=>T.setAttribute("aria-pressed",String(l[S]===y)))}for(const y of l){const T=document.createElement("button");T.textContent=St(y),T.onclick=()=>u(y),c.append(T)}u(f);const g=()=>f&&!gf();function d(){s.textContent=g()&&r.hidden?M("✦ 领伙伴","✦ Adopt"):M("✧ 导览","✧ Guide")}d();let p=0;const x=r.querySelector("#tourSkip"),m=r.querySelector("#tourNext"),h=r.querySelector("#tourGo");function v(){if(!r.hidden){r.hidden=!0,d(),s.setAttribute("aria-expanded","false");try{localStorage.setItem(xf,"1")}catch{}}}function w(y){p=y;const[T,S,_]=o[y];r.hidden=!1,d(),s.setAttribute("aria-expanded","true"),r.querySelector("strong").textContent="✦ "+(y+1)+" / 3　"+T,r.querySelector("p").textContent=S,x.textContent=y?M("上一步","Back"):M("跳过","Skip"),h.textContent=_,m.textContent=y===2?M("完成","Done"):M("下一步","Next"),c.hidden=!!y||!g(),c.hidden||(r.querySelector("strong").textContent=M("✦ 选择你的第一位伙伴","✦ Choose a companion"),r.querySelector("p").textContent=M("限选一只，陪你登岛。赠松果屋礼包和 2 月露。","Pick one for your island. Includes a free lodge kit and 2 dew."),h.textContent=M("领取并登岛","Adopt & visit")),r.scrollTop=0}return s.onclick=()=>r.hidden?w(0):v(),x.onclick=()=>p?w(p-1):v(),m.onclick=()=>p===2?v():w(p+1),h.onclick=()=>{if(!c.hidden){if(!Qt(S=>k_(S,f))&&!gf()){r.querySelector("p").textContent=M("无法保存，请检查浏览器存储空间。","Check storage and try again.");return}v(),e.click();return}const y=o[p][3];v(),y()},{close:v,invite(){return g()?(w(0),!0):!1},start(){try{if(localStorage.getItem(xf))return}catch{}w(0)}}}const no=i=>Object.entries(i).map(([e,t])=>Tn(e)+" ×"+t).join(" · "),_f=i=>i==="fish"?M("渔夫","Fisher"):i==="ore"?M("矿工","Miner"):M("伐木工","Woodcutter"),V_=[["采集","Gather"],["厨房","Cook"],["制作","Craft"],["商店","Shop"],["心愿","Wishes"],["日历","Events"]],W_={fish:["钓到鱼","Catch a fish"],ore:["开采星矿","Mine ore"],cook:["烹饪一次","Cook a meal"],craft:["制作家具","Craft furniture"],sell:["卖出物品","Sell an item"]};function X_({ui:i,garden:e,world:t,names:n,ping:s,reset:r,still:o,note:a}){const l=document.createElement("dialog");l.id="islandLife",document.body.append(l);function c($,re,K,xe){const q=document.createElement(re);return xe&&(q.className=xe),q.textContent=K,$.append(q),q}function f($,re,K,xe,q=!1){const J=c($,"button",K);return J.dataset.life=re,J.disabled=q,J.onclick=xe,J}const u=f(i.querySelector("#islandTools"),"open",M("生活","Life"),()=>H(0)),g=c(l,"div","","lifeHead");c(g,"strong",M("月湾 · 岛上生活","Moon Bay · Island Life")),f(g,"close","×",()=>l.close()).ariaLabel=M("关闭","Close");const d=c(l,"div","","wallet"),p=c(l,"nav",""),x=V_.map(($,re)=>f(p,"tab"+re,M(...$),()=>H(re))),m=c(l,"div","","lifeContent"),h=c(l,"div","","lifeStatus");h.setAttribute("role","status");let v,w=0,y,T,S="",_=0,E,L=0;const b=performance.now(),N=M("保存失败，请检查浏览器存储空间","Check browser storage to save"),U=$=>Xi(v,$);function C($){let re=[];const K=Qt(xe=>(re=Qx(xe,n,$),!0));if(!K){u.disabled=!0,a.textContent=N;return}v=K,E=v.life.day,T=E.serial,_=Math.min(...n.map(xe=>v.life.jobs[xe].since+9e4)),re.length&&(S=re.map(xe=>St(xe.who)+" +"+no({[xe.id]:xe.n})).join(" · "),l.open||(a.textContent=S))}C(Date.now());function H($){v&&(r(),clearTimeout(y),w=$,l.open||(C(Date.now()),l.showModal()),Z(),h.textContent=S||M("所有物品自动保存在此浏览器","Items are saved in this browser."),S="",m.scrollTop=0)}l.onclose=()=>{var $;clearTimeout(y),v&&(($=e.refresh)==null||$.call(e,bn())),r()};function G($,re){clearTimeout(y);let K;const xe=Qt(J=>(K=jx(J,$,re,n),!!K));if(!xe){h.textContent=xe===!1?N:M("材料不足或奖励已领取","Missing supplies or already claimed");return}v=xe,E=v.life.day,T=E.serial,s(830);const q=m.scrollTop;Z(),m.scrollTop=q,h.textContent=$==="eat"?M("下一轮采集加成 ×","Extra yield for ")+v.life.boost+M(" 次"," gathers"):($==="wish"?St(re)+M("很开心！ "," is delighted! "):"")+"✦ +"+no(K)}const z=$=>c(m,"p",$);function O($,re){const K=c(m,"div","","lifeRow"),xe=c(K,"div","");return c(xe,"strong",$),c(xe,"small",re),K}function X(){const $=c(m,"div","","activityScene");$.innerHTML='<svg viewBox="0 0 340 124" aria-hidden="true"><circle cx="84" cy="38" r="21" fill="#ffe6b5"/><path d="M0 75L54 42L104 72L193 19L248 59L309 25L340 57V124H0Z" fill="#475982"/><path d="M0 71Q93 59 195 71T340 74V124H0Z" fill="#206888"/><path d="M0 101L39 68L71 65L130 87L76 89L66 124H0Z" fill="#3e928e"/><path d="M204 124L260 46L280 72L310 48L340 91V124Z" fill="#332d5a"/><path d="M258 95L247 67L254 56L269 83L281 61L287 81L273 98Z" fill="#8fe7fa"/><path d="M88 83H159M114 84V100M146 84V98" stroke="#e5a76d" stroke-width="6"/><path d="M35 110H55M126 117H185M175 90H213M66 78H98" stroke="#9ee9eb" stroke-width="2"/><g class="bobber"><path d="M128 78L171 44L189 96" fill="none" stroke="#ffdaa1" stroke-width="2"/><circle cx="189" cy="96" r="5" fill="#ff9868"/></g></svg>';const re=c(m,"div","","lifeActions"),K=f(re,"fish",M("抛竿","Cast line"),()=>{xe.disabled=!0,K.disabled=!0,$.classList.add("cast"),h.textContent=M("等待浮漂下沉…","Wait for the float to dip…"),y=setTimeout(()=>{s(670),K.disabled=!1,$.classList.add("bite"),K.textContent=M("收竿！","Reel in!"),h.textContent=M("上钩了，快收竿！","A bite! Reel it in."),K.onclick=()=>G("catch","fish"),y=setTimeout(()=>{Z(),h.textContent=M("鱼游走了，再试一次吧","It got away. Try again.")},o?12e3:4600)},900+Math.random()*1500)}),xe=f(re,"mine",M("采矿","Mine"),()=>{re.replaceChildren(),$.remove();const q=c(m,"div","","oreGrid");m.prepend(q);let J=0,Me=-1;function be(){let Re=(Me+1+Math.floor(Math.random()*8))%9;Me<0&&(Re=Math.floor(Math.random()*9)),Me=Re,q.replaceChildren(),h.textContent=M("点击发光的晶簇","Tap the glowing crystal")+" · "+J+"/3";for(let oe=0;oe<9;oe++){const Oe=f(q,oe===Re?"vein":"rock",oe===Re?"✦":"◆",()=>{if(oe!==Re){h.textContent=M("这是岩石，找亮起的星星","Look for the bright star.");return}s(430+J*118),++J===3?G("catch","ore"):be()});Oe.ariaLabel=oe===Re?M("晶簇","Crystal"):M("岩石","Rock")}}be()});z(M("钓鱼等浮漂下沉再收竿。采矿连续点亮三颗星。","Reel in when the float dips. Strike three glowing crystals to mine.")),n.length&&z(n.map(q=>St(q)+" · "+_f(cr(q,T))).join(" / ")),v.life.boost&&z(M("料理加成剩余 ","Meal bonus left: ")+v.life.boost)}function P(){d.replaceChildren();for(const $ of["coin","fish","ore","wood","dew","dust"])c(d,"span",Tn($)+" "+U($))}function Z(){if(clearTimeout(y),m.replaceChildren(),P(),x.forEach(($,re)=>$.setAttribute("aria-pressed",String(re===w))),w===0)return X();if(w===1||w===2){z(w===1?M("吃下料理可让每次采集多得一份，效果不能叠加。","Eat for +1 per gather. Finish one meal bonus before the next."):M("进屋选择空位摆放。收起时家具会退回背包。","Choose an empty spot inside a home. Removed pieces return to your bag."));for(const[$,re]of Object.entries(cl)){if(w===1!==["stew","grill"].includes($))continue;const K=O(Tn($)+" ×"+U($),no(re));f(K,$,M("制作","Make"),()=>G("make",$),!fl(v,re)),w===1&&f(K,"eat"+$,M("吃","Eat")+" ×"+($==="stew"?3:5),()=>G("eat",$),!U($)||!!v.life.boost)}if(w===1&&v.life.boost&&z(M("加成剩余 ","Boost left: ")+v.life.boost),w===2)for(const[$]of Object.entries(ci))!ci[$][2]&&!ci[$][3]&&$!=="coin"&&U($)&&z(Tn($)+" ×"+U($))}else if(w===3){z(M("价格单位为月币，每次交易一件。","Prices in coins. Trade one item at a time."));for(const[$,[,,re,K]]of Object.entries(ci)){if(!K)continue;const xe=O(Tn($)+" ×"+U($),"");re&&f(xe,"buy"+$,M("买 ","Buy ")+re,()=>G("buy",$),U("coin")<re),f(xe,"sell"+$,M("卖 ","Sell ")+K,()=>G("sell",$),!U($))}}else if(w===4){n.length?z(M("每 90 秒工作一次，离线最多积累 6 轮。渔夫和矿工帮你额外采集一份。每实现 3 个心愿，产量 +1，最高 3。","Residents work every 90 s, up to 6 rounds away. Fishers and miners add one to matching gathers. Each 3 wishes raise work yield by one, up to 3.")):z(M("与同一伙伴相遇两场梦并达到 5 ♥，即可入住。","Reach 5 ♥ with a friend in two dreams to welcome them home."));for(const $ of n){const re=Su($,T),K=E.wishes.includes($),xe=O(St($)+" · "+_f(cr($,T))+"　♡ "+(v.life.thanks[$]||0),K?M("谢谢你的礼物！","Thanks for the gift!"):M("今天我想要","Today I’d love ")+Tn(re)+" ×1");f(xe,"wish-"+$,K?"✓":M("赠送","Give"),()=>G("wish",$),K||!U(re))}}else{const{tasks:$,season:re,festival:K}=pi(Date.now()),[xe,q,J,Me]=re,be=v.life.festivals.includes(K),Re=O("✧ "+M(q,J),no(Me)+" → "+Tn(xe)+" +15 "+Tn("coin"));f(Re,"festival",be?"✓":M("兑换","Redeem"),()=>G("season",K),be||!fl(v,Me)),z(M("每年 3、6、9、12 月换季，限定灯可在室内摆放。每日任务于本地午夜刷新。","Seasons change in March, June, September and December. Place the special lamp indoors. Daily tasks reset at local midnight."));for(const oe of $){const Oe=E.claimed.includes(oe),Ce=O(M(...W_[oe]),"+6 "+Tn("coin")+" · +1 "+Tn("wood"));f(Ce,"claim"+oe,Oe?"✓":M("领取","Claim"),()=>G("daily",oe),Oe||!E.progress[oe])}}}const ue=new It;t.add(ue);const ve=new It,Ee=new It;ue.add(ve,Ee);function ee($,re,K,xe,q,J,Me=!1){const be=new ft(re,Me?new Lt({color:K}):new pn({color:K}));return be.position.set(xe,q,J),$.add(be),be}for(let $=0;$<6;$++)ee(ve,new an(1,.12,.3),$%2?12028526:8477012,0,.04,$*.32-.4);for(const $ of[-.41,.41])ee(ve,new Gt(.06,.07,1.4,8),8409159,$,.06,.92),ee(ve,new Zt(.105,9,7),16768904,$,.78,.92,!0);for(let $=0;$<7;$++){const re=$*2.39,K=ee(Ee,new Mt(.22+$*.024),$%2?7859967:6576263,.41*Math.cos(re),.31,.4*Math.sin(re),$%2);K.scale.y=1.7,K.rotation.z=Math.cos(re)*.34}function ce(){var K,xe;const $=Date.now();if(v&&!u.disabled&&$>=L&&(L=$+1e3,$>=_||pi($).serial!==T)&&!((K=e.drag)!=null&&K.active)){const q=T;C($),l.open&&q!==T?H(w):l.open?(P(),w!==0&&Z(),h.textContent=S):v&&((xe=e.refresh)==null||xe.call(e,v))}ue.visible=e.inside<0;const re=e.radius;ve.position.set(-re*.69,0,re*.67),ve.rotation.y=-.78,Ee.position.set(re*.78,0,re*.56)}function de($,re){if(!v||e.inside>=0||Math.floor((re-b)/1e3)%18<13)return;const K=cr($,T),xe=K==="fish"?ve.position:Ee.position;return K==="wood"?[0,1,-e.radius*.84]:[xe.x*.9,1.18,xe.z*.9]}return{tap($){if(!ue.visible||u.disabled)return!1;const re=$.intersectObjects(ue.children,!0)[0];return re?(H(0),l.querySelector(re.object.parent===ve?"[data-life=fish]":"[data-life=mine]").click(),!0):!1},get active(){return l.open},show:H,update:ce,target:de,dispose(){clearTimeout(y),l.onclose=null,l.remove()}}}function q_({world:i,cam:e,ui:t,room:n,keys:s,joy:r,reset:o,garden:a,sun:l,stars:c,still:f,terrain:u,rim:g,woods:d,moon:p,make:x,note:m}){const h=document.createElement("div");h.id="islandTools",t.querySelector("output").after(h);const v=["walk","sky","weather"].map(J=>{const Me=document.createElement("button");return Me.dataset.action=J,h.append(Me),Me}),[w,y,T]=v;y.title=M("切换时段，↻ 表示自动","Change time · ↻ means automatic"),T.title=M("切换天气，↻ 表示自动","Change weather · ↻ means automatic"),w.disabled=!a.walk;const S=new Y(0,1.37,3.55),_=new Y,E=new Y(0,1,0);let L=0,b=-.15,N=performance.now(),U=-1,C=-1,H="",G=0,z=0;const O=()=>Math.floor(Date.now()/6e4)%4,X=[M("晨曦","Dawn"),M("白昼","Day"),M("黄昏","Dusk"),M("夜晚","Night")],P=[15645074,8441582,10971810,1381440].map(J=>new tt(J)),Z=[M("晴","Clear"),M("雨","Rain"),M("雪","Snow")],ue=x(new Rs(36,64),2251143,0,-.56,0);ue.rotation.x=-Math.PI/2;const ve=[];for(let J=0;J<4;J++){const Me=x(new zl(1,1.008,96),8781814,0,-.535,0,!0);Me.rotation.x=-Math.PI/2,Me.material.transparent=!0,ve.push(Me)}const Ee=new Float32Array(540);for(let J=0;J<Ee.length;J++)Ee[J]=Math.random()*18-9;const ee=new Xt;ee.setAttribute("position",new Bn(Ee,3));const ce=new $f(ee,new Ul({color:15137279,size:.056,transparent:!0,opacity:.78}));i.add(ce);const de=new Wi(new Zt(1,10,7),new Lt({color:16772572,transparent:!0,opacity:.52,depthWrite:!1}),48),$=new Rt;for(let J=0;J<48;J++){const Me=Math.floor(J/4),be=Me*2.4,Re=15+Me%3*2,oe=J%4;de.setMatrixAt(J,$.makeScale(1.9,.36+oe%3*.32,1.1).setPosition(Math.sin(be)*Re+oe*.97,2+Me%5*.82,Math.cos(be)*Re))}const re=new Wi(new Ti(1,1),new Lt({color:11335167,transparent:!0,opacity:.49}),380);for(let J=0;J<380;J++){const Me=4.55+J*17%83/5;re.setMatrixAt(J,$.makeRotationX(-Math.PI/2).scale(new Y(.08+J%8*.08,.028,1)).setPosition(Math.sin(J*2.4)*Me,-.51,Math.cos(J*2.4)*Me))}i.add(de,re);const K=[ue,...ve,ce,de,re],xe=i.children.find(J=>J.isHemisphereLight);w.onclick=()=>{o(),a.walk(),a.walking&&(L=0,b=-.12,S.set(0,1.35,a.radius-.41),a.blocked(S.x,S.z)&&S.set(0,1.35,0)),m.textContent=a.walking?M("摇杆或 WASD 移动 · 拖动环顾 · 点房屋进入","Stick or WASD to move · Drag to look · Tap a home"):M("直接拖动物件 · 点选旋转","Drag items to move · Tap to rotate")},y.onclick=()=>{U=U===-1?(G+1)%4:U===O()?-1:(U+1)%4},T.onclick=()=>{C=C===-1?(z+1)%3:C===Math.floor(Date.now()/9e4)%3?-1:(C+1)%3};function q(J){const Me=Math.min(.08,(J-N)/1e3);N=J;const be=a.inside>=0,Re=a.walking;G=U<0?O():U,z=C<0?Math.floor(Date.now()/9e4)%3:C;const oe=[be,Re,G,z,U,C,a.radius].join("/");if(oe!==H){H=oe,n.classList.toggle("islandWalk",Re),t.classList.toggle("roaming",Re),w.textContent=Re?M("俯视","Overview"):M("漫游","Walk"),y.textContent=(U<0?"↻ ":"")+X[G],T.textContent=(C<0?"↻ ":"")+Z[z],h.hidden=be,t.querySelector("h2").textContent="✧ "+(be?a.cabin.id==="cottage"?M("松果屋","Pine Lodge"):M("观星塔","Star Tower"):M("月湾小岛","Moon Bay Island"))+" ✧",ue.material.color.set([5020602,3515050,5925023,1520745][G]),de.material.color.set([16769206,16775152,16162230,5722765][G]);for(const Pe of[...u,...K])Pe.visible=!be;ce.visible=!be&&z>0,ce.material.size=z===1?.042:.091,c.visible=!be&&G!==1;const Ce=a.radius/4.3;g.forEach(Pe=>Pe.scale.set(Ce,Pe.geometry.type==="TorusGeometry"?Ce:1,Ce)),d.forEach(Pe=>{var Ue;(Ue=Pe.userData).original??(Ue.original=Pe.position.clone()),Pe.position.x=Pe.userData.original.x*Ce*1.09,Pe.position.z=Pe.userData.original.z*Ce*1.09}),l.intensity=be?2.6:[1.9,2.45,1.7,1.32][G],l.color.set(be?16770748:[16766362,16775135,16755846,10466815][G]),xe.intensity=be?2:z?1.48:1.9,p.material.color.set(G===1?16772511:16770762),i.fog.density=be?.007:(z===1?.033:.016)*(Re?1:1/Ce);for(const Pe of u)(Pe===p||Pe.userData.celestial)&&(Pe.position.z=-a.radius-2.2)}i.background.lerp(be?P[3]:P[G],f?1:1-Math.exp(-Me*2.5)),i.fog.color.copy(i.background);const Oe=f?0:J/1e3;if(!Re&&!be&&!a.editing){const Ce=f?0:Math.sin(J/9500)*.085;p.rotation.y=Ce}if(de.rotation.y=Oe*.009,re.rotation.y=Oe*.012,re.material.opacity=.33+.15*Math.sin(Oe*1.93),ve.forEach((Ce,Pe)=>{const Ue=(Oe*.17+Pe*.25)%1;Ce.scale.setScalar(a.radius+.2+Ue*3),Ce.material.opacity=.5*(1-Ue)}),ce.visible&&!f){for(let Ce=1;Ce<Ee.length;Ce+=3)Ee[Ce]-=Me*(z===1?7:1.2),Ee[Ce]<-.5&&(Ee[Ce]+=9);ee.attributes.position.needsUpdate=!0,ce.rotation.y=Oe*(z===1?.04:.12)}if(e.aspect=innerWidth/innerHeight,e.clearViewOffset(),e.fov=Re?71:42,Re){const Ce=Pe=>Number(s.has(Pe));L+=Me*1.85*(Ce("ArrowLeft")-Ce("ArrowRight")),_.set(r.x+Ce("KeyD")-Ce("KeyA"),0,r.y+Ce("KeyS")-Ce("KeyW")+Ce("ArrowDown")-Ce("ArrowUp")).clampLength(0,1).applyAxisAngle(E,L).multiplyScalar(Me*2.7);for(const Pe of["x","z"])S[Pe]+=_[Pe],(Math.hypot(S.x,S.z)>a.radius-.16||a.blocked(S.x,S.z))&&(S[Pe]-=_[Pe]);e.position.copy(S),e.rotation.set(b,L,0,"YXZ")}else{const Ce=be||a.editing,Pe=be?3.6:a.radius+.23,Ue=Ce?Math.max(2*Pe/(.66*e.aspect),Pe*5.5):Math.max(10,8.65/e.aspect)*a.radius/4.3,Te=Ce?1.045:.39;e.position.set(0,(Ce?.55:1)+Ue*Math.sin(Te),Ue*Math.cos(Te)),e.lookAt(0,Ce?.55:1,0),innerHeight<=550&&e.aspect>1?e.setViewOffset(innerWidth,innerHeight,innerWidth*.21,0,innerWidth,innerHeight):Ce&&e.setViewOffset(innerWidth,innerHeight,0,innerHeight*.055,innerWidth,innerHeight)}e.updateProjectionMatrix(),e.updateMatrixWorld()}return{frame:q,look(J,Me){L-=J*.005,b=Ts.clamp(b-Me*.005,-1.1,1.15)},activity(J,Me){var be;return a.inside>=0?((be=a.cabin.room)==null?void 0:be.find(oe=>(oe==null?void 0:oe.id)===(G===3?"bed":G===1?"desk":"seat")))?G===3?M("在云朵床上打盹","is napping on the cloud bed"):G===1?M("正在绘制星图","is charting the stars"):M("在贝壳椅上休息","is resting in the shell chair"):M("正在房间里探险","is exploring the room"):z===1?M("在听雨声","is listening to the rain"):z===2?M("在追逐小雪花","is chasing snowflakes"):G===3?M("在数星星","is counting stars"):J%2?M("正在海边散步","is strolling by the sea"):M("在寻找今天的第一束花","is looking for flowers")},routine(J,Me){var be;if(a.inside>=0){const Re=((be=a.cabin.room)==null?void 0:be.filter(Boolean))||[],oe=Re.find(Oe=>Oe.id===(G===3?"bed":G===1?"desk":"seat"))||Re[J%Re.length];return oe?[oe.pos[0]+(J%2?.34:-.34)+Math.sin((oe.angle||0)*Math.PI/4)*.43,G===3?.82:1.14,oe.pos[1]+Math.cos((oe.angle||0)*Math.PI/4)*.43+J%3*.39]:[Math.sin(J*2.4)*1.67,.92,Math.cos(J*2.4)*1.5]}if(z===2&&Math.floor(Me/6e3)%4===3){const Re=J*2.4+(f?0:Me/1800);return[Math.sin(Re)*a.radius*.65,1.3+.24*Math.sin(Re*3),Math.cos(Re)*a.radius*.65]}if(a.plots&&(G===3||z===1)&&Math.floor((Me+J*750)/6e3)%4!==1){const Re=a.plots[0].flatMap((oe,Oe)=>oe?[Oe]:[]);if(Re.length){const[oe,Oe]=io({plots:a.plots},0,Re[J%Re.length]),Pe=(a.plots[0][Re[J%Re.length]].angle||0)*Math.PI/4;return[oe+Math.sin(Pe)*.96+(J%2?.42:-.42),.54,Oe+Math.cos(Pe)*.96]}}},dispose(){n.classList.remove("islandWalk"),o()}}}function vf(i,e){const t=(o,a,l,c,f,u,g,d=!1)=>{const p=new ft(new an(c,f,u),d?new Lt({color:g}):new pn({color:g,roughness:.6}));return i.add(p),p.position.set(o,a,l),p};if(e==="room"||e==="tower"){for(let a=0;a<12;a++)t(0,-.09,a*.5-2.75,6,.18,.49,a%2?9791323:8937812);const o=e==="tower"?3557748:7030879;for(const a of[-2,2])t(a,1.42,-3,2,2.84,.12,o);for(const a of[.4,2.62])t(0,a,-3,2,a<1?.8:.42,.1,o);t(0,1.6,-3.08,2,1.64,.05,e==="tower"?7912959:16760455,!0);for(const a of[-1,1]){const l=e==="tower"?4343428:12341871;for(let c=0;c<3;c++)t(a*(1.01+c*.112),1.54,-2.85,.145,1.95-c*.08,.11,l).rotation.z=a*.065;t(a*1.13,1.22,-2.75,.41,.08,.09,16435324),t(a*2,1.72,-2.85,.24,.47,.19,16766064,!0);for(const c of[1.47,1.98])t(a*2,c,-2.85,.33,.08,.28,16435324);t(a*2,2.36,-2.84,.032,.72,.035,16435324);for(let c=0;c<5;c++)t(1.4*a,.038,-.45+c*.43,.18,.03,.055,15052704)}t(0,.81,-2.87,2.65,.11,.35,8867659);for(const a of[-1,0,1])t(a,1.62,-2.99,.07,1.7,.12,16435324);t(0,1.6,-3,2,.06,.13,16435324);for(const a of[-3,3])t(a,.32,0,.1,.64,6,o),t(a,.68,0,.16,.07,6,16435324),t(a,1.42,-3,.17,2.86,.19,8867659);t(0,2.87,-3,6.2,.13,.2,16435324),t(0,.012,.4,2.75,.022,2.3,4279684);for(const a of[-1,1])t(a*1.28,.03,.4,.035,.01,2.2,16435324)}else if(e.startsWith("totem")){const o=Number(e.at(-1)),a=[16764265,7929343,16745419,8764927,13800191,6946788,16750974][o];if(t(0,.15,0,.78,.3,.72,4337745),t(0,.33,0,.84,.08,.78,16435324),o>=5){for(const c of[-1,1]){const f=new ft(new At(.4,.025,6,28),new Lt({color:16435324}));f.position.y=.92,f.rotation.y=c*.7,f.rotation.x=c*.55,i.add(f)}const l=new ft(o===5?new Mt(.27):new Jn(.25,1),new Lt({color:a}));l.position.y=.92,i.add(l)}else if(o===3){t(0,.89,-.31,.78,1.1,.14,a);for(let l=-2;l<=2;l++)t(l*.16,1.4-Math.abs(l)*.08,-.31,.11,.6,.11,a,!0);for(const l of[-.34,.34])t(l,.55,0,.12,.36,.72,16435324)}else{const l=new ft(new Zt(.28,16,12),new Lt({color:a}));l.position.y=1,i.add(l);for(let c=0;c<8;c++){const f=c*Math.PI/4;o===0?t(.32*Math.sin(f),.7,.32*Math.cos(f),.05,.5+c*.04,.05,16435324):t(.3*Math.sin(f),.66,.3*Math.cos(f),.15,.63,.15,o===4?16435324:o===1?8379370:9630871).rotation.z=-.65*Math.sin(f)}}}else if(e==="relic"){t(0,.12,0,.7,.24,.7,4337745),t(0,.29,0,.55,.1,.55,16435324),t(0,.84,0,.09,.95,.09,16435324,!0);for(const a of[.51,.7])t(.1,a,0,.25,.09,.09,16435324,!0);const o=new ft(new At(.24,.055,8,22),new Lt({color:16768895}));o.position.y=1.49,i.add(o),t(0,1.49,0,.14,.14,.14,8387327,!0).rotation.z=.785}else if(e==="orrery"||e==="tree"){t(0,.08,0,.55,.16,.55,4337745),t(0,.19,0,.45,.08,.45,16435324),t(0,.57,0,.09,.76,.09,16435324);const o=(a,l,c,f,u)=>{const g=new ft(a,new Lt({color:l}));return g.position.set(c,f,u),i.add(g),g};if(e==="orrery"){o(new Zt(.15,16,10),16771764,0,.95,0);for(let a=0;a<3;a++){const l=.26+a*.09,c=o(new At(l,.014,6,36),16435324,0,.95,0);c.rotation.set(.45+a*.52,a*.84,a*.3);const f=o(new Zt(.052,10,8),[16751055,8253183,10983935][a],0,0,0);c.add(f),f.position.set(l*Math.cos(a*2),l*Math.sin(a*2),0)}}else for(let a=0;a<14;a++){const l=a*2.4,c=.4-a*.023,f=.68+a*.061,u=t(0,f-.1,0,.034,.034,.034,16435324),g=new Y(Math.cos(l)*c,f-.65,Math.sin(l)*c);u.position.copy(g).multiplyScalar(.5),u.position.y+=.65,u.scale.y=g.length()/.034,u.quaternion.setFromUnitVectors(new Y(0,1,0),g.clone().normalize()),o(new Mt(.12),[8388590,13020415,16763114][a%3],g.x,f,g.z).scale.y=1.65}}else if(e.startsWith("beacon")){const o=[10481663,16755928,5832676,16759396][Number(e.slice(-1))];for(let l=0;l<5;l++){const c=.66-l*.07;t(0,.13+.23*l,0,c,.23,c,l%2?4337745:15325103)}t(0,1.17,0,.68,.1,.68,16435324),t(0,1.42,0,.38,.4,.38,o,!0);for(const l of[-.23,.23])for(const c of[-.23,.23])t(l,1.42,c,.055,.4,.055,16435324);const a=new ft(new An(.49,.42,6),new pn({color:4337745}));a.position.y=1.82,i.add(a),t(0,2.08,0,.1,.15,.1,o,!0)}else if(e==="tank"){t(0,.27,0,1.12,.54,.59,4337745),t(0,.84,0,1.08,.61,.52,1674665,!0);for(const o of[.54,1.16])t(0,o,0,1.14,.06,.61,16435324);for(const o of[-.52,.52])t(o,.84,.27,.045,.61,.045,16435324);for(let o=0;o<3;o++){const a=o*.29-.26,l=.78+.13*Math.sin(o*3.8);t(a,l,.278,.18,.09,.025,16767879,!0),t(a-.11,l,.28,.062,.062,.026,16748169,!0).rotation.z=.78}}else if(e==="clock"){t(0,.7,0,.61,1.4,.47,8867659),t(0,.4,.24,.26,.52,.04,4337745),t(0,.46,.28,.022,.43,.02,16435324),t(0,.29,.28,.13,.13,.03,16435324).rotation.z=.78,t(0,1.43,0,.71,.11,.52,16435324);const o=new ft(new Rs(.246,24),new Lt({color:16770493}));o.position.set(0,1.04,.25),i.add(o),t(0,1.11,.27,.033,.16,.02,4337745),t(.06,1.04,.27,.145,.033,.02,4337745)}else if(e==="bed")t(0,.22,0,1.04,.4,1.35,8867659),t(0,.49,0,1.08,.2,1.36,16773338),t(0,.64,.19,1.1,.15,.9,8094669),t(0,.65,-.46,.77,.18,.32,16767715),t(0,.52,-.68,1.12,.92,.09,16435324);else if(e==="desk"){t(0,.69,0,1.09,.12,.77,8867659);for(const o of[-.44,.44])for(const a of[-.3,.3])t(o,.35,a,.09,.7,.09,16435324);t(0,.76,0,.73,.025,.45,16768409),t(.17,.78,0,.27,.018,.28,5204372).rotation.y=.55}else if(e==="shelf"){t(0,.88,-.17,1.19,1.76,.13,4337745);for(const o of[-.61,.61])t(o,.88,0,.08,1.76,.41,8867659);for(let o=0;o<4;o++)if(t(0,.1+o*.53,0,1.32,.09,.42,16435324),o<3)for(let a=0;a<6;a++)t(-.47+.18*a,.34+o*.53,.05,.157,.33+a%3*.05,.28,[10016712,13260656,4351896][(o+a)%3])}else if(e==="seat"){t(0,.24,0,.69,.46,.62,4337745),t(0,.51,0,.7,.14,.62,16030632);for(let o=-2;o<=2;o++)t(.14*o,.77,-.29,.145,.66-.06*Math.abs(o),.16,16760753).rotation.z=-o*.095}else{t(0,.07,0,.42,.14,.42,8867659),t(0,.59,0,.08,1.16,.08,16435324);const o=new ft(new Zt(.29,18,12),new Lt({color:16770469}));if(e!=="light"){const l={winter:10678271,spring:16752076,summer:4386748,fall:16745545}[e];o.material.color.setHex(l);for(let c=0;c<6;c++)t(.27*Math.cos(c*1.047),1.22+.27*Math.sin(c*1.047),0,.124,.124,.11,l,!0).rotation.z=.78}o.position.y=1.22,i.add(o);const a=new ft(new At(.36,.025,6,24),new Lt({color:16435324}));a.position.y=1.22,a.rotation.x=1.1,i.add(a)}}function Y_(i,e,t,n){let s;function r(l,c){const f=l.intersectObjects(i.children,!0).find(p=>{var x;return(x=p.object.parent)==null?void 0:x.userData.handle});if(!f)return;const u=f.object.parent,[g,d]=u.userData.handle;s={group:u,row:g,i:d,inside:c,plane:new Dn(new Y(0,1,0),-f.point.y),offset:u.position.clone().sub(f.point),origin:u.position.clone()}}function o(l,c){if(!s)return;const f=l.ray.intersectPlane(s.plane,new Y);if(!f)return;f.add(s.offset);const u=[f.x,f.z].map(g=>Math.round(g*100)/100);s.valid=mo(c,s.row,s.i,u,s.inside),s.group.position.set(u[0],s.valid?0:.24,u[1]),s.to=u,e(s.valid?M("松开放置","Release to place"):M("此处放不下，松开撤回","No space here. Release to undo."))}function a(l){if(!s)return!1;const{row:c,i:f,group:u,inside:g,to:d,origin:p,valid:x}=s;return u.position.copy(p),s=null,!l&&x?(n(c,f),t(m=>{if(!mo(m,c,f,d,g))return!1;const h=g<0?m.plots[c][f]:m.plots[0][g].room[f];return h?(h.pos=d,!0):!1},M("已移动","Moved"))):l||e(M("已放回原位","Returned to the original spot")),!0}return{start:r,move:o,finish:a,get active(){return!!s}}}function K_({ui:i,note:e,world:t,make:n,orb:s,glow:r,dispose:o,ping:a,pets:l,routeWeek:c}){const f=i.querySelector("section"),u=document.createElement("output");u.id="supplies",i.querySelector("div").after(u);const g=document.createElement("div"),d=document.createElement("div");g.id="projects",d.id="workbench",f.prepend(g,d);const p=[M("建屋","Build"),M("花圃","Plant"),M("装饰","Decor"),M("奇遇","Tales")];let x=-1,m=0,h,v=!1,w=-1,y=-1,T=-1,S=!1;const _=()=>x>=0&&x<3||T>=0,E=new It;t.add(E);const L=M("收集梦境碎片、穿越星门或完成剧情，带回更多材料。","Collect fragments, cross gates or finish a dream for supplies."),b=M("无法保存，请检查浏览器存储空间。","Check your browser storage to save."),N=q=>e.textContent=q;try{h=bn()}catch{v=!0,N(b)}const U=(q,J,Me,be)=>{const Re=document.createElement("button");return Re.textContent=J,Re.onclick=Me,be&&(Re.dataset.action=be),q.append(Re),Re},C=p.map((q,J)=>U(g,q,()=>{x=x===J?-1:J,m=0,x>=0&&x<3&&(m=Math.max(0,h.plots[x].findIndex(Me=>!Me))),ee(),ce()},"tab"+J));if(v)return g.hidden=!0,h={level:0},{update(){},target(){},tap(){},feast(){},inside:-1,radius:4.3};const H=document.createElement("button");H.id="starterTask",f.prepend(H);const G=Fu(f,c,q=>{h=q,ee()}),z=f.querySelector(".weekBtn"),O=B_(h);O&&N(O),H.onclick=()=>{const q=po(h);q<0||(q===2&&(x=3,m=0),Ee(J=>z_(J,q),[M("松果屋建好了！","Your lodge is ready!"),M("窗台上多了一封信。","A letter appeared on the sill."),M("已领取 20 月币和 3 星砂！","Received 20 coins and 3 dust!")][q]))};const X=Y_(E,N,Ee,(q,J)=>{x=q,m=J}),P=U(g,"",()=>{x=x===4?-1:4,ee(),ce()},"expand"),Z=q=>{T=q,x=0,m=0,S=!1,ee(),ce(),N(M("拖动家具摆放，点击选中","Drag furniture to place it. Tap to select."))};function ue(){T=-1,x=-1,S=!1,ee(),ce(),N(M("返回小岛","Back on the island"))}const ve=q=>M(Qs[q][1],Qs[q][2]);function Ee(q,J){const Me=Qt(q);if(!Me){N(Me===!1?b:L);return}h=Me,a(784),N(J),ee(),ce()}function ee(){var Ue,Te;X.finish(!0);const q=po(h);if(z.hidden=q>=0||T>=0||x>=0,z.hidden||G(h),H.hidden=T>=0||x>=0||q<0,q>=0&&(H.textContent=G_(q,h)),g.hidden=T>=0,i.classList.toggle("interior",T>=0),P.textContent=M("扩建","Grow"),u.textContent=Bu.map((ae,Ae)=>["♧","◊","✧"][Ae]+" "+M(...ae)+" "+h.bag[Ae]).join("　"),C.forEach((ae,Ae)=>ae.setAttribute("aria-pressed",String(Ae===x))),C[3].textContent=p[3]+" "+h.events.length+"/3",d.replaceChildren(),d.hidden=x<0,f.classList.toggle("working",x>=0),x<0)return;const J=document.createElement("div");d.append(J);function Me(ae){m=(m+ae+be)%be,ee(),ce()}const be=T>=0?tc.length:x===4?1:x===3?Io.length:h.plots[x].length;U(J,"‹",()=>Me(-1),"prev").ariaLabel=M("上一个","Previous");const Re=document.createElement("strong");J.append(Re),Re.textContent=x===4?M("岛屿","Island")+" Lv."+(1+(h.level||0)):(T>=0?M("家具","Furniture"):p[x])+"　"+(m+1)+" / "+be,U(J,"›",()=>Me(1),"next").ariaLabel=M("下一个","Next"),U(J,"×",()=>{if(T>=0)return ue();x=-1,ee(),ce()},"close").ariaLabel=M("关闭","Close");const oe=document.createElement("small");if(d.append(oe),x===4){J.querySelectorAll("button").forEach((Ae,B)=>Ae.hidden=B<2);const ae=ku[h.level||0];oe.textContent=ae?M("增加一栋房屋、一块花圃和一件装饰的空间","Adds space for a home, a garden bed and a decoration."):M("已扩建到最大面积","Your island is fully expanded."),ae&&(U(d,M("扩建 · ","Expand · ")+Ji(ae),()=>Ee(Gu,M("新岸线升起了！","A new shoreline rises!")),"grow").disabled=ae.some((Ae,B)=>Ae>h.bag[B]));return}const Oe=()=>U(d,M("↻ 旋转","↻ Rotate"),()=>Ee(ae=>{const Ae=T>=0?ae.plots[0][T].room[m]:ae.plots[x][m];return Ae?(Ae.angle=((Ae.angle||0)+1)%8,!0):!1},M("已旋转 45°","Rotated 45°")),"rotate");if(T>=0){const ae=h.plots[0][T],Ae=(Ue=ae.room)==null?void 0:Ue[m];if(oe.textContent=ve(ae.id)+" · "+(Ae?M(...qn[Ae.id]):M("选择家具后拖动摆放","Choose a piece, then drag to place.")),Ae)Oe(),U(d,M("收起","Remove"),()=>Ee(B=>{const Be=B.plots[0][T].room[m];return Be?(qn[Be.id][3]&&Nt(B,Be.id,1),B.plots[0][T].room[m]=null,!0):!1},M("已收起","Removed")),"remove");else for(const[B,Be]of Object.entries(qn))Be[3]&&!Xi(h,B)||U(d,M(...Be),()=>Ee(qe=>{var nt;const Ke=(nt=qe.plots[0][T]).room??(nt.room=Array(tc.length).fill(null)),Ie=Hu(qe,0,m,T,B);if(Ke[m]||!Ie)return!1;if(Be[3]){if(!Xi(qe,B))return!1;Nt(qe,B,-1)}return Ke[m]={id:B,pos:Ie},!0},M("已摆放","Placed")),B);U(d,M("出门","Outside"),ue,"outside");return}if(x===3){const ae=h.events.find(Be=>Be.which===m),Ae=Io[m],B=[M("建好房屋，等伙伴回家休息。","Build a home and wait for a resident to rest."),M("留一朵盛开的花，等伙伴来访。","Leave a flower in bloom for a visitor."),M("摆放装饰，等两位伙伴相聚。","Place a decoration and let two friends meet.")];oe.textContent=ae?ae.actors.map(St).join(" × ")+" · "+M(Ae[0],Ae[1])+" — "+M(Ae[2],Ae[3])+" +"+Ji(Ae[4]):"◇ "+B[m];return}const Ce=h.plots[x][m];function Pe(ae,Ae,B){return U(d,Ae,()=>Ee(Be=>_a(Be,x,m,ae),B),ae)}if(Ce)if(x===1){oe.id="growing";const ae=Ii(Ce);oe.textContent=ve(Ce.id)+" · "+(ae?M("盛开","In bloom"):Math.ceil((Ce.due-Date.now())/1e3)+" s")+(Ce.tended?M(" · 伙伴照料 −15 秒"," · Tended −15 s"):"");const Ae="+"+Ji(Ce.id==="lily"?[0,3,1]:[2,1,1]);ae?Pe("harvest",M("收获 ","Harvest ")+Ae,Ae):Pe("water",Ce.water?M("已浇水","Watered"):M("浇水 −30 秒","Water −30 s"),M("嫩芽舒展开了。","The leaves unfurl.")).disabled=!!Ce.water}else{const ae=Ji(Qs[Ce.id][3]);if(oe.textContent=ve(Ce.id)+" · "+M("拖动或点空地移动","Drag or tap empty ground"),Oe(),x===0&&U(d,M("进屋","Enter"),()=>Z(m),"enter"),(Te=Ce.room)!=null&&Te.some(Boolean)){oe.textContent+=M(" · 拆除前请收起家具"," · Remove furniture before reclaiming");return}Pe("store",M("拆回材料 ","Reclaim ")+ae,"+"+ae)}else{oe.textContent=L;for(const[ae,[Ae,,,B]]of Object.entries(Qs)){if(Ae!==x)continue;const Be=Pe(ae,ve(ae)+" · "+Ji(B),ve(ae)+" ✧ "+M("已放置","Placed"));Be.disabled=B.some((qe,Ke)=>h.bag[Ke]<qe)}}}function ce(){var Oe;if(o(E),E.clear(),T>=0){const Ce=h.plots[0][T],Pe=new It;E.add(Pe),vf(Pe,Ce.id==="cottage"?"room":"tower");for(const Ue of[-2,2])r(Pe,16758384,1.7,1.68,.74).position.set(Ue,1.68,-2.72);(Oe=Ce.room)==null||Oe.forEach((Ue,Te)=>{if(!Ue)return;const ae=new It;if(E.add(ae),ae.position.set(Ue.pos[0],0,Ue.pos[1]),ae.rotation.y=(Ue.angle||0)*Math.PI/4,ae.userData.handle=[0,Te],vf(ae,Ue.id),Ue.id==="light"&&r(ae,16764800,1.6,1.2,.76),Te===m){const Ae=new ft(new At(qn[Ue.id][2],.025,6,32),new Lt({color:7929855}));Ae.rotation.x=Math.PI/2,Ae.position.y=.065,ae.add(Ae)}});return}let q,J=null;const Me=Ce=>(Ce.userData.plot=J,q?(Ce.position.sub(q.position),q.add(Ce)):E.add(Ce),Ce),be=(...Ce)=>Me(s(...Ce)),Re=(Ce,Pe,Ue,Te,ae,Ae)=>Me(n(new Gt(Te,Te*1.15,ae,10),Ae,Ce,Pe,Ue)),oe=16763765;h.plots.forEach((Ce,Pe)=>Ce.forEach((Ue,Te)=>{const[ae,Ae]=io(h,Pe,Te);q=new It,E.add(q),q.position.set(ae,0,Ae),q.rotation.y=((Ue==null?void 0:Ue.angle)||0)*Math.PI/4,Ue&&(q.userData.handle=[Pe,Te]),J=[Pe,Te];const B=h.plots[Pe][Te],Be=Pe===x&&Te===m;if((Be||!B&&x===Pe)&&(Me(n(new At([.87,.53,.52][Pe],Be?.045:.015,5,32),Be?8454143:oe,ae,.09,Ae,!0)).rotation.x=Math.PI/2),!!B)if(Pe===0){const qe=B.id==="observatory",Ke=qe?1.82:1.16;Re(ae,Ke/2,Ae,.64,Ke,qe?5334686:11693157);for(const nt of[.1,Ke])Re(ae,nt,Ae,.71,.085,oe);if(qe)be(.71,3575219,ae,Ke,Ae).scale.y=1.03,Me(n(new At(.53,.035,6,28),oe,ae,Ke+.69,Ae,!0)).rotation.z=.5;else for(let nt=0;nt<3;nt++)Me(n(new An(1-.2*nt,.86,10),[4732788,8474777,13137308][nt],ae,Ke+.39+nt*.33,Ae));be(.095,oe,ae,Ke+1.51,Ae,!0);const Ie=be(.3,oe,ae,.38,Ae+.62,!0);Ie.scale.set(.8,1.55,.4),r(Ie,oe,1.9,0,.8);for(const nt of[-.46,.46])be(.11,oe,ae+nt,Ke-.29,Ae+.46,!0)}else if(Pe===1){Re(ae,.08,Ae,.44,.17,9918068);const qe=Ii(B),Ke=B.id==="lily",Ie=qe?.77:B.water?.52:.33;Re(ae,Ie/2,Ae,.04,Ie,6344864);for(const Qe of[-1,1])be(.19,5952660,ae+Qe*.15,.28,Ae).scale.set(1,.4,.52);const nt=Ke?16756191:8584683;if(qe)for(let Qe=0;Qe<6;Qe++){const F=Qe*Math.PI/3,R=be(.138,nt,ae+Math.cos(F)*.21,Ie+Math.sin(F)*.19,Ae,!0);R.scale.set(Ke?1.45:1,Ke?.72:1.55,.8),R.rotation.z=F}const He=be(.14,qe?oe:nt,ae,Ie,Ae+.06,!0);qe&&r(He,nt,1.7,0,.8)}else{const qe=B.id==="crystal";if(Re(ae,.54,Ae,.045,1.08,oe),be(.08,16764531,ae,.64,Ae+.16,!0).scale.set(.6,1.25,1.65),B.id==="chime"){Re(ae,1.16,Ae,.39,.09,oe);for(let Ie=-1;Ie<=1;Ie++)Re(ae+Ie*.23,.85,Ae,.034,.65-.17*Math.abs(Ie),8519679)}else{const Ie=qe?7728895:oe,nt=Me(n(qe?new Mt(.37):new Zt(.253,12,8),Ie,ae,1.13,Ae,!0));nt.scale.y=1.37,r(nt,Ie,2.25,0,.94)}}})),q=null,J=null;for(const Ce of h.events)if(Ce.which===2&&(Me(n(new At(.72,.032,6,40),oe,0,1.19,0,!0)).rotation.x=1.2),Ce.which===1)for(let Pe=0;Pe<9;Pe++)be(.044,16449400,Math.sin(Pe*2.4)*1.94,.6+.54*Math.sin(Pe),1.6+.5*Math.cos(Pe),!0);y=h.plots[1].map(Ce=>+Ii(Ce)).join("")}ee(),ce();const de=performance.now();function $(q){var Re;const J=q.intersectObjects(E.children,!0).find(oe=>{var Oe;return((Oe=oe.object.parent)==null?void 0:Oe.userData.handle)||oe.object.userData.plot});if(!J){if(!_()||!(T>=0?(Re=h.plots[0][T].room)==null?void 0:Re[m]:h.plots[x][m]))return;const Oe=q.ray.intersectPlane(new Dn(new Y(0,1,0),0),new Y);if(!Oe)return;const Ce=[Oe.x,Oe.z];if(!mo(h,x,m,Ce,T)){N(M("这里没有足够的空间","Not enough space here"));return}Ee(Pe=>{var Te;const Ue=T>=0?(Te=Pe.plots[0][T].room)==null?void 0:Te[m]:Pe.plots[x][m];return!Ue||!mo(Pe,x,m,Ce,T)?!1:(Ue.pos=Ce,!0)},M("已移动","Moved"));return}const[Me,be]=J.object.parent.userData.handle||J.object.userData.plot;if(S&&Me===0)return Z(be);S=!1,x=Me,m=be,ee(),ce()}function re(){const q=new Date().toDateString();if(!h.plots[0].some(Boolean)||h.daily===q||!l().length)return;const J=l()[0].name,Me=Qt(be=>be.daily===q||!be.plots[0].some(Boolean)?!1:(be.daily=q,be.bag[1]++,be.bag[2]++,!0));Me?(h=Me,ee(),N(St(J)+M("分享星果，送来今日礼物 · 月露 +1 · 星砂 +1"," shared star fruit. Daily gift · Dew +1 · Dust +1"))):Me===!1&&N(b)}function K(q,J){const Me=Math.floor(Math.max(0,q-de)/6e3)%4;if(Me===3)return;const be=h.plots[Me],Re=be.flatMap((Ue,Te)=>Ue?[Te]:[]);if(!Re.length)return;const oe=Re[(Me===2?Math.floor(J/2):J)%Re.length],[Oe,Ce]=io(h,Me,oe),Pe=(be[oe].angle||0)*Math.PI/4;return Me===0?[Oe+Math.sin(Pe)*1.1+(J%2?1:-1)*.42,.6,Ce+Math.cos(Pe)*1.1]:[Oe+(J%2?1:-1)*(.47+.2*Math.floor(J/2)),Me===0?.62:1.3,Ce+(Me===0?1.03:.35)]}function xe(q,J){if(X.active||T>=0)return;const Me=Math.floor(q/1e3);if(Me===w)return;w=Me;const be=Math.max(0,q-de),Re=l().map(Pe=>Pe.name),oe=Math.floor(be/6e3)%4;if(!J&&Re.length&&be%6e3>1900&&oe<3){const Pe=h.plots[1].findIndex(Ue=>Ue&&!Ue.tended&&!Ii(Ue));if(oe===1&&Pe>=0&&Ee(Ue=>_a(Ue,1,Pe,"tend"),St(Re[0])+M("帮花圃浇了水。"," watered the garden.")),!(oe===0&&be<24e3&&po(h)===1)&&!h.events.some(Ue=>Ue.which===oe)&&h.plots[oe].some(Ue=>Ue&&(oe!==1||Ii(Ue)))&&(oe!==2||Re.length>=2)){const Ue=Io[oe];Ee(Te=>yf(Te,oe,Re),"✧ "+M(Ue[0],Ue[1])+" · "+M(Ue[2],Ue[3])+" +"+Ji(Ue[4]))}}y!==h.plots[1].map(Pe=>+Ii(Pe)).join("")&&(ce(),ee());const Oe=d.querySelector("#growing"),Ce=h.plots[1][m];Oe&&Ce&&!Ii(Ce)&&(Oe.textContent=Oe.textContent.replace(/\d+ s/,Math.ceil((Ce.due-Date.now())/1e3)+" s"))}return{target:K,update:xe,tap:$,feast:re,drag:X,move(q){X.move(q,h)},refresh(q){h=q,ee()},get editing(){return _()},get inside(){return T},get walking(){return S},get radius(){return zu(h)},get plots(){return h.plots},get cabin(){return h.plots[0][T]},walk(){S=!S,x=-1,ee(),ce()},blocked(q,J){return h.plots[0].some((Me,be)=>{if(!Me)return!1;const[Re,oe]=io(h,0,be);return Math.hypot(q-Re,J-oe)<.88})}}}function Z_(i,e,t,n,s,r,o,a,l,c,f){const u=new Sr,g=new un(42,1,.1,80);u.background=new tt(1381440),u.fog=new Us(3154003,.036),u.add(new br(16772863,8939770,2));const d=new Ps(16772016,2.3);d.position.set(-4,7,4),u.add(d);const p=(K,xe,q,J,Me,be=!1)=>{const Re=new ft(K,be?new Lt({color:xe}):new pn({color:xe}));return Re.position.set(q,J,Me),u.add(Re),Re},x=(K,xe,q)=>p(new Gt(K,K*.92,.22,64),q,0,xe,0),m=(K,xe,q,J,Me,be)=>p(new Zt(K,20,12),xe,q,J,Me,be),h=16766615;x(4.4,-.32,5720451),x(4.3,-.15,3372407);for(const K of[1.05,4.29])p(new At(K,.035,6,80),h,0,.01,0,!0).rotation.x=Math.PI/2;const v=[u.children[2],u.children[3],u.children[5]];x(1,.01,3775424);const w=m(1.12,16770748,0,3,-5,!0);t(w,h,7,0,.88);for(const K of[1.45,1.58])p(new At(K,.014,6,80),h,0,3,-5,!0);for(const K of u.children.slice(u.children.indexOf(w)))K.userData.celestial=!0;const y=n(u,950,9,8,16769195,.08);for(let K=0;K<13;K++){const xe=K*.31-.3,q=Math.cos(xe)*3.82,J=-Math.sin(xe)*3.82,Me=.6+K*7%5*.19;p(new Gt(.045,.11,Me),7753847,q,Me/2,J),m(.55,K%2?9788065:3438978,q,Me,J).scale.y=1.3,m(.34,14323112,q-.28,Me+.32,J+.15)}const T=u.children.slice(u.children.indexOf(y)+1),S=m(.15,16756067,0,.65,0,!0);t(S,h,1.7,0,.95);for(let K=0;K<8;K++){const xe=K*Math.PI/4,q=m(.15,16754887,.38*Math.sin(xe),.29,.38*Math.cos(xe));q.scale.set(.85,.45,1.85),q.rotation.order="YXZ",q.rotation.y=xe,q.rotation.x=-.28}const _=new Wi(new Mt(.065),new Lt,160);u.add(_);for(let K=0;K<_.count;K++){const xe=3.15+.88*Math.abs(Math.sin(K*7));_.setMatrixAt(K,new Rt().makeTranslation(xe*Math.cos(K*2.4),.1+.09*Math.sin(K),xe*Math.sin(K*2.4))),_.setColorAt(K,new tt([16756703,16769689,9108462][K%3]))}const E=u.children.slice(2);v.push(_);const L=document.createElement("div");L.id="haven",L.innerHTML='<h2>✧　月湾家园　✧</h2><div></div><section style="position:static;transform:none"><p aria-live="polite"></p><button>召集</button><button>星契组队</button><button>下一组</button><button>回馆</button></section>',i.append(L);const[b,N,U,C]=L.querySelectorAll("button"),H=L.querySelector("p"),G=ys(),z=Mr(G),O=[...new Set([...z,...Object.keys(G.friends).filter(K=>hn(K,G).unlocked)])];let X=0,P=[],Z=0;const ue=K=>K.traverse(xe=>{var q,J;xe.isInstancedMesh&&xe.dispose(),(q=xe.geometry)==null||q.dispose(),(J=xe.material)==null||J.dispose()});function ve(){for(const xe of P)u.remove(xe),ue(xe);P=O.slice(X,X+6).map(xe=>{const q=Is(xe,u,null,t,hn(xe,G));return q.name=xe,q.scale.setScalar(2.3),q});const K=va(z,G);L.querySelector("div").textContent=O.length+" 位居民　"+(K?z.join(" × ")+" · "+K.rank:"轻触星灵，听听它的心事"),H.textContent=P.length?P.map(xe=>xe.name).join("　"):"在两场梦里结识同一位伙伴，积累 5 ♥ 后入住",U.hidden=O.length<=6,b.hidden=!P.length,so(L)}ve();const Ee=K_({ui:L,note:H,world:u,make:p,orb:m,glow:t,dispose:ue,ping:r,pets:()=>P,routeWeek:f}),ee=q_({world:u,cam:g,ui:L,room:i,keys:a,joy:l,reset:c,garden:Ee,sun:d,stars:y,still:s,terrain:E,rim:v,woods:T,moon:w,make:p,note:H}),ce=X_({ui:L,garden:Ee,world:u,names:O,ping:r,reset:c,still:s,note:H});U.onclick=()=>{X=X+6>=O.length?0:X+6,ve()},b.onclick=()=>{Z=performance.now()+6500,r(784),H.textContent=P.map(K=>K.name).join("、")+"围在月泉边分享星果。",so(H),Ee.feast()},N.onclick=()=>{o(),Vu()},C.onclick=o;const de=new ql,$=new Y;function re(K){return de.setFromCamera(new Ye(K.clientX/innerWidth*2-1,1-K.clientY/innerHeight*2),g),de}return{start(K){var xe;Ee.walking||(xe=Ee.drag)==null||xe.start(re(K),Ee.inside)},move(K,xe,q,J){var Me;Ee.walking?ee.look(xe,q):J>=6&&((Me=Ee.move)==null||Me.call(Ee,re(K)))},finish(K){var xe;(xe=Ee.drag)==null||xe.finish(K)},tap(K){if(de.setFromCamera(new Ye(K.clientX/innerWidth*2-1,1-K.clientY/innerHeight*2),g),Ee.editing&&Ee.inside<0)return Ee.tap(de);const xe=de.intersectObjects(P,!0)[0];if(!xe)return ce.tap(de)||Ee.tap(de);let q=xe.object;for(;q.parent!==u;)q=q.parent;q.userData.happy=performance.now()+2e3,r(660);const J=P.find(be=>be!==q),Me=J&&va([q.name,J.name],G);H.textContent=Me!=null&&Me.count?q.name+"「和"+J.name+"一起走过 "+Me.count+" 场梦了。下次去"+Me.site+"吧！」":q.name+"「"+hn(q.name,G).voice+"」",so(H),(Ee.inside>=0||Ee.walking)&&(H.textContent=St(q.name)+" · "+ee.activity(P.indexOf(q),performance.now())),J&&(J.userData.happy=performance.now()+1500)},frame(K){ce.update(),ce.active||Ee.update(K,K<Z),ee.frame(K);const xe=s?0:K*.001;S.position.y=.64+.08*Math.sin(xe*2),S.scale.setScalar(K<Z?1.8:1),y.rotation.y=xe*.035,P.forEach((q,J)=>{const Me=K<Z&&Ee.inside<0,be=K<q.userData.happy,Re=J*6.283/P.length+1.57+xe*.36,oe=(xe+J*.28)%24,Oe=oe>18&&!Me,Ce=oe>11&&!Oe&&!Me,Pe=Oe?(J%2?2:-2)+(Math.floor(J/2)-1)*.55:Ce?J%2?.57:-.57:Math.sin(Re)*(Me?1.28:2.32),Ue=Oe?-.72+Math.floor(J/2)*.44:Ce?1.7-Math.floor(J/2)*1.48:Math.cos(Re)*(Me?1.28:2),Te=(Oe?.42:1.02)+(be?.65:0)+Math.sin(xe*(Ce?6:2)+J)*.12,ae=!Me&&(ce.target(q.name,K)||ee.routine(J,K)||Ee.target(K,J));q.scale.setScalar(Ee.inside>=0?1.57:2.3),ae&&Ee.inside>=0&&(ae[0]=Ts.clamp(ae[0],-2.6,2.6),ae[2]=Ts.clamp(ae[2],-2.6,2.6)),q.position.lerp(ae?$.set(ae[0],ae[1]+(be?.65:0)+Math.sin(xe*2)*.08,ae[2]):$.set(Pe,Te,Ue),s||!q.userData.ready?1:.055),q.userData.ready=!0,q.rotation.y=Ce||Me?-Math.sign(Pe)*1.12:Math.sin(Re)*.36,ae&&(q.rotation.y=J%2?-1:1),q.rotation.z=(ae?ae[1]<1:Oe)?1.02:Math.sin(xe*3+J)*.13}),e.render(u,g)},dispose(){ce.dispose(),ee.dispose(),ue(u),L.remove()}}}function J_(i,e,t,n){const s=document.createElement("div");s.id="quest",s.innerHTML='<div class="chapter"></div><button id="journey"></button><div id="choice" hidden><button>Keep</button><button>Release</button></div><div id="reply" role="status"></div>',i.append(s);const[r,o,a,l]=s.children,c=document.createElement("div");c.id="seal";const f=document.createElement("div");c.append(f);for(const m of e.symbols){const h=document.createElement("button");h.textContent=m,h.onclick=()=>{e.rune(m,t),x()},c.append(h)}const u=document.createElement("button");u.id="cast",u.onclick=()=>{n(),e.cast(t),x()},l.before(c,u);const g=(m,h)=>{h=St(h),m.textContent!==h&&(m.textContent=h)},d=document.createElement("div");d.id="conversation",d.setAttribute("role","dialog"),i.append(d),d.hidden=!0;let p=null;const x=()=>{var w,y,T;const m=e.talk.current;if(m!==p&&(p=m,d.hidden=!m,i.classList.toggle("talking",!!m),d.replaceChildren(),m)){n(),e.stop();const S=document.createElement("strong"),_=document.createElement("p");S.textContent="✧　"+m.name+(m.rank?"　"+m.rank:""),_.textContent=m.line,d.append(S,_),m.options.forEach(([E],L)=>{const b=document.createElement("button");b.textContent=E,b.onclick=()=>{e.talk.current===m&&(t(620+L*100),e.talk.choose(L),x())},d.append(b)}),so(d),d.scrollTop=0,d.querySelector("button").focus({preventScroll:!0})}if(m)return;const h=e.step;g(r,"✧ "+e.title+"　"+Math.min(e.index+1,e.steps.length)+" / "+e.steps.length);const v=e.talk.partner;if(u.hidden=!v||!h||e.nearby&&!e.locked||!e.locked&&e.guide,u.hidden||g(u,e.talk.pair?"♢ "+e.talk.pair.names.join(" × ")+" · "+(e.talk.pair.count>=3?"三术合一":e.talk.pair.name):"✧ "+e.talk.visitor+" · "+(e.locked?((w=v.form)==null?void 0:w.id)==="moon"?"月读解印":"点亮一纹":((y=v.form)==null?void 0:y.id)==="wind"?"乘风追踪":((T=v.form)==null?void 0:T.id)==="bloom"?"花域寻踪":"星术引路")),c.hidden=!e.locked,e.locked&&g(f,"Tap in order　"+e.code.map((S,_)=>_<e.progress?"✓":S).join("  ")),o.hidden=!h||e.locked,a.hidden=!!h||!!e.answer,h){const S=h.prompt;g(o,e.nearby?"✦ "+S+" · Act":e.guide?"Stop · "+S:"Go to "+h.label+"　"+e.distance),o.classList.toggle("ready",e.nearby)}g(l,e.message||(!h&&!e.answer?"Where should the starlight go?":"")),s.hidden=!!e.answer&&!e.message};return o.onclick=()=>{n(),e.act(t),x()},a.children[0].onclick=()=>{e.finish("keep",t),x()},a.children[1].onclick=()=>{e.finish("release",t),x()},{update:x,activate:()=>{o.hidden||o.click()}}}const $_=/小魔女|魔法师|巫师|女巫|星术师|王子|公主|女王|国王|小精灵|精灵|旅人|探险家|水手|妈妈|爸爸|奶奶|爷爷|朋友|同学|姐姐|妹妹|哥哥|弟弟|陌生人|小女孩|小男孩|老师|外婆|外公|伙伴|小孩|孩子/g,Q_=/[黑白橙橘金灰]?(?:色的?|小)?(?:狐狸|猫咪|猫(?!头鹰)|狗狗|狗|兔子|兔)/g,j_=/猫头鹰|夜枭|白鹿|小鹿|梅花鹿|鹿|鲸鱼|鲸|海豚/g,ev=/跳舞|起舞|旋转|挥手|招手|奔跑|跑步|追赶|追逐|逃跑|跳跃|蹦跳|跳起来|鞠躬|低头|哭泣|哭了|睡着|睡觉|打盹|躲藏|带路|跟随|点头|唱歌|飞翔|飞舞|飞行|飞起来/g,tv=/(?:没有|并没有|并未|并不|不会|没|别|不再|从未|不是|不想|不敢|无法|不能|不)(?:一只|一个|在|再|任何|看到|看见|正在|了|地)*$/,xl=i=>{var e;return((e=i.match(/猫头鹰|狐狸|猫|狗|兔|鹿|鲸|海豚/))==null?void 0:e[0])||i};function nv(i){var x,m;const e=i.replace(/(?:没有|没|并无|不存在|未曾)(?:看见|看到|遇到|遇见|出现)?(?:一只|一个|任何|了)?(?:猫头鹰|白鹿|小鹿|鹿|白狐狸|狐狸|小猫|猫|狗|兔子|鲸鱼|灯塔|城堡|木屋|神社|下雨|下雪|妈妈|爸爸|妹妹|哥哥)/g,""),t=[...new Set(e.match($_)||[])].slice(0,4),n=[...new Set(e.match(Q_)||[])].slice(0,3),s=[...t,...n,...e.match(j_)||[]].sort((h,v)=>v.length-h.length),r=new RegExp([...s,"我们","我","她","他","它"].join("|"),"g"),o=new Map;let a=[],l,c;for(const h of e.split(/[，。！？、；,!?\n]|然后|接着|后来|最后|随后/)){const v=[...h.matchAll(r),...h.matchAll(ev)].sort((y,T)=>y.index-T.index);let w=-1;for(const y of v){const T=y[0],S=h.slice(0,y.index);if(!tv.test(S))if(s.includes(T)||/^(我|我们|他|她|它)$/.test(T)){let _=T;if(T==="它"&&(_=c),(T==="他"||T==="她")&&(_=l),t.includes(_)?l=_:s.includes(_)&&(c=_),T==="我们"){a=t;continue}if(!_)continue;a=w>=0&&/^(和|与|跟|还有)$/.test(h.slice(w,y.index))?[...a,_]:[_],w=y.index+T.length}else for(const _ of a){if(_==="我")continue;const E=xl(_);o.has(E)||o.set(E,[]),o.get(E).push(T)}}}const f=/丢失|遗失|弄丢|丢了|找不到|寻找|找回|搜寻|藏着|藏起/.test(e),u=/迷路|受伤|走散|被困|害怕|哭泣|救出|救了|救下/.test(e),g=(x=e.match(/钥匙|项链|花束|戒指|贝壳|羽毛|信封|[一封]信(?!号)|宝石|星星|月亮|灯笼|提灯|愿灯|水晶|铃铛|蝴蝶|花瓣/))==null?void 0:x[0],d=g!=null&&g.endsWith("信")?"信笺":g||(u?"暖光":"星砂"),p=(m=e.match(/(?:交给|还给|送给|递给|送到|给了)(?:了)?([^，。！？]{1,12})/))==null?void 0:m[1];return{text:e,people:t,animals:n,actions:o,action:h=>{var v;return((v=o.get(xl(h)))==null?void 0:v.join(" "))||""},lost:f,rescue:u,item:d,gift:g,recipient:p}}const ga={星角鹿:/白鹿|小鹿|鹿/,月光猫头鹰:/猫头鹰|夜枭/,星鲸:/鲸鱼|鲸|海豚|鱼/,朱砂鸟居:/神社|鸟居|古寺|寺庙|樱花/,引航灯塔:/灯塔|海岸|海边|海岛|航海/,松林小屋:/木屋|雪夜|雪村|小屋|山村|风车/,星塔:/城堡|宫殿|塔楼|城市|小镇/,愿灯:/提灯|灯笼|愿灯|一盏/,星瓶:/星瓶|花瓶|魔法瓶/};function iv(i,e,t){var x,m;const{text:n,item:s,lost:r,rescue:o,recipient:a}=i,l=[],c=[],f=new Set;for(const h of e){const{name:v}=h;if(f.has(v))continue;f.add(v);const w=n.search(ga[v]||v);if(w<0)continue;const y=/鸟居|灯塔|小屋|星塔|愿灯|星瓶/.test(v),T=v==="松林小屋"?((x=n.match(/小屋|木屋|风车/))==null?void 0:x[0])||"木屋":v==="引航灯塔"?"灯塔":v==="朱砂鸟居"?n.includes("神社")?"神社":"鸟居":ga[v]?n.match(ga[v])[0]:v,S=i.action(v),_=y?/灯|塔/.test(v)?"点亮":T==="风车"?"转动":/小屋/.test(v)?"敲门":"唤醒":o?"安抚":/睡/.test(S)?"轻唤":/跳舞|起舞/.test(S)?"共舞":/挥手|招手/.test(S)?"挥手":"结伴",E={at:w,target:h,label:T,verb:_,kind:y?"place":"meet"};(y?c:l).push(E)}l.sort((h,v)=>h.at-v.at),c.sort((h,v)=>h.at-v.at);const u=a&&l.find(h=>a.includes(h.label)||a.includes(xl(h.label))),g=l.filter(h=>h!==u).slice(0,2),d={kind:"collect",label:s,verb:r?"找回":"拾取",at:i.gift?n.indexOf(i.gift):1/0};if(g.push(d),c.length&&g.push(...c.slice(0,2)),g.sort((h,v)=>h.at-v.at),o&&c.length&&l.length&&!u){const h=c[c.length-1],v=g.indexOf(h);v>=0&&g.splice(v,1),g.push({...h,verb:"护送至"})}u?g.push({...u,kind:"give",verb:"交给"}):r&&l.length&&!o&&g.push({...l[0],kind:"give",verb:"归还"}),(g.length===1||s==="钥匙"||t||/穿过|追逐|带路|跟着|逃离/.test(n))&&g.splice(g.at(-1).kind==="give"?g.length-1:g.length,0,{kind:"cross",label:t?"云上星环":"回声之门",verb:s==="钥匙"?"解锁":"穿过"});const p=u?s+"的归途":o?"迷途相遇":r?"失落的"+s:t?"逐风之旅":c.length?c[0].label+"之约":l.length?l[0].label+"的邀请":"拾光之旅";for(const h of g){const{verb:v,label:w}=h;h.prompt={归还:"把"+s+"还给"+w,共舞:"与"+w+"共舞",结伴:"邀请"+w+"同行",挥手:"向"+w+"挥手",敲门:"敲响"+w+"的门",护送至:"护送"+((m=l[0])==null?void 0:m.label)+"到"+w}[v]||v+w}return{title:p,steps:g}}function sv(i,e,t){var O,X;const{text:n,item:s}=e,o=((O=t.find(P=>P.kind==="place"))==null?void 0:O.label)||(/海|鲸/.test(n)?"潮汐深处":/森林|树/.test(n)?"林间":"夜空"),[a,l,c]=/雪|冬/.test(n)?["雪中火种","积雪下面，有一团火一直没有熄灭。","❄"]:/海|船|鲸/.test(n)?["潮汐贝壳","退潮的时候，有只贝壳叫了你的名字。","≈"]:/花|神社|鹿/.test(n)?["月下花种","有一颗种子只在月光下发芽。","❀"]:["迷途星核","有颗星星一直找不到回家的路。","✦"],f=((X=t.find(P=>P.kind==="meet"||P.kind==="give"))==null?void 0:X.label)||"守梦人";function u(P){return/狐/.test(P)?"嘘，听听我尾巴上的铃声。":/鹿/.test(P)?"我角上的光，能照见藏起来的路。":/猫头鹰/.test(P)?"咕，我在树梢看见了另一条路。":/猫/.test(P)?"喵，月亮把秘密藏在了爪印里。":/狗/.test(P)?"汪！我闻到一条熟悉的小路。":/兔/.test(P)?"我的耳朵听见了地下的回声。":/鲸/.test(P)?"跟着我的歌声，别怕深水。":/奶奶|外婆|妈妈/.test(P)?"慢些走，我还记得你小时候的愿望。":/妹妹|弟弟/.test(P)?"你终于来了！我想给你看个秘密。":"我在"+o+"等你很久了。"}const g=e.rescue?"我一路走到这里，却找不到回去的路。":e.lost?"我知道"+s+"掉在哪里了。":/伤心|难过|孤独|哭/.test(n)?"你不用一个人走完这段路。":"你也听见那阵回声了吗？",d=t.find(P=>["meet","give"].includes(P.kind))||t[0],p=[],x=new Set,m=Wu(i),h=m?va(Mr()):null,v=t.filter(P=>P.kind==="meet"||P.kind==="give").map(P=>P.label).find(P=>{var Z;return(Z=No(i,P))==null?void 0:Z.memories.some(ue=>ue.id!==i.id)}),w=m||v,y=w&&No(i,w),T=y==null?void 0:y.memories.find(P=>P.id!==i.id),S=m?y??hn(m):null,_=S==null?void 0:S.form,E=m&&T;function L(P,Z){const ue=No(i,P);return ue?ue.line+" "+Z:Z}let b="direct",N=null;function U(P,Z,ue){const ve=hn(P);N={name:P,line:Z,options:ue,rank:i.id==="SKY"||P==="守梦人"?"":ve.rank+" ♥ "+ve.score}}function C(P,Z){const ue=P.label;if(P===d)U(f,L(f,u(f)+g),[["一起继续走",Z],["问起另一条路",()=>{U(f,l+" 如果绕道去找它，你愿意吗？",[["去找"+a,()=>{b="detour",t.splice(t.indexOf(P)+1,0,{kind:"secret",label:a,verb:"探查",prompt:"探查"+a}),Z()}],["先完成约定",Z]])}]]),T&&N.options.push([E?"✦ 与"+w+"缔结星契":"✧ 追寻"+w+"的旧梦",()=>{U(w,y.line+" 那场梦留下了一盏灯。我们把它带来吧。",[["接起两场梦",()=>{b=E?"pact":"memory",t.splice(t.indexOf(P)+1,0,{kind:"beacon",label:"旧梦之灯",prompt:"唤回《"+T.title+"》",memory:!0}),Z()}],["留在此刻",Z]])}]),_&&N.options.push(["✦ "+w+" · "+_.site,()=>{t.splice(t.indexOf(P)+1,0,{kind:"beacon",trial:!0,label:_.site,prompt:"与"+w+"探查"+_.site}),Z()}]),h!=null&&h.count&&N.options.push(["♢ 双人秘境 · "+h.site,()=>{t.splice(t.indexOf(P)+1,0,{kind:"beacon",duo:!0,label:h.site,prompt:h.action}),Z()}]);else if(P.duo)U(m,h.line,[["听听"+h.names[1]+"的想法",()=>U(h.names[1],h.reply,[[h.action,()=>{b="duet",Z()}],["留待下次",Z]])]]);else if(P.trial){const ve=()=>U(w,S.voice+" 《"+T.title+"》的光落在这里。"+_.story,[[_.answers[0],()=>{b="trial",Z()}],[_.answers[1],()=>U(w,"光慢慢暗了下去。要不要再试一次？",[["再试一次",ve],["让它安睡",Z]])]]);ve()}else if(P.memory)U(w,(T.gift?"你送的"+T.gift:"那束星光")+"还在。要把它带到下一场梦吗？",[["一起守护它",Z],["把光送回过去",()=>{b=E?"homecoming":"echo",Z()}]]);else if(P.kind==="secret")U(f,"它在你手心里发亮。你想把这点光留给谁？",[["送给"+f,()=>{b="bond",nr(i,f,"gift",a),Z()}],["让它照亮"+o,()=>{b="beacon",t.splice(t.indexOf(P)+1,0,{kind:"beacon",label:"许愿台",prompt:"在许愿台点灯"}),Z()}]]);else if(P.kind==="meet"||P.kind==="give"){const ve=P.kind==="give";U(ue,ve?"这是给我的"+s+"吗？我还以为再也见不到它了。":u(ue)+"要我陪你走一段吗？",[[ve?"把它交给你":"请跟我来",Z],["说起"+f,()=>U(ue,(b==="bond"?"我认得那束光。":"原来你们遇见了。")+"我会在这里留一盏灯。",[["点亮约定之灯",()=>{t.splice(t.indexOf(P)+1,0,{kind:"beacon",label:"约定之灯",prompt:"点亮约定之灯"}),Z()}]])]])}else Z()}function H(P,Z){N||U(P,L(P,u(P)),[["下一步去哪儿？",()=>U(P,Z?"去找"+Z.label+"吧。青色星芒会指路。":"你的故事已经走到尽头，下次也许会不同。",[["谢谢你",()=>{}]])],["晚点见",()=>{}]])}function G(P){const Z=N==null?void 0:N.options[P];if(!Z)return;const ue=qu(N.name);nr(i,ue,"choice",Z[0]),N.main&&x.add(ue),N.main&&p.push(N.name+" · "+Z[0]),N=null,Z[1]()}function z(P){if(b==="duet")return{named:h.ends[P?0:1],ending:h.names.join("和")+"在"+h.site+"一同"+h.action+"。"+(P?"你把这段回忆带回了伙伴家园。":"它化作星光，为后来的人指路。"),choices:p.slice()};if(b==="trial")return{named:(S.master?"星耀 · ":"")+_.ending[P?0:1],ending:w+"与你唤醒了"+_.site+"。"+_.result[P?0:1]+(S.master?" 从此，两场梦之间多了一扇只有你们能打开的星门。":""),choices:p.slice()};if(T&&["memory","pact","homecoming","echo"].includes(b))return{named:{memory:["昨日来信","隔梦相望"],echo:["回声邮局","逆流的星"],pact:["双梦守望者","并翼星河"],homecoming:["归途灯塔","穿梦信使"]}[b][P?0:1],ending:w+(["homecoming","echo"].includes(b)?"把灯送回了《"+T.title+"》。":"把《"+T.title+"》的灯带到了这里。")+(P?"两场梦在瓶中相连。":"天上多了一道星桥。"),choices:p.slice(),source:T.id};const Z=b==="bond"?P?"掌心的约定":"两颗同行星":b==="beacon"?P?"不灭的灯":"星河归途":P?"瓶底留光":"夜空来信",ue=b==="bond"?f+"收下了"+a+"，"+(P?"把一半光藏进了你的口袋。":"你们的影子化作并肩的双星。"):b==="beacon"?o+(P?"从此有了一盏永不熄灭的灯。":"亮起了一条通向银河的小路。"):f+(P?"在瓶底留下一枚印记。":"抬头看着光点飞回星空。");return{named:Z,ending:ue,choices:p.slice()}}return{visitor:m,pair:h,partner:S,complete(P){var ue;const Z=[];if(m&&x.add(m),h){x.add(h.names[1]);const ve=Xu(h,i);Z.push(ve?"双人同行 "+ve+" 场 · "+h.site:"小队羁绊未保存")}for(const ve of x){if(ve==="守梦人"||i.id==="SKY")continue;if(!nr(i,ve,"finish",P.named)){Z.push("羁绊未保存");continue}const Ee=hn(ve);Z.push(ve+" ♥ "+Ee.score+(Ee.unlocked?ve===m||ve===(h==null?void 0:h.names[1])?" · "+Ee.stage+(((ue=Ee.form)==null?void 0:ue.name)||""):" · 可邀请同行":""))}return Z.join("　")},get current(){return N},get branch(){return b},sign:c,begin(P,Z){C(P,Z),N&&P!==d&&["give","meet"].includes(P.kind)&&(N.line=L(N.name,N.line)),N&&(N.main=!0)},chat:H,choose(P){const Z=N==null?void 0:N.main;G(P),Z&&N&&(N.main=!0)},ending:z}}const $s=Math.PI*2;function rv({d:i,story:e,art:t,scene:n,group:s,put:r,shape:o,glow:a,sparks:l,heights:c,flying:f,gold:u,white:g,burst:d}){const{title:p,steps:x}=iv(e,t.targets,f),m=sv(i,e,x),h=m.visitor?Is(m.visitor,n,t,a,m.partner):null,v=m.pair,w=v==null?void 0:v.names[1],y=w&&hn(w),T=w&&Is(w,n,t,a,y),S=(j,fe)=>{var V,D,W;return((D=(V=m.partner)==null?void 0:V.form)==null?void 0:D.id)===j||((W=y==null?void 0:y.form)==null?void 0:W.id)===j||(v==null?void 0:v.index)===fe||(v==null?void 0:v.count)>=3},_=S("wind",0),E=S("moon",1),L=S("bloom",2);let b=null;function N(j){if(!(!h||!B()||m.current)){if(b=B(),nr(i,m.visitor,"skill",!0),w&&nr(i,w,"skill",!0),j(880),Ie){const fe=E?qe.length:1;for(let V=0;V<fe&&Ie;V++)He(qe[Ke],j);return}Te=!Re,Oe=v?v.names.join(" × ")+" · "+v.name+" · "+(v.count>=3?"三术合一":v.power):m.visitor+"「"+m.partner.voice+"」",Ce=Pe+2300}}const U=new Lt({color:8911615}),C=s(n),H=s(n),G=s(n),z=(j,fe,V,D)=>r(j,new ft(new At(fe,V,6,40),D)),O=new Mt(1),X=new an,{item:P}=e;if(P==="钥匙"){z(C,.16,.037,u).position.y=.2,o(C,X,u,0,-.16,0,.052,.46,.052);for(const j of[-.34,-.21])o(C,X,u,.078,j,0,.15,.044,.052);C.rotation.z=-.54}else if(/信/.test(P)){o(C,X,g,0,0,0,.65,.4,.06);for(const j of[-1,1])o(C,X,u,j*.152,.082,.04,.364,.019,.014).rotation.z=j*.58;o(C,O,U,0,0,.06,.091)}else if(/星|光|砂/.test(P))for(let j=0;j<5;j++){const fe=$s*j/5;o(C,O,u,.149*Math.sin(fe),.149*Math.cos(fe),0,.14,.24,.116).rotation.z=-fe}else if(/花|蝶|贝壳|羽毛/.test(P)){const j=new Lt({color:16759271});for(let fe=0;fe<7;fe++){const V=$s*fe/7;o(C,O,j,.15*Math.sin(V),.15*Math.cos(V),0,.109,.192,.074).rotation.z=-V}o(C,O,u,0,0,.07,.133)}else z(C,.31,.019,u),o(C,O,U,0,0,0,.18,.28,.18);a(C,5372666,1.83,0,.94),z(H,1.46,.037,U),z(H,1.56,.018,u);for(let j=0;j<10;j++){const fe=$s*j/10;o(H,O,g,Math.sin(fe)*1.51,Math.cos(fe)*1.51,0,.064,.143,.064).rotation.z=-fe}const Z=o(G,O,U,0,.35,0,.12,.24,.12);a(G,6160375,1.4,.35,.91),z(G,.42,.017,U).rotation.x=Math.PI/2;let ue=123;for(const j of i.id+i.text)ue=Math.imul(ue,31)+j.codePointAt(0)>>>0;const ve=()=>(ue=Math.imul(ue,1664525)+1013904223>>>0)/4294967296,Ee=l(n,165,2.25,4.5,10027007,.14,ve);Ee.visible=!1;const ee=ve()>.5?1:-1;C.position.set(ee*(1.1+ve()*1.45),0,-3-ve()*5),H.position.set(-ee*(1.3+ve()*1.3),0,-8-ve()*4),H.rotation.y=ee*.22;const ce=(j,fe)=>f?fe:c(j.x,j.z)+1.42,de=ce(C.position,6+ve()*3);H.position.y=ce(H.position,8+ve()*4);const $=s(n),re=s($),K=new Lt({color:16750543});for(let j=0;j<8;j++){const fe=j*$s/8;o(re,O,j%2?K:u,.27*Math.sin(fe),.27*Math.cos(fe),0,.125,.29,.093).rotation.z=-fe}a(re,16751324,2.5,0,.89);const xe=s($);z(xe,.39,.024,u),o(xe,O,g,0,0,0,.22,.46,.22),a(xe,16764528,3,0,.93);const q=new Y,J=new Y,Me=new Y;let be=0,Re=!1,oe="",Oe="",Ce=0,Pe=0,Ue,Te=!1,ae=0;const Ae=new Y,B=()=>x[be],Be=["☾","✦","❀"],qe=Array.from({length:3},()=>Be[Math.floor(ve()*3)]);let Ke=0,Ie=!1;const nt=s(H);z(nt,.62,.043,u),o(nt,new Zt(.174,20,12),u,0,.12,0,1),o(nt,X,u,0,-.11,0,.16,.41,.13),nt.visible=P==="钥匙";function He(j,fe){if(!(!Ie||!Re)){if(j!==qe[Ke]){if(L&&b===B()){Oe="花冠护住了已点亮的星纹",Ce=Pe+1800,fe(440);return}Ke=0,Oe="星纹熄灭了，按顺序再试一次",Ce=Pe+1600,fe(262);return}Ke++,fe(540+Ke*112),Oe="",Ce=0,Ke===qe.length&&(Ie=!1,nt.visible=!1,Qe(fe))}}function Qe(j){const fe=B();if(!(!fe||m.current)){if(!Re){Te=!Te;return}if(Te=!1,fe.kind==="cross"&&P==="钥匙"&&Ke<qe.length){Ie=!0,Oe="",Ce=0;return}m.begin(fe,()=>F(fe,j))}}function F(j,fe){const V=j.target;V&&(V.reaction=Pe+2250),j.kind==="meet"?(Ue&&Ue!==V&&(Ue.arrived=Ae.clone()),Ue=V,Ae.copy(V.p.position),Oe=j.verb==="安抚"?j.label+"放松下来，跟上了你":j.label+"回应了你，与你同行"):j.kind==="secret"?(Oe=m.branch==="bond"?"伙伴接住了光，身边亮起一圈星尘。":"远处浮现了一座许愿台。",Ue&&m.branch==="bond"&&a(Ue.p,16751057,2.8,1,.85)):j.kind==="beacon"?(Oe="暖光穿过了整片夜空。",a(n,16758872,8,0,.9).position.copy(q)):j.kind==="give"?(Oe=j.label+"接过了"+P+"，向你点头",Ue===V&&(Ue=null)):j.kind==="collect"?Oe="你拾起了"+P:j.kind==="cross"?Oe="门后传来你自己的回声":(Oe=j.verb==="护送至"?"暖光照亮了归途，伙伴平安到家了":j.label+"亮起了引路的光",j.verb==="护送至"&&Ue&&(Ue.arrived=q.clone(),Ue.arrived.z+=1.45,Ue=null)),d(q,Pe),fe(550+be*82),Ce=Pe+2100,Re=!1,be++,$.visible=G.visible=C.visible=H.visible=!1}function R(j,fe){if(oe||B())return;oe=j==="keep"?"收藏":"放飞";const V={title:p,answer:oe,...m.ending(j==="keep"),route:x.map(Se=>Se.prompt)},{ending:D}=V;function W(Se){const I=Se.endings||[Se.adventure].filter(Boolean);Se.endings=[V,...I.filter(ne=>(ne.named||ne.answer)!==V.named)],Se.adventure=V}W(i);let se=!1;try{const Se="dream.v1."+i.id,I=localStorage.getItem(Se);if(I){const ne=JSON.parse(I);ne.text===i.text&&(W(ne),i.endings=ne.endings,localStorage.setItem(Se,JSON.stringify(ne)),se=!0)}}catch{}Oe=[Ma(i,"end"),D+(se?" 已写入档案 ":"")+m.complete(V)].filter(Boolean).join("　"),Ce=Pe+6500,ae=Pe,fe(1174),Ee.position.copy(J),Ee.position.y-=1.3,Ee.visible=!0}function le(j,fe,V,D){Pe=V,T==null||T(fe,D,j,!!B()&&b===B(),q,-1),h==null||h(fe,D,j,!!B()&&b===B(),q),J.copy(fe);const W=B();for(const Q of t.targets)if(Q.arrived){const{x:he,z:we}=Q.arrived;Q.p.position.set(he,c(he,we),we),Q.p.rotation.y=.12*Math.sin(j)}if(Ue&&(W==null?void 0:W.kind)==="give"&&W.target===Ue&&(Ue.arrived=Ae.clone(),Ue=null),Ue){const Q=innerWidth<600,he=Q?.75:1.1,we=Q?3.6:2.4,ke=Me.set(fe.x-he*Math.cos(D)-we*Math.sin(D),0,fe.z+he*Math.sin(D)-we*Math.cos(D)),ge=j>0,ze=ge?Math.min(1,(V-(Ue.last||V))*.004):1;Ue.last=V,Ae.lerp(ke,ze);const Ge=Ue.p,Ne=/鲸|猫头鹰/.test(Ue.name);Ge.position.set(Ae.x,(f?fe.y-(Ne?-.32:1.08):c(Ae.x,Ae.z)+(Ne?2.24:0))+(ge?.08*Math.abs(Math.sin(j*6)):0),Ae.z),Ge.rotation.y=D+.34*Math.sin(j*2),Ne&&/鲸/.test(Ue.name)&&Ge.scale.setScalar(.37)}if(Ee.visible){const Q=(V-ae)/4400;Ee.rotation.y=j*.85,Ee.material.opacity=Math.max(0,1-Q),oe==="放飞"&&j?Ee.position.y=J.y-1.3+5*Q:Ee.scale.setScalar(1-.68*Math.min(Q,1)),Q>=1&&(Ee.visible=!1)}if(G.visible=!!W,C.visible=(W==null?void 0:W.kind)==="collect",H.visible=(W==null?void 0:W.kind)==="cross",$.visible=(W==null?void 0:W.kind)==="secret"||(W==null?void 0:W.kind)==="beacon",!W)return;if($.visible){const Q=W.kind==="secret";re.visible=Q,xe.visible=!Q,$.position.set(Q?-ee*4:ee*5,0,Q?6:-5),$.position.y=ce($.position,Q?7:5)+.13*Math.sin(j*2),$.rotation.y=Math.atan2(fe.x-$.position.x,fe.z-$.position.z),re.rotation.z=j*.55,q.copy($.position)}else if(C.visible)C.position.y=de+.15*Math.sin(j*1.8),C.rotation.y=.76*Math.sin(j),q.copy(C.position);else if(H.visible)q.copy(H.position);else{const Q=W.target;q.copy(Q.p.position),W.kind==="place"?(q.y=ce(q,4.8),/星塔|灯塔|小屋/.test(Q.name)&&(q.z+=2.3)):/鲸|猫头鹰/.test(Q.name)||(q.y+=1.25)}G.position.copy(q),G.position.y+=W.kind==="cross"?1.86:C.visible?.66:.95,Z.position.y=.35+.11*Math.sin(j*3),G.rotation.y=j;const se=q.x-fe.x,Se=q.z-fe.z,I=Math.hypot(se,Se,f?q.y-fe.y:0);Re=I<Le.stopDistance+.46,H.visible&&P==="钥匙"&&(H.rotation.y=Math.atan2(-se,-Se)),Re?Te=!1:Ie=!1;const ne=Math.atan2(se,-Se)+D,k="↑↗→↘↓↙←↖"[(Math.round(ne*8/$s)%8+8)%8];Le.distance=k+" "+Math.ceil(I)+" m"}const Le={talk:m,frameSpeaker(j){var Se,I;G.visible=!1;const fe=(Se=m.current)==null?void 0:Se.name,V=t.targets.find(ne=>ne.name===fe)||((I=x.find(ne=>ne.label===fe))==null?void 0:I.target);if(!V)return;const D=V.p.position.clone();D.y+=V.spirit||/猫头鹰|鲸/.test(V.name)?0:/鹿/.test(V.name)?1.35:/猫|狗|兔|狐/.test(V.name)?1.05:1.35;const W=V.spirit?1.15:/鲸/.test(V.name)?6:j.aspect<.7?2.9:2.45,se=/鲸/.test(V.name)?new Y().subVectors(j.position,D):new Y(0,0,1).applyQuaternion(V.p.quaternion);se.y=0,se.lengthSq()<.001&&(se.z=1),se.setLength(W),j.position.copy(D).add(se),j.position.y+=.24,D.y-=W*.13,j.lookAt(D)},cast:N,get boost(){return Te&&b===B()?_?(v==null?void 0:v.index)===0||(v==null?void 0:v.count)>=3?3:2:1.35:1},get stopDistance(){var j,fe;return L&&b===B()&&((j=B())==null?void 0:j.kind)!=="cross"?4:((fe=B())==null?void 0:fe.kind)==="cross"?P==="钥匙"?3.65:.65:2},title:p,steps:x,code:qe,symbols:Be,rune:He,get locked(){return Ie},get progress(){return Ke},update:le,act:Qe,finish:R,get destination(){return Te?q:null},get guide(){return Te},stop(){Te=!1},get nearby(){return Re},get step(){return B()},get index(){return be},get answer(){return oe},get message(){return Pe<Ce?Oe:""}};return Le}const xa=Math.PI*2;function ov({scene:i,group:e,shape:t,ball:n,box:s,cone:r,ink:o,gold:a,white:l,heights:c,material:f,lit:u,glow:g,moving:d,rng:p,text:x,art:m,compact:h,batch:v,flying:w}){const y=C=>C.test(x),T=f(8009282),S=f(12987942),_=f(16772561),E=f(2184310),L=(C,H)=>e(i,C,c(C,H),H),b=(C,H,G,z,O,X,P,Z)=>t(C,s,H,G,z,O,X,P,Z),N=(C,H,G,z,O)=>{const X=new Y(...G),P=new Y(...z),Z=P.clone().sub(X),ue=X.lerp(P,.5);t(C,new Gt(.64,1,1,7),H,ue.x,ue.y,ue.z,O,Z.length(),O).quaternion.setFromUnitVectors(new Y(0,1,0),Z.normalize())},U=y(/狐狸|猫咪|小狗|兔子/)?1.65:0;if(y(/鹿/)){const C=L(U,-1.45),H=m.register(C,"星角鹿"),G=f(y(/白鹿|雪鹿/)?16773858:13138759);t(C,n,G,0,.88,0,.34,.38,.61),t(C,n,G,0,1.19,.33,.235,.47,.233).rotation.x=.27;const z=e(C,0,1.57,.46);t(z,n,G,0,0,0,.33,.32,.34),t(z,n,_,0,-.108,.235,.207,.154,.183),t(z,n,o,0,-.066,.402,.076,.048,.04);for(const O of[-1,1]){t(z,n,G,O*.353,.154,0,.091,.205,.081).rotation.z=-O*.86,t(z,n,o,O*.168,.024,.282,.047,.067,.035),t(z,n,l,O*.16,.045,.31,.014);for(const Z of[-.33,.31])N(C,G,[.16*O,.07,Z],[.196*O,.88,Z],.069),t(C,n,o,O*.16,.066,Z,.075,.071,.09);for(let Z=0;Z<5;Z++)t(C,n,l,O*(.25+.056*Math.sin(Z*.79)),1+Z%2*.081,Z*.122-.26,.03);const X=[[O*.13,.2,0],[O*.23,.51,-.06],[O*.45,.68,-.1],[O*.52,.88,-.08]];for(let Z=1;Z<X.length;Z++)N(z,a,X[Z-1],X[Z],.046-Z*.006);N(z,a,X[1],[O*.17,.76,-.1],.023),N(z,a,X[2],[O*.36,.93,-.08],.021);const P=t(z,new Mt(.048),a,...X[3],1,1.53,1);g(P,16761975,.61,0,.83)}d.push(O=>{C.rotation.y=-.42+.18*Math.sin(O),z.rotation.x=Math.sin(O*.82)*.11+H.energy*.48,z.rotation.z=.09*Math.sin(O*1.44),w&&(C.position.y=4+.2*Math.sin(O))})}if(y(/猫头鹰|夜枭/)){const C=e(i),H=m.register(C,"月光猫头鹰");t(C,n,T,0,0,0,.34,.435,.28),t(C,n,_,0,-.12,.1,.26,.29,.22);for(const G of[-1,1]){t(C,r,T,G*.205,.374,0,.139,.228,.13).rotation.z=-G*.33;for(const[O,X,P]of[[_,.194,.184],[a,.312,.109],[o,.365,.084],[l,.44,.019]])t(C,n,O,G*.14,.119,X,P);const z=e(C,G*.263,.022,0);for(let O=0;O<4;O++)t(z,n,O%2?E:T,G*(.21+O*.037),.04-O*.064,0,.288,.076,.08);d.push(O=>z.rotation.z=G*Math.sin(O*5)*.54)}t(C,r,a,0,.005,.366,.057,.152,.058).rotation.x=-2.93,d.push(G=>C.position.set(1+.58*Math.sin(G*.73),(w?5.6:2.14)+.21*Math.cos(G*1.5)+H.energy,-1.36))}if(y(/神社|鸟居|古寺|寺庙|樱花/)){const C=L(0,-6.8),H=m.register(C,"朱砂鸟居");for(const z of[-1,1]){b(C,S,2*z,2,0,.34,4.9,.35),b(C,o,2*z,.3,0,.44,1,.46),b(C,a,2*z,.82,0,.45,.075,.47),b(C,o,2*z,4.06,0,.69,.18,.6);for(let O=0;O<3;O++){const X=z*(1.34-O*.388);b(C,T,X,3.23,0,.023,.55,.023);const P=t(C,n,S,X,2.92,0,.165,.203,.165);t(C,n,a,X,2.731,0,.096,.041,.096),g(P,16750135,5,0,.89)}}b(C,S,0,3.55,0,5.64,.24,.22),b(C,S,0,4.33,0,6.16,.27,.48),b(C,o,0,4.53,0,6.7,.22,.71),b(C,T,0,3.97,.16,.58,.84,.13),t(C,new Mt(.16),a,0,3.96,.26,1,1.55,.5);for(const z of[-1,1])b(C,o,z*3.39,4.62,0,.86,.21,.71).rotation.z=z*.24;const G=g(C,16756313,4,3.25,.25);d.push(z=>G.material.opacity=.19+.07*Math.sin(z)+H.energy*.62)}if(y(/灯塔|海岸|海边|海岛|航海/)){const C=L(4,-9),H=m.register(C,"引航灯塔");t(C,new _r(1),o,0,-.25,0,3,1.12,2.7);for(let X=0;X<6;X++)t(C,new Gt(1-(X+1)*.065,1-X*.065,1,16),X%2?_:S,0,X+1,0,1);t(C,new Gt(1,1,.2,16),E,0,6.55,0,1),t(C,new Gt(.58,.58,1,12),a,0,7.1,0,1),t(C,r,S,0,8,0,1,.95,1);for(let X=0;X<6;X++)b(C,o,.58*Math.sin(X*xa/6),7.1,.58*Math.cos(X*xa/6),.08,1.16,.08);const G=g(C,16767626,6,7,.9),z=e(C,0,7,0),O=t(z,r,new Lt({color:16772513,transparent:!0,opacity:.09,depthWrite:!1,blending:bs}),0,0,6,1.5,12,1.5);O.rotation.x=-Math.PI/2,d.push(X=>{z.rotation.y=X*.59,G.material.opacity=.59+.32*Math.cos(X*.59)+H.energy})}if(y(/木屋|雪夜|雪村|小屋|山村|风车/)){const C=L(2.5,-6),H=m.register(C,"松林小屋");b(C,T,0,1,0,3.6,2.55,3);for(const z of[-1,1])b(C,y(/雪/)?_:E,z,2.75,0,2.7,.25,3.65).rotation.z=-z*.62,b(C,a,z*1.08,1.3,1.51,.72,.83,.06),b(C,T,z*1.08,1.3,1.56,.07,.85,.056),b(C,T,z*1.08,1.3,1.56,.74,.07,.056);t(C,new An(2.53,1.39,4),T,0,2.78,0,1,1,.83).rotation.y=Math.PI/4,b(C,o,0,.74,1.536,.83,1.73,.09),b(C,T,1,3.31,0,.52,1.7,.62);const G=g(C,16758097,3,1.27,.62);if(G.position.z=1.64,d.push(z=>G.material.opacity=.46+.06*Math.sin(z*3)+H.energy),y(/风车/)){const z=e(C,0,3.03,1.96);for(let O=0;O<4;O++){const X=e(z);X.rotation.z=O*xa/4,b(X,T,0,1.31,0,.105,2.62,.1),b(X,_,.25,1.71,0,.44,1.65,.07)}t(z,n,a,0,0,.1,.23),d.push(O=>z.rotation.z=O*.48)}}if(y(/樱花|桃花|枫叶|秋天|落叶/)){const C=y(/枫叶|秋天|落叶/),H=u(C?16750139:16759519),G=Array.from({length:h?120:260},()=>[p()*22-11,p()*9,p()*22-11]),z=v(new Jn(.052),H,G.length,(X,P)=>{X.position.set(...G[P]),X.scale.set(.82,1.44,.32),X.rotation.set(0,P*.23,P)}),O=new jt;d.push(X=>{for(let P=0;P<z.count;P++){const[Z,ue,ve]=G[P];O.position.set(Z+.58*Math.sin(X+P),(ue+9-X*.57%9)%9,ve+.39*Math.cos(P+X)),O.rotation.set(X+P,P,X*.83+P),O.scale.set(.82,1.44,.32),O.updateMatrix(),z.setMatrixAt(P,O.matrix)}z.instanceMatrix.needsUpdate=!0})}}const av=[{kind:"人物",name:"紫色星月礼裙，宽裙摆收腰",radii:[9,7,5,3,5,4],color:"紫",detail:"星月",finish:"绒毛"},{kind:"人物",name:"青色羽翼斗篷",radii:[8,1,3,6,4,2],color:"青",detail:"羽翼",finish:"金属"},{kind:"人物",name:"粉色荷花裙",radii:[9,7,5,3,5,4],color:"粉",detail:"花瓣",finish:"水晶"},{kind:"人物",name:"银色收腰长袍",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"},{kind:"动物",name:"橙色狐狸，圆肚细颈",radii:[9,7,5,3,5,4],color:"橙",detail:"花瓣",finish:"金属"},{kind:"动物",name:"白色猫咪",radii:[9,7,5,3,5,4],color:"白",detail:"花瓣",finish:"金属"},{kind:"动物",name:"金色小狗",radii:[9,7,5,3,5,4],color:"金",detail:"花瓣",finish:"金属"},{kind:"动物",name:"银灰兔子",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"绒毛"},{kind:"建筑",name:"蓝色流线尖塔",radii:[9,6,4,3,2,1],color:"蓝",detail:"流苏",finish:"金属"},{kind:"建筑",name:"紫色洋葱圆顶",radii:[9,6,4,3,2,1],color:"紫",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"青色宝塔飞檐",radii:[9,6,4,3,2,1],color:"青",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"红色锥形钟楼",radii:[9,6,4,3,2,1],color:"红",detail:"花瓣",finish:"金属"},{kind:"物件",name:"金色流苏提灯",radii:[9,6,4,3,2,1],color:"金",detail:"流苏",finish:"金属"},{kind:"物件",name:"蓝水晶花瓶",radii:[9,7,5,3,5,4],color:"蓝",detail:"花瓣",finish:"水晶"},{kind:"物件",name:"粉色莲花灯",radii:[4,7,8,7,5,3],color:"粉",detail:"花瓣",finish:"金属"},{kind:"物件",name:"银色魔法瓶",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"}];function lv(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Xt;l.morphTargetsRelative=a;let c=0;for(let f=0;f<i.length;++f){const u=i[f];let g=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),g++}if(g!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,f),c+=p}}if(t){let f=0;const u=[];for(let g=0;g<i.length;++g){const d=i[g].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+f);f+=i[g].attributes.position.count}l.setIndex(u)}for(const f in r){const u=Mf(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let g=0;g<u;++g){const d=[];for(let x=0;x<o[f].length;++x)d.push(o[f][x][g]);const p=Mf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}}return l}function Mf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const f=i[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=f.isInterleavedBufferAttribute?yn:f.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const o=new e(r),a=new Bn(o,t,n);let l=0;for(let c=0;c<i.length;++c){const f=i[c];if(f.isInterleavedBufferAttribute){const u=l/t;for(let g=0,d=f.count;g<d;g++)for(let p=0;p<t;p++){const x=f.getComponent(g,p);a.setComponent(g+u,p,x)}}else o.set(f.array,l);l+=f.count*t}return s!==void 0&&(a.gpuType=s),a}const cv=new Float64Array(1);new Int32Array(cv.buffer);const xs=Math.PI*2,fv={金:16759368,银:11782911,白:16774370,蓝:3565252,青:1617071,绿:5815156,紫:10247900,粉:15892648,红:12598352,橙:15429937,黑:2498617,棕:8737331};function ms(i,e,t,n,s,r=0,o=!1){const a=new Bl(i.map((d,p)=>new Ye(d,e*p/(i.length-1)))),l=[],c=[],f=o?32:64,u=o?14:32;a.getPoints(u).forEach(({x:d,y:p},x)=>{for(let m=0;m<f;m++){const h=xs*m/f,v=t*d*(1+s*Math.cos(n*h+r*x/u));l.push(Math.cos(h)*v,p,Math.sin(h)*v);const w=x*f+m,y=x*f+(m+1)%f;x&&c.push(w-f,w,y,y,y-f,w-f)}});const g=new Xt;return g.setAttribute("position",new vt(l,3)),g.setIndex(c),g.computeVertexNormals(),g}function uv({scene:i,group:e,shape:t,put:n,ball:s,ink:r,white:o,gold:a,glow:l,moving:c,rng:f,text:u,heights:g,flying:d,compact:p}){const x=[],m=new pn({color:16762999,metalness:.52,roughness:.23,emissive:5580808}),h=(b,N=.44)=>new pn({color:b,roughness:N,side:In});function v(b,N=null){const U=av.filter(G=>G.kind===b),C=U[N??Math.floor(f()*U.length)],H=new tt(fv[C.color]).offsetHSL((f()-.5)*.045,0,0);return{...C,color:H,fold:6+Math.floor(f()*8),curve:C.radii.map(G=>G/9*(.91+f()*.18))}}const w=(b,N,U,C=m,H=.012)=>{const G=n(b,new ft(new At(N,H,8,44),C),0,U);return G.rotation.x=Math.PI/2,G};function y(b,N,U,C){const H=new nu(N.map(G=>new Y(...G)));return n(b,new ft(new Gl(H,18,U,7),C))}function T(b,N){const U={p:b,name:N,energy:0};return x.push(U),U}function S(b,N){const U=/紫色|紫裙/.test(u)?0:/粉色/.test(u)?2:null,C=v("人物",U),{color:H,curve:G,fold:z}=C,O=/魔女|魔法师|巫师|女巫|星术师/.test(N),X=/公主|王子|国王|女王/.test(N),P=/探险家|旅人|水手/.test(N),Z=/精灵/.test(N);O&&H.set(5719725),X&&H.set(12337516),P&&H.set(3437690),Z&&H.set(4832412);const ue=h(H,C.finish==="金属"?.3:.56),ve=h(/奶奶|爷爷|老人/.test(N)?13222869:3482423),Ee=h(16762777),ee=h(16157831),ce=e(b,0,1.5,0),de=T(b,N);if(O){t(ce,s,ue,0,.263,-.04,.52,.052,.46),n(ce,new ft(ms([1,.85,.57,.43,.2,.012],.67,.316,8,.04),ue),0,.245,-.04).rotation.z=.19,w(ce,.29,.348,m,.027),t(ce,new Mt(.071),a,-.13,.916,-.04,1,1.62,1);const q=e(b,.58,.15,.18);t(q,new Gt(.025,.034,1.59,7),m,0,.72,0,1);const J=t(q,new Mt(.13),a,0,1.64,0,1,1.55,1);l(J,9559807,1.13,0,.82),c.push(Me=>{J.rotation.y=Me,q.position.y=.19+.06*Math.sin(Me*2)})}else if(X){w(ce,.235,.286,m,.039);for(let q=0;q<9;q++){const J=q*xs/9;t(ce,new An(.076,.202,5),m,Math.sin(J)*.23,.38,Math.cos(J)*.23,1,q%3?1:1.47,1)}t(ce,new Mt(.063),a,0,.352,.281,1,1.44,1)}else if(P)t(ce,s,ue,0,.222,0,.42,.044,.39),t(ce,s,ue,0,.281,0,.291,.164,.284),w(ce,.288,.301,m,.021),t(b,s,ve,0,.881,-.235,.308,.331,.183);else if(Z){for(const q of[-1,1])t(ce,s,Ee,.294*q,.01,0,.064,.174,.064).rotation.z=-q*.95,t(ce,s,m,.357*q,.1,0,.022);w(ce,.24,.433,a,.012)}const $=[.44,.37,.275,.172,.196,.15].map((q,J)=>q*(.75+.32*G[J])),re=.34+f()*.13;n(b,new ft(ms($,1.22-re,1,z,.076,1.8),ue),0,re),w(b,$[0],re+.01,m,.019),w(b,$[3]+.012,re+(1.22-re)*.6,m,.029),t(b,s,Ee,0,1.236,0,.093,.13,.092),t(ce,s,Ee,0,0,0,.26,.274,.246),t(ce,s,ve,0,.066,-.068,.302,.285,.265);for(let q=-4;q<=4;q++){const J=q*.285;t(ce,s,ve,.232*Math.sin(J),.184+.027*Math.sin(q),.218*Math.cos(J),.077,.108+.03*Math.cos(q),.06).rotation.z=.39}const K=[],xe=[];for(const q of[-1,1]){const J=q;t(ce,s,ve,J*.245,.01,.04,.062,.193,.11),t(ce,s,ve,J*.237,.221,-.086,.118,.118,.118),t(ce,s,m,J*.25,-.14,.106,.025,.047,.025),xe.push(t(ce,s,r,J*.103,.001,.226,.035,.05,.023)),t(ce,s,o,J*.095,.019,.246,.011),t(ce,s,ee,J*.147,-.062,.196,.042,.019,.013),y(ce,[[.065*J,.079,.233],[.108*J,.091,.218],[.144*J,.078,.199]],.009,ve);const Me=e(b,J*.173,1.158,0);t(Me,s,ue,0,-.061,0,.107,.125,.107),t(Me,s,Ee,0,-.279,0,.055,.185,.056),w(Me,.058,-.39,m,.011),t(Me,s,Ee,0,-.47,0,.06,.083,.053),t(Me,s,Ee,.044,-.455,.029,.03,.048,.026);const be=e(b,J*.102,.57,0);t(be,s,o,0,-.26,0,.075,.275,.077),t(be,s,ue,0,-.504,.034,.094,.072,.139),t(be,s,m,0,-.48,.144,.043,.027,.025),K.push({arm:Me,leg:be,sign:q});for(let Re=0;Re<5;Re++){const oe=Re*xs/5;t(ce,s,Re%2?a:ue,J*.217+Math.cos(oe)*.042,.178+.043*Math.sin(oe),.186,.034,.032,.027)}}y(ce,[[-.039,-.084,.231],[0,-.097,.232],[.039,-.084,.231]],.007,h(11289675)),w(b,.171,1.202),t(b,new Mt(.054),a,0,1.12,.202,1,1.4,1);for(let q=0;q<z;q++){const J=xs*q/z;t(b,new Mt(.028),a,Math.sin(J)*$[0],re-.024,Math.cos(J)*$[0],1,1.55,1)}if(Z||d||C.detail==="羽翼")for(const q of[-1,1])for(let J=0;J<6;J++){const Me=t(b,s,h(J%2?16768957:16774655),q*(.38+J*.029),.83+J*.07,-.21,.085,.34+J*.036,.046);Me.rotation.z=q*(-1.99+J*.23)}return c.push(q=>{ce.rotation.z=.05*Math.sin(q*1.5)+de.energy*.26,ce.rotation.y=.12*Math.sin(q*.9),xe.forEach(J=>J.scale.y=.05*(Math.cos(q*2+1.3)>.996?.14:1))}),{limbs:K,state:de}}function _(b,N,U){const C=/狐/.test(b),H=/兔/.test(b),G=/狗|犬/.test(b),z=v("动物",C?0:G?2:H?3:1),O=h(/白/.test(b)?16774107:/黑/.test(b)?3156288:/橘|橙/.test(b)?14846526:z.color,.86),X=h(16773849),P=h(16160662),Z=[0,1.62,-.75][N],ue=[-1,-2.35,-3.76][N],ve=/睡|打盹/.test(U),Ee=/跳|蹦/.test(U),ee=/跑|追/.test(U),ce=e(i,Z,0,ue),de=e(ce,0,1.07,.05),$=T(ce,b);n(ce,new ft(ms(z.curve.map((K,xe)=>[.24,.35,.37,.315,.24,.175][xe]*(.74+.42*K)),.87,1,z.fold,.018),O),0,.06),t(ce,s,X,0,.49,.256,.196,.314,.117),t(de,s,O,0,0,0,.468,.389,.394);for(const K of[-1,1]){const xe=e(de,.305*K,.235,0);xe.rotation.z=K*(G?-2.78:-.26);const q=H?.75:G?.43:C?.405:.295;for(const J of[!1,!0]){const Me=ms(G?[.65,1,.89,.03]:H?[.55,1,.79,.01]:[1,.81,.48,.01],q*(J?.7:1),J?.091:.15,6,.016),be=n(xe,new ft(Me,J?P:O),0,.012,J?.082:0);be.scale.z=.63}if(t(de,s,X,K*.092,-.092,.344,.147,.104,.091),t(de,s,r,K*.17,.019,.366,.068,.089,.04),t(de,s,o,K*.154,.05,.402,.019),t(de,s,P,K*.277,-.075,.313,.058,.026,.022),t(ce,s,X,K*.19,.12,.29,.145,.105,.164),!G&&!H)for(let J=0;J<3;J++)y(de,[[K*.148,-.1,.424],[K*.33,-.098+J*.026,.419],[K*.54,-.141+J*.06,.394]],.004,o)}t(de,s,r,0,-.058,.446,.05,.035,.034);const re=e(ce,.227,.16,-.16);y(re,[[0,0,0],[.31,.14,.01],[.49,.53,.01],[.37,.78,0]],C?.173:.083,O),t(re,s,X,.37,.78,0,C?.169:.086),w(ce,.265,.743,m,.03),t(ce,s,a,0,.67,.298,.064),c.push(K=>{ce.position.x=Z+(ee?Math.sin(K*1.8)*1.2:0),ce.position.z=ue+(ee?Math.cos(K*1.8)*.66:0),ce.position.y=(Ee||ee?Math.abs(Math.sin(K*4))*(Ee?.54:.14):0)+(d?4.24+.14*Math.sin(K):g(ce.position.x,ce.position.z))+$.energy*.4,de.rotation.z=.091*Math.sin(K*1.44)+$.energy*.36;const xe=ve?1-$.energy:0;de.rotation.x=xe*.56+$.energy*.21,ce.scale.y=1-xe*.41+Math.sin(K*2)*.015,re.rotation.z=Math.sin(K*(G?6:2)+$.energy*3)*(.24+.52*$.energy),ce.rotation.y=.19*Math.sin(K)})}function E(b,N,U,C){const H=e(i,b,g(b,N)-.24,N),G=v("建筑",C%4),z=.78+f()*.61,O=C%2?8:12,X=h(new tt(6574474).lerp(G.color,.2)),P=h(G.color.clone().multiplyScalar(.6)),Z=new Gt(z,z*1.1,U,O);n(H,new ft(Z,X),0,U/2);const ue=G.curve.map(($,re)=>$*[1,.95,.72,.6,.44,.2][re]+(C%4===1?Math.sin(re*.63)*.35:0)),ve=U+z*2.14;n(H,new ft(ms(ue,z*2.14,z*1.26,O,.056,0,p),P),0,U),t(H,new Mt(.12),a,0,ve,0,1,2.8,1);const Ee=[],ee=[];for(let $=0;$<Math.floor(U);$++)for(let re=0;re<8;re++){const K=xs*(re+.5)/8,xe=new Fl(.105,.32,p?1:3,p?4:6);xe.translate(Math.sin(K)*z*(1.075-$*.1/U),$+.6,Math.cos(K)*z*(1.075-$*.1/U)),ee.push(xe)}for(const $ of[.36,U-.25,U,U+.12])Ee.push(new At(z*($<1?1.1:1.055),.041,p?4:6,p?18:32).rotateX(Math.PI/2).translate(0,$,0));for(const[$,re]of[[Ee,m],[ee,a]])n(H,new ft(lv($),re)),$.forEach(K=>K.dispose());const ce=T(H,"星塔"),de=l(H,16759648,2.9,ve,.46);c.push($=>de.material.opacity=.38+.14*Math.sin($+C)+ce.energy)}function L(){const b=v("物件",/灯/.test(u)?0:/花瓶/.test(u)?1:3),N=e(i,1.66,d?5.12:1.43,-.32),U=T(N,/灯/.test(u)?"愿灯":"星瓶"),C=new zd({color:b.color,emissive:b.color,emissiveIntensity:.42,roughness:.15,clearcoat:1,transparent:!0,opacity:.65,side:In});n(N,new ft(ms(b.curve,.62,.31,b.fold,.145,2),C),0,-.31);for(const G of[-1,1])w(N,.31*b.curve[G<0?0:5],.31*G,m,.022);t(N,new Mt(.119),a,0,0,0,1,1.65,1);const H=l(N,b.color,1.96,0,.65);y(N,[[-.14,.29,0],[-.17,.47,0],[0,.59,0],[.17,.47,0],[.14,.29,0]],.015,m);for(let G=0;G<6;G++){const z=xs*G/6,O=.3*b.curve[0];t(N,new Mt(.04),m,O*Math.sin(z),-.38,O*Math.cos(z),1,2.5,1)}c.push(G=>{N.rotation.y=G*.63+U.energy*3,N.position.y=(d?5.1:1.42)+.095*Math.sin(G),H.material.opacity=.58+.21*Math.sin(G*2)+U.energy})}return{person:S,animal:_,tower:E,relic:L,register:T,targets:x}}const ki=Math.PI*2;function hv(i,e,t,n,s=!1){const r=new Sr,o=nv(i.text+Yu(i.text)),a=o.text,l=i.plan,c=Ku(a,l),f=l?[...l.places,...l.objects,...l.events,l.mood,l.action,a].join(" "):a,u=V=>V.test(f),g=u(/樱花|桃花|秋天|枫叶|落叶/),d=u(/灯塔|海|鲸|船|潜水|游泳|沙滩|湖|水面|河流|水下|大水/),p=g||u(/鹿|神社|木屋|树|森|林|花|草|山|公园|猫|狗|兔|狐狸/),x=u(/雪|冰川|冬天/),m=u(/城|宫殿|塔楼|学校|街|楼|家|房|村|车站|小镇|教室/),h=c||u(/飞|云端|天空|宇宙|星空|太空/),v=u(/雨|风暴/),w=u(/落日|夕阳|晚霞|黄昏|日出|火焰/),y=u(/黑暗|害怕|逃|追赶|恐怖|噩梦|焦虑|紧张|恐惧|不安/),T=new tt(g?"#ff97c9":w?"#ff9969":x?"#a6e9ff":y?"#da5985":i.hue),S=new tt(g?"#ffaccb":w?"#ff9261":y?"#8e477e":p?"#81d8cb":d?"#68bfff":"#c28aff").lerp(T,.22),_=e()*30;r.fog=new Us(S,.032);const E=V=>new pn({color:V,roughness:.62}),L=V=>new Lt({color:V});function b(V,D,W=0,se=0,Se=0){return D.position.set(W,se,Se),V.add(D),D}const N=(...V)=>b(V[0],new It,...V.slice(1)),U=new an,C=new Zt(1,s?14:24,s?10:16),H=new _r(1),G=new An(1,1,9);function z(V,D,W,se,Se,I,ne,k=ne,Q=ne){const he=b(V,new ft(D,W),se,Se,I);return he.scale.set(ne,k,Q),he}const O=L(16770976),X=L(16775137),P=E(1381938),Z=E(4405873),ue=E(x?13171455:2583668);r.add(new br(16772863,10060478,1.22));const ve=b(r,new Ps(16768693,2.35),-8,14,6);ve.castShadow=!0,Object.assign(ve.shadow.camera,{left:-16,right:16,bottom:-16,top:16,near:.3,far:45}),ve.shadow.camera.updateProjectionMatrix(),ve.shadow.mapSize.set(1024,1024),ve.shadow.normalBias=.026,ve.shadow.bias=-35e-5,b(r,new Ps(T,2.25),4,4,-7);const Ee=b(r,new au(16759399,0,5),0,0,0),ee={value:0},ce=new kn({side:dn,depthWrite:!1,uniforms:{clock:ee,base:{value:S},light:{value:T},seed:{value:_}},vertexShader:`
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
 }`}),de=z(r,new Zt(1,64,32),ce,0,0,0,54),$=n(r,4800,42,32,16775935,.14,e),re=z(r,C,X,-5,8,-25,3.15);t(re,T,4.8,0,.85);const K=(V,D)=>d?0:Math.sin(V*.33+_)*Math.cos(D*.41)*.53+.25*Math.sin(D*.68+V*.15),xe=new Ti(86,86,s?80:148,s?80:148);xe.rotateX(-Math.PI/2);const q=xe.attributes.position;for(let V=0;V<q.count;V++)q.setY(V,K(q.getX(V),q.getZ(V)));xe.computeVertexNormals();const J=E(x?11131642:p?1393746:4206693),Me=new kn({uniforms:{clock:ee,base:{value:S}},vertexShader:`
 varying vec3 v;uniform float clock;void main(){v=position;v.y=.06*sin(v.x*1.7+clock)+.07*cos(v.z*2.-clock);gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:`
 varying vec3 v;uniform float clock;uniform vec3 base;
 void main(){vec3 n=normalize(cameraPosition-v);float d=length(cameraPosition-v);
 float wave=sin(16.*v.z+clock+2.*sin(v.x*2.+clock+v.z)+sin(8.*v.x+v.z*9.)+sin(v.x*14.-v.z*17.+clock));
 float b=pow(max(dot(normalize(-n.xz),normalize(vec2(-5.,-25.)+vec2(wave*3.,0.))),0.),75.);
 vec3 col=mix(vec3(.006,.028,.115),base,.08+.042*wave+.56*exp(-.26*d)+smoothstep(4.,45.,d)*.9);
 col+=vec3(1.,.78,.55)*b*smoothstep(.25,1.,wave)*smoothstep(2.,12.,d);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});b(r,new ft(xe,d?Me:J)).receiveShadow=!0;const be=new jt;function Re(V,D,W,se){const Se=b(r,new Wi(V,D,s?Math.ceil(W*(W>800?.38:W>=120?.73:1)):W));for(let I=0;I<W;I++)se(be,I),be.updateMatrix(),I<Se.count&&Se.setMatrixAt(I,be.matrix);return Se}Re(G,Z,64,(V,D)=>{const W=D*ki/64,se=26+e()*10,Se=4+e()*12;V.position.set(Math.cos(W)*se,-1,Math.sin(W)*se),V.scale.set(4+e()*5,Se*2,6)});const oe=[];if(p||x||!d&&!m&&!h){for(let V=0;V<245;V++){const D=e()*46-23,W=e()*46-23;if(Math.abs(D)<3||Math.hypot(D,W-4)<5)continue;const se=1+e()*4;g&&Math.abs(D)<3.2+.65*se&&W>-12&&W<7||u(/木屋|风车|雪夜/)&&Math.hypot(D-2.5,W+6)<5||oe.push([D,K(D,W)-.2,W,se])}Re(U,P,oe.length,(V,D)=>{const[W,se,Se,I]=oe[D];V.position.set(W,se+I*.26,Se),V.scale.set(.16,I*.9,.16)}),Re(g?new _r(1):G,g?E(u(/枫叶|秋天|落叶/)?15297323:16753103):x?E(13493758):ue,oe.length*3,(V,D)=>{const[W,se,Se,I]=oe[Math.floor(D/3)],ne=D%3;V.position.set(W,se+I*(.46+.22*ne),Se),V.scale.setScalar(I*(.28-ne*.045)),V.scale.y=I*.56,g&&(V.position.x+=Math.sin(D*3.7)*.38*I,V.position.y=se+I*(.67+ne*.13),V.scale.set(.37*I,.26*I,.34*I))})}const Oe=[],Ce=[];let Pe=0;const Ue=u(/快乐|开心|温馨|温暖|喜悦|幸福|兴奋|愉悦/),Te=u(/平静|宁静|安详|思念|想念|怀念/);Ue&&S.lerp(new tt("#ffc584"),.42),Te&&T.lerp(new tt("#9fdfff"),.36);const ae=[...o.people,...(l==null?void 0:l.people)||[]],Ae=uv({scene:r,group:N,shape:z,put:b,ball:C,ink:P,white:X,gold:O,glow:t,moving:Oe,rng:e,text:a,heights:K,flying:c,compact:s});u(/灯笼|提灯|灯盏|魔法瓶|花瓶|水晶瓶|愿灯|一盏|神灯/)&&Ae.relic(),ov({scene:r,group:N,shape:z,ball:C,box:U,cone:G,ink:P,gold:O,white:X,heights:K,material:E,lit:L,glow:t,moving:Oe,rng:e,text:a,art:Ae,compact:s,batch:Re,flying:c});for(const[V,D]of[...new Set(ae)].filter(W=>W&&!/^(无|自己|我|没有|未知)$/.test(W)).slice(0,4).entries()){const W=o.action(D),se=/追逐|奔跑|跑步|追赶|逃跑/.test(W),Se=/跳舞|起舞|旋转/.test(W),I=/跳跃|蹦跳|跳起来/.test(W),ne=/低头|鞠躬|哭|点头/.test(W),k=N(r),{limbs:Q,state:he}=Ae.person(k,D);/小孩|孩子|小朋友/.test(D)&&k.scale.setScalar(.73);const we=(V%2?1:-1)*((s?1.14:1.65)+Math.floor(V/2)*1.4),ke=-1-V*.8;Oe.push(ge=>{const ze=Math.sin(ge*(se?7:2)+V),Ge=we+(se?1.5*Math.sin(ge):0);k.position.set(Ge,c?4.15+.32*Math.sin(ge+V):K(Ge,ke),ke),(I||Se)&&(k.position.y+=Math.abs(Math.sin(ge*3.1))*(I?.46:.15)),k.rotation.x=ne?.27+.22*Math.sin(ge*2.5):0,k.rotation.z=Se?.12*Math.sin(ge*3):0,k.rotation.y=Se?ge*1.5:-we*.23;for(const{arm:Ne,leg:et,sign:lt}of Q)Ne.rotation.z=lt===1&&(/挥手|招手/.test(W)||he.energy>.08)?2.54+.42*Math.sin(ge*5):lt*(c?1.42:Se?1.8+ze*.55:.27),Ne.rotation.x=lt*ze*(se?.78:.1),et.rotation.x=-lt*ze*(se?.76:.09)}),t(k,16768407,1.3,1.25,.22)}if(c){for(let se=0;se<7;se++){const Se=se*ki/7,I=N(r,Math.sin(Se)*12,5+Math.sin(Se*.5)*6,-Math.cos(Se)*12);I.rotation.y=-Se,Ce.push(I);for(const ne of[1.86,2.01])b(I,new ft(new At(ne,.022,8,80),ne<2?O:X));for(let ne=0;ne<12;ne++){const k=ki*ne/12,Q=z(I,new Mt(.08),X,Math.sin(k)*1.935,Math.cos(k)*1.935,0,1,ne%3?1:2.8,1);Q.rotation.z=-k,(!s||ne%3===0)&&t(Q,T,.93,0,.63)}Oe.push(ne=>I.rotation.z=ne*.16+se)}const V=L(16772863);V.transparent=!0,V.opacity=.062,V.depthWrite=!1;const D=Array.from({length:24},()=>[e()*44-22,1+e()*10,e()*44-22]);Re(new Zt(1,9,6),V,120,(se,Se)=>{const[I,ne,k]=D[Math.floor(Se/5)];se.position.set(I+Se%5-2,ne+e()*.6,k+e()),se.scale.set(1.3+e(),.5+e()*.48,1.2)});const W=N(r);for(let se=0;se<9;se++){const Se=N(W,e()*11-5,6+e()*2,-7-e()*6);for(const I of[-1,1]){const ne=N(Se);z(ne,C,X,I*.21,0,0,.245,.025,.091),Oe.push(k=>ne.rotation.z=I*(.26+.7*Math.sin(k*4+se)))}}Oe.push(se=>{W.rotation.y=se*.12,W.position.y=Math.sin(se*.6)*1.4})}if(u(/灯|思念|心愿|愿望|怀念|庙|古镇|节日|烟火|烟花/))for(let V=0;V<24;V++){const D=N(r,e()*26-13,0,e()*26-13),W=e()*7+2;z(D,new Gt(.17,.11,.39,8),O,0,0,0,1),z(D,U,P,0,-.2,0,.21,.022,.21),t(D,16750402,2.4,0,.7),Oe.push(se=>D.position.y=W+Math.sin(se*.54+V)*.64)}if(u(/火车|列车|地铁|车厢|铁轨/)){const V=N(r);for(let D=0;D<5;D++){const W=N(V,(D-2)*3,0,0);z(W,U,E(8926030),0,.91,0,2.92,1.35,1.4),z(W,U,P,0,1.6,0,3.01,.14,1.53);for(const se of[-.95,0,.95])z(W,U,O,se,1.12,0,.57,.48,1.42);for(const se of[-.91,.91])z(W,C,P,se,.27,0,.29,.29,.77)}Oe.push(D=>V.position.set((D*2+25)%50-25,c?5:.4,-6))}function B(V,D,W,se){if(c&&Math.hypot(V,W-4)<6)return;const Se=N(r,V,D,W);z(Se,G,Z,0,-se*.54,0,se,se*1.3,se).rotation.z=Math.PI,z(Se,H,ue,0,0,0,se*1.06,se*.23,se*1.06),Oe.push(I=>Se.position.y=D+.25*Math.sin(I*.5+V))}if(h||!p&&!m&&!d)for(let V=0;V<14;V++)B((e()-.5)*38,4+e()*8,(e()-.5)*36,.65+e()*1.8);if(m)for(let V=0;V<15;V++)Ae.tower((V%2?1:-1)*(4+e()*5),12-V*1.9,2+e()*6,V);if(u(/城堡|宫殿|古堡/)){Ae.tower(0,-15,9,0);for(const V of[-1,1])Ae.tower(V*2.1,-14,6,1)}if(u(/鲸|鱼|海豚/)){const V=N(r),D=Ae.register(V,"星鲸"),W=new pn({color:8709887,emissive:3579903,emissiveIntensity:.8});for(let k=0;k<54;k++){const Q=e()*3.45-1.75,he=e()*2.4+.23,we=Math.sqrt(1-(Q/2.35)**2);z(V,C,W,Q,.89*we*Math.sin(he),.939*we*Math.cos(he),.012+e()*.021)}const se=n(V,200,1.62,.84,10087167,.091,e);se.position.y=.26;const Se=E(3701428),I=E(12774906);z(V,C,Se,0,0,0,2.35,.88,.93),z(V,C,I,-.25,-.31,0,1.94,.61,.84),z(V,C,Se,1.95,.14,0,1.54,.42,.44).rotation.z=.23;const ne=N(V,3.25,.49,0);for(const k of[-1,1])z(ne,C,Se,.15,0,k*.66,.55,.12,1).rotation.y=k*.5,z(V,C,Se,.1,-.37,k*.99,.53,.14,.94).rotation.z=-.37,z(V,C,P,-1.34,-.08,k*.764,.089),z(V,C,X,-1.37,-.06,k*.84,.024);for(let k=0;k<16;k++)z(V,C,X,e()*2-1,.87,e()*.13-.065,.023);Oe.push(k=>{V.position.set(Math.sin(k*.23)*5,(c?5.4:2.48)+D.energy+Math.sin(k*.65)*.68,-4+Math.cos(k*.23)),V.rotation.set(.27,k*.23+.35,.1*Math.cos(k)),ne.rotation.z=.36*Math.sin(2*k)})}if(o.animals.forEach((V,D)=>Ae.animal(V,D,o.action(V))),u(/船|帆/)){const V=N(r,-3.5,0,-4);z(V,H,Z,0,.1,0,1.4,.42,.64),z(V,U,P,0,1.24,0,.07,2.5,.07),z(V,G,X,.35,1.48,0,.74,1.88,.1),Oe.push(D=>V.rotation.z=.09*Math.sin(D))}if(!d&&!x&&(p||u(/花|草|花园/))){let D=function(){return new pn({color:16757983,emissive:7481687})};const V=Array.from({length:840},()=>{const W=e()*32-16,se=e()*32-16;return[W,K(W,se),se,.14+e()*.29]});Re(new An(.014,1,4),ue,V.length,(W,se)=>{const[Se,I,ne,k]=V[se];W.position.set(Se,I+k*.48,ne),W.scale.set(1,k,1)}),Re(new Jn(1),D(),V.length*5,(W,se)=>{const[Se,I,ne,k]=V[Math.floor(se/5)],Q=se*ki/5;W.position.set(Se+Math.sin(Q)*.048,I+k,ne+Math.cos(Q)*.048),W.scale.set(.036,.038,.064),W.rotation.set(-.38,Q,0,"YXZ")}),Re(H,O,V.length,(W,se)=>{const[Se,I,ne,k]=V[se];W.position.set(Se,I+k+.026,ne),W.rotation.set(0,0,0),W.scale.setScalar(.032)}),Re(new An(1,1,3),ue,6200,W=>{const se=e()*32-16,Se=e()*32-16,I=.06+e()*.23;W.position.set(se,K(se,Se)+I*.4,Se),W.rotation.set(0,e()*ki,.3),W.scale.set(.025,I,.024)})}const Be=n(r,1700,26,13,v?11787519:16770202,x?.17:.092,e);(v||x)&&Oe.push(V=>{const D=Be.geometry.attributes.position;for(let W=0;W<D.count;W++)D.setY(W,(W*1.618+13-V*(v?4:.67)%13)%13);D.needsUpdate=!0});const qe=i.text.split(/[，。！？、；,!?\n]+/).map(V=>V.trim()).filter(Boolean).flatMap(V=>V.match(/.{1,26}/gu)||[]).slice(0,8);qe.length||qe.push(i.title);function Ke(V){const D=b(V,new ft(new At(.25,.009,8,36),O));D.rotation.x=.56}let Ie=null;const nt=qe.map((V,D)=>{const W=D*ki/qe.length+.2,se=6+D%3*2,Se=Math.sin(W)*se,I=4-Math.cos(W)*se,ne=c?5+D%4*2.3:K(Se,I)+1.35,k=z(r,new Mt(.14),O,Se,ne,I);return k.scale.set(1,1.75,1),t(k,16760160,1.25,0,1),Ke(k),Oe.push(Q=>{k.rotation.y=Q,k.position.y=ne+.15*Math.sin(Q+D)}),k});if(r.traverse(V=>{!s&&V.isMesh&&V.material.isMeshStandardMaterial&&(V.castShadow=!0,V.receiveShadow=!0)}),s&&!d&&!c){const V=new kn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.015,.009,.065,.49*(1.-smoothstep(.0,.49,length(p))));}"}),D=new Ti(1.5,1.2);for(const W of Ae.targets){if(/星鲸|夜枭|猫头鹰|星塔|灯塔|小屋|鸟居|星瓶|愿灯/.test(W.name))continue;const se=b(r,new ft(D,V));se.rotation.x=-Math.PI/2,Oe.push(()=>{const{x:Se,z:I}=W.p.position;se.position.set(Se,K(Se,I)+.045,I),se.rotation.order="YXZ",se.rotation.x=-Math.PI/2-Math.atan(K(Se,I+.5)-K(Se,I-.5)),se.rotation.y=Math.atan(K(Se+.5,I)-K(Se-.5,I))})}}const He=n(r,172,1,1,16768135,.16,e);He.visible=!1;let Qe=-1/0,F=null;function R(V,D){Qe=D,He.position.copy(V),Ee.position.copy(V),Ee.position.y+=.44}const le=rv({d:i,story:o,art:Ae,scene:r,group:N,put:b,shape:z,glow:t,sparks:n,heights:K,flying:c,gold:O,white:X,burst:R}),Le=new Set;let j="",fe=0;return{scene:r,flying:c,quest:le,touch(V,D,W){var I;const se=V.intersectObjects(Ae.targets.map(ne=>ne.p),!0).find(ne=>ne.object.isMesh);if(!se)return;let Se=se.object;for(;Se&&Se.parent!==r;)Se=Se.parent;if(F=Ae.targets.find(ne=>ne.p===Se),!!F){if(le.nearby&&((I=le.step)==null?void 0:I.target)===F){le.act(W);return}!/塔|小屋|鸟居|灯|星瓶/.test(F.name)&&!le.locked&&le.talk.chat(F.name,le.step),j="✧ "+St(F.name)+" · Spark activated",fe=D+1900,R(se.point,D),W(920)}},get passed(){return Pe},get nearest(){return Ie},update(V,D,W,se,Se=0){ee.value=V,de.position.copy(D),$.rotation.y=V*.009;const I=Math.max(0,(W-Qe)/1350),ne=Math.max(0,1-I);for(const ge of Ae.targets)ge.energy=Math.max(ge===F?ne:0,Math.min(1,Math.max(0,((ge.reaction||0)-W)/1800)));He.visible=I<1,He.visible&&(He.scale.setScalar(.12+I*1.7),He.material.opacity=ne,He.rotation.y=I*2),Ee.intensity=ne*3,!v&&!x&&(Be.rotation.y=V*.026,Be.position.y=.31*Math.sin(V*.64)),Oe.forEach(ge=>ge(V));const k=D.y;D.y=0,D.clampLength(0,20);const Q=K(D.x,D.z)+1.6;D.y=c?Ts.clamp(k,Q,16):Q,le.update(V,D,W,Se);for(const ge of Ce){if(!ge.visible)continue;const ze=ge.worldToLocal(D.clone());if(Math.abs(ze.z)<.46&&Math.hypot(ze.x,ze.y)<1.86){ge.visible=!1,R(ge.position,W),Pe++,se(550+60*Pe),j=Pe===7?"All seven gates lit":"Star gates · "+Pe+" / 7";const Ge=Ma(i,"gate"+Ce.indexOf(ge));Ge&&(j+=" · "+Ge),fe=W+1800}}let he=1/0;Ie=null,nt.forEach((ge,ze)=>{if(Le.has(ze))return;const Ge=D.distanceTo(ge.position);Ge<1.85?(R(ge.position,W),Le.add(ze),ge.visible=!1,j=[qe[ze],Ma(i,"piece"+ze)].filter(Boolean).join(" · "),fe=W+5500,se(680+ze*50)):Ge<he&&(he=Ge,Ie=ge.position)});const we=Ie?Math.atan2(Ie.x-D.x,D.z-Ie.z)+Se:0,ke="↑↗→↘↓↙←↖"[(Math.round(we*8/ki)%8+8)%8];return[W<fe?"「"+j+"」":Le.size===qe.length?"All fragments found":ke+"  Find a spark · "+Math.ceil(he)+" m",Le.size+" / "+qe.length]},dispose(){r.traverse(V=>{var D,W;(D=V.geometry)==null||D.dispose(),(W=V.material)==null||W.dispose(),V.isInstancedMesh&&V.dispose()}),ve.shadow.dispose(),J.dispose(),Me.dispose()}}}const dv=""+new URL("atlas-small-1HOPauSb.webp",import.meta.url).href,pv=""+new URL("atlas-CKfR4c88.webp",import.meta.url).href,si=Math.PI*2,Vt=i=>document.querySelector(i);function Sf(i){let e=17;for(const t of i)e=Math.imul(e,31)+t.charCodeAt(0)>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function gv(i,e,t,n,s,r,o){const a=new Kx({canvas:i,antialias:!0}),l=new Sr,c=new un(68,1,.04,65);l.background=new tt(1381440),l.fog=new Us(2170960,.055);const f=c.position;f.set(0,1.56,e.length?-1:2);let u=(t==null?void 0:t.yaw)||0,g=(t==null?void 0:t.pitch)??(e.length?0:.28),d=(t==null?void 0:t.idx)||0,p=null;t&&f.copy(t.pos);const x=new AbortController,m=(k,Q,he)=>k.addEventListener(Q,he,{signal:x.signal}),h=matchMedia("(pointer:coarse), (max-width:700px)").matches;let v=h?1.25:1.6;function w(){a.setPixelRatio(Math.min(devicePixelRatio,v)),a.setSize(innerWidth,innerHeight),c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix()}w(),m(window,"resize",w);function y(k,Q,he,we=0,ke=0,ge=0){const ze=new ft(Q,he);return k.add(ze),ze.position.set(we,ke,ge),ze}const T=k=>new Lt(k),S=new pn({color:16761964,metalness:.48,roughness:.25}),_=new pn({color:2433086});l.add(new br(16772607,11638271,1.6));const E=new Ps(16768687,2.6);E.position.set(3,5,3),l.add(E);function L(k,Q,he,we=.015,ke=S){const ge=y(k,new At(Q,we,8,80),ke,0,he);return ge.rotation.x=Math.PI/2,ge}const b=new Yd().load(h?dv:pv,()=>{N[1].needsUpdate=!0}),N=[0,1].map(k=>{const Q=k?b.clone():b;return Q.colorSpace=Mn,Q.repeat.x=.497,Q.offset.x=k*.5+.001,Q.anisotropy=4,Q}),U=new Ti(4.31,8.58),C=new Gt(.14,.19,8.6,12);for(let k=0;k<12;k++){const Q=new It;l.add(Q),Q.rotation.y=si*k/12;const he=N[+(k%3===0)];y(Q,U,T({map:he,color:13024746}),0,4.29,-8),y(Q,U,T({map:he,color:8879817}),0,-4.29,-8).scale.y=-1,y(Q,C,_,2.14,4.3,-7.89);for(const we of[.22,7.98,8.4])y(Q,new Gt(.25,.26,.12,12),S,2.14,we,-7.89)}y(l,new Rs(8.5,100),T({color:593193,transparent:!0,opacity:.77}),0,0).rotation.x=-Math.PI/2;for(const k of[1.2,1.32,3.21,3.28,4.75,4.83,7.5])L(l,k,.012,.01);for(let k=0;k<48;k++){const Q=si*k/48,he=y(l,new Mt(.08),S,Math.sin(Q)*3.06,.018,Math.cos(Q)*3.06);he.rotation.y=Q,he.scale.set(.48,.12,k%4?1:3)}for(const k of[5.8,6.1,8.48])L(l,k===8.48?8:2.7,k,.045);const H=document.createElement("canvas");H.width=H.height=128;const G=H.getContext("2d"),z=G.createRadialGradient(64,64,0,64,64,64);z.addColorStop(0,"white"),z.addColorStop(.28,"#ffffff60"),z.addColorStop(1,"#ffffff00"),G.fillStyle=z,G.fillRect(0,0,128,128);const O=new Md(H);function X(k,Q,he,we,ke){const ge=new gd(new Kf({map:O,color:Q,transparent:!0,opacity:ke,blending:bs,depthWrite:!1}));return ge.scale.setScalar(he),ge.position.y=we,k.add(ge),ge}function P(k,Q,he,we,ke,ge,ze=Math.random){const Ge=[];for(let lt=0;lt<Q;lt++){const Dt=ze()*si,ht=Math.sqrt(ze())*he;Ge.push(Math.sin(Dt)*ht,ze()*we,Math.cos(Dt)*ht)}const Ne=new Xt;Ne.setAttribute("position",new vt(Ge,3));const et=new $f(Ne,new Ul({color:ke,size:ge,map:O,transparent:!0,depthWrite:!1,blending:bs}));return k.add(et),et}const Z=P(l,2600,8,11,16768415,.073);P(l,2600,14,3,11656703,.12).position.y=8.5;const ue=[];for(let k=0;k<3;k++)L(l,1.25+k*.28,4.8,.019).rotation.set(.55+k*.9,k*1.7,.4);const ve=y(l,new Zt(.44,36,24),T({color:16772541}),0,4.8);X(ve,16759912,4,0,.83);for(let k=0;k<12;k++){const Q=k*si/12,he=y(l,new Mt(.1),T({color:16766090}),Math.sin(Q)*2.7,5.94,Math.cos(Q)*2.7);he.scale.y=1.7}function Ee(k,Q){const he=Sf(k.id+k.text),we=Q*si/12,ke=new It;l.add(ke),ke.position.set(Math.sin(we)*4,0,-Math.cos(we)*4);const ge=new tt(k.hue).offsetHSL((he()-.5)*.12,0,-.09);for(const[dt,mn,wn,rt,Pi]of[[.47,.56,.08,.16,_],[.22,.37,.48,.68,_],[.44,.22,.87,.17,S],[.46,.46,.98,.09,_]])y(ke,new Gt(dt,mn,rt,32),Pi,0,wn);for(const[dt,mn]of[[.55,.065],[.47,.16],[.32,.4],[.245,.74],[.46,1.025]])L(ke,dt,mn);L(ke,.34,1.03,.012,T({color:ge}));const ze=new It;ke.add(ze),ze.position.y=1.56;const Ge=.24+he()*.105,Ne=.85+he()*.42,et=he()*.13,lt=[[0,-.31],[.16,-.3],[Ge,-.21],[Ge+.028,-et],[Ge,.08],[.12,.24],[.085,.29],[.09,.39]],Dt=new Bl(lt.map(([dt,mn])=>new Ye(dt,mn*Ne))),ht=new kl(Dt.getPoints(44),48),Ot=new kn({transparent:!0,depthWrite:!1,uniforms:{tint:{value:ge}},vertexShader:`
 varying vec3 N,V;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`
 varying vec3 N,V;uniform vec3 tint;
 void main(){vec3 n=normalize(N),v=normalize(V);float f=pow(1.-abs(dot(n,v)),2.);
 float s=pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.6,.7,.3)))),28.);
 gl_FragColor=vec4(tint*(.52+f)+vec3(f*.85+s),.23+.73*f+.68*s);
 #include <colorspace_fragment>
 }`});y(ze,ht,Ot);const en=y(ze,new Jn(.084+he()*.04,0),new Gd({color:ge,emissive:ge,emissiveIntensity:.65,flatShading:!0})),pt=L(ze,.177,0,.005);pt.rotation.z=he()*3,pt.rotation.x=he()*2,P(ze,85,Ge*.74,.34,16777215,.026,he).position.y=-.18,X(ze,ge,1.6,0,.48),X(ze,ge,.68,0,.95);const qt=.39*Ne;for(const dt of[qt,qt-.085])L(ze,.104,dt,.019);y(ze,new Gt(.083,.07,.112,20),S,0,qt+.052),y(ze,new Mt(.058),T({color:ge}),0,qt+.15),L(ze,.161,-.298*Ne,.014);const bt=y(ze,new Zt(.43,12,8),T({visible:!1}));bt.userData.i=Q,ue.push({base:ke,body:ze,core:en,hit:bt,phase:he()*si})}const ee=Math.floor(d/12)*12;e.slice(ee,ee+12).forEach(Ee);const ce=new It;l.add(ce);for(let k=0;k<36;k++){const Q=si*k/36,he=2.5+Math.sin(7*Q)*1.3,we=y(ce,new Mt(.06),T({color:k%2?16768161:10091263}),Math.sin(Q)*he,3.4+Math.cos(Q*5)*.64,Math.cos(Q)*he);we.scale.y=1.8,X(we,we.material.color,.78,0,.7)}const de=Vt("#help"),$=Vt("#focusDream"),re=Vt("#stick"),K=new Set,xe=new Ye,q=new ql,J=getComputedStyle(re).display!=="none";function Me(k){if(d=(k+e.length)%e.length,Math.floor(d/12)*12!==ee){o({idx:d,pos:new Y(0,1.56,0),yaw:-d%12*si/12,pitch:0});return}p=ue[d-ee].base.position.clone().multiplyScalar(.51),p.y=1.56,s(460+d%12*24)}let be=!1,Re,oe=null,Oe=null,Ce,Pe=0;const Ue=Vt("#room"),Te=Vt("#back");let ae=null;const Ae=document.createElement("button");Ae.id="gate",Ae.textContent=St("✧ 伙伴家园");const B=H_(Ue,Ae,e.length>0),Be=Fu(Vt("#tourBar"),nt),qe=F_(Vt("#tourBar"),e,k=>{const Q=k%12*si/12;o({idx:k,yaw:-Q,pitch:0,pos:new Y(Math.sin(Q)*2,1.56,-Math.cos(Q)*2),direct:!0})}),Ke=document.createElement("button");Ke.id="sail",Ke.textContent=M("✧ 每周探险","✧ Weekly quest"),Vt("#tourBar").append(Ke),Ke.onclick=()=>{ae||oe||Oe||(Le(),B.close(),Ue.classList.add("visiting"),Ie(!1))};function Ie(k,Q=0,he=!1){ae==null||ae.dispose(),Le(),ae=(k?I_:D_)({reset:Le,joy:xe,chart:()=>Ie(!k,Q,he),id:Q,hard:he,swap:(we,ke=he)=>Ie(!1,we,ke),room:Ue,renderer:a,glow:X,sparks:P,keys:K,exit:He,still:n,ping:s})}function nt(k,Q){var ke;if(["home","plant","wish","decor"].includes(k)&&B.invite()){ae&&He();return}if(k==="dream"){ae&&He(),B.close(),$.click();return}ae||Ae.click();const he=Vt("#haven");if(!he)return;const we={expand:"expand",plant:"tab1",decor:"tab2",home:"tab0"}[k];we&&!(k==="home"&&he.querySelector("#starterTask:not([hidden])"))&&((ke=he.querySelector('[data-action="'+we+'"]'))==null||ke.click()),(k==="gather"||k==="wish")&&(he.querySelector('[data-life="open"]').click(),k==="wish"&&Vt("#islandLife [data-life=tab4]").click()),he.querySelector("section p").textContent=Q}function He(){try{Be(bn()),qe()}catch{}Le(),ae==null||ae.dispose(),ae=null,Ue.classList.remove("visiting")}Ae.onclick=()=>{oe||ae||Oe||(Le(),B.close(),Ue.classList.add("visiting"),ae=Z_(Ue,a,X,P,n,s,He,K,xe,Le,nt))};function Qe(k){B.close();const Q=e[k],he=ue[k-ee];N_(Q),Ce={idx:k,pos:f.clone(),yaw:u,pitch:g},p=null,Le(),fe=null,a.shadowMap.enabled=!h,a.shadowMap.type=ir,oe=hv(Q,Sf(Q.id+Q.text),X,P,h),Re=J_(Ue,oe.quest,s,()=>be=!1);const we=he.body.getWorldPosition(new Y),ke=new un(68,c.aspect,.04,80);if(ke.position.set(0,oe.flying?5:1.6,c.aspect<.6?5.35:4),oe.flying){const Ne=document.createElement("div");Ne.id="flight",Ne.innerHTML='<button aria-label="Up">↑</button><button aria-label="Down">↓</button>',Ue.append(Ne);for(const[et,lt]of[...Ne.children].entries()){const Dt=et?"lower":"raise";lt.onpointerdown=ht=>{lt.setPointerCapture(ht.pointerId),K.add(Dt)},lt.onlostpointercapture=()=>K.delete(Dt)}}const ge=new On(h?384:640,h?384:640),ze=y(l,new Rs(1,64),T({map:ge.texture,transparent:!0,depthTest:!1,fog:!1}));ze.renderOrder=100,ze.position.copy(we),Oe={begin:performance.now(),center:we,view:ke,rt:ge,portal:ze,from:c.quaternion.clone(),to:null};const Ge=c.clone();Ge.lookAt(we),Oe.to=Ge.quaternion,Ue.className="entering",Te.textContent="‹ Museum",Te.onclick=()=>o(Ce),Vt("#add").textContent="Journal",Vt("#add").onclick=()=>r(Q,Ce),Vt(".heading").firstChild.textContent="✧　"+St(Q.title)+"　✧",Vt(".heading div").textContent="",$.textContent="Follow light",$.onclick=()=>{if(Q.id==="SKY"&&(oe.passed>=7||!oe.nearest))return o(Ce);oe.quest.stop(),be=!be},i.setAttribute("aria-label","Dream world")}function F(){if(!Oe)return;const{rt:k,portal:Q}=Oe;l.remove(Q),Q.geometry.dispose(),Q.material.dispose(),k.dispose(),Oe=null}function R(k){const{begin:Q,center:he,view:we,rt:ke,portal:ge,from:ze,to:Ge}=Oe,Ne=n?1:Math.min(1,Math.max(0,(k-Q)/2700)),et=Ne*Ne*(3-2*Ne);f.lerpVectors(Ce.pos,he,et*.982),c.quaternion.slerpQuaternions(ze,Ge,Math.min(1,et*3)),ge.quaternion.copy(c.quaternion),ge.scale.setScalar(.105+.32*et),ge.material.opacity=Math.min(1,Ne*4);const lt=c.aspect;we.aspect=lt,we.updateProjectionMatrix();const Dt=2*f.distanceTo(he)*Math.tan(c.fov*Math.PI/360),ht=ge.scale.x*2/Dt;ke.texture.repeat.set(ht/lt,ht),ke.texture.offset.set(.5-ht/lt/2,.5-ht/2),oe.update(n?0:Ne,we.position,k,s),a.setRenderTarget(ke),a.render(oe.scene,we),a.setRenderTarget(null),a.render(l,c),(ht>Math.hypot(1,lt)||Ne===1)&&(F(),u=g=0,f.copy(we.position),Pe=n?0:Ne,Ue.className="dreaming",Le(),s(1046))}function le(k){if(oe)return;const Q=ue[k-ee];if(Math.hypot(f.x-Q.base.position.x,f.z-Q.base.position.z)>2.65){Me(k);return}s(880),Qe(k)}Vt("#prev").onclick=()=>Me(d-1),Vt("#next").onclick=()=>Me(d+1),$.onclick=()=>e.length?le(d):Vt("#add").click();for(const k of["#prev","#next"])Vt(k).hidden=e.length<2;m(window,"keydown",k=>{if(!document.querySelector("#friends,#islandLife[open],#weekBook[open],#album[open]")){if(ae){k.code==="Escape"?He():K.add(k.code);return}if(k.code==="KeyE"&&e.length&&!k.repeat){oe&&!Oe?Re.activate():le(d);return}if(oe&&k.code==="Escape"){o(Ce);return}oe!=null&&oe.flying&&k.code==="Space"&&k.preventDefault(),K.add(k.code)}}),m(window,"keyup",k=>K.delete(k.code));function Le(){K.clear(),xe.set(0,0),re.firstChild.style.transform=""}m(window,"blur",Le);function j(k){const Q=re.getBoundingClientRect();xe.set(k.clientX-Q.left-48,k.clientY-Q.top-48).clampLength(0,34),re.firstChild.style.transform="translate("+xe.x+"px,"+xe.y+"px)",xe.divideScalar(34)}re.onpointerdown=k=>{re.setPointerCapture(k.pointerId),j(k)},re.onpointermove=k=>{re.hasPointerCapture(k.pointerId)&&j(k)},re.onlostpointercapture=()=>{xe.set(0,0),re.firstChild.style.transform=""};let fe;i.onpointerdown=k=>{fe||(i.setPointerCapture(k.pointerId),ae==null||ae.start(k),fe={x:k.clientX,y:k.clientY,id:k.pointerId,total:0})},i.onpointermove=k=>{if((fe==null?void 0:fe.id)!==k.pointerId)return;const Q=k.clientX-fe.x,he=k.clientY-fe.y;if(fe.total+=Math.hypot(Q,he),fe.x=k.clientX,fe.y=k.clientY,ae)return ae.move(k,Q,he,fe.total);fe.total>5&&(p=null,u-=Q*.005,g=Ts.clamp(g-he*.004,-1.18,1.4))},i.onpointercancel=k=>{k.pointerId===(fe==null?void 0:fe.id)&&(ae==null||ae.finish(!0),fe=null)},i.onpointerup=k=>{if((fe==null?void 0:fe.id)!==k.pointerId)return;const Q=fe.total<6;if(fe=null,ae==null||ae.finish(Q),!Q||Oe)return;if(ae)return ae.tap(k);if(q.setFromCamera(new Ye(2*k.clientX/innerWidth-1,1-2*k.clientY/innerHeight),c),oe){oe.touch(q,performance.now(),s);return}const he=q.intersectObjects(ue.map(we=>we.hit),!1)[0];he&&le(ee+he.object.userData.i)};let V=performance.now();const D=new Y,W=new Y,se=new Y(0,1,0);let Se=0,I=0;function ne(k){var Dt;const Q=Math.min(.075,(k-V)/1e3);if(V=k,ae)return ae.frame(k);if(Oe){R(k);return}if(h&&!document.hidden&&(Se++,I+=Q,Se===60)){const ht=I>2.25?Math.max(.85,v-.2):I<1.25?Math.min(1.25,v+.1):v;ht!==v&&(v=ht,w()),Se=I=0}const he=n?0:k*.001;Z.rotation.y=he*.018,ce.rotation.y=he*.038;const we=ht=>Number(K.has(ht)),ke=we("ArrowLeft")-we("ArrowRight");if(u+=ke*Q*1.8,D.set(we("KeyD")-we("KeyA")+xe.x,0,we("KeyS")-we("KeyW")+we("ArrowDown")-we("ArrowUp")+xe.y).clampLength(0,1),oe!=null&&oe.quest.talk.current){be=!1,Le(),Re.update();const ht=f.clone(),Ot=c.quaternion.clone();oe.quest.frameSpeaker(c),a.render(oe.scene,c),f.copy(ht),c.quaternion.copy(Ot);return}if(oe){const ht=oe.flying?Math.sign(we("Space")+we("raise")-we("ShiftLeft")-we("ShiftRight")-we("lower")):0;(D.lengthSq()||ke||fe||ht)&&(be=!1,oe.quest.stop());const Ot=oe.quest.destination||(be?oe.nearest:null);if(Ot){D.subVectors(Ot,f),oe.flying||(D.y=0);const mn=Math.atan2(-D.x,-D.z)-u;u+=Math.atan2(Math.sin(mn),Math.cos(mn))*(n?1:1-Math.exp(-Q*5)),g*=Math.exp(-Q*5);const wn=D.length(),rt=oe.quest.destination?oe.quest.stopDistance:.6;f.addScaledVector(D.normalize(),n?Math.max(0,wn-rt):Math.min(wn,Q*4.4*oe.quest.boost))}else oe.flying&&(D.applyAxisAngle(new Y(1,0,0),g),ht&&(D.y=ht)),f.addScaledVector(D.applyAxisAngle(se,u),Q*(oe.flying?6.4:4.2));c.rotation.set(g,u,0,"YXZ"),Pe+=n?0:Q;const[en,pt]=oe.update(Pe,f,k,s,u);Re.update(),(en.startsWith("「")||!oe.nearest)&&(be=!1);const qt=((Dt=e[d])==null?void 0:Dt.id)==="SKY"&&(oe.passed>=7||!oe.nearest);$.hidden=!qt&&(!oe.nearest||en.startsWith("「"));const bt=qt?"✧ My museum":be?"Stop":"Follow light";$.textContent!==bt&&($.textContent=bt),de.textContent!==en&&(de.textContent=en);const dt=oe.flying?(J?"Hold ↑ ↓ to fly":"Space up · Shift down")+"　"+f.y.toFixed(1)+" m　✦ "+pt+"　◎ "+oe.passed+"/7":"Fragments　"+pt;Vt(".heading div").textContent!==dt&&(Vt(".heading div").textContent=dt),a.render(oe.scene,c);return}if((D.lengthSq()||ke)&&(p=null),p){const ht=n?1:1-Math.exp(-Q*5);f.lerp(p,ht);const Ot=Math.atan2(-p.x,-p.z)-u;u+=Math.atan2(Math.sin(Ot),Math.cos(Ot))*ht,g*=1-ht,f.distanceTo(p)<.01&&Math.cos(Ot)>.999&&(p=null)}else f.addScaledVector(D.applyAxisAngle(se,u),Q*2.9);f.y=0,f.clampLength(0,7.35);for(const ht of ue)D.subVectors(f,ht.base.position),D.length()<.83&&f.copy(ht.base.position).add(D.setLength(.83));f.y=1.56,c.rotation.set(g,u,0,"YXZ"),c.getWorldDirection(W);let ge=.86;ue.forEach(({body:ht,base:Ot,core:en,phase:pt},qt)=>{ht.position.y=1.56+.053*Math.sin(he*1.45+pt),ht.rotation.y=he*.47+pt,en.rotation.x=he+pt,D.subVectors(Ot.position,f),D.y=0;const bt=D.normalize().dot(W);!p&&bt>ge&&(ge=bt,d=ee+qt)});const ze=ue[d-ee],Ge=ze&&Math.hypot(f.x-ze.base.position.x,f.z-ze.base.position.z)<=2.65,Ne=ze?(Ge?"Visit":"Approach")+" · "+St(e[d].title):"Write a dream",et=e[d],lt=et?(e.length>12?"Room "+(ee/12+1)+" · ":"")+et.date+"　·　"+et.symbols.split(" · ")[0]+"　·　"+(d+1)+" / "+e.length:"Write a dream to light a bottle";Vt(".heading div").textContent!==lt&&(Vt(".heading div").textContent=lt),$.textContent!==Ne&&($.textContent=Ne,de.textContent=J?"Move with joystick · Drag to look · Tap a bottle":"WASD to move · Drag to look · Press E"),a.render(l,c)}return t!=null&&t.direct&&(c.rotation.set(g,u,0,"YXZ"),Qe(d)),t!=null&&t.direct||B.start(),a.setAnimationLoop(ne),()=>{F(),He(),oe==null||oe.dispose(),x.abort(),a.setAnimationLoop(null),l.traverse(k=>{var Q,he;(Q=k.geometry)==null||Q.dispose(),(he=k.material)==null||he.dispose()}),N.forEach(k=>k.dispose()),O.dispose(),a.dispose(),a.forceContextLoss()}}export{gv as explore};
